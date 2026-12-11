import { useCallback, useLayoutEffect, useRef, useState } from 'react';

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

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Slider na zwykłym przewijaniu poziomym: palcem na telefonie, strzałkami lub touchpadem na komputerze
export default function Projects() {
  const { t } = useLang();
  const sliderRef = useRef(null);
  const [edges, setEdges] = useState({ atStart: true, atEnd: false });

  const updateEdges = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    const max = slider.scrollWidth - slider.clientWidth;
    setEdges({ atStart: slider.scrollLeft <= 2, atEnd: slider.scrollLeft >= max - 2 });
  }, []);

  useLayoutEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return undefined;
    // szerokość kart liczona jest w CSS od --slider-w
    const syncWidth = () => {
      slider.style.setProperty('--slider-w', `${slider.clientWidth}px`);
      updateEdges();
    };
    syncWidth();
    const observer = new ResizeObserver(syncWidth);
    observer.observe(slider);
    slider.addEventListener('scroll', updateEdges, { passive: true });
    return () => {
      observer.disconnect();
      slider.removeEventListener('scroll', updateEdges);
    };
  }, [updateEdges]);

  const scrollByCard = (direction) => {
    const slider = sliderRef.current;
    const card = slider?.querySelector('.project-card');
    if (!slider || !card) return;
    const track = slider.firstElementChild;
    const gap = parseInt(window.getComputedStyle(track).columnGap || '28', 10) || 28;
    slider.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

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
            disabled={edges.atStart}
            onClick={() => scrollByCard(-1)}
          >
            &#8249;
          </button>

          <div className="projects-viewport">
            <div className="projects-slider" ref={sliderRef}>
              <div className="projects-track">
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
            disabled={edges.atEnd}
            onClick={() => scrollByCard(1)}
          >
            &#8250;
          </button>
        </Reveal>
      </div>
    </section>
  );
}
