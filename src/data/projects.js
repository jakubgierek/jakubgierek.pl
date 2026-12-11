// Karty w sliderze "Projekty". Nowy projekt = nowy obiekt na liście.
// placeholder: true pokazuje kartę "W toku..." z wyszarzonym przyciskiem.

export const projects = [
  {
    title: { pl: 'E-Dziennik Java', en: 'Virtual-Gradebook Java' },
    image: '/assets/projects/projekt1.png',
    tags: ['Java', 'JavaScript', 'SQL'],
    description: {
      pl: 'Projekt klient-serwer działający w sieci lokalnej, oparty na bazie danych. Umożliwia komunikację oraz zarządzanie uczniami i nauczycielami, w tym dodawanie i wyświetlanie ocen.',
      en: 'A client-server project running on a local network and based on a database. It enables communication and management of students and teachers, including adding and displaying grades.',
    },
    github: 'https://github.com/jakubgierek/Virtual-Gradebook',
  },
  {
    title: 'jakubgierek.pl',
    image: '/assets/projects/projekt3.png',
    tags: ['React', 'Cloudflare Workers', 'GitHub API'],
    description: {
      pl: 'Responsywna aplikacja webowa z nowoczesnym interfejsem, zaprojektowana z naciskiem na estetykę, przejrzystość i wygodę użytkowania. Zbudowana w React, z sekcją GitHub pobieraną na żywo przez API.',
      en: 'A responsive web application with a modern interface, designed with a strong focus on aesthetics, clarity, and user convenience. Built with React, with a GitHub section fetched live through an API.',
    },
    github: 'https://github.com/jakubgierek/jakubgierek.pl',
  },
  { placeholder: true },
  { placeholder: true },
  { placeholder: true },
];

export const placeholderProject = {
  title: { pl: 'W toku...', en: 'In progress...' },
  image: '/assets/projects/loading.png',
  tags: ['...'],
  description: { pl: 'Wkrótce...', en: 'Coming soon...' },
};
