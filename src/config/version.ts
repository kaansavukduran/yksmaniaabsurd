export const APP_VERSION = '0.5.0';
export const APP_CODENAME = 'AYT Matematik (17/17) + AYT Geometri (4/4) & Plot Twist 3!';

export interface ReleaseNote {
  version: string;
  title: string;
  highlights: string[];
}

export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: '0.5.0',
    title: 'v0.5.0 — AYT Matematik (14 Ep / 17 Konu) & AYT Geometri (4 Ep / 4 Konu + Plot Twist 3!)',
    highlights: [
      'AYT Matematik Gökdeleni %100 açıldı (14 ep / 17 alt konu): Polinomlar, Karmaşık Sayılar, Parabol, Trigonometri I-II, Logaritma, Diziler, Limit, Türev I-II, İntegral & Riemann + Sonsuzluk Limiti Lordu!',
      'AYT Geometri Analitik Odası %100 açıldı (4 ep / 4 alt konu): Doğrunun Analitiği, Öteleme/Dönme, Yansıma/Simetri & Çemberin Analitiği + Ayna-Simetri Mimarisi!',
      '⚡ PLOT TWIST 3: Analitik ayna kırılınca AION’un gizli Zayıf Konu Arşivi sızdı — Sendika OMEGA’yı beslemek için Çapraz-Ders Kaosu’nu tetikledi!',
      'Toplam 132 oynanabilir epizot, 334/510 ÖSYM alt konusu canlıda!',
    ],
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
