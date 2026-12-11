import { useLang } from '../i18n/LanguageContext.jsx';
import { ui } from '../i18n/ui.js';

const LANGUAGES = [
  { code: 'pl', flag: '/assets/lang/pl.png', label: 'PL' },
  { code: 'en', flag: '/assets/lang/en.png', label: 'EN' },
];

export default function LangSwitcher() {
  const { lang, setLang, t } = useLang();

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
