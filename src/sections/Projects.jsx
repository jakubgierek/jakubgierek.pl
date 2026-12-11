import { useCallback, useLayoutEffect, useRef } from 'react';

import { useLang } from '../i18n/LanguageContext.jsx';
import { ui } from '../i18n/ui.js';
import { placeholderProject, projects } from '../data/projects.js';
import Reveal from '../components/Reveal.jsx';

function ProjectCard({ project }) {
  const { t } = useLang();
  const p = project.placeholder ? placeholderProject : project;

  return (
    <article className="project-card">
      <div className="project-image">
        <img src={p.image} alt={`${t(ui.projects.preview)}: ${t(p.title)}`} loading="lazy" />
      </div>

      <div className="project-content">
        <h3>{t(p.title)}</h3>
        <div className="project-tags">
          {p.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <p>{t(p.description)}</p>

        <div className="project-links">
          {p.github ? (
            <a href={p.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          ) : (
            <span className="is-disabled" aria-disabled="true">
              GitHub
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const { t } = useLang();
  const sliderRef = useRef(null);
  const trackRef = useRef(null);
  const indexRef = useRef(0);
  const animating = useRef(false);
  const total = projects.length;

  const measure = useCallback(() => {
    const slider = sliderRef.current;
    const track = trackRef.current;
    const card = track?.querySelector('.project-card');
    if (!slider || !card) return { step: 320, visible: 1 };
    const styles = window.getComputedStyle(track);
    const gap = parseInt(styles.columnGap || styles.gap || '28', 10) || 28;
    const step = card.offsetWidth + gap;
    // ile kart mieści się w całości (n kart zajmuje n*step - gap); +2px na zaokrąglenia szerokości
    const visible = Math.max(1, Math.floor((slider.offsetWidth + gap + 2) / step));
    return { step, visible };
  }, []);

  const apply = useCallback(
    (animated) => {
      const slider = sliderRef.current;
      const track = trackRef.current;
      if (!slider || !track) return;
      slider.style.setProperty('--slider-w', `${slider.offsetWidth}px`);
      const { step } = measure();
      track.style.transition = animated ? 'transform 0.75s cubic-bezier(0.4, 0, 0.2, 1)' : 'none';
      track.style.transform = `translateX(-${indexRef.current * step}px)`;
    },
    [measure],
  );

  const slideTo = (target) => {
    if (animating.current) return;
    const { visible } = measure();
    const maxIndex = Math.max(0, total - visible);
    const next = Math.max(0, Math.min(target, maxIndex));
    if (next === indexRef.current) return;

    animating.current = true;
    indexRef.current = next;
    apply(true);

    const track = trackRef.current;
    const done = (e) => {
      if (e && e.propertyName !== 'transform') return;
      track.removeEventListener('transitionend', done);
      clearTimeout(fallback);
      animating.current = false;
    };
    const fallback = setTimeout(done, 900);
    track.addEventListener('transitionend', done);
  };

  useLayoutEffect(() => {
    apply(false);
    const onResize = () => {
      const { visible } = measure();
      indexRef.current = Math.min(indexRef.current, Math.max(0, total - visible));
      apply(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [apply, measure, total]);

  return (
    <section className="projects-section pattern-solid" id="projekty">
      <div className="container">
        <Reveal className="section-header">
          <h2>{t(ui.projects.title)}</h2>
        </Reveal>

        <Reveal className="projects-shell">
          <button
            type="button"
            className="projects-nav projects-nav-left"
            aria-label={t(ui.projects.prev)}
            onClick={() => slideTo(indexRef.current - 1)}
          >
            &#8249;
          </button>

          <div className="projects-viewport">
            <div className="projects-slider" ref={sliderRef}>
              <div className="projects-track" ref={trackRef}>
                {projects.map((project, i) => (
                  <ProjectCard key={i} project={project} />
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            className="projects-nav projects-nav-right"
            aria-label={t(ui.projects.next)}
            onClick={() => slideTo(indexRef.current + 1)}
          >
            &#8250;
          </button>
        </Reveal>
      </div>
    </section>
  );
}
