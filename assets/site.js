/* Moonwhisk Vale 사이트 설정. kit.js보다 먼저 불러옴 */
window.SITE = {
  id: 'moonwhisk-vale',
  name: 'Moonwhisk Vale',
  defaultLang: 'en',
  langs: [['en', 'English'], ['ko', '한국어']],
  logo: { light: 'assets/img/icon-64.webp' },
  nav: [
    { k: 'support', href: 'support.html', label: { en: 'Support', ko: '지원' } },
    { k: 'privacy', href: 'privacy.html', label: { en: 'Privacy', ko: '개인정보 처리방침' } }
  ],
  cta: { href: 'https://apps.apple.com/us/app/moonwhisk-vale/id6767978392', label: { en: 'App Store', ko: 'App Store' } },
  titles: {
    home: { en: 'Moonwhisk Vale', ko: 'Moonwhisk Vale' },
    support: { en: 'Moonwhisk Vale Support', ko: 'Moonwhisk Vale 지원' },
    privacy: { en: 'Moonwhisk Vale Privacy Policy', ko: 'Moonwhisk Vale 개인정보 처리방침' }
  },
  descriptions: {
    home: { en: 'Defend the coast from air raids with a mana-crystal battery in this iPhone action defense game.', ko: '마나 수정 포대로 해안의 공습을 막는 iPhone 액션 방어 게임입니다.' },
    support: { en: 'Help, contact and troubleshooting for Moonwhisk Vale.', ko: 'Moonwhisk Vale 문의와 문제 해결 안내입니다.' },
    privacy: { en: 'Privacy policy for Moonwhisk Vale.', ko: 'Moonwhisk Vale 개인정보 처리방침입니다.' }
  },
  foot: {
    links: [
      { href: 'index.html', label: { en: 'Home', ko: '홈' } },
      { href: 'support.html', label: { en: 'Support', ko: '지원' } },
      { href: 'privacy.html', label: { en: 'Privacy Policy', ko: '개인정보 처리방침' } },
      { href: 'mailto:shteosis@gmail.com', label: { en: 'Contact', ko: '문의' } }
    ],
    notes: [{
      en: 'Apple, the Apple logo, iPhone, App Store and Game Center are trademarks of Apple Inc. Google AdMob is a trademark of Google LLC.',
      ko: 'Apple, Apple 로고, iPhone, App Store, Game Center는 Apple Inc.의 상표입니다. Google AdMob은 Google LLC의 상표입니다.'
    }],
    copy: '© 2026 Facta-Leopard'
  }
};
/* 예전 주소의 #ko / #en (예: privacy.html#ko)으로 들어오면 그 언어로 보여 줌 */
(() => {
  try {
    const h = (location.hash || '').slice(1);
    if (h === 'ko' || h === 'en') localStorage.setItem('lg-lang-moonwhisk-vale', h);
  } catch (e) {}
})();
