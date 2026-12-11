import { useEffect, useRef, useState } from 'react';

// Element, który płynnie się pojawia, gdy wjedzie w widok (klasy .reveal / .visible / .delay-N ze style.css)
export default function Reveal({ as: Tag = 'div', className = '', delay, children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const classes = ['reveal', delay ? `delay-${delay}` : '', visible ? 'visible' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag ref={ref} className={classes} {...rest}>
      {children}
    </Tag>
  );
}
