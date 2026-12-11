import { Fragment } from 'react';

import { useLang } from '../i18n/LanguageContext.jsx';
import { ui } from '../i18n/ui.js';

// Kropki po prawej stronie: pokazują, w której sekcji jesteś, i przewijają po kliknięciu
export default function SideNav({ sections, active }) {
  const { t } = useLang();
  const activeIndex = Math.max(0, sections.findIndex((s) => s.id === active));

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <nav className="side-nav" aria-label={t(ui.nav.sections)}>
      {sections.map((s, i) => (
        <Fragment key={s.id}>
          {i > 0 && <div className={`side-nav-line${i <= activeIndex ? ' lit' : ''}`} />}
          <button
            type="button"
            className={`side-nav-dot${i === activeIndex ? ' active' : ''}`}
            data-label={t(s.label)}
            aria-label={t(s.label)}
            aria-current={i === activeIndex ? 'true' : undefined}
            onClick={() => scrollTo(s.id)}
          />
        </Fragment>
      ))}
    </nav>
  );
}
