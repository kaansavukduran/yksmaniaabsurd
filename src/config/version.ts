export const APP_VERSION = '0.2.0';
export const APP_CODENAME = '12 Mini-Oyun + TYT Biyoloji (%100) & TYT Fizik (%100)';

export interface ReleaseNote {
  version: string;
  title: string;
  highlights: string[];
}

export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: '0.2.0',
    title: 'v0.2.0 — TYT Biyoloji Adası (12 Ep / 36 Konu) & TYT Fizik Adası (10 Ep / 24 Konu)',
    highlights: [
      'TYT Biyoloji Adası %100 açıldı: 12 oynanabilir epizot (Canlıların Ortak Özellikleri → Hücre → Sınıflandırma → Mitoz/Mayoz → Kalıtım/Soyağacı → Ekoloji & Dr. Karbon-Sıfır Finali; 36/36 ÖSYM alt konusu)!',
      'TYT Fizik Adası %100 açıldı: 10 oynanabilir epizot (KISA MUZ → Hareket/Newton → İş-Enerji → Isı/+4°C → Elektrik/Manyetizma → Pascal/Bernoulli → Arşimet → Dalgalar → Optik & Kont Kırılım Finali; 24/24 ÖSYM alt konusu)!',
      'Toplam 32 oynanabilir epizot, 96+ özgün 5 şıklı ÖSYM sorusu ve otomatik 100% ders kapsam doğrulama testleri!',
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
