export const APP_VERSION = '0.1.0';
export const APP_CODENAME = 'Sprite Çekirdek, Aion & Bölge 0 Temel İnşa';

export interface ReleaseNote {
  version: string;
  title: string;
  highlights: string[];
}

export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: '0.1.0',
    title: 'v0.1.0 — Sprite Sheet Motoru, Aion, 6 Branş Sensei & Bölge 0 Temel İnşa',
    highlights: [
      '10 kalibreli 4×2 şeffaf WebP Sprite Sheet (Aion, YKS Çaylağı, 6 Branş Sensei, Başkan Boş-Şık, OMEGA ÖSYM-BOT) + 60 FPS ayak-hizalı SpriteActorEngine!',
      'Katmanlı Paralaks 2D Sahneler (ParallaxStage2D), tıklanabilir gizli Easter Egg tetikleyicileri ve 5 Perdelik Absürd Hikâye açılışı!',
      'Sensei Dojo (sezgi analojisi + canlı interaktif görsel + ÖSYM tuzağı + mikro-kontrol), 60 FPS Hit-Stop Boss Savaşı (Hikâye & YKS Hardcore), 4 Kademeli Çözümlü ÖSYM Arenası ve Karalama Kâğıdı!',
      'Bölge 0: Temel İnşa Dojo’su (10 oynanabilir epizot / 25 TYT ön temel dersi %100) + 510/510 ÖSYM konu kataloğu + 3 tema (Neo-Comic, Koyu, Matrix) + Web Audio müzik & SFX mikseri!',
    ],
  },
];
