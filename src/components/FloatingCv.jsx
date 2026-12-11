import { useLang } from '../i18n/LanguageContext.jsx';
import { ui } from '../i18n/ui.js';
import { profile } from '../data/profile.js';
import { useToast } from './Toast.jsx';

// Pływający przycisk "Pobierz CV". Jeśli pliku jeszcze nie ma, pokazuje komunikat zamiast błędu 404.
export default function FloatingCv() {
  const { t } = useLang();
  const showToast = useToast();

  const handleClick = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(profile.cv, { method: 'HEAD' });
      const type = res.headers.get('content-type') || '';
      // przy SPA brakujący plik zwraca index.html (200, text/html) — to też traktujemy jako brak CV
      if (res.ok && !type.includes('text/html')) {
        window.open(profile.cv, '_blank', 'noopener');
        return;
      }
    } catch {
      // brak sieci — pokaż komunikat
    }
    showToast(t(ui.cv.preparing));
  };

  return (
    <a href={profile.cv} className="floating-cv-btn" onClick={handleClick}>
      <span className="cv-btn-icon" aria-hidden="true">⬇</span>
      <span className="cv-btn-text">{t(ui.cv.download)}</span>
    </a>
  );
}
