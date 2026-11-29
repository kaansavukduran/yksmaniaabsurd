export const APP_VERSION = '0.4.0';
export const APP_CODENAME = 'TYT %100 (313/313 Alt Konu) & Plot Twist 2 — Başkan Boş-Şık Finali!';

export interface ReleaseNote {
  version: string;
  title: string;
  highlights: string[];
}

export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: '0.4.0',
    title: 'v0.4.0 — TYT %100 Tamamlandı (Türkçe, Tarih, Coğrafya, Felsefe, Din + Plot Twist 2!)',
    highlights: [
      'TYT Türkçe (12 ep / 33 konu), TYT Tarih (10 ep / 24 konu + Ferman Kuryesi), TYT Coğrafya (10 ep / 40 konu), TYT Felsefe (6 ep / 17 konu + Sokrat’ın Baykuşu) ve TYT Din Kültürü (6 ep / 20 konu) %100 açıldı!',
      '⚡ PLOT TWIST 2 & Sezon 1 Finali: Başkan Boş-Şık mağlup edildi, maskesi düşünce sınav kaygısının hologramı ortaya çıktı — AYT Sayısal Gökdeleni’nin kapısı açıldı!',
      'Tüm 10 TYT dersinde 313/313 ÖSYM alt konusu (%100 TYT kapsamı) + 114 oynanabilir epizot canlıda!',
    ],
  },
  {
    version: '0.3.0',
    title: 'v0.3.0 — TYT Kimya (55/55 + Twist 1), TYT Matematik (45/45) & TYT Geometri (19/19)',
    highlights: [
      'TYT Sayısal dersleri %100 açıldı (70 epizot, 179/510 ÖSYM alt konusu) ve Plot Twist 1 eklendi.',
    ],
  },
  {
    version: '0.2.0',
    title: 'v0.2.0 — TYT Biyoloji (12 Ep / 36) & TYT Fizik (10 Ep / 24)',
    highlights: ['TYT Biyoloji (%100) ve TYT Fizik (%100) açıldı.'],
  },
  {
    version: '0.1.0',
    title: 'v0.1.0 — Sprite Sheet Motoru, Aion, 6 Branş Sensei & Bölge 0 Temel İnşa',
    highlights: ['10 kalibreli 4×2 Sprite Sheet + 12 mini-oyun motoru + 10 Temel İnşa epizodu!'],
  },
];
