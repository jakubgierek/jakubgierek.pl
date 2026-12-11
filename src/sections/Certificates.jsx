import { useLang } from '../i18n/LanguageContext.jsx';
import { ui } from '../i18n/ui.js';
import { certificates } from '../data/certificates.js';
import Reveal from '../components/Reveal.jsx';

function DownloadIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function CertificateCard({ cert }) {
  const { t } = useLang();
  const hasPreview = Boolean(cert.preview);
  const classes = ['cert-card', hasPreview ? 'has-preview' : '', cert.muted ? 'cert-card-muted' : ''].filter(Boolean).join(' ');

  return (
    <Reveal as="article" className={classes} delay={cert.delay}>
      <div className="cert-card-top">
        <span className="cert-type">{t(cert.type)}</span>
        <span className="cert-date">{cert.date}</span>
      </div>

      {hasPreview && (
        <div className="cert-preview">
          <img src={cert.preview} alt={t(cert.title)} loading="lazy" />
          {cert.pdf && (
            <div className="cert-preview-overlay">
              <a className="cert-preview-btn" href={cert.pdf} download={cert.filename}>
                <DownloadIcon />
                {t(ui.certificates.download)}
              </a>
            </div>
          )}
        </div>
      )}

      <h3>{t(cert.title)}</h3>
      <p>{t(cert.description)}</p>

      {!hasPreview && (
        <div className="cert-actions">
          <button className="cert-btn cert-btn-disabled" type="button" disabled>
            {t(ui.certificates.noFile)}
          </button>
        </div>
      )}
    </Reveal>
  );
}

export default function Certificates() {
  const { t } = useLang();

  return (
    <section className="section pattern-solid cert-section" id="certyfikaty">
      <div className="container">
        <Reveal className="section-header">
          <h2>{t(ui.certificates.title)}</h2>
          <p>{t(ui.certificates.subtitle)}</p>
        </Reveal>

        <div className="cert-grid">
          {certificates.map((cert, i) => (
            <CertificateCard key={i} cert={cert} />
          ))}
        </div>
      </div>
    </section>
  );
}
