import { useEffect, useState } from 'react';

// Zwraca id sekcji, która jest teraz "w centrum" ekranu (do podświetlania menu i kropek z boku)
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join('|');

  useEffect(() => {
    const list = key.split('|');
    const update = () => {
      const position = window.scrollY + window.innerHeight * 0.45;
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 40;
      let current = list[0];
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && position >= el.offsetTop) current = id;
      }
      if (atBottom) current = list[list.length - 1];
      setActive(current);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('load', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('load', update);
    };
  }, [key]);

  return active;
}
