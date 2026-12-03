export const APP_VERSION = '0.6.0';
export const APP_CODENAME = 'AYT Fizik (46/46) + AYT Kimya (55/55 + Twist 4) + 5 Çapraz-Ders Kaos!';

export interface ReleaseNote {
  version: string;
  title: string;
  highlights: string[];
}

export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: '0.6.0',
    title: 'v0.6.0 — AYT Fizik (14/46), AYT Kimya (14/55 + Plot Twist 4) & 5 Çapraz-Ders Kaos!',
    highlights: [
      'AYT Fizik Kuantum & Yörünge Gözlemevi %100 açıldı (14 ep / 46 alt konu): Vektörler, Atışlar, Momentum, Elektrik-Manyetizma, BHH, Dalga Mekaniği, Modern Fizik & Baron Entropi!',
      'AYT Kimya Laboratuvarı %100 açıldı (14 ep / 55 alt konu): Modern Atom, Gazlar, Çözeltiler, Enerji-Hız-Denge, Asit-Baz-Kçç, Elektrokimya, Organik Kimya & Dr. Organik-Zincir!',
      '⚡ PLOT TWIST 4 — 2046 SIRRI: 6 Branş Sensei 2046 yılından zaman yolcusu olarak geldi ve Absürd Akademi’nin asıl kurucusu gelecekteki SENSİN!',
      '5 Çapraz-Ders Kaos Sinerji bölümü açıldı (Fiz×Mat, Kim×Mat, Biy×Kim, Coğ×Geo, Trk×Fel + Hiper-Sinerji Golemi)!',
      'Toplam 165/181 oynanabilir epizot ve 435/510 ÖSYM alt konusu (%85,3) canlıda!',
    ],
  },
  {
    version: '0.5.0',
    title: 'v0.5.0 — AYT Matematik (17/17) & AYT Geometri (4/4 + Plot Twist 3)',
    highlights: ['AYT Matematik Gökdeleni ve Analitik Boyut Odası %100 açıldı.'],
  },
  {
    version: '0.4.0',
    title: 'v0.4.0 — TYT %100 Tamamlandı (313/313 Alt Konu & Plot Twist 2!)',
    highlights: ['Tüm 10 TYT dersi %100 açıldı ve Başkan Boş-Şık mağlup edildi.'],
  },
  {
    version: '0.3.0',
    title: 'v0.3.0 — TYT Sayısal %100 & Plot Twist 1',
    highlights: ['TYT Kimya, Matematik ve Geometri %100 açıldı.'],
  },
  {
    version: '0.2.0',
    title: 'v0.2.0 — TYT Biyoloji (36/36) & TYT Fizik (24/24)',
    highlights: ['TYT Biyoloji ve TYT Fizik %100 açıldı.'],
  },
  {
    version: '0.1.0',
    title: 'v0.1.0 — Sprite Sheet Motoru, Aion, 6 Branş Sensei & Bölge 0 Temel İnşa',
    highlights: ['10 kalibreli 4×2 Sprite Sheet + 12 mini-oyun motoru + 10 Temel İnşa epizodu!'],
  },
];
