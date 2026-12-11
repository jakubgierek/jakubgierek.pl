import { useEffect, useState } from 'react';

// Pobiera dane z naszego Workera (/api/github), który rozmawia z GitHubem i trzyma token po stronie serwera.
export function useGithub() {
  const [state, setState] = useState({ status: 'loading', data: null });

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/github', { signal: controller.signal, headers: { Accept: 'application/json' } })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setState({ status: 'ready', data }))
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ status: 'error', data: null });
      });
    return () => controller.abort();
  }, []);

  return state;
}
