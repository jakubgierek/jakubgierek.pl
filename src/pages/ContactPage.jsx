import { useState } from 'react';

import { useLang } from '../i18n/LanguageContext.jsx';
import { ui } from '../i18n/ui.js';
import { profile } from '../data/profile.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import Topbar from '../components/Topbar.jsx';

const LINKS = [
  { to: '/', label: ui.nav.about },
  { to: '/kontakt', label: ui.nav.contact, active: true },
];

function ContactForm() {
  const { t } = useLang();
  const [status, setStatus] = useState(null); // null | 'loading' | 'success' | 'error'

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('loading');
    try {
      const payload = Object.fromEntries(new FormData(form).entries());
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error(result.message || 'Submit failed');
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input type="hidden" name="access_key" value={profile.contactFormKey} />
      <input type="hidden" name="subject" value={profile.contactFormSubject} />
      <input type="checkbox" name="botcheck" className="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name">{t(ui.contact.name)}</label>
          <input type="text" id="name" name="name" placeholder={t(ui.contact.namePlaceholder)} autoComplete="name" required />
        </div>
        <div className="form-group">
          <label htmlFor="email">{t(ui.contact.email)}</label>
          <input type="email" id="email" name="email" placeholder={t(ui.contact.emailPlaceholder)} autoComplete="email" required />
        </div>
      </div>

      <div className="form-row form-row-single">
        <div className="form-group">
          <label htmlFor="subjectLine">{t(ui.contact.subject)}</label>
          <input type="text" id="subjectLine" name="company" placeholder={t(ui.contact.subjectPlaceholder)} />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="message">{t(ui.contact.message)}</label>
        <textarea id="message" name="message" rows={6} placeholder={t(ui.contact.messagePlaceholder)} required />
      </div>

      <button type="submit" className="submit-btn" disabled={status === 'loading'}>
        {t(ui.contact.send)}
      </button>

      <p className={`form-status${status ? ` is-visible is-${status}` : ''}`} aria-live="polite">
        {status ? t(ui.contact.status[status]) : ''}
      </p>
    </form>
  );
}

function EmailBar() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // brak dostępu do schowka — zaznacz adres, żeby dało się go skopiować ręcznie
      const el = document.getElementById('emailAddress');
      if (!el) return;
      const range = document.createRange();
      range.selectNodeContents(el);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
  };

  return (
    <div className="email-bar">
      <div className="email-bar-inner">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <polyline points="2,4 12,13 22,4" />
        </svg>
        <span id="emailAddress">{profile.email}</span>
      </div>
      <button type="button" className={`copy-btn${copied ? ' copied' : ''}`} aria-label={t(ui.contact.copy)} onClick={copy}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      </button>
    </div>
  );
}

export default function ContactPage() {
  const { t } = useLang();
  useDocumentTitle(t(ui.contact.pageTitle));

  return (
    <div className="contact-page">
      <Topbar links={LINKS} />

      <main className="contact-main">
        <div className="container contact-layout">
          <div className="contact-form-wrap">
            <div className="contact-form-header">
              <h1>
                <span className="accent accent-full">{t(ui.contact.title)}</span>
              </h1>
              <p>{t(ui.contact.intro)}</p>
            </div>
            <ContactForm />
          </div>

          <aside className="contact-aside">
            <div className="aside-block">
              <h2 className="aside-title">{t(ui.contact.directTitle)}</h2>
              <p>{t(ui.contact.directText)}</p>
              <EmailBar />
              <a href={`mailto:${profile.email}`} className="mailto-btn">
                <span>{t(ui.contact.openMail)}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            </div>

            <div className="aside-block aside-social">
              <h2 className="aside-title">{t(ui.contact.findMe)}</h2>
              <div className="social-row">
                {profile.socials
                  .filter((s) => s.showOnContact)
                  .map((s) => (
                    <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="social-pill">
                      <img src={s.icon} alt="" />
                      {s.name}
                    </a>
                  ))}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
