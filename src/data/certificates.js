// Karty w sekcji "Certyfikaty i kursy".
// preview + pdf: miniatura z przyciskiem "Pobierz PDF"; bez nich karta ma wyszarzony przycisk "Brak pliku".
// muted: przerywana ramka (np. coś w trakcie albo zapowiedź).

export const certificates = [
  {
    type: { pl: 'Certyfikat zawodowy', en: 'Professional Certificate' },
    date: '04.2026',
    title: 'Google Data Analyst Professional Certificate',
    preview: '/assets/certyfikaty/DataAnalyst.png',
    pdf: '/assets/certyfikaty/DataAnalyst.pdf',
    filename: 'Google_Data_Analyst_Certificate.pdf',
    description: {
      pl: 'Certyfikat potwierdzający wiedzę z analizy danych — od zbierania i czyszczenia, przez analizę i wizualizację, po prezentację wyników.',
      en: 'Certificate confirming data analysis skills — from collection and cleaning, through analysis and visualization, to presenting results.',
    },
  },
  {
    type: { pl: 'Certyfikat', en: 'Certificate' },
    date: '01.2026',
    title: 'Red Hat System Administration',
    preview: '/assets/certyfikaty/redhat-administration.png',
    pdf: '/assets/certyfikaty/redhat-administration.pdf',
    filename: 'RedHat_Administration_Certificate.pdf',
    description: {
      pl: 'Kurs administracji Linuxem (Red Hat) — terminal, zarządzanie użytkownikami, procesami oraz konfiguracja systemu i usług.',
      en: 'Linux administration course (Red Hat) — terminal basics, user and process management, system and service configuration.',
    },
  },
  {
    type: { pl: 'Certyfikat', en: 'Certificate' },
    date: '02.2021',
    title: 'Cisco Networking Academy: IT Essentials',
    preview: '/assets/certyfikaty/it-essentials.png',
    pdf: '/assets/certyfikaty/it-essentials.pdf',
    filename: 'Cisco_IT_Essentials_Certificate.pdf',
    description: {
      pl: 'Certyfikat z podstaw sprzętu, oprogramowania i sieci — budowa komputera, konfiguracja systemów i infrastruktura IT.',
      en: 'Certificate in hardware, software and networking basics — computer architecture, system configuration, and IT infrastructure.',
    },
  },
  {
    type: { pl: 'Certyfikat', en: 'Certificate' },
    date: '20.09.2026',
    title: 'Udemy: Beginning C++ Programming - From Beginner to Beyond',
    preview: '/assets/certyfikaty/udemy-cpp.png',
    pdf: '/assets/certyfikaty/udemy-cpp.pdf',
    filename: 'C++_Programming_Academy_Certificate.pdf',
    muted: true,
    description: {
      pl: 'Certyfikat z podstaw oraz zaawansowanych zagadnień programowania w języku C++ — struktury danych, programowanie obiektowe i zarządzanie pamięcią.',
      en: 'Certificate in basic and advanced C++ programming — data structures, object-oriented programming, and memory management.',
    },
  },
  {
    type: { pl: 'Egzamin zawodowy', en: 'Professional Exam' },
    date: '06.2023',
    title: 'INF.02 — 98%',
    delay: 1,
    description: {
      pl: 'Administracja i eksploatacja systemów komputerowych, urządzeń peryferyjnych oraz lokalnych sieci komputerowych.',
      en: 'Administration and operation of computer systems, peripheral devices, and local computer networks.',
    },
  },
  {
    type: { pl: 'Egzamin zawodowy', en: 'Professional Exam' },
    date: '02.2024',
    title: 'INF.03 — 96%',
    delay: 2,
    description: {
      pl: 'Tworzenie i administrowanie stronami oraz aplikacjami internetowymi, a także bazami danych.',
      en: 'Creating and administering websites, web applications, and databases.',
    },
  },
  {
    type: { pl: 'W przygotowaniu', en: 'In preparation' },
    date: '...',
    title: { pl: 'Kolejne certyfikaty', en: 'More certificates' },
    muted: true,
    description: { pl: 'Ciągle się rozwijam.', en: 'I am constantly developing my skills.' },
  },
];
