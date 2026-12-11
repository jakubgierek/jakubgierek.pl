/**
 * Cloudflare Worker: małe API dla strony.
 *
 *   GET /api/github  → profil, kalendarz kontrybucji, języki i repozytoria z GitHuba
 *
 * Token GitHuba (GITHUB_TOKEN) jest sekretem Workera, więc nigdy nie trafia do przeglądarki.
 * Bez tokenu Worker korzysta z publicznego REST API (bez kalendarza kontrybucji).
 * Prywatne repozytoria nigdy nie są pokazywane z nazwy — wychodzą z Workera tylko jako liczby.
 * Odpowiedź jest cache'owana na godzinę, żeby nie przekraczać limitów GitHuba.
 */

const CACHE_SECONDS = 3600;
const BROWSER_CACHE_SECONDS = 600;
const DEGRADED_CACHE_SECONDS = 300;
const CACHE_VERSION = 2;
const DEFAULT_COLOR = '#8b949e';

// Kolory języków jak na GitHubie (potrzebne tylko w trybie bez tokenu)
const LANGUAGE_COLORS = {
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  Python: '#3572A5',
  'Jupyter Notebook': '#DA5B0B',
  Java: '#b07219',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#663399',
  SCSS: '#c6538c',
  PHP: '#4F5D95',
  Shell: '#89e051',
  PowerShell: '#012456',
  TSQL: '#e38c00',
  PLpgSQL: '#336790',
  Go: '#00ADD8',
  Rust: '#dea584',
  Kotlin: '#A97BFF',
  Dart: '#00B4AB',
  R: '#198CE7',
  Assembly: '#6E4C13',
  VHDL: '#adb2cb',
  Verilog: '#b2b7f8',
  Makefile: '#427819',
  CMake: '#DA3434',
  Dockerfile: '#384d54',
};

const CONTRIBUTION_LEVELS = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const GRAPHQL_QUERY = /* GraphQL */ `
  query Portfolio($login: String!) {
    user(login: $login) {
      login
      name
      avatarUrl
      url
      bio
      followers { totalCount }
      repositories(privacy: PUBLIC, ownerAffiliations: OWNER) { totalCount }
      pinnedItems(first: 6, types: REPOSITORY) {
        nodes { ... on Repository { ...RepoFields } }
      }
      recent: repositories(
        first: 30
        privacy: PUBLIC
        ownerAffiliations: OWNER
        isFork: false
        orderBy: { field: PUSHED_AT, direction: DESC }
      ) {
        nodes {
          ...RepoFields
          languages(first: 8, orderBy: { field: SIZE, direction: DESC }) {
            edges { size node { name color } }
          }
        }
      }
      contributionsCollection {
        restrictedContributionsCount
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays { date weekday contributionCount contributionLevel }
          }
        }
      }
    }
  }

  fragment RepoFields on Repository {
    name
    description
    url
    stargazerCount
    forkCount
    pushedAt
    isArchived
    primaryLanguage { name color }
  }
`;

// Ostatnia dobra odpowiedź w pamięci izolatu: szybki cache i zapas, gdy GitHub chwilowo nie odpowiada
let memo = null;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === '/api/github') {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return json({ error: 'method_not_allowed' }, 405, { Allow: 'GET, HEAD' });
      }
      return handleGithub(request, env, ctx);
    }

    return json({ error: 'not_found' }, 404);
  },
};

async function handleGithub(request, env, ctx) {
  const login = env.GITHUB_USER || 'jakubgierek';
  const token = env.GITHUB_TOKEN;
  // osobny cache dla trybu z tokenem i bez — dodanie tokenu nie czeka godziny na stary wynik
  const mode = token ? 'token' : 'public';

  if (memo && memo.login === login && memo.mode === mode && Date.now() < memo.expires) {
    return json(memo.body, 200, cacheHeadersFor(memo.ttl));
  }

  const cache = typeof caches !== 'undefined' ? caches.default : null;
  const cacheKey = new Request(
    new URL(`/api/github?user=${encodeURIComponent(login)}&mode=${mode}&v=${CACHE_VERSION}`, request.url).toString(),
  );
  if (cache) {
    try {
      const hit = await cache.match(cacheKey);
      if (hit) return hit;
    } catch {
      // cache niedostępny — idziemy dalej
    }
  }

  try {
    const body = await loadGithubData(login, token);
    // jest token, a mimo to wyszedł tryb ograniczony (np. zły token)? Trzymaj krótko, żeby szybko się naprawiło.
    const degraded = Boolean(token) && body.source !== 'graphql';
    const ttl = degraded ? DEGRADED_CACHE_SECONDS : CACHE_SECONDS;
    memo = { login, mode, ttl, expires: Date.now() + ttl * 1000, body };
    const response = json(body, 200, cacheHeadersFor(ttl));
    if (cache) {
      try {
        ctx.waitUntil(cache.put(cacheKey, response.clone()));
      } catch {
        // brak cache to nie błąd
      }
    }
    return response;
  } catch (err) {
    console.error('GitHub API error:', err);
    if (memo && memo.login === login) {
      return json({ ...memo.body, stale: true }, 200, { 'Cache-Control': 'public, max-age=60' });
    }
    return json({ error: 'github_unavailable' }, 502, { 'Cache-Control': 'no-store' });
  }
}

function cacheHeadersFor(ttl) {
  return { 'Cache-Control': `public, max-age=${Math.min(ttl, BROWSER_CACHE_SECONDS)}, s-maxage=${ttl}` };
}

export async function loadGithubData(login, token) {
  if (token) {
    try {
      return await fromGraphQL(login, token);
    } catch (err) {
      // np. wygasły albo źle wklejony token — pokaż chociaż dane z publicznego API
      console.warn('GraphQL failed, falling back to REST:', err.message);
      const body = await fromREST(login, token).catch(() => fromREST(login));
      return { ...body, degraded: true, degradedReason: String(err.message).slice(0, 200) };
    }
  }
  return fromREST(login);
}

// ---------- GraphQL (z tokenem): wszystko w jednym zapytaniu ----------

// Tylko LICZBA prywatnych repozytoriów — bez nazw, opisów i kodu.
// Osobne zapytanie, bo przy tokenie bez dostępu do prywatnych repo może się nie udać — wtedy po prostu jej nie pokazujemy.
const PRIVATE_COUNT_QUERY = /* GraphQL */ `
  query PrivateCount($login: String!) {
    user(login: $login) {
      repositories(privacy: PRIVATE, ownerAffiliations: OWNER) { totalCount }
    }
  }
`;

async function graphql(query, login, token) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'jakubgierek.pl',
    },
    body: JSON.stringify({ query, variables: { login } }),
  });
  if (!res.ok) throw new Error(`GraphQL HTTP ${res.status}`);
  const payload = await res.json();
  const user = payload?.data?.user;
  if (!user) {
    const message = payload?.errors?.map((e) => e.message).join('; ') || 'user not found';
    throw new Error(`GraphQL: ${message}`);
  }
  return user;
}

async function fromGraphQL(login, token) {
  const [user, privateRepos] = await Promise.all([
    graphql(GRAPHQL_QUERY, login, token),
    graphql(PRIVATE_COUNT_QUERY, login, token)
      .then((u) => u.repositories?.totalCount ?? 0)
      .catch(() => 0),
  ]);
  return normalizeGraphQL(user, privateRepos);
}

export function normalizeGraphQL(user, privateRepos = 0) {
  const pinned = (user.pinnedItems?.nodes ?? []).filter((r) => r && r.name);
  const recent = (user.recent?.nodes ?? []).filter((r) => r && !r.isArchived);
  const usePinned = pinned.length > 0;

  const repos = (usePinned ? pinned : recent).slice(0, 6).map((r) => ({
    name: r.name,
    description: r.description || '',
    url: r.url,
    stars: r.stargazerCount ?? 0,
    forks: r.forkCount ?? 0,
    pushedAt: r.pushedAt,
    language: r.primaryLanguage
      ? { name: r.primaryLanguage.name, color: r.primaryLanguage.color || DEFAULT_COLOR }
      : null,
  }));

  // języki: suma bajtów kodu ze wszystkich własnych, publicznych repozytoriów
  const totals = new Map();
  for (const repo of recent) {
    for (const edge of repo.languages?.edges ?? []) {
      const name = edge.node.name;
      const entry = totals.get(name) ?? { name, color: edge.node.color || DEFAULT_COLOR, value: 0 };
      entry.value += edge.size;
      totals.set(name, entry);
    }
  }

  const cal = user.contributionsCollection?.contributionCalendar;
  const calendar = cal
    ? {
        total: cal.totalContributions,
        // kontrybucje z prywatnych repo widoczne tylko jako liczba (gdy na GitHubie włączone są "Private contributions")
        privateContributions: user.contributionsCollection.restrictedContributionsCount ?? 0,
        weeks: cal.weeks.map((week) => {
          const days = Array(7).fill(null);
          for (const d of week.contributionDays) {
            days[d.weekday] = {
              date: d.date,
              count: d.contributionCount,
              level: CONTRIBUTION_LEVELS[d.contributionLevel] ?? 0,
            };
          }
          return days;
        }),
      }
    : null;

  return {
    source: 'graphql',
    fetchedAt: new Date().toISOString(),
    profile: {
      login: user.login,
      name: user.name || user.login,
      avatarUrl: user.avatarUrl,
      url: user.url,
      bio: user.bio || '',
      followers: user.followers?.totalCount ?? 0,
      publicRepos: user.repositories?.totalCount ?? 0,
      privateRepos,
    },
    reposKind: usePinned ? 'pinned' : 'recent',
    repos,
    languages: toShares([...totals.values()]),
    languagesBasis: 'bytes',
    calendar,
  };
}

// ---------- REST (bez tokenu): profil + repozytoria, bez kalendarza ----------

async function rest(path, token) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'jakubgierek.pl',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) throw new Error(`REST ${path} HTTP ${res.status}`);
  return res.json();
}

async function fromREST(login, token) {
  const [user, repoList] = await Promise.all([
    rest(`/users/${encodeURIComponent(login)}`, token),
    rest(`/users/${encodeURIComponent(login)}/repos?type=owner&sort=pushed&per_page=30`, token),
  ]);
  return normalizeREST(user, repoList);
}

export function normalizeREST(user, repoList) {
  const own = (Array.isArray(repoList) ? repoList : []).filter((r) => !r.fork && !r.archived);
  const colorOf = (name) => LANGUAGE_COLORS[name] || DEFAULT_COLOR;

  const counts = new Map();
  for (const r of own) {
    if (!r.language) continue;
    const entry = counts.get(r.language) ?? { name: r.language, color: colorOf(r.language), value: 0 };
    entry.value += 1;
    counts.set(r.language, entry);
  }

  return {
    source: 'rest',
    fetchedAt: new Date().toISOString(),
    profile: {
      login: user.login,
      name: user.name || user.login,
      avatarUrl: user.avatar_url,
      url: user.html_url,
      bio: user.bio || '',
      followers: user.followers ?? 0,
      publicRepos: user.public_repos ?? 0,
      privateRepos: 0,
    },
    reposKind: 'recent',
    repos: own.slice(0, 6).map((r) => ({
      name: r.name,
      description: r.description || '',
      url: r.html_url,
      stars: r.stargazers_count ?? 0,
      forks: r.forks_count ?? 0,
      pushedAt: r.pushed_at,
      language: r.language ? { name: r.language, color: colorOf(r.language) } : null,
    })),
    languages: toShares([...counts.values()]),
    languagesBasis: 'repos',
    calendar: null,
  };
}

// ---------- pomocnicze ----------

// Zamienia [{name, color, value}] na procenty: 6 największych + "Inne" (name: null)
export function toShares(items, top = 6) {
  const total = items.reduce((sum, i) => sum + i.value, 0);
  if (!total) return [];
  const sorted = [...items].sort((a, b) => b.value - a.value);
  const head = sorted.slice(0, top);
  const restValue = sorted.slice(top).reduce((sum, i) => sum + i.value, 0);
  const shares = head.map((i) => ({ name: i.name, color: i.color, percent: round1((i.value / total) * 100) }));
  if (restValue > 0) shares.push({ name: null, color: DEFAULT_COLOR, percent: round1((restValue / total) * 100) });
  return shares.filter((s) => s.percent > 0);
}

const round1 = (n) => Math.round(n * 10) / 10;

function json(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers },
  });
}
