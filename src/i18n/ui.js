// Stałe teksty interfejsu (PL / EN). Treści sekcji są w src/data/.

export const ui = {
  nav: {
    about: { pl: 'O mnie', en: 'About' },
    projects: { pl: 'Projekty', en: 'Projects' },
    github: { pl: 'GitHub', en: 'GitHub' },
    certificates: { pl: 'Certyfikaty', en: 'Certificates' },
    skills: { pl: 'Umiejętności', en: 'Skills' },
    experience: { pl: 'Doświadczenie', en: 'Experience' },
    contact: { pl: 'Kontakt', en: 'Contact' },
    openMenu: { pl: 'Otwórz menu', en: 'Open menu' },
    sections: { pl: 'Nawigacja po sekcjach', en: 'Section navigator' },
  },

  hero: {
    intro: { pl: 'Cześć, jestem', en: "Hello, I'm" },
    tagline: { pl: 'Aspirujący Analityk Danych | Inżynier Danych', en: 'Aspiring Data Analyst | Data Engineer' },
    lead: {
      pl: 'Jestem studentem inżynierii komputerowej, rozwijającym się w kierunku analizy danych oraz inżynierii danych.',
      en: 'I am a Computer Engineering student, focusing on data analysis and aspiring to become a data engineer.',
    },
    projectsBtn: { pl: 'Moje projekty', en: 'My projects' },
    contactBtn: { pl: 'Kontakt', en: 'Contact' },
    university: { pl: 'Politechnika Krakowska', en: 'Cracow University of Technology' },
    city: { pl: 'Kraków, Polska', en: 'Cracow, Poland' },
    photoAlt: { pl: 'Zdjęcie profilowe Jakuba Gierka', en: 'Profile photo of Jakub Gierek' },
  },

  projects: {
    title: { pl: 'Projekty', en: 'Projects' },
    prev: { pl: 'Poprzednie projekty', en: 'Previous projects' },
    next: { pl: 'Następne projekty', en: 'Next projects' },
    preview: { pl: 'Podgląd projektu', en: 'Project preview' },
  },

  github: {
    subtitle: {
      pl: 'Aktywność i repozytoria pobierane na żywo z mojego profilu.',
      en: 'Activity and repositories, pulled live from my profile.',
    },
    repos: { pl: 'repozytoria', en: 'repositories' },
    publicRepos: { pl: 'publiczne repozytoria', en: 'public repositories' },
    privateRepos: { pl: 'prywatne repozytoria', en: 'private repositories' },
    privateContributions: { pl: 'w tym w prywatnych repozytoriach:', en: 'of which in private repositories:' },
    followers: { pl: 'obserwujący', en: 'followers' },
    contributionsShort: { pl: 'kontrybucje', en: 'contributions' },
    viewProfile: { pl: 'Zobacz profil', en: 'View profile' },
    contributions: { pl: 'Kontrybucje', en: 'Contributions' },
    lastYear: { pl: 'w ostatnim roku', en: 'in the last year' },
    less: { pl: 'mniej', en: 'less' },
    more: { pl: 'więcej', en: 'more' },
    languages: { pl: 'Języki w repozytoriach', en: 'Languages across repositories' },
    basisBytes: { pl: 'według ilości kodu', en: 'by code size' },
    basisRepos: { pl: 'według liczby repozytoriów', en: 'by number of repositories' },
    other: { pl: 'Inne', en: 'Other' },
    pinned: { pl: 'Przypięte repozytoria', en: 'Pinned repositories' },
    recent: { pl: 'Ostatnio rozwijane', en: 'Recently active' },
    noDescription: { pl: 'Brak opisu.', en: 'No description.' },
    updated: { pl: 'aktualizacja', en: 'updated' },
    stars: { pl: 'gwiazdki', en: 'stars' },
    error: {
      pl: 'Nie udało się teraz pobrać danych z GitHuba.',
      en: "Couldn't load GitHub data right now.",
    },
    errorLink: { pl: 'Zobacz profil bezpośrednio', en: 'Open the profile directly' },
    note: { pl: 'Dane z GitHub API, odświeżane co godzinę.', en: 'Data from the GitHub API, refreshed hourly.' },
    calendarAria: { pl: 'Kalendarz kontrybucji z ostatniego roku', en: 'Contribution calendar for the last year' },
    dayTitle: { pl: 'kontrybucji', en: 'contributions' },
  },

  certificates: {
    title: { pl: 'Certyfikaty i kursy', en: 'Certificates and Courses' },
    subtitle: {
      pl: 'Ukończone kursy, certyfikaty, egzaminy oraz osiągnięcia edukacyjne.',
      en: 'Completed courses, certificates, exams, and educational achievements.',
    },
    download: { pl: 'Pobierz PDF', en: 'Download PDF' },
    noFile: { pl: 'Brak pliku', en: 'No file' },
  },

  skills: {
    title: { pl: 'Umiejętności', en: 'Skills' },
    subtitle: {
      pl: 'Zestaw technologii, narzędzi i języków programowania, które wykorzystuję w projektach.',
      en: 'A set of technologies, tools, and programming languages I use in my projects.',
    },
  },

  experience: {
    title: { pl: 'Doświadczenie', en: 'Experience' },
    subtitle: { pl: 'Ścieżka zawodowa i edukacyjna.', en: 'Career and educational path.' },
  },

  contactCta: {
    heading: { pl: 'Porozmawiajmy', en: "Let's Talk" },
    sub: {
      pl: 'Masz pytanie, propozycję współpracy lub chcesz porozmawiać o projekcie? Chętnie Cię wysłucham.',
      en: "Got a question, a collaboration idea, or just want to talk about a project? I'd love to hear from you.",
    },
    button: { pl: 'Skontaktuj się', en: 'Get in touch' },
  },

  cv: {
    download: { pl: 'Pobierz CV', en: 'Download CV' },
    preparing: { pl: 'CV jest obecnie w przygotowaniu.', en: 'My CV is being prepared.' },
  },

  contact: {
    pageTitle: { pl: 'Kontakt | Jakub Gierek', en: 'Contact | Jakub Gierek' },
    title: { pl: 'Porozmawiajmy', en: 'Get in touch' },
    intro: {
      pl: 'Wypełnij formularz lub skorzystaj z danych kontaktowych obok — odpowiem tak szybko, jak to możliwe.',
      en: 'Fill out the form or use the contact details on the side — I’ll reply as soon as possible.',
    },
    name: { pl: 'Imię', en: 'Name' },
    namePlaceholder: { pl: 'Twoje imię', en: 'Your name' },
    email: { pl: 'Email', en: 'Email' },
    emailPlaceholder: { pl: 'twoj@email.com', en: 'your@email.com' },
    subject: { pl: 'Temat / Firma (opcjonalnie)', en: 'Subject / Company (optional)' },
    subjectPlaceholder: { pl: 'Temat wiadomości', en: 'Message subject' },
    message: { pl: 'Wiadomość', en: 'Message' },
    messagePlaceholder: { pl: 'Napisz wiadomość...', en: 'Write your message...' },
    send: { pl: 'Wyślij e-mail', en: 'Send email' },
    status: {
      loading: { pl: 'Wysyłanie wiadomości...', en: 'Sending message...' },
      success: { pl: 'Wiadomość została wysłana.', en: 'Your message has been sent.' },
      error: {
        pl: 'Nie udało się wysłać wiadomości. Spróbuj ponownie albo użyj adresu e-mail obok.',
        en: 'Message could not be sent. Please try again or use the email address shown on the side.',
      },
    },
    directTitle: { pl: 'Wolisz napisać bezpośrednio?', en: 'Prefer direct email?' },
    directText: {
      pl: 'Kliknij odnośnik poniżej, aby otworzyć pocztę albo skopiuj adres e-mail.',
      en: 'Click the link below to open your mail app or copy the email address.',
    },
    copy: { pl: 'Kopiuj adres e-mail', en: 'Copy email address' },
    openMail: { pl: 'Otwórz w programie pocztowym', en: 'Open in mail client' },
    findMe: { pl: 'Znajdziesz mnie też tutaj', en: 'Also find me on' },
  },

  lang: {
    pl: { pl: 'Polski', en: 'Polish' },
    en: { pl: 'Angielski', en: 'English' },
  },
};
