import { useLang } from '../i18n/LanguageContext.jsx';
import { ui } from '../i18n/ui.js';

const LANGUAGES = [
  { code: 'pl', flag: '/assets/lang/pl.png', label: 'PL' },
  { code: 'en', flag: '/assets/lang/en.png', label: 'EN' },
];

// variant="float"  — pływające przyciski w lewym dolnym rogu (komputer)
// variant="inline" — mały przełącznik w górnym pasku (telefon)
export default function LangSwitcher({ variant = 'float' }) {
  const { lang, setLang, t } = useLang();

  if (variant === 'inline') {
    return (
      <div className="lang-inline" role="group" aria-label="Język / Language">
        {LANGUAGES.map((l) => (
          <button
            key={l.code}
            type="button"
            className={`lang-inline-btn${lang === l.code ? ' active' : ''}`}
            aria-label={t(ui.lang[l.code])}
            aria-pressed={lang === l.code}
            onClick={() => setLang(l.code)}
          >
            {l.label}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="lang-float">
      {LANGUAGES.map((l) => (
        <button
          key={l.code}
          type="button"
          className={`lang-float-btn${lang === l.code ? ' active' : ''}`}
          aria-label={t(ui.lang[l.code])}
          aria-pressed={lang === l.code}
          onClick={() => setLang(l.code)}
        >
          <img src={l.flag} alt="" className="lang-flag" />
          <span>{l.label}</span>
        </button>
      ))}
    </div>
  );
}
