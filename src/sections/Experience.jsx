import { useEffect, useRef } from 'react';

import { useLang } from '../i18n/LanguageContext.jsx';
import { ui } from '../i18n/ui.js';
import { experience } from '../data/experience.js';
import Reveal from '../components/Reveal.jsx';

export default function Experience() {
  const { t, lang } = useLang();
  const timelineRef = useRef(null);
  const progressRef = useRef(null);

  // linia postępu rośnie razem z przewijaniem
  useEffect(() => {
    const update = () => {
      const timeline = timelineRef.current;
      const progress = progressRef.current;
      if (!timeline || !progress) return;
      const rect = timeline.getBoundingClientRect();
      const start = window.innerHeight * 0.85;
      const end = rect.height + window.innerHeight * 0.2;
      const value = ((start - rect.top) / end) * 100;
      progress.style.height = `${Math.max(0, Math.min(value, 100))}%`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  // karty z uciętym opisem dostają "..." i rozwijają się po najechaniu
  useEffect(() => {
    const check = () => {
      timelineRef.current?.querySelectorAll('.timeline-content').forEach((card) => {
        const p = card.querySelector('p');
        const truncated = Boolean(p) && p.scrollWidth > p.clientWidth;
        card.classList.toggle('is-truncated', truncated);
        card.classList.toggle('can-expand', truncated);
      });
    };
    check();
    document.fonts?.ready.then(check);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [lang]);

  return (
    <section className="hero hero-profile pattern-solid" id="doswiadczenie">
      <div className="container">
        <Reveal className="section-header">
          <h2>{t(ui.experience.title)}</h2>
          <p>{t(ui.experience.subtitle)}</p>
        </Reveal>

        <div className="timeline" ref={timelineRef}>
          <div className="timeline-line">
            <div className="timeline-line-progress" ref={progressRef} />
          </div>

          {experience.map((item, i) => (
            <Reveal
              as="article"
              key={i}
              className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}${item.current ? ' current' : ''}`}
            >
              <div className="timeline-dot" />
              <div className="timeline-content">
                <span className={`timeline-date${item.current ? ' timeline-date-current' : ''}`}>{t(item.date)}</span>
                <h3>{t(item.title)}</h3>
                <p>{t(item.description)}</p>
                <span className="timeline-more" aria-hidden="true">
                  ...
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
