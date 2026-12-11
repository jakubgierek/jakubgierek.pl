import { useLang } from '../i18n/LanguageContext.jsx';
import { ui } from '../i18n/ui.js';
import Reveal from '../components/Reveal.jsx';
import { TransitionLink } from '../components/PageTransition.jsx';

export default function ContactCta() {
  const { t } = useLang();

  return (
    <section className="contact-section pattern-grid" id="kontakt">
      <div className="container">
        <Reveal className="contact-hero">
          <h2 className="contact-heading">
            <span className="contact-heading-accent">{t(ui.contactCta.heading)}</span>
          </h2>

          <p className="contact-sub">{t(ui.contactCta.sub)}</p>

          <TransitionLink to="/kontakt" className="contact-btn">
            <span>{t(ui.contactCta.button)}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </TransitionLink>
        </Reveal>
      </div>
    </section>
  );
}
