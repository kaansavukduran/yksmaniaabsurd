import type { SubjectId } from '../types/game';

export interface OsymTopicEntry {
  id: string;
  exam: 'TYT' | 'AYT';
  subjectId: SubjectId;
  subjectLabel: string;
  title: string;
  order: number;
}

export interface FoundationTopicEntry {
  id: string;
  subjectId: SubjectId;
  title: string;
}

export const OSYM_TOPICS: OsymTopicEntry[] = [
  {
    "id": "detail-139",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Simyadan kimyaya",
    "order": 1
  },
  {
    "id": "detail-140",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Kimya disiplinleri",
    "order": 2
  },
  {
    "id": "detail-141",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Kimyanın sembolik dili",
    "order": 3
  },
  {
    "id": "detail-142",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Kimyada iş sağlığı ve güvenliği",
    "order": 4
  },
  {
    "id": "detail-143",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Atom modelleri",
    "order": 5
  },
  {
    "id": "detail-194",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Temel Kavramlar",
    "order": 6
  },
  {
    "id": "detail-195",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Tek Çift Pozitif Negatif Sayılar",
    "order": 7
  },
  {
    "id": "detail-196",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Ardışık Sayılar",
    "order": 8
  },
  {
    "id": "detail-197",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Asal Sayılar",
    "order": 9
  },
  {
    "id": "detail-198",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Faktöriyel Kavramı",
    "order": 10
  },
  {
    "id": "detail-1",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Canlıların Karakteristik Özellikleri",
    "order": 11
  },
  {
    "id": "detail-2",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Bilimsel Yöntem ve Çalışma Basamakları",
    "order": 12
  },
  {
    "id": "detail-3",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Mineraller",
    "order": 13
  },
  {
    "id": "detail-199",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Sayı Basamakları",
    "order": 14
  },
  {
    "id": "detail-226",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "Tarih ve Zaman",
    "order": 15
  },
  {
    "id": "detail-227",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "İnsanlığın İlk Dönemleri",
    "order": 16
  },
  {
    "id": "detail-114",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Fizik Bilimine Giriş",
    "order": 17
  },
  {
    "id": "detail-115",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Madde bilgisi",
    "order": 18
  },
  {
    "id": "detail-116",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Doğrusal hareket",
    "order": 19
  },
  {
    "id": "detail-228",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "Orta Çağda Dünya",
    "order": 20
  },
  {
    "id": "detail-229",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "İlk ve Orta Çağlarda Türk Dünyası",
    "order": 21
  },
  {
    "id": "detail-4",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Su, Asit-Baz ve Tuz",
    "order": 22
  },
  {
    "id": "detail-5",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Karbohidratlar",
    "order": 23
  },
  {
    "id": "detail-6",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Lipitler - Yağlar",
    "order": 24
  },
  {
    "id": "detail-230",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "İslam Medeniyetinin Doğuşu",
    "order": 25
  },
  {
    "id": "detail-231",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "Türklerin İslamiyeti Kabulü",
    "order": 26
  },
  {
    "id": "detail-7",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Proteinler",
    "order": 27
  },
  {
    "id": "detail-144",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Atomun temel tanecikleri",
    "order": 28
  },
  {
    "id": "detail-145",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Atom türleri izotop izoton izobar izoelektronik",
    "order": 29
  },
  {
    "id": "detail-146",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Periyodik cetvel genel özellikler",
    "order": 30
  },
  {
    "id": "detail-117",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Newton hareket yasaları",
    "order": 31
  },
  {
    "id": "detail-118",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Enerji ve hareket",
    "order": 32
  },
  {
    "id": "detail-200",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Bölme Bölünebilme Kuralları",
    "order": 33
  },
  {
    "id": "detail-201",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Ebob Ekok",
    "order": 34
  },
  {
    "id": "detail-202",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Rasyonel Sayılar",
    "order": 35
  },
  {
    "id": "detail-250",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Ses bilgisi",
    "order": 36
  },
  {
    "id": "detail-251",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Sözcükte yapı",
    "order": 37
  },
  {
    "id": "detail-8",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Enzimler",
    "order": 38
  },
  {
    "id": "detail-9",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Vitaminler",
    "order": 39
  },
  {
    "id": "detail-203",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Birinci Dereceden Denklemler",
    "order": 40
  },
  {
    "id": "detail-204",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Basit Eşitsizlikler",
    "order": 41
  },
  {
    "id": "detail-232",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "Yerleşme ve Devletleşme Sürecinde Selçuklu",
    "order": 42
  },
  {
    "id": "detail-147",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Katman elektron dizilimi",
    "order": 43
  },
  {
    "id": "detail-233",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "Beylikten Devlete Osmanlı Siyaseti",
    "order": 44
  },
  {
    "id": "detail-234",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "Devletleşme Sürecinde Savaşçılar ve Askerler",
    "order": 45
  },
  {
    "id": "detail-148",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Elementlerin sınıflandırılması",
    "order": 46
  },
  {
    "id": "detail-149",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Atom çapı karşılaştırma",
    "order": 47
  },
  {
    "id": "detail-150",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "İyonlaşma enerjisi",
    "order": 48
  },
  {
    "id": "detail-151",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Elektron ilgisi / elektronegatiflik / metalik ametalik özellik",
    "order": 49
  },
  {
    "id": "detail-235",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "Beylikten Devlete Osmanlı Medeniyeti",
    "order": 50
  },
  {
    "id": "detail-236",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "Dünya Gücü Osmanlı",
    "order": 51
  },
  {
    "id": "detail-152",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Kimyasal türler / lewis yapısı",
    "order": 52
  },
  {
    "id": "detail-119",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Isı ve sıcaklık",
    "order": 53
  },
  {
    "id": "detail-10",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Nükleik Asitler DNA ve RNA",
    "order": 54
  },
  {
    "id": "detail-283",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "ATP ve Metabolizma",
    "order": 55
  },
  {
    "id": "detail-11",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Hücre Organelleri",
    "order": 56
  },
  {
    "id": "detail-153",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Güçlü etkileşimler / iyonik bağ",
    "order": 57
  },
  {
    "id": "detail-154",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "İyonik bileşiklerin sistematik adlandırılması",
    "order": 58
  },
  {
    "id": "detail-155",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Kovalent bağ / polar apolar bağ",
    "order": 59
  },
  {
    "id": "detail-156",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Moleküllerde polarlık apolarlık",
    "order": 60
  },
  {
    "id": "detail-120",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Genleşme",
    "order": 61
  },
  {
    "id": "detail-121",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Isı ve Sıcaklık: Hâl Değişimi",
    "order": 62
  },
  {
    "id": "detail-205",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Mutlak Değer",
    "order": 63
  },
  {
    "id": "detail-206",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Üslü Sayılar",
    "order": 64
  },
  {
    "id": "detail-12",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Hücre Zarında Madde Alışverişleri",
    "order": 65
  },
  {
    "id": "detail-13",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Canlıların Sınıflandırılması",
    "order": 66
  },
  {
    "id": "detail-122",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Durgun elektrik",
    "order": 67
  },
  {
    "id": "detail-123",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Elektrik akımı",
    "order": 68
  },
  {
    "id": "detail-252",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "İsimler / isim tamlaması",
    "order": 69
  },
  {
    "id": "detail-253",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Sıfatlar",
    "order": 70
  },
  {
    "id": "detail-254",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Zamirler",
    "order": 71
  },
  {
    "id": "detail-207",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Bilimsel Gösterim ve Katsayı",
    "order": 72
  },
  {
    "id": "detail-124",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Mıknatıslar ve manyetik alan",
    "order": 73
  },
  {
    "id": "detail-237",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "Sultan ve Osmanlı Merkez Teşkilatı",
    "order": 74
  },
  {
    "id": "detail-238",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "Klasik Çağda Osmanlı Toplum Düzeni",
    "order": 75
  },
  {
    "id": "detail-239",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "Değişen Dünya Dengeleri Osmanlı",
    "order": 76
  },
  {
    "id": "detail-208",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Köklü Sayılar",
    "order": 77
  },
  {
    "id": "detail-209",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Oran Orantı",
    "order": 78
  },
  {
    "id": "detail-210",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Sayı Problemleri",
    "order": 79
  },
  {
    "id": "detail-14",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Virüsler",
    "order": 80
  },
  {
    "id": "detail-15",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Bakteri ve Arke",
    "order": 81
  },
  {
    "id": "detail-16",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Protista",
    "order": 82
  },
  {
    "id": "detail-17",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Bitki",
    "order": 83
  },
  {
    "id": "detail-18",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Mantar",
    "order": 84
  },
  {
    "id": "detail-19",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Omurgasızlar",
    "order": 85
  },
  {
    "id": "detail-20",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Omurgalılar",
    "order": 86
  },
  {
    "id": "detail-211",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Kesir Problemleri",
    "order": 87
  },
  {
    "id": "detail-240",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "Değişim Çağında Avrupa ve Osmanlı",
    "order": 88
  },
  {
    "id": "detail-241",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "Devrimler Çağında Değişen Devlet Toplum",
    "order": 89
  },
  {
    "id": "detail-242",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "Uluslararası İlişkilerde Denge Stratejisi",
    "order": 90
  },
  {
    "id": "detail-243",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "XIX ve XX. Yüzyılda Değişen Sosyoekonomik Hayat",
    "order": 91
  },
  {
    "id": "detail-157",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Kovalent bileşiklerde isimlendirme / metalik bağ",
    "order": 92
  },
  {
    "id": "detail-255",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Zarflar",
    "order": 93
  },
  {
    "id": "detail-21",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Hücre Bölünmeleri - Mitoz",
    "order": 94
  },
  {
    "id": "detail-22",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Eşeysiz Üreme",
    "order": 95
  },
  {
    "id": "detail-23",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Hücre Bölünmeleri - Mayoz",
    "order": 96
  },
  {
    "id": "detail-158",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Zayıf etkileşimler",
    "order": 97
  },
  {
    "id": "detail-159",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Hidrojen bağı",
    "order": 98
  },
  {
    "id": "detail-244",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "20.Yüzyıl Başlarında Osmanlı ve Dünya",
    "order": 99
  },
  {
    "id": "detail-125",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Basınç",
    "order": 100
  },
  {
    "id": "detail-126",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Sıvılarda kaldırma kuvveti",
    "order": 101
  },
  {
    "id": "detail-127",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Dalgalara giriş",
    "order": 102
  },
  {
    "id": "detail-128",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Yay dalgaları",
    "order": 103
  },
  {
    "id": "detail-160",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Fiziksel ve Kimyasal Değişimler",
    "order": 104
  },
  {
    "id": "detail-161",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Maddenin halleri",
    "order": 105
  },
  {
    "id": "detail-212",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Yaş Problemleri",
    "order": 106
  },
  {
    "id": "detail-213",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Yüzde Problemleri",
    "order": 107
  },
  {
    "id": "detail-214",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Kar Zarar Problemleri",
    "order": 108
  },
  {
    "id": "detail-215",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Faiz Problemleri",
    "order": 109
  },
  {
    "id": "detail-216",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Karışım Problemleri",
    "order": 110
  },
  {
    "id": "detail-245",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "Milli Mücadele Dönemi",
    "order": 111
  },
  {
    "id": "detail-162",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Katılar / viskozite",
    "order": 112
  },
  {
    "id": "detail-163",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Buharlaşma / buhar basıncı",
    "order": 113
  },
  {
    "id": "detail-164",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Kaynama , bağıl nem , sıvılar karma test",
    "order": 114
  },
  {
    "id": "detail-246",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "Atatürkçülük ve Türk İnkılabı",
    "order": 115
  },
  {
    "id": "detail-165",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Gazlar , hal değişim grafiği , plazma",
    "order": 116
  },
  {
    "id": "detail-256",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Edat / bağlaç / ünlem",
    "order": 117
  },
  {
    "id": "detail-24",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Eşeyli Üreme",
    "order": 118
  },
  {
    "id": "detail-25",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Kalıtıma Giriş",
    "order": 119
  },
  {
    "id": "detail-26",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Mendel Genetiği",
    "order": 120
  },
  {
    "id": "detail-217",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "İşçi Problemleri",
    "order": 121
  },
  {
    "id": "detail-218",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "İşçi - Havuz Problemleri",
    "order": 122
  },
  {
    "id": "detail-219",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Hız Problemleri",
    "order": 123
  },
  {
    "id": "detail-257",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Fiiller",
    "order": 124
  },
  {
    "id": "detail-166",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Doğa ve kimya",
    "order": 125
  },
  {
    "id": "detail-258",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Fiilde çatı",
    "order": 126
  },
  {
    "id": "detail-129",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Su dalgaları",
    "order": 127
  },
  {
    "id": "detail-130",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Ses ve deprem dalgaları",
    "order": 128
  },
  {
    "id": "detail-131",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Işık bilgisi",
    "order": 129
  },
  {
    "id": "detail-132",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Gölge ve yarı gölge",
    "order": 130
  },
  {
    "id": "detail-133",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Düzlem ayna",
    "order": 131
  },
  {
    "id": "detail-247",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "İki Savaş Arasındaki Dönemde Türkiye ve Dünya",
    "order": 132
  },
  {
    "id": "detail-248",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "İki Küresel Savaş Arasında Türkiye ve Dünya",
    "order": 133
  },
  {
    "id": "detail-27",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Mendel'den Sapmalar",
    "order": 134
  },
  {
    "id": "detail-28",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Kan Grupları",
    "order": 135
  },
  {
    "id": "detail-29",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Eşeyin Belirlenmesi X ve Y Kromozomları",
    "order": 136
  },
  {
    "id": "detail-30",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Soy Ağaçları",
    "order": 137
  },
  {
    "id": "detail-249",
    "exam": "TYT",
    "subjectId": "tyt-tarih",
    "subjectLabel": "TYT Tarih",
    "title": "II. Dünya Savaşı Sürecinde ve Sonrasında Türkiye ve Dünya",
    "order": 138
  },
  {
    "id": "detail-167",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Su, Hayat ve Çevre Kimyası",
    "order": 139
  },
  {
    "id": "detail-168",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Kütle korunumu ve sabit oranlar kanunu",
    "order": 140
  },
  {
    "id": "detail-169",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Sabit oranlar kanunu sınırlayıcı ( aşırı ) madde problemleri",
    "order": 141
  },
  {
    "id": "detail-170",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Katlı oranlar kanunu",
    "order": 142
  },
  {
    "id": "detail-171",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Mol kavramı mol tanecik ilişkisi",
    "order": 143
  },
  {
    "id": "detail-172",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Mol tanecik ilişkisi",
    "order": 144
  },
  {
    "id": "detail-37",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Doğa ve insan - Coğrafyanın Bölümleri",
    "order": 145
  },
  {
    "id": "detail-38",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Coğrafyanın Tarihi Gelişimi",
    "order": 146
  },
  {
    "id": "detail-39",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Yerel saat ve hesaplama",
    "order": 147
  },
  {
    "id": "detail-220",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Grafik Problemleri",
    "order": 148
  },
  {
    "id": "detail-221",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Çarpanlara Ayırma",
    "order": 149
  },
  {
    "id": "detail-222",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Kümeler",
    "order": 150
  },
  {
    "id": "detail-173",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Mol kütle ilişkisi",
    "order": 151
  },
  {
    "id": "detail-31",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Ekoloji Giriş",
    "order": 152
  },
  {
    "id": "detail-32",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Besin Piramidi",
    "order": 153
  },
  {
    "id": "detail-33",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Besin Zinciri ve Ağı",
    "order": 154
  },
  {
    "id": "detail-34",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Madde Döngüleri",
    "order": 155
  },
  {
    "id": "detail-35",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Güncel Çevre Sorunları",
    "order": 156
  },
  {
    "id": "detail-36",
    "exam": "TYT",
    "subjectId": "tyt-biyoloji",
    "subjectLabel": "TYT Biyoloji",
    "title": "Doğal kaynaklar ve sürdürebilirlik",
    "order": 157
  },
  {
    "id": "detail-40",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Atmosferin Katmanları ve Özellikleri",
    "order": 158
  },
  {
    "id": "detail-41",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Sıcaklık",
    "order": 159
  },
  {
    "id": "detail-134",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Küresel aynalar",
    "order": 160
  },
  {
    "id": "detail-42",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Basınç ve Rüzgarlar",
    "order": 161
  },
  {
    "id": "detail-43",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Nem ve Yağış",
    "order": 162
  },
  {
    "id": "detail-223",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Kümeler: Kartezyen Çarpım",
    "order": 163
  },
  {
    "id": "detail-224",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Mantık Önerme",
    "order": 164
  },
  {
    "id": "detail-135",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Işığın kırılması",
    "order": 165
  },
  {
    "id": "detail-136",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Mercekler",
    "order": 166
  },
  {
    "id": "detail-137",
    "exam": "TYT",
    "subjectId": "tyt-fizik",
    "subjectLabel": "TYT Fizik",
    "title": "Prizmalar ve renkler",
    "order": 167
  },
  {
    "id": "detail-259",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Ek fiil",
    "order": 168
  },
  {
    "id": "detail-260",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Fiilimsiler",
    "order": 169
  },
  {
    "id": "detail-284",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Genetik Çeşitlilik",
    "order": 170
  },
  {
    "id": "detail-285",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Sinir Sistemi Nöron ve Glialar",
    "order": 171
  },
  {
    "id": "detail-286",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Sinir Sistemi Aksiyon Potansiyeli",
    "order": 172
  },
  {
    "id": "detail-287",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Sinir Sistemi Ön Beyin",
    "order": 173
  },
  {
    "id": "detail-358",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Vektörler",
    "order": 174
  },
  {
    "id": "detail-174",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Gerçek kütle / AKB / normal koşullarda hacim",
    "order": 175
  },
  {
    "id": "detail-175",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Kimyasal tepkimeler ve denklemler",
    "order": 176
  },
  {
    "id": "detail-176",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Kimyasal tepkime türleri",
    "order": 177
  },
  {
    "id": "detail-177",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Denklemli miktar geçiş hesaplamaları",
    "order": 178
  },
  {
    "id": "detail-178",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Sınırlayıcı bileşen hesaplamaları",
    "order": 179
  },
  {
    "id": "detail-179",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Kimyasal hesaplamalar katı kütlesi değişim problemleri",
    "order": 180
  },
  {
    "id": "detail-44",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Büyük İklim Tipleri",
    "order": 181
  },
  {
    "id": "detail-45",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Türkiye İklimi",
    "order": 182
  },
  {
    "id": "detail-46",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Dünyanın Tektonik oluşumu",
    "order": 183
  },
  {
    "id": "detail-261",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Cümlenin öğeleri",
    "order": 184
  },
  {
    "id": "detail-262",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Cümle türleri",
    "order": 185
  },
  {
    "id": "detail-288",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Sinir Sistemi Orta ve Arka Beyin",
    "order": 186
  },
  {
    "id": "detail-289",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Sinir Sistemi Omurilik",
    "order": 187
  },
  {
    "id": "detail-290",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Sinir Sistemi ÇSS ve Hastalıklar",
    "order": 188
  },
  {
    "id": "detail-180",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Yüzde verim hesaplama",
    "order": 189
  },
  {
    "id": "detail-181",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Safsızlık problemleri",
    "order": 190
  },
  {
    "id": "detail-359",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Bağıl hareket",
    "order": 191
  },
  {
    "id": "detail-182",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Atom kütlesi hesaplama problemleri",
    "order": 192
  },
  {
    "id": "detail-183",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Kimyasal hesaplamalar karışım problemleri",
    "order": 193
  },
  {
    "id": "detail-184",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Karışımların sınıflandırılması / çözünme süreci",
    "order": 194
  },
  {
    "id": "detail-185",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Çözeltilerde derişim",
    "order": 195
  },
  {
    "id": "detail-360",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Nehir problemleri",
    "order": 196
  },
  {
    "id": "detail-225",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Veri Analizi (İstatistik)",
    "order": 197
  },
  {
    "id": "detail-47",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "İç kuvvetler",
    "order": 198
  },
  {
    "id": "detail-48",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Kayaçlar",
    "order": 199
  },
  {
    "id": "detail-49",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Türkiye'de iç kuvvetler",
    "order": 200
  },
  {
    "id": "detail-50",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Dış kuvvetler Akarsular",
    "order": 201
  },
  {
    "id": "detail-291",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Endokrin Sistem Hipotalamus",
    "order": 202
  },
  {
    "id": "detail-292",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Endokrin Sistem Hipofiz",
    "order": 203
  },
  {
    "id": "detail-293",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Endokrin Sistem Tiroit",
    "order": 204
  },
  {
    "id": "detail-51",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Dış kuvvetler Karstik şekiller",
    "order": 205
  },
  {
    "id": "detail-52",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Rüzgar ve buzul",
    "order": 206
  },
  {
    "id": "detail-53",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Dalga ve Akıntılar - Kıyı tipleri",
    "order": 207
  },
  {
    "id": "detail-186",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Koligatif özellikler / karışımların ayrılması",
    "order": 208
  },
  {
    "id": "detail-187",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Asit baz ve tuzlar genel özellikler",
    "order": 209
  },
  {
    "id": "detail-188",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Asit baz tepkimeleri",
    "order": 210
  },
  {
    "id": "detail-361",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Newton hareket yasaları",
    "order": 211
  },
  {
    "id": "detail-362",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Bir boyutta sabit ivmeli hareket",
    "order": 212
  },
  {
    "id": "detail-294",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Endokrin Sistem Paratiroit",
    "order": 213
  },
  {
    "id": "detail-295",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Endokrin Sistem Böbrek Üstü Bezi",
    "order": 214
  },
  {
    "id": "detail-296",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Endokrin Sistem Pankreas",
    "order": 215
  },
  {
    "id": "detail-297",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Endokrin Sistem Epifiz",
    "order": 216
  },
  {
    "id": "detail-298",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Duyu Organları Deri",
    "order": 217
  },
  {
    "id": "detail-299",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Duyu Organları Dil Burun",
    "order": 218
  },
  {
    "id": "detail-300",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Duyu Organları Göz",
    "order": 219
  },
  {
    "id": "detail-263",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Yazım kuralları",
    "order": 220
  },
  {
    "id": "detail-264",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Noktalama işaretleri",
    "order": 221
  },
  {
    "id": "detail-54",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Türkiye'de Dış Kuvvetler",
    "order": 222
  },
  {
    "id": "detail-55",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Türkiye'nin yer şekilleri",
    "order": 223
  },
  {
    "id": "detail-56",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Dünya'da sular",
    "order": 224
  },
  {
    "id": "detail-363",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Bir boyutta sabit ivmeli hareket grafikleri",
    "order": 225
  },
  {
    "id": "detail-301",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Duyu Organları Kulak",
    "order": 226
  },
  {
    "id": "detail-302",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Destek Hareket Sistemi Kemik",
    "order": 227
  },
  {
    "id": "detail-303",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Destek Hareket Sistemi Kıkırdak ve Eklem",
    "order": 228
  },
  {
    "id": "detail-189",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Asit ve bazların metallerle tepkimeleri",
    "order": 229
  },
  {
    "id": "detail-190",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Hayatımızdaki asit ve bazlar",
    "order": 230
  },
  {
    "id": "detail-191",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Sabun, Deterjan ve Temizlik Maddeleri",
    "order": 231
  },
  {
    "id": "detail-265",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Anlatım bozuklukları",
    "order": 232
  },
  {
    "id": "detail-364",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Atış hareketleri serbest düşme ve limit hız",
    "order": 233
  },
  {
    "id": "detail-365",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Düşey atış hareketleri",
    "order": 234
  },
  {
    "id": "detail-57",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Türkiye'de sular",
    "order": 235
  },
  {
    "id": "detail-58",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Dünya'da topraklar",
    "order": 236
  },
  {
    "id": "detail-366",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Yatay atış hareketi",
    "order": 237
  },
  {
    "id": "detail-367",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Eğik atış hareketi",
    "order": 238
  },
  {
    "id": "detail-192",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Polimerler, Kozmetik Ürünler ve İlaçlar",
    "order": 239
  },
  {
    "id": "detail-193",
    "exam": "TYT",
    "subjectId": "tyt-kimya",
    "subjectLabel": "TYT Kimya",
    "title": "Polimer - hazır gıda - ilaç - yağ",
    "order": 240
  },
  {
    "id": "detail-304",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Destek Hareket Sistemi Kas Doku",
    "order": 241
  },
  {
    "id": "detail-368",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Enerji ve hareket",
    "order": 242
  },
  {
    "id": "detail-408",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Modern atom teorisi / elektron dizilimi",
    "order": 243
  },
  {
    "id": "detail-409",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Kuantum sayıları",
    "order": 244
  },
  {
    "id": "detail-410",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Periyodik sisteme giriş ve atom çapı",
    "order": 245
  },
  {
    "id": "detail-59",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Türkiye'de topraklar",
    "order": 246
  },
  {
    "id": "detail-60",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Dünya'da bitkiler",
    "order": 247
  },
  {
    "id": "detail-61",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Türkiye'de bitkiler",
    "order": 248
  },
  {
    "id": "detail-62",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Dünya'da Yerleşmeler",
    "order": 249
  },
  {
    "id": "detail-63",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Türkiye'de Yerleşmeler",
    "order": 250
  },
  {
    "id": "detail-64",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Nüfusun önemi ve özellikleri",
    "order": 251
  },
  {
    "id": "detail-411",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "İyonlaşma enerjisi / elektron ilgisi / elektronegatiflik",
    "order": 252
  },
  {
    "id": "detail-412",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Metalik ametalik özellik, elementleri tanıyalım,yükseltgenme basamağı",
    "order": 253
  },
  {
    "id": "detail-413",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Gazların özellikleri ve gaz yasaları",
    "order": 254
  },
  {
    "id": "detail-414",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Gaz yasaları",
    "order": 255
  },
  {
    "id": "detail-305",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Sindirim Sistemi Ağız Yutak Yemek Borusu",
    "order": 256
  },
  {
    "id": "detail-306",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Sindirim Sistemi Mide",
    "order": 257
  },
  {
    "id": "detail-266",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Sözcükte anlam",
    "order": 258
  },
  {
    "id": "detail-307",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Sindirim Sistemi Bağırsaklar",
    "order": 259
  },
  {
    "id": "detail-308",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Sindirim Sistemi Enzimler ve Hormonal Düzenleme",
    "order": 260
  },
  {
    "id": "detail-309",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Sindirim Sistemi Karaciğer ve Safra Kesesi",
    "order": 261
  },
  {
    "id": "detail-267",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Deyimler ve Atasözleri",
    "order": 262
  },
  {
    "id": "detail-268",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Cümlede anlam",
    "order": 263
  },
  {
    "id": "detail-369",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "İtme ve momentum",
    "order": 264
  },
  {
    "id": "detail-370",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Kesişen kuvvetlerin dengesi",
    "order": 265
  },
  {
    "id": "detail-310",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Sindirim Sistemi Pankreas",
    "order": 266
  },
  {
    "id": "detail-311",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Dolaşım Sistemi Kalp",
    "order": 267
  },
  {
    "id": "detail-312",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Dolaşım Sistemi Damarlar ve Starling",
    "order": 268
  },
  {
    "id": "detail-371",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Tork ve denge",
    "order": 269
  },
  {
    "id": "detail-415",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Kinetik teori, ideal gaz denklemi, yoğunluk",
    "order": 270
  },
  {
    "id": "detail-416",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Kısmi basınç/gaz karışımları/gazların su üstünde toplanması",
    "order": 271
  },
  {
    "id": "detail-417",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Gerçek gaz / ideal gaz / faz diyagramı / kritik sıcaklık",
    "order": 272
  },
  {
    "id": "detail-65",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Dünya'da nüfusun dağılışı",
    "order": 273
  },
  {
    "id": "detail-66",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Nüfus piramitleri",
    "order": 274
  },
  {
    "id": "detail-67",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Türkiye'de nüfus",
    "order": 275
  },
  {
    "id": "detail-372",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Kütle ve ağırlık merkezi",
    "order": 276
  },
  {
    "id": "detail-418",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Çözücü çözünen etkileşimleri ve çözeltilerde derişim",
    "order": 277
  },
  {
    "id": "detail-419",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Molarite",
    "order": 278
  },
  {
    "id": "detail-420",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Molarite / iyon derişimi",
    "order": 279
  },
  {
    "id": "detail-68",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Dünya ve Türkiye'de göçler",
    "order": 280
  },
  {
    "id": "detail-69",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Ekonomik faaliyetler",
    "order": 281
  },
  {
    "id": "detail-138",
    "exam": "TYT",
    "subjectId": "tyt-geometri",
    "subjectLabel": "TYT Geometri",
    "title": "Noktanın Analitiği",
    "order": 282
  },
  {
    "id": "detail-269",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Paragrafa Giriş",
    "order": 283
  },
  {
    "id": "detail-373",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Basit makineler",
    "order": 284
  },
  {
    "id": "detail-374",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Elektriksel kuvvet",
    "order": 285
  },
  {
    "id": "detail-313",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Dolaşım Sistemi Kan Doku",
    "order": 286
  },
  {
    "id": "detail-314",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Lenf Sistemi",
    "order": 287
  },
  {
    "id": "detail-315",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Bağışıklık Sistemi",
    "order": 288
  },
  {
    "id": "detail-270",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Paragrafta ana düşünce",
    "order": 289
  },
  {
    "id": "detail-271",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Paragrafta yardımcı düşünce",
    "order": 290
  },
  {
    "id": "detail-404",
    "exam": "AYT",
    "subjectId": "ayt-geometri",
    "subjectLabel": "AYT Geometri",
    "title": "Doğrunun Analitiği",
    "order": 291
  },
  {
    "id": "detail-316",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Solunum Sistemi Organlar",
    "order": 292
  },
  {
    "id": "detail-317",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Solunum Sistemi Soluk Alışverişi",
    "order": 293
  },
  {
    "id": "detail-70",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Bölge ve bölge türleri",
    "order": 294
  },
  {
    "id": "detail-71",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Ulaşım",
    "order": 295
  },
  {
    "id": "detail-421",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Molalite /koligatif özellikler",
    "order": 296
  },
  {
    "id": "detail-422",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Çözünürlük",
    "order": 297
  },
  {
    "id": "detail-423",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Kimyasal tepkimelerde enerji",
    "order": 298
  },
  {
    "id": "detail-72",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Çevre ve Toplum",
    "order": 299
  },
  {
    "id": "detail-73",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Afetler",
    "order": 300
  },
  {
    "id": "detail-375",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Elektriksel alan",
    "order": 301
  },
  {
    "id": "detail-376",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Elektriksel potansiyel enerji",
    "order": 302
  },
  {
    "id": "detail-424",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Entalpi / bağ enerjileri/hess yasası",
    "order": 303
  },
  {
    "id": "detail-425",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Kimyasal tepkimelerde hız",
    "order": 304
  },
  {
    "id": "detail-318",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Solunum Sistemi Gazların Taşınması",
    "order": 305
  },
  {
    "id": "detail-319",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Üriner Sistem Organlar",
    "order": 306
  },
  {
    "id": "detail-320",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Üriner Sistem Nefronun İşleyişi",
    "order": 307
  },
  {
    "id": "detail-321",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Üreme Sistemi Erkek Üreme Organları",
    "order": 308
  },
  {
    "id": "detail-426",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Kimyasal tepkimelerde denge",
    "order": 309
  },
  {
    "id": "detail-427",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Denge hesaplamaları",
    "order": 310
  },
  {
    "id": "detail-428",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Dengeye etki eden faktörler/derişim etkisi",
    "order": 311
  },
  {
    "id": "detail-429",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Dengeye etki eden faktörler/sıcaklık etkisi/denge kesri",
    "order": 312
  },
  {
    "id": "detail-377",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Elektriksel potansiyel",
    "order": 313
  },
  {
    "id": "detail-378",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Düzgün elektrik alan ve paralel levhalar",
    "order": 314
  },
  {
    "id": "detail-379",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Sığaçlar-kondansatörler",
    "order": 315
  },
  {
    "id": "detail-272",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Paragrafta ikiye bölme",
    "order": 316
  },
  {
    "id": "detail-273",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Paragrafta akışı bozan cümleler",
    "order": 317
  },
  {
    "id": "detail-380",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Manyetik alan",
    "order": 318
  },
  {
    "id": "detail-322",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Üreme Sistemi Kadın Üreme Organları",
    "order": 319
  },
  {
    "id": "detail-323",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Üreme Sistemi Gametogenez",
    "order": 320
  },
  {
    "id": "detail-324",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Üreme Sistemi Menstrual Döngü",
    "order": 321
  },
  {
    "id": "detail-74",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Dünya'nın şekli ve hareketleri",
    "order": 322
  },
  {
    "id": "detail-75",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Coğrafi konum",
    "order": 323
  },
  {
    "id": "detail-76",
    "exam": "TYT",
    "subjectId": "tyt-cografya",
    "subjectLabel": "TYT Coğrafya",
    "title": "Harita bilgisi",
    "order": 324
  },
  {
    "id": "detail-430",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Dengeye etki eden faktörler/basınç-hacim etkisi",
    "order": 325
  },
  {
    "id": "detail-431",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Sulu çözeltilerde denge/asit baz dengesi",
    "order": 326
  },
  {
    "id": "detail-97",
    "exam": "TYT",
    "subjectId": "tyt-felsefe",
    "subjectLabel": "TYT Felsefe",
    "title": "Felsefeyi Tanıma",
    "order": 327
  },
  {
    "id": "detail-98",
    "exam": "TYT",
    "subjectId": "tyt-felsefe",
    "subjectLabel": "TYT Felsefe",
    "title": "Felsefe ile Düşünme",
    "order": 328
  },
  {
    "id": "detail-99",
    "exam": "TYT",
    "subjectId": "tyt-felsefe",
    "subjectLabel": "TYT Felsefe",
    "title": "Varlık Felsefesi",
    "order": 329
  },
  {
    "id": "detail-325",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Üreme Sistemi Embriyonik Gelişim",
    "order": 330
  },
  {
    "id": "detail-326",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Komünite Ekolojisi",
    "order": 331
  },
  {
    "id": "detail-381",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Manyetik kuvvet",
    "order": 332
  },
  {
    "id": "detail-382",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Elektromanyetik indüksiyon",
    "order": 333
  },
  {
    "id": "detail-383",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Alternatif akım",
    "order": 334
  },
  {
    "id": "detail-384",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Transformatör",
    "order": 335
  },
  {
    "id": "detail-385",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Çembersel hareket",
    "order": 336
  },
  {
    "id": "detail-432",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Zayıf asit bazlarda denge tampon çözeltiler tuzlarda asitlik bazlık",
    "order": 337
  },
  {
    "id": "detail-433",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Hidroliz",
    "order": 338
  },
  {
    "id": "detail-434",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Nötralleşme tepkimeleri",
    "order": 339
  },
  {
    "id": "detail-327",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Popülasyon Ekolojisi",
    "order": 340
  },
  {
    "id": "detail-328",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Nükleik Asitler",
    "order": 341
  },
  {
    "id": "detail-329",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Kalıtım Molekülünün Keşfi",
    "order": 342
  },
  {
    "id": "detail-330",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "DNA Replikasyonu",
    "order": 343
  },
  {
    "id": "detail-100",
    "exam": "TYT",
    "subjectId": "tyt-felsefe",
    "subjectLabel": "TYT Felsefe",
    "title": "Bilgi Felsefesi",
    "order": 344
  },
  {
    "id": "detail-101",
    "exam": "TYT",
    "subjectId": "tyt-felsefe",
    "subjectLabel": "TYT Felsefe",
    "title": "Bilim Felsefesi",
    "order": 345
  },
  {
    "id": "detail-102",
    "exam": "TYT",
    "subjectId": "tyt-felsefe",
    "subjectLabel": "TYT Felsefe",
    "title": "Ahlak Felsefesi",
    "order": 346
  },
  {
    "id": "detail-435",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Titrasyon",
    "order": 347
  },
  {
    "id": "detail-436",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "ÇÖZÜNÜRLÜK DENGESİ / MOLAR ÇÖZÜNÜRLÜK Kç İLİŞKİSİ",
    "order": 348
  },
  {
    "id": "detail-386",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Dönerek öteleme hareketi",
    "order": 349
  },
  {
    "id": "detail-405",
    "exam": "AYT",
    "subjectId": "ayt-geometri",
    "subjectLabel": "AYT Geometri",
    "title": "Dönüşümler: Öteleme ve Dönme",
    "order": 350
  },
  {
    "id": "detail-406",
    "exam": "AYT",
    "subjectId": "ayt-geometri",
    "subjectLabel": "AYT Geometri",
    "title": "Dönüşümler: Yansıma ve Simetri",
    "order": 351
  },
  {
    "id": "detail-407",
    "exam": "AYT",
    "subjectId": "ayt-geometri",
    "subjectLabel": "AYT Geometri",
    "title": "Çemberin analitiği",
    "order": 352
  },
  {
    "id": "detail-463",
    "exam": "AYT",
    "subjectId": "ayt-matematik",
    "subjectLabel": "AYT Matematik",
    "title": "Fonksiyonlar",
    "order": 353
  },
  {
    "id": "detail-103",
    "exam": "TYT",
    "subjectId": "tyt-felsefe",
    "subjectLabel": "TYT Felsefe",
    "title": "Din Felsefesi",
    "order": 354
  },
  {
    "id": "detail-104",
    "exam": "TYT",
    "subjectId": "tyt-felsefe",
    "subjectLabel": "TYT Felsefe",
    "title": "Siyaset Felsefesi",
    "order": 355
  },
  {
    "id": "detail-105",
    "exam": "TYT",
    "subjectId": "tyt-felsefe",
    "subjectLabel": "TYT Felsefe",
    "title": "Sanat Felsefesi",
    "order": 356
  },
  {
    "id": "detail-437",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Çözünürlük dengesine etki eden faktörler/sıcaklık ve ortak iyon etkisi",
    "order": 357
  },
  {
    "id": "detail-438",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Elektrokimya redox denkleştirme",
    "order": 358
  },
  {
    "id": "detail-274",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Paragrafta sıralama",
    "order": 359
  },
  {
    "id": "detail-275",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Paragrafta cümle ekleme",
    "order": 360
  },
  {
    "id": "detail-276",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Paragrafta boşluk doldurma",
    "order": 361
  },
  {
    "id": "detail-331",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Kodon Antikodon İlişkisi",
    "order": 362
  },
  {
    "id": "detail-332",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Protein Sentezi",
    "order": 363
  },
  {
    "id": "detail-333",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Biyoteknoloji",
    "order": 364
  },
  {
    "id": "detail-334",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Fotosentez: Genel Kurallar",
    "order": 365
  },
  {
    "id": "detail-387",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Açısal momentum",
    "order": 366
  },
  {
    "id": "detail-388",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Newton genel çekim yasası",
    "order": 367
  },
  {
    "id": "detail-389",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Kepler yasaları",
    "order": 368
  },
  {
    "id": "detail-464",
    "exam": "AYT",
    "subjectId": "ayt-matematik",
    "subjectLabel": "AYT Matematik",
    "title": "Polinomlar",
    "order": 369
  },
  {
    "id": "detail-335",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Fotosentez: Tepkimeler",
    "order": 370
  },
  {
    "id": "detail-336",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Fotosentez: Çevresel ve Genetik Faktörler",
    "order": 371
  },
  {
    "id": "detail-106",
    "exam": "TYT",
    "subjectId": "tyt-felsefe",
    "subjectLabel": "TYT Felsefe",
    "title": "Felsefi Okuma ve Yazma",
    "order": 372
  },
  {
    "id": "detail-107",
    "exam": "TYT",
    "subjectId": "tyt-felsefe",
    "subjectLabel": "TYT Felsefe",
    "title": "İlk Çağ Felsefesi",
    "order": 373
  },
  {
    "id": "detail-108",
    "exam": "TYT",
    "subjectId": "tyt-felsefe",
    "subjectLabel": "TYT Felsefe",
    "title": "Orta Çağ Felsefesi",
    "order": 374
  },
  {
    "id": "detail-337",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Kemosentez",
    "order": 375
  },
  {
    "id": "detail-338",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Oksijenli Solunum",
    "order": 376
  },
  {
    "id": "detail-339",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Oksijensiz Solunum",
    "order": 377
  },
  {
    "id": "detail-439",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Elektrokimya aktiflik",
    "order": 378
  },
  {
    "id": "detail-465",
    "exam": "AYT",
    "subjectId": "ayt-matematik",
    "subjectLabel": "AYT Matematik",
    "title": "2.Dereceden Denklemler",
    "order": 379
  },
  {
    "id": "detail-466",
    "exam": "AYT",
    "subjectId": "ayt-matematik",
    "subjectLabel": "AYT Matematik",
    "title": "Karmaşık Sayılar",
    "order": 380
  },
  {
    "id": "detail-440",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Elektrokimyasal piller",
    "order": 381
  },
  {
    "id": "detail-441",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Pil gerilimine etki eden faktörler ve derişim pilleri",
    "order": 382
  },
  {
    "id": "detail-442",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Elektroliz",
    "order": 383
  },
  {
    "id": "detail-390",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Basit harmonik hareket",
    "order": 384
  },
  {
    "id": "detail-277",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Paragrafta anlatım biçimleri",
    "order": 385
  },
  {
    "id": "detail-109",
    "exam": "TYT",
    "subjectId": "tyt-felsefe",
    "subjectLabel": "TYT Felsefe",
    "title": "Rönesans Felsefesi",
    "order": 386
  },
  {
    "id": "detail-110",
    "exam": "TYT",
    "subjectId": "tyt-felsefe",
    "subjectLabel": "TYT Felsefe",
    "title": "15–17. Yüzyıl Felsefesi: Hümanizm, Bilimsel Yöntem, Kartezyen Düşünce ve Hukuk Felsefesi",
    "order": 387
  },
  {
    "id": "detail-111",
    "exam": "TYT",
    "subjectId": "tyt-felsefe",
    "subjectLabel": "TYT Felsefe",
    "title": "Aydınlanma Felsefesi",
    "order": 388
  },
  {
    "id": "detail-112",
    "exam": "TYT",
    "subjectId": "tyt-felsefe",
    "subjectLabel": "TYT Felsefe",
    "title": "18–19. Yüzyıl Felsefesi: Akıl-Deney ve Birey-Devlet İlişkisi",
    "order": 389
  },
  {
    "id": "detail-443",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Elektroliz faraday yasaları",
    "order": 390
  },
  {
    "id": "detail-444",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Korozyon, Katodik Koruma",
    "order": 391
  },
  {
    "id": "detail-445",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Karbon kimyasına giriş",
    "order": 392
  },
  {
    "id": "detail-446",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Basit ve Molekül Formül",
    "order": 393
  },
  {
    "id": "detail-447",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Hibritleşme",
    "order": 394
  },
  {
    "id": "detail-448",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Molekül geometrisi",
    "order": 395
  },
  {
    "id": "detail-113",
    "exam": "TYT",
    "subjectId": "tyt-felsefe",
    "subjectLabel": "TYT Felsefe",
    "title": "Çağdaş Felsefe",
    "order": 396
  },
  {
    "id": "detail-467",
    "exam": "AYT",
    "subjectId": "ayt-matematik",
    "subjectLabel": "AYT Matematik",
    "title": "Eşitsizlikler",
    "order": 397
  },
  {
    "id": "detail-468",
    "exam": "AYT",
    "subjectId": "ayt-matematik",
    "subjectLabel": "AYT Matematik",
    "title": "Parabol",
    "order": 398
  },
  {
    "id": "detail-391",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Su dalgalarında kırınım",
    "order": 399
  },
  {
    "id": "detail-392",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Su dalgalarında girişim",
    "order": 400
  },
  {
    "id": "detail-469",
    "exam": "AYT",
    "subjectId": "ayt-matematik",
    "subjectLabel": "AYT Matematik",
    "title": "Trigonometri",
    "order": 401
  },
  {
    "id": "detail-449",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Alkanlar",
    "order": 402
  },
  {
    "id": "detail-340",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Fermentasyon",
    "order": 403
  },
  {
    "id": "detail-341",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Fotosentez - solunum ilişkisi",
    "order": 404
  },
  {
    "id": "detail-342",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Bitkisel Dokular - Meristem Doku",
    "order": 405
  },
  {
    "id": "detail-343",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Bitkisel Dokular - Temel Doku",
    "order": 406
  },
  {
    "id": "detail-344",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Bitkisel Dokular - İletim Doku",
    "order": 407
  },
  {
    "id": "detail-77",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "Bilgi ve inanç",
    "order": 408
  },
  {
    "id": "detail-78",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "Din ve islam",
    "order": 409
  },
  {
    "id": "detail-79",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "İslam ve ibadet",
    "order": 410
  },
  {
    "id": "detail-80",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "Ahlak ve değerler - ahlaki tutum ve davranışlar",
    "order": 411
  },
  {
    "id": "detail-450",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Sikloalkanlar ve izomerlik",
    "order": 412
  },
  {
    "id": "detail-451",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Alkenler",
    "order": 413
  },
  {
    "id": "detail-81",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "Gençlik ve Değerler",
    "order": 414
  },
  {
    "id": "detail-82",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "Gönül coğrafyamız",
    "order": 415
  },
  {
    "id": "detail-470",
    "exam": "AYT",
    "subjectId": "ayt-matematik",
    "subjectLabel": "AYT Matematik",
    "title": "Toplam-Fark ve Yarım Açı Formülleri",
    "order": 416
  },
  {
    "id": "detail-393",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Işık teorileri",
    "order": 417
  },
  {
    "id": "detail-394",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Doppler etkisi",
    "order": 418
  },
  {
    "id": "detail-395",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Elektromanyetik dalgalar",
    "order": 419
  },
  {
    "id": "detail-396",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Atom modelleri",
    "order": 420
  },
  {
    "id": "detail-471",
    "exam": "AYT",
    "subjectId": "ayt-matematik",
    "subjectLabel": "AYT Matematik",
    "title": "Trigonometrik Denklemler",
    "order": 421
  },
  {
    "id": "detail-278",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Paragrafta soru cevap",
    "order": 422
  },
  {
    "id": "detail-279",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Paragrafta röportaj",
    "order": 423
  },
  {
    "id": "detail-345",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Bitkisel Dokular - Örtü Doku",
    "order": 424
  },
  {
    "id": "detail-452",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Alkinler",
    "order": 425
  },
  {
    "id": "detail-453",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Aromatik bileşikler /arenler",
    "order": 426
  },
  {
    "id": "detail-454",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Fonksiyonel gruplar / alkoller",
    "order": 427
  },
  {
    "id": "detail-472",
    "exam": "AYT",
    "subjectId": "ayt-matematik",
    "subjectLabel": "AYT Matematik",
    "title": "Logaritma",
    "order": 428
  },
  {
    "id": "detail-83",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "Din ve hayat",
    "order": 429
  },
  {
    "id": "detail-84",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "Hz. muhammed ve gençler",
    "order": 430
  },
  {
    "id": "detail-85",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "Allah ve insan ilişkisi",
    "order": 431
  },
  {
    "id": "detail-86",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "İslam düşüncesinde mezhepler",
    "order": 432
  },
  {
    "id": "detail-87",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "Kur'ana göre hz.muhammed",
    "order": 433
  },
  {
    "id": "detail-346",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Bitkisel Organlar - Kök",
    "order": 434
  },
  {
    "id": "detail-473",
    "exam": "AYT",
    "subjectId": "ayt-matematik",
    "subjectLabel": "AYT Matematik",
    "title": "Diziler",
    "order": 435
  },
  {
    "id": "detail-474",
    "exam": "AYT",
    "subjectId": "ayt-matematik",
    "subjectLabel": "AYT Matematik",
    "title": "Limit ve süreklilik",
    "order": 436
  },
  {
    "id": "detail-88",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "Kur'anda geçen bazı kavramlar",
    "order": 437
  },
  {
    "id": "detail-89",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "İnanç ile ilgili meseleler",
    "order": 438
  },
  {
    "id": "detail-90",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "Dünya ve ahiret",
    "order": 439
  },
  {
    "id": "detail-280",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Paragrafta çoklu sorular",
    "order": 440
  },
  {
    "id": "detail-281",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Paragrafta konu",
    "order": 441
  },
  {
    "id": "detail-347",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Bitkisel Organlar - Gövde",
    "order": 442
  },
  {
    "id": "detail-348",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Bitkisel Organlar - Yaprak",
    "order": 443
  },
  {
    "id": "detail-349",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Bitkilerde Madde Taşınması",
    "order": 444
  },
  {
    "id": "detail-350",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Bitkilerde Stoma, Nodül ve Mikoriza",
    "order": 445
  },
  {
    "id": "detail-397",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Bigbang teorisi ve atomaltı parçacıklar",
    "order": 446
  },
  {
    "id": "detail-398",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Radyoaktivite",
    "order": 447
  },
  {
    "id": "detail-475",
    "exam": "AYT",
    "subjectId": "ayt-matematik",
    "subjectLabel": "AYT Matematik",
    "title": "Türev Alma Kuralları",
    "order": 448
  },
  {
    "id": "detail-476",
    "exam": "AYT",
    "subjectId": "ayt-matematik",
    "subjectLabel": "AYT Matematik",
    "title": "Türevin Geometrik Yorumu",
    "order": 449
  },
  {
    "id": "detail-399",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Modern fizik izafiyet teorisi",
    "order": 450
  },
  {
    "id": "detail-400",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Siyah cisim ışıması ve foton",
    "order": 451
  },
  {
    "id": "detail-401",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Fotoelektrik olay",
    "order": 452
  },
  {
    "id": "detail-351",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Bitkisel Hormonlar",
    "order": 453
  },
  {
    "id": "detail-352",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Bitkilerde Hareket",
    "order": 454
  },
  {
    "id": "detail-353",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Fotoperiyodizm",
    "order": 455
  },
  {
    "id": "detail-354",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Bitkilerde Üreme Çiçek Yapısı",
    "order": 456
  },
  {
    "id": "detail-355",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Bitkilerde Üreme Tozlaşma",
    "order": 457
  },
  {
    "id": "detail-91",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "Yahudilik ve hristiyanlık",
    "order": 458
  },
  {
    "id": "detail-92",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "İslam ve bilim",
    "order": 459
  },
  {
    "id": "detail-93",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "Anadoluda islam",
    "order": 460
  },
  {
    "id": "detail-455",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Alkollerin eldesi ve kimyasal tepkimeleri",
    "order": 461
  },
  {
    "id": "detail-456",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Eterler",
    "order": 462
  },
  {
    "id": "detail-457",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Aldehit ve ketonlar",
    "order": 463
  },
  {
    "id": "detail-458",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Karboksilik asitler",
    "order": 464
  },
  {
    "id": "detail-459",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Esterler",
    "order": 465
  },
  {
    "id": "detail-402",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Compton Saçılması ve De Broglie Dalga Boyu",
    "order": 466
  },
  {
    "id": "detail-403",
    "exam": "AYT",
    "subjectId": "ayt-fizik",
    "subjectLabel": "AYT Fizik",
    "title": "Modern fiziğin teknolojideki uygulamaları",
    "order": 467
  },
  {
    "id": "detail-282",
    "exam": "TYT",
    "subjectId": "tyt-turkce",
    "subjectLabel": "TYT Türkçe",
    "title": "Metin, Tablo ve Görsel Yorumlama",
    "order": 468
  },
  {
    "id": "detail-477",
    "exam": "AYT",
    "subjectId": "ayt-matematik",
    "subjectLabel": "AYT Matematik",
    "title": "Belirsiz İntegral",
    "order": 469
  },
  {
    "id": "detail-478",
    "exam": "AYT",
    "subjectId": "ayt-matematik",
    "subjectLabel": "AYT Matematik",
    "title": "Belirli İntegral",
    "order": 470
  },
  {
    "id": "detail-479",
    "exam": "AYT",
    "subjectId": "ayt-matematik",
    "subjectLabel": "AYT Matematik",
    "title": "Alan ve Riemann",
    "order": 471
  },
  {
    "id": "detail-460",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Enerji Kaynakları ve Bilimsel Gelişmeler",
    "order": 472
  },
  {
    "id": "detail-94",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "İslam düşüncesinde tasavvufi yorumlar",
    "order": 473
  },
  {
    "id": "detail-95",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "Güncel dini meseleler",
    "order": 474
  },
  {
    "id": "detail-96",
    "exam": "TYT",
    "subjectId": "tyt-din",
    "subjectLabel": "TYT Din Kültürü",
    "title": "Hint ve çin dinleri",
    "order": 475
  },
  {
    "id": "detail-461",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Sürdürülebilirlik ve Geri Dönüşüm",
    "order": 476
  },
  {
    "id": "detail-462",
    "exam": "AYT",
    "subjectId": "ayt-kimya",
    "subjectLabel": "AYT Kimya",
    "title": "Nanoteknoloji ve Bilimsel Gelişmeler",
    "order": 477
  },
  {
    "id": "detail-356",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Bitkilerde Döllenme ve Çimlenme",
    "order": 478
  },
  {
    "id": "detail-357",
    "exam": "AYT",
    "subjectId": "ayt-biyoloji",
    "subjectLabel": "AYT Biyoloji",
    "title": "Canlılar ve Çevre",
    "order": 479
  },
  {
    "id": "topic-tyt-geo-temel-acilar-031",
    "exam": "TYT",
    "subjectId": "tyt-geometri",
    "subjectLabel": "TYT Geometri",
    "title": "Temel açılar ve paralel doğrular",
    "order": 480
  },
  {
    "id": "topic-tyt-geo-ucgende-acilar-031",
    "exam": "TYT",
    "subjectId": "tyt-geometri",
    "subjectLabel": "TYT Geometri",
    "title": "Üçgende açılar",
    "order": 481
  },
  {
    "id": "topic-tyt-geo-ucgen-esitsizligi-031",
    "exam": "TYT",
    "subjectId": "tyt-geometri",
    "subjectLabel": "TYT Geometri",
    "title": "Üçgen eşitsizliği ve açı–kenar ilişkisi",
    "order": 482
  },
  {
    "id": "topic-tyt-geo-dik-ucgen-031",
    "exam": "TYT",
    "subjectId": "tyt-geometri",
    "subjectLabel": "TYT Geometri",
    "title": "Dik üçgen: Pisagor ve Öklid",
    "order": 483
  },
  {
    "id": "topic-tyt-geo-eslik-benzerlik-031",
    "exam": "TYT",
    "subjectId": "tyt-geometri",
    "subjectLabel": "TYT Geometri",
    "title": "Üçgenlerde eşlik ve benzerlik",
    "order": 484
  },
  {
    "id": "topic-tyt-geo-ucgen-merkezleri-031",
    "exam": "TYT",
    "subjectId": "tyt-geometri",
    "subjectLabel": "TYT Geometri",
    "title": "Üçgende yardımcı elemanlar ve merkezler",
    "order": 485
  },
  {
    "id": "topic-tyt-geo-cokgenler-032",
    "exam": "TYT",
    "subjectId": "tyt-geometri",
    "subjectLabel": "TYT Geometri",
    "title": "Çokgenler: açı, köşegen ve düzgünlük",
    "order": 486
  },
  {
    "id": "topic-tyt-geo-dortgen-hiyerarsi-032",
    "exam": "TYT",
    "subjectId": "tyt-geometri",
    "subjectLabel": "TYT Geometri",
    "title": "Dörtgenlerin özellikleri ve aile ilişkileri",
    "order": 487
  },
  {
    "id": "topic-tyt-geo-yamuk-deltoid-032",
    "exam": "TYT",
    "subjectId": "tyt-geometri",
    "subjectLabel": "TYT Geometri",
    "title": "Yamuk ve deltoid",
    "order": 488
  },
  {
    "id": "topic-tyt-geo-paralelkenar-ozel-dortgenler-032",
    "exam": "TYT",
    "subjectId": "tyt-geometri",
    "subjectLabel": "TYT Geometri",
    "title": "Paralelkenar, dikdörtgen, eşkenar dörtgen ve kare",
    "order": 489
  },
  {
    "id": "topic-tyt-geo-dik-prizmalar-032",
    "exam": "TYT",
    "subjectId": "tyt-geometri",
    "subjectLabel": "TYT Geometri",
    "title": "Dik prizmalar: açınım, alan ve hacim",
    "order": 490
  },
  {
    "id": "topic-tyt-geo-piramitler-032",
    "exam": "TYT",
    "subjectId": "tyt-geometri",
    "subjectLabel": "TYT Geometri",
    "title": "Piramitler: yükseklik, yüzey ve kesit",
    "order": 491
  },
  {
    "id": "topic-tyt-geo-acilar-kaynak-pekitirme-032",
    "exam": "TYT",
    "subjectId": "tyt-geometri",
    "subjectLabel": "TYT Geometri",
    "title": "Geometrinin dili: kaynakla pekiştirme",
    "order": 492
  },
  {
    "id": "topic-tyt-mat-asal-kaynak-032",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Asal sayılar: elekten kaynak sorularına",
    "order": 493
  },
  {
    "id": "topic-tyt-mat-faktoriyel-kaynak-033",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Faktöriyel: çarpımdan kaynak problemlerine",
    "order": 494
  },
  {
    "id": "topic-tyt-mat-ebob-ekok-kaynak-034",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "EBOB ve EKOK: ortak birimden kaynak problemlerine",
    "order": 495
  },
  {
    "id": "topic-tyt-mat-rasyonel-kaynak-035",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Rasyonel sayılar: bütün, işlem ve kaynak problemleri",
    "order": 496
  },
  {
    "id": "topic-tyt-mat-dogrusal-denklemler-kaynak-036",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Birinci dereceden denklemler: eşitliği koru, modeli kur",
    "order": 497
  },
  {
    "id": "topic-tyt-mat-basit-esitsizlikler-kaynak-037",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Basit eşitsizlikler: sırayı koru, bütün çözümü gör",
    "order": 498
  },
  {
    "id": "topic-tyt-mat-mutlak-deger-kaynak-038",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Mutlak değer: uzaklık, koşul ve grafiğin mantığı",
    "order": 499
  },
  {
    "id": "topic-tyt-mat-uslu-sayilar-kaynak-039",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Üslü sayılar: çarpan, koşul ve ölçeğin mantığı",
    "order": 500
  },
  {
    "id": "topic-tyt-geo-cember-aci-040",
    "exam": "TYT",
    "subjectId": "tyt-geometri",
    "subjectLabel": "TYT Geometri",
    "title": "Çemberde açı, kiriş ve teğet",
    "order": 501
  },
  {
    "id": "topic-tyt-geo-daire-040",
    "exam": "TYT",
    "subjectId": "tyt-geometri",
    "subjectLabel": "TYT Geometri",
    "title": "Daire, daire dilimi, çevre ve alan",
    "order": 502
  },
  {
    "id": "topic-tyt-geo-silindir-koni-kure-040",
    "exam": "TYT",
    "subjectId": "tyt-geometri",
    "subjectLabel": "TYT Geometri",
    "title": "Silindir, koni ve küre",
    "order": 503
  },
  {
    "id": "topic-tyt-geo-trigonometrik-oranlar-040",
    "exam": "TYT",
    "subjectId": "tyt-geometri",
    "subjectLabel": "TYT Geometri",
    "title": "Dik üçgende trigonometrik oranlar",
    "order": 504
  },
  {
    "id": "lesson:alan-donusumleri",
    "exam": "TYT",
    "subjectId": "tyt-geometri",
    "subjectLabel": "TYT Geometri",
    "title": "Üçgen ve paralelkenarda alan",
    "order": 505
  },
  {
    "id": "topic-tyt-mat-permutasyon-kaynak-032",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Permütasyon",
    "order": 506
  },
  {
    "id": "topic-tyt-mat-tekrarli-permutasyon-kaynak-033",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Tekrarlı permütasyon",
    "order": 507
  },
  {
    "id": "topic-tyt-mat-kombinasyon-kaynak-034",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Kombinasyon",
    "order": 508
  },
  {
    "id": "topic-tyt-mat-binom-kaynak-035",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Binom açılımı",
    "order": 509
  },
  {
    "id": "topic-tyt-mat-olasilik-kaynak-036",
    "exam": "TYT",
    "subjectId": "tyt-matematik",
    "subjectLabel": "TYT Matematik",
    "title": "Olasılık",
    "order": 510
  }
];

export const FOUNDATION_TOPICS: FoundationTopicEntry[] = [
  {
    "id": "fnd-mat-01",
    "subjectId": "tyt-matematik",
    "title": "İşlem Önceliği ve Parantez Sırası"
  },
  {
    "id": "fnd-mat-02",
    "subjectId": "tyt-matematik",
    "title": "Negatif Sayılar ve Sayı Doğrusu"
  },
  {
    "id": "fnd-mat-03",
    "subjectId": "tyt-matematik",
    "title": "Kesirler ve Payda Eşitleme"
  },
  {
    "id": "fnd-mat-04",
    "subjectId": "tyt-matematik",
    "title": "Ondalık Gösterim ve Yüzde Geçişi"
  },
  {
    "id": "fnd-mat-05",
    "subjectId": "tyt-matematik",
    "title": "Üslü ve Köklü Sayılara İlk Adım"
  },
  {
    "id": "fnd-mat-06",
    "subjectId": "tyt-matematik",
    "title": "Harfli İfadeler ve Denklem Terazisi"
  },
  {
    "id": "fnd-mat-07",
    "subjectId": "tyt-matematik",
    "title": "Alan Modeliyle Çarpanlara Ayırma"
  },
  {
    "id": "fnd-geo-01",
    "subjectId": "tyt-geometri",
    "title": "Nokta, Doğru, Işın ve Açı"
  },
  {
    "id": "fnd-geo-02",
    "subjectId": "tyt-geometri",
    "title": "Açıölçer, Derece ve Birimler"
  },
  {
    "id": "fnd-geo-03",
    "subjectId": "tyt-geometri",
    "title": "Üçgen ve Dörtgen Ailesini Tanıma"
  },
  {
    "id": "fnd-fiz-01",
    "subjectId": "tyt-fizik",
    "title": "SI Birim Dönüşümleri"
  },
  {
    "id": "fnd-fiz-02",
    "subjectId": "tyt-fizik",
    "title": "Bilimsel Gösterim ve 10 Kuvvetleri"
  },
  {
    "id": "fnd-fiz-03",
    "subjectId": "tyt-fizik",
    "title": "Doğru ve Ters Orantı Sezgisi"
  },
  {
    "id": "fnd-fiz-04",
    "subjectId": "tyt-fizik",
    "title": "Grafikte Eğim ve Altındaki Alan"
  },
  {
    "id": "fnd-kim-01",
    "subjectId": "tyt-kimya",
    "title": "Madde Sınıfları (Element, Bileşik, Karışım)"
  },
  {
    "id": "fnd-kim-02",
    "subjectId": "tyt-kimya",
    "title": "Hâl Değişimi ve Tanecik Hareketi"
  },
  {
    "id": "fnd-kim-03",
    "subjectId": "tyt-kimya",
    "title": "Element Sembolleri ve Yüzde Hesabı"
  },
  {
    "id": "fnd-biy-01",
    "subjectId": "tyt-biyoloji",
    "title": "Canlı–Cansız Ayrımı ve Yapı Basamakları"
  },
  {
    "id": "fnd-biy-02",
    "subjectId": "tyt-biyoloji",
    "title": "Mikro ve Makro Biyolojik Ölçek"
  },
  {
    "id": "fnd-trk-01",
    "subjectId": "tyt-turkce",
    "title": "Sözcük–Cümle–Paragraf İnşa Mantığı"
  },
  {
    "id": "fnd-trk-02",
    "subjectId": "tyt-turkce",
    "title": "Kök–Ek Çözümleme ve Aktif Okuma"
  },
  {
    "id": "fnd-cog-01",
    "subjectId": "tyt-cografya",
    "title": "Yön, Ölçek ve Coğrafi Koordinat"
  },
  {
    "id": "fnd-tar-01",
    "subjectId": "tyt-tarih",
    "title": "Yüzyıl, Çağ ve MÖ–MS Zaman Çizgisi"
  },
  {
    "id": "fnd-fel-01",
    "subjectId": "tyt-felsefe",
    "title": "Argüman, Öncül ve Sonuç Okuma"
  },
  {
    "id": "fnd-din-01",
    "subjectId": "tyt-din",
    "title": "Temel İnanç ve Kavram Haritası"
  }
];

export const OSYM_TOPIC_BY_ID = new Map(OSYM_TOPICS.map((t) => [t.id, t]));
