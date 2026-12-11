import { useLang } from '../i18n/LanguageContext.jsx';
import { ui } from '../i18n/ui.js';
import { profile } from '../data/profile.js';
import Reveal from '../components/Reveal.jsx';

function ProfileCard() {
  const { t } = useLang();

  // lekki efekt 3D karty za kursorem
  const handleMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 6;
    const rotateX = ((rect.height / 2 - y) / (rect.height / 2)) * 6;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  };
  const handleLeave = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <Reveal className="profile-card" delay={1} onMouseMove={handleMove} onMouseLeave={handleLeave}>
      <div className="profile-badge" aria-hidden="true">💻</div>

      <div className="profile-image-wrap">
        <div className="profile-image-glow" />
        <div className="profile-image-ring" />
        <div className="profile-image-ring-2" />
        <div className="profile-image">
          <img src={profile.photo} alt={t(ui.hero.photoAlt)} />
        </div>
      </div>

      <div className="profile-card-content">
        <h2>{profile.name}</h2>

        <div className="profile-info-list">
          <div className="profile-info-item">
            <span className="info-icon" aria-hidden="true">🎓</span>
            <span>{t(ui.hero.university)}</span>
          </div>
          <div className="profile-info-item">
            <span className="info-icon" aria-hidden="true">📍</span>
            <span>{t(ui.hero.city)}</span>
          </div>
          <div className="profile-info-item">
            <span className="info-icon" aria-hidden="true">✉️</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </div>

        <div className="social-links">
          {profile.socials.map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="social-button" aria-label={s.name}>
              <img src={s.icon} alt="" />
            </a>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function Hero() {
  const { t } = useLang();

  return (
    <section className="section pattern-grid" id="hero">
      <div className="container hero-grid hero-grid-profile">
        <Reveal className="hero-content">
          <div className="hero-name-block">
            <h1 className="hero-title">
              <span className="hero-intro">{t(ui.hero.intro)}</span>
              <span className="hero-name">{profile.name}</span>
            </h1>
          </div>

          <p className="hero-tagline">{t(ui.hero.tagline)}</p>
          <p className="lead hero-lead">{t(ui.hero.lead)}</p>

          <div className="hero-actions">
            <a href="#projekty" className="btn btn-primary hero-btn-main">
              {t(ui.hero.projectsBtn)}
            </a>
            <a href="#kontakt" className="btn btn-secondary hero-btn-outline">
              {t(ui.hero.contactBtn)}
            </a>
          </div>
        </Reveal>

        <ProfileCard />
      </div>
    </section>
  );
}
