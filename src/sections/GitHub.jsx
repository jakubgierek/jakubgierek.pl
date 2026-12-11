import { useEffect, useRef } from 'react';

import { useLang } from '../i18n/LanguageContext.jsx';
import { ui } from '../i18n/ui.js';
import { useGithub } from '../hooks/useGithub.js';
import Reveal from '../components/Reveal.jsx';

const PROFILE_URL = 'https://github.com/jakubgierek';

function timeAgo(iso, lang) {
  if (!iso) return '';
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' });
  const days = Math.round((new Date(iso).getTime() - Date.now()) / 86_400_000);
  if (Math.abs(days) < 30) return rtf.format(days, 'day');
  if (Math.abs(days) < 365) return rtf.format(Math.round(days / 30), 'month');
  return rtf.format(Math.round(days / 365), 'year');
}

const formatNumber = (n, lang) => new Intl.NumberFormat(lang === 'pl' ? 'pl-PL' : 'en-US').format(n ?? 0);

function RepoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19.5V5a2 2 0 0 1 2-2h13v15H6.5A2.5 2.5 0 0 0 4 20.5 2.5 2.5 0 0 0 6.5 23H19v-5" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2" />
    </svg>
  );
}

function ProfileCard({ profile, calendar }) {
  const { t, lang } = useLang();
  return (
    <Reveal className="gh-card gh-profile">
      <div className="gh-profile-head">
        <img className="gh-avatar" src={profile.avatarUrl} alt="" width="64" height="64" />
        <div>
          <h3>{profile.name}</h3>
          <a className="gh-login" href={profile.url} target="_blank" rel="noopener noreferrer">
            @{profile.login}
          </a>
        </div>
      </div>

      {profile.bio && <p className="gh-bio">{profile.bio}</p>}

      <div className="gh-stats">
        <div className="gh-stat">
          <span className="gh-stat-value">{formatNumber(profile.publicRepos, lang)}</span>
          <span className="gh-stat-label">{t(profile.privateRepos > 0 ? ui.github.publicRepos : ui.github.repos)}</span>
        </div>
        {profile.privateRepos > 0 && (
          <div className="gh-stat">
            <span className="gh-stat-value">{formatNumber(profile.privateRepos, lang)}</span>
            <span className="gh-stat-label">{t(ui.github.privateRepos)}</span>
          </div>
        )}
        <div className="gh-stat">
          <span className="gh-stat-value">{formatNumber(profile.followers, lang)}</span>
          <span className="gh-stat-label">{t(ui.github.followers)}</span>
        </div>
        {calendar && (
          <div className="gh-stat">
            <span className="gh-stat-value">{formatNumber(calendar.total, lang)}</span>
            <span className="gh-stat-label">{t(ui.github.contributionsShort)}</span>
          </div>
        )}
      </div>

      <a className="gh-profile-btn" href={profile.url} target="_blank" rel="noopener noreferrer">
        {t(ui.github.viewProfile)} ↗
      </a>
    </Reveal>
  );
}

// Etykiety miesięcy nad kolumnami tygodni (tylko tam, gdzie zaczyna się nowy miesiąc)
function monthLabels(weeks, lang) {
  const fmt = new Intl.DateTimeFormat(lang === 'pl' ? 'pl-PL' : 'en-US', { month: 'short', timeZone: 'UTC' });
  const monthOf = (week) => {
    const day = week.find(Boolean);
    return day ? new Date(`${day.date}T00:00:00Z`).getUTCMonth() : null;
  };
  let lastLabel = -10;
  return weeks.map((week, i) => {
    const month = monthOf(week);
    if (month === null || (i > 0 && month === monthOf(weeks[i - 1]))) return null;
    if (i - lastLabel < 3 || weeks.length - i < 3) return null; // za blisko innej etykiety albo krawędzi
    if (i === 0 && weeks.slice(1, 3).some((w) => monthOf(w) !== month)) return null; // ucięty pierwszy miesiąc
    lastLabel = i;
    return fmt.format(new Date(Date.UTC(2000, month, 1)));
  });
}

function Calendar({ calendar }) {
  const { t, lang } = useLang();
  const months = monthLabels(calendar.weeks, lang);
  const scrollRef = useRef(null);

  // na wąskim ekranie kalendarz się przewija — pokaż od razu najnowsze tygodnie
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [calendar]);

  return (
    <Reveal className="gh-card gh-calendar" delay={1}>
      <div className="gh-card-head">
        <h3>{t(ui.github.contributions)}</h3>
        <span>
          {formatNumber(calendar.total, lang)} {t(ui.github.lastYear)}
        </span>
      </div>

      <div className="gh-heatmap-scroll" ref={scrollRef}>
        <div className="gh-heatmap-inner">
          <div className="gh-months" aria-hidden="true">
            {months.map((label, i) => (
              <div className="gh-month" key={i}>
                {label && <span>{label}</span>}
              </div>
            ))}
          </div>
          <div className="gh-heatmap" role="img" aria-label={`${t(ui.github.calendarAria)}: ${calendar.total}`}>
            {calendar.weeks.map((week, w) => (
              <div className="gh-week" key={w}>
                {week.map((day, d) =>
                  day ? (
                    <span
                      key={d}
                      className={`gh-day l${day.level}`}
                      title={`${day.date}: ${day.count} ${t(ui.github.dayTitle)}`}
                    />
                  ) : (
                    <span key={d} className="gh-day empty" />
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="gh-calendar-foot">
        {calendar.privateContributions > 0 ? (
          <span className="gh-private-note">
            <LockIcon /> {t(ui.github.privateContributions)} {formatNumber(calendar.privateContributions, lang)}
          </span>
        ) : (
          <span />
        )}
        <div className="gh-legend" aria-hidden="true">
          {t(ui.github.less)}
          {[0, 1, 2, 3, 4].map((l) => (
            <span key={l} className={`gh-day l${l}`} />
          ))}
          {t(ui.github.more)}
        </div>
      </div>
    </Reveal>
  );
}

function Languages({ languages, basis }) {
  const { t } = useLang();
  if (!languages?.length) return null;
  return (
    <Reveal className="gh-card gh-langs">
      <div className="gh-card-head">
        <h3>{t(ui.github.languages)}</h3>
        <span>{t(basis === 'bytes' ? ui.github.basisBytes : ui.github.basisRepos)}</span>
      </div>
      <div className="gh-lang-bar" aria-hidden="true">
        {languages.map((l) => (
          <span key={l.name ?? 'other'} style={{ width: `${l.percent}%`, background: l.color }} />
        ))}
      </div>
      <ul className="gh-lang-list">
        {languages.map((l) => (
          <li key={l.name ?? 'other'}>
            <i className="gh-dot" style={{ background: l.color }} />
            <b>{l.name ?? t(ui.github.other)}</b>
            <em>{l.percent}%</em>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

function RepoCard({ repo, delay }) {
  const { t, lang } = useLang();
  return (
    <Reveal delay={delay}>
      <a className="gh-repo" href={repo.url} target="_blank" rel="noopener noreferrer">
        <div className="gh-repo-top">
          <RepoIcon />
          <h3>{repo.name}</h3>
        </div>
        <p>{repo.description || t(ui.github.noDescription)}</p>
        <div className="gh-repo-meta">
          {repo.language && (
            <span className="gh-repo-lang">
              <i className="gh-dot" style={{ background: repo.language.color }} />
              {repo.language.name}
            </span>
          )}
          {repo.stars > 0 && (
            <span aria-label={`${repo.stars} ${t(ui.github.stars)}`}>
              <StarIcon /> {repo.stars}
            </span>
          )}
          <span>
            {t(ui.github.updated)} {timeAgo(repo.pushedAt, lang)}
          </span>
        </div>
      </a>
    </Reveal>
  );
}

function Skeleton() {
  return (
    <div aria-hidden="true">
      <div className="gh-top">
        <div className="gh-card gh-skeleton" />
        <div className="gh-card gh-skeleton" />
      </div>
      <div className="gh-repos gh-repos-loading">
        <div className="gh-card gh-skeleton gh-skeleton-sm" />
        <div className="gh-card gh-skeleton gh-skeleton-sm" />
        <div className="gh-card gh-skeleton gh-skeleton-sm" />
      </div>
    </div>
  );
}

export default function GitHub() {
  const { t } = useLang();
  const { status, data } = useGithub();

  return (
    <section className="section pattern-solid github-section" id="github">
      <div className="container">
        <Reveal className="section-header">
          <h2>GitHub</h2>
          <p>{t(ui.github.subtitle)}</p>
        </Reveal>

        {status === 'loading' && <Skeleton />}

        {status === 'error' && (
          <div className="gh-card gh-error">
            <p>{t(ui.github.error)}</p>
            <a className="gh-profile-btn" href={PROFILE_URL} target="_blank" rel="noopener noreferrer">
              {t(ui.github.errorLink)} ↗
            </a>
          </div>
        )}

        {status === 'ready' && data && (
          <>
            <div className={`gh-top${data.calendar ? '' : ' gh-top-no-calendar'}`}>
              <ProfileCard profile={data.profile} calendar={data.calendar} />
              {data.calendar ? (
                <Calendar calendar={data.calendar} />
              ) : (
                <Languages languages={data.languages} basis={data.languagesBasis} />
              )}
            </div>

            {data.calendar && <Languages languages={data.languages} basis={data.languagesBasis} />}

            {data.repos?.length > 0 && (
              <>
                <h3 className="gh-repos-head">{t(data.reposKind === 'pinned' ? ui.github.pinned : ui.github.recent)}</h3>
                <div className="gh-repos">
                  {data.repos.map((repo, i) => (
                    <RepoCard key={repo.name} repo={repo} delay={i % 3} />
                  ))}
                </div>
              </>
            )}

            <p className="gh-note">{t(ui.github.note)}</p>
          </>
        )}
      </div>
    </section>
  );
}
