export const APP_VERSION = '0.8.0';
export const APP_CODENAME = 'ÖSYM Sınav & Disiplin Merkezi (TYT 120 • AYT 80 • 15 Branş • Akıllı 15/30/60 dk)';

export interface ReleaseNote {
  version: string;
  title: string;
  highlights: string[];
}

export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: '0.8.0',
    title: 'v0.8.0 — ÖSYM Sınav & Disiplin Merkezi (Gerçek Dağılımlı Denemeler + Hazırlık Termometresi)',
    highlights: [
      'Gerçek ÖSYM soru dağılımı ve geri sayım: Tam TYT (120 soru • 165 dk) ve Tam AYT Sayısal (30 Mat + 10 Geo + 14 Fiz + 13 Kim + 13 Biy = 80 soru • 180 dk) sıfır tekrarla çalışır!',
      '15 Branş Denemesi (Boss Rush), Akıllı Oturum (15 / 30 / 60 dk) ve Mutant Pusu (Zayıf Konu Temizliği) eklendi!',
      'Deneme Sonuç Karnesi artık Ders Bazlı Net (D − Y/4) Tablosu ve kaçırılan sorular için tek tıkla "Konuyu Çalış →" dönüşü sunuyor!',
      'Bugün Merkezi: 15-Ders Sınav Hazırlık Termometresi, düzenlenebilir YKS Sınav Tarihi ve 312 kartlık filtreli 60 sn Tuzak Avcısı (5+ kombo = 2× puan)!',
    ],
  },
  {
    version: '0.7.0',
    title: 'v0.7.0 — AYT Biyoloji (16 Ep / 75) + OMEGA ÖSYM-BOT Finali — 510/510 (%100!)',
    highlights: ['181/181 Epizot, 510/510 ÖSYM Alt Konusu, 12/12 Yoldaş, 5/5 Plot Twist tamamlandı!'],
  },
  {
    version: '0.6.0',
    title: 'v0.6.0 — AYT Fizik (46/46), AYT Kimya (55/55 + Plot Twist 4) & 5 Çapraz-Ders Kaos',
    highlights: ['AYT Fizik, AYT Kimya (2046 Sırrı) ve 5 Çapraz-Ders Sinerji bölümü eklendi.'],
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
