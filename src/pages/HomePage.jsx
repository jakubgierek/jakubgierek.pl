import { useEffect } from 'react';
import { useLocation } from 'react-router';

import { ui } from '../i18n/ui.js';
import { useActiveSection } from '../hooks/useActiveSection.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import Topbar from '../components/Topbar.jsx';
import SideNav from '../components/SideNav.jsx';
import FloatingCv from '../components/FloatingCv.jsx';
import Footer from '../components/Footer.jsx';
import Hero from '../sections/Hero.jsx';
import Projects from '../sections/Projects.jsx';
import GitHub from '../sections/GitHub.jsx';
import Certificates from '../sections/Certificates.jsx';
import Skills from '../sections/Skills.jsx';
import Experience from '../sections/Experience.jsx';
import ContactCta from '../sections/ContactCta.jsx';

// Kolejność sekcji: menu u góry i kropki z boku biorą ją stąd
const SECTIONS = [
  { id: 'hero', label: ui.nav.about, inMenu: true },
  { id: 'projekty', label: ui.nav.projects, inMenu: true },
  { id: 'github', label: ui.nav.github, inMenu: true },
  { id: 'certyfikaty', label: ui.nav.certificates, inMenu: true },
  { id: 'umiejetnosci', label: ui.nav.skills, inMenu: true },
  { id: 'doswiadczenie', label: ui.nav.experience, inMenu: true },
  { id: 'kontakt', label: ui.nav.contact },
];

const MENU_LINKS = [
  ...SECTIONS.filter((s) => s.inMenu).map((s) => ({ section: s.id, label: s.label })),
  { to: '/kontakt', label: ui.nav.contact },
];

export default function HomePage() {
  const active = useActiveSection(SECTIONS.map((s) => s.id));
  const { hash } = useLocation();
  useDocumentTitle('Jakub Gierek | Portfolio');

  // wejście z linku typu jakubgierek.pl/#projekty
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) setTimeout(() => el.scrollIntoView(), 50);
  }, [hash]);

  return (
    <>
      <Topbar links={MENU_LINKS} active={active} />
      <main>
        <Hero />
        <Projects />
        <GitHub />
        <Certificates />
        <Skills />
        <Experience />
        <ContactCta />
      </main>
      <Footer />
      <FloatingCv />
      <SideNav sections={SECTIONS} active={active} />
    </>
  );
}
