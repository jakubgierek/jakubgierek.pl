import { useState } from 'react';

import { useLang } from '../i18n/LanguageContext.jsx';
import { ui } from '../i18n/ui.js';
import { useScrolled } from '../hooks/useScrolled.js';
import { TransitionLink } from './PageTransition.jsx';
import LangSwitcher from './LangSwitcher.jsx';

// links: [{ label, section: 'projekty' }] — kotwica na stronie głównej
//        [{ label, to: '/kontakt' }]       — inna podstrona (z animacją przejścia)
export default function Topbar({ links, active }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(24);
  const close = () => setOpen(false);

  return (
    <header className={`topbar${scrolled ? ' scrolled' : ''}`} id="top">
      <div className="container nav-wrapper">
        <TransitionLink to="/" className="nav-logo" onClick={close}>
          &lt;<span className="nav-logo-name">Jakub Gierek</span>/&gt;
        </TransitionLink>

        <LangSwitcher variant="inline" />

        <button
          type="button"
          className="nav-toggle"
          aria-label={t(ui.nav.openMenu)}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-menu${open ? ' open' : ''}`}>
          {links.map((link) =>
            link.to ? (
              <TransitionLink
                key={link.to}
                to={link.to}
                className={link.active ? 'active' : undefined}
                aria-current={link.active ? 'page' : undefined}
                onClick={close}
              >
                {t(link.label)}
              </TransitionLink>
            ) : (
              <a
                key={link.section}
                href={`#${link.section}`}
                className={active === link.section ? 'active' : undefined}
                onClick={close}
              >
                {t(link.label)}
              </a>
            ),
          )}
        </nav>
      </div>
    </header>
  );
}
