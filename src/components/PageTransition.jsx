import { createContext, useCallback, useContext, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router';

// Animacja przejścia między podstronami: 7 kolorowych kolumn opada, zmienia się strona, kolumny odjeżdżają w dół.
const STAGGER = 70; // ms między kolumnami
const DROP_DUR = 580; // ms opadania jednej kolumny
const RISE_DUR = 520; // ms odjazdu jednej kolumny
const COLS = 7;
const ENTER_TOTAL = STAGGER * (COLS - 1) + DROP_DUR;
const EXIT_TOTAL = STAGGER * (COLS - 1) + RISE_DUR;

const TransitionContext = createContext(null);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const scrollTopInstant = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

export function PageTransitionProvider({ children }) {
  const overlayRef = useRef(null);
  const busy = useRef(false);
  const initialized = useRef(false);
  const navigate = useNavigate();
  const location = useLocation();

  const getCols = () => Array.from(overlayRef.current?.children ?? []);

  const runExit = useCallback(
    () =>
      new Promise((resolve) => {
        const overlay = overlayRef.current;
        if (!overlay) return resolve();
        getCols().forEach((c) => {
          c.style.animationDuration = `${RISE_DUR}ms`;
        });
        overlay.classList.remove('pt-enter');
        void overlay.offsetWidth; // restart animacji
        overlay.classList.add('pt-exit');
        overlay.style.pointerEvents = 'none';
        setTimeout(() => {
          overlay.classList.remove('pt-exit');
          getCols().forEach((c) => {
            c.style.transform = 'translateY(-100%)';
          });
          resolve();
        }, EXIT_TOTAL + 60);
      }),
    [],
  );

  const runEnter = useCallback(
    () =>
      new Promise((resolve) => {
        const overlay = overlayRef.current;
        if (!overlay) return resolve();
        getCols().forEach((c) => {
          c.style.animationDuration = `${DROP_DUR}ms`;
          c.style.transform = 'translateY(-100%)';
        });
        void overlay.offsetWidth;
        overlay.classList.remove('pt-exit');
        overlay.classList.add('pt-enter');
        overlay.style.pointerEvents = 'all';
        setTimeout(resolve, ENTER_TOTAL + 40);
      }),
    [],
  );

  // Pierwsze wejście na stronę: kolumny zasłaniają ekran i odjeżdżają
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    if (prefersReducedMotion()) return;
    getCols().forEach((c) => {
      c.style.transform = 'translateY(0%)';
    });
    requestAnimationFrame(() => requestAnimationFrame(() => runExit()));
  }, [runExit]);

  const go = useCallback(
    async (to) => {
      if (busy.current) return;
      if (location.pathname === to) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (prefersReducedMotion()) {
        navigate(to);
        scrollTopInstant();
        return;
      }
      busy.current = true;
      await runEnter();
      navigate(to);
      requestAnimationFrame(() =>
        requestAnimationFrame(async () => {
          scrollTopInstant();
          await runExit();
          busy.current = false;
        }),
      );
    },
    [location.pathname, navigate, runEnter, runExit],
  );

  return (
    <TransitionContext.Provider value={go}>
      <div className="pt-overlay" ref={overlayRef} aria-hidden="true">
        {Array.from({ length: COLS }, (_, i) => (
          <div className="pt-col" key={i} />
        ))}
      </div>
      {children}
    </TransitionContext.Provider>
  );
}

export function useTransitionNavigate() {
  return useContext(TransitionContext);
}

// Link do innej podstrony z animacją przejścia (Ctrl/Cmd+klik dalej otwiera w nowej karcie)
export function TransitionLink({ to, onClick, children, ...rest }) {
  const go = useTransitionNavigate();
  const handleClick = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    go(to);
  };
  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
