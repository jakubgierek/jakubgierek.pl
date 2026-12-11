// Podstawowe dane — zmieniasz tutaj, a zmiana pojawia się w całej stronie.

export const profile = {
  name: 'Jakub Gierek',
  email: 'contact@jakubgierek.pl',
  photo: '/assets/profile.png',
  cv: '/assets/cv/cv.pdf',

  // Klucz formularza kontaktowego z web3forms.com (jest publiczny z założenia — to nie hasło)
  contactFormKey: '5e5b0e5a-2d5e-44b3-a6e1-87690a49e3c7',
  contactFormSubject: 'Nowa wiadomość - jakubgierek.pl',

  // showOnContact: czy link pokazuje się też na podstronie Kontakt
  socials: [
    { name: 'GitHub', url: 'https://github.com/jakubgierek', icon: '/assets/social/github.png', showOnContact: true },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/jakub-gierek-9452a5255/', icon: '/assets/social/linkedin.png', showOnContact: true },
    { name: 'Facebook', url: 'https://www.facebook.com/jakub.gierek.sh', icon: '/assets/social/facebook.png' },
    { name: 'Instagram', url: 'https://www.instagram.com/jakubgierek/', icon: '/assets/social/instagram.png' },
  ],
};
