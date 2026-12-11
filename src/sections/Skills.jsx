import { useLang } from '../i18n/LanguageContext.jsx';
import { ui } from '../i18n/ui.js';
import { skillGroups } from '../data/skills.js';
import Reveal from '../components/Reveal.jsx';

export default function Skills() {
  const { t } = useLang();

  return (
    <section className="skills-section pattern-solid" id="umiejetnosci">
      <div className="container">
        <Reveal className="section-header">
          <h2>{t(ui.skills.title)}</h2>
          <p>{t(ui.skills.subtitle)}</p>
        </Reveal>

        {skillGroups.map((group) => (
          <Reveal className="hex-group" key={group.tag}>
            <span className="hex-group-label hex-group-label-open">&lt;{group.tag}&gt;</span>
            <ul className="hex-grid">
              {group.items.map((skill) => (
                <li className="hex-item" data-label={skill.name} key={skill.name}>
                  <div className="hex-inner">
                    <img src={skill.icon} alt={skill.name} className={skill.darkLogo ? 'is-dark-logo' : undefined} />
                  </div>
                </li>
              ))}
            </ul>
            <span className="hex-group-label hex-group-label-close">&lt;/{group.tag}&gt;</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
