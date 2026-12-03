export const APP_VERSION = '0.9.0';
export const APP_CODENAME = 'Büyük Kodeks (PDF Cep Özeti), 36 SVG Kupa, 12 Yoldaş & 17 Easter Egg Galerisi!';

export interface ReleaseNote {
  version: string;
  title: string;
  highlights: string[];
}

export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: '0.9.0',
    title: 'v0.9.0 — Büyük Kodeks (359 Tuzak & Yazdırılabilir Cep Özeti), 36 SVG Kupa & 17 Easter Egg',
    highlights: [
      'Büyük Kodeks: 17 dünya ders filtresi, 359 ÖSYM Tuzağı, Kavram/Formül Sözlüğü, tam 510 konu kataloğu ve tek tıkla Yazdır / PDF Cep Özeti (@media print)!',
      '36 Metalik SVG Kupa Vitrini (Bronz, Gümüş, Altın, Platin kurdeleli vektör madalyonlar)!',
      'Tam 12/12 Yol Arkadaşı ve Aktif Boss Güçleri vitrini + 17/17 Gizli Branş Easter Egg Koleksiyon Galerisi!',
      '360px mobil ekran uyumu, klavye :focus-visible erişilebilirlik halkaları ve çevrimdışı PWA cilası!',
    ],
  },
  {
    version: '0.8.0',
    title: 'v0.8.0 — ÖSYM Sınav & Disiplin Merkezi (TYT 120 / AYT 80, 15 Branş, Termometre)',
    highlights: ['Gerçek ÖSYM dağılımı, ders bazlı net tablosu, 15/30/60 dk Akıllı Oturum ve 312 kartlık Tuzak Avcısı!'],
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
