export const APP_VERSION = '0.3.0';
export const APP_CODENAME = 'TYT Sayısal %100 (Mat + Geo + Fiz + Kim + Biy) & Plot Twist 1!';

export interface ReleaseNote {
  version: string;
  title: string;
  highlights: string[];
}

export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: '0.3.0',
    title: 'v0.3.0 — TYT Kimya (55/55 + Twist 1), TYT Matematik (45/45) & TYT Geometri (19/19)',
    highlights: [
      'TYT Kimya %100 açıldı (12 ep / 55 alt konu): Baron pH-Sıfır finali ve ⚡ PLOT TWIST 1 — Kantinci Selim Abi masum, asıl sabotajcı Kont Yarın-Başlarım!',
      'TYT Matematik %100 açıldı (16 ep / 45 alt konu): Temel Kavramlardan Problemler, Fonksiyonlar, Polinomlar ve Olasılık & Sıfıra Bölen Korsan’a kadar!',
      'TYT Geometri %100 açıldı (10 ep / 19 alt konu): Açılar, Özel Üçgenler, Benzerlik, Dörtgenler, Çember ve Katı Cisimler & Yamuk Piramit Firavunu!',
      'Toplam 70 oynanabilir epizot, 179/510 ÖSYM alt konusu (%100 TYT Sayısal tam kapsam)!',
    ],
  },
  {
    version: '0.2.0',
    title: 'v0.2.0 — TYT Biyoloji Adası (12 Ep / 36 Konu) & TYT Fizik Adası (10 Ep / 24 Konu)',
    highlights: [
      'TYT Biyoloji (%100) ve TYT Fizik (%100) açıldı — 32 epizot, 60/510 ÖSYM alt konusu.',
    ],
  },
  {
    version: '0.1.0',
    title: 'v0.1.0 — Sprite Sheet Motoru, Aion, 6 Branş Sensei & Bölge 0 Temel İnşa',
    highlights: [
      '10 kalibreli 4×2 şeffaf WebP Sprite Sheet + 12 evrensel mini-oyun motoru + Bölge 0: Temel İnşa (10/10 Ep, 25/25 ön ders)!',
    ],
  },
];
