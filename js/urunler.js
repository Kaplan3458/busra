/* ------------------------------------------------------------------
   SİTE AYARLARI VE ÜRÜN LİSTESİ
   Fiyat, ürün ya da numara değiştirmek için yalnızca bu dosyayı düzenleyin.
------------------------------------------------------------------- */

const AYARLAR = {
  // true  : üstte "hazırlık aşamasında" şeridi çıkar, Google'a kapalıdır.
  // false : site yayında. Örnek fiyat ve bilgiler gerçekleriyle değişince false yapın.
  hazirlik: true,

  // Başında 90 olacak, boşluk ve + olmayacak
  whatsapp: "905315559825",

  // Ana sayfanın büyük başlığı. Mevsime göre değiştirin: "Bu bahar rafta"
  baslik: "Bu kış rafta",

  // Workshop günleri. Boşken bölüm görünmez, tarihi geçenler kendiliğinden kalkar.
  // Örnek satır:  { tarih: "2027-01-16", saat: "14.00", konu: "Kupa yapımı", yer: 4 },
  workshopTarihleri: [
  ],

  // Müşteri yorumları. Yalnızca gerçek ve izin alınmış yorumları ekleyin. Boşken bölüm görünmez.
  // puan 1 ile 5 arası, konu "workshop" ya da "ürün". Ortalama kendiliğinden hesaplanır.
  // Workshop yorumları workshop sayfasında, hepsi ana sayfada görünür.
  // Örnek satır:  { puan: 5, konu: "workshop", yazi: "Yorum metni", kisi: "Ad S." },
  yorumlar: [
  ],

  // Taslak için örnek yorumlar. Bölümün altında "örnek" yazar.
  // Yalnızca hazirlik: true iken ve gerçek yorum yokken görünür, yayında kendiliğinden kalkar.
  ornekYorumlar: [
    { puan: 5, konu: "workshop", yazi: "Çok keyifli bir gündü. Hiç deneyimim yoktu ama kendi kupamla eve döndüm." },
    { puan: 5, konu: "workshop", yazi: "Arkadaşıma hediye kartı aldım, birlikte geldik. Atölye çok sıcak, anlatım çok sabırlıydı." },
    { puan: 5, konu: "workshop", yazi: "İki saat nasıl geçti anlamadım. Parçamı fırından çıkmış halde görmek çok güzeldi." },
    { puan: 5, konu: "ürün", yazi: "Kuşlu tabak fotoğraftakinden de güzel. Özenle paketlenmişti." }
  ],

  kategoriler: ["Kupalar", "Tabaklar", "Figürler", "Yılbaşı", "Sonbahar"],

  // Ana sayfadaki rafta duran parçalar (ürünün id'si, fonu silinmiş görsel, raftaki genişliği)
  raf: [
    { id: "kuslu-tabak",      gorsel: "img/raf-tabak.webp",   genislik: 25 },
    { id: "tatilci-kaz",      gorsel: "img/raf-kaz.webp",     genislik: 27 },
    { id: "yilbasi-kupasi",   gorsel: "img/raf-kupalar.webp", genislik: 20 },
    { id: "sosis-kopek-vazo", gorsel: "img/raf-sosis.webp",   genislik: 23 },
    { id: "fil-ve-kus",       gorsel: "img/raf-fil.webp",     genislik: 17 }
  ]
};

/* YENİ ÜRÜN EKLEMEK İÇİN
   1. Fotoğrafı img klasörüne koyun (küçük harf, Türkçe karakter ve boşluk yok: mavi-kase.jpg).
   2. Aşağıdaki { ... }, bloklarından birini kopyalayıp başa yapıştırın ve bilgilerini değiştirin.

   id          : adres için kısa ad. Her üründe farklı olmalı, sonradan değiştirmeyin.
   durum       : "Mevcut", "Tek parça" ya da "Satıldı"
   fotograflar : ilk fotoğraf listede görünür, istediğiniz kadar ekleyebilirsiniz.
   bilgiler    : istediğiniz satırı ekleyin ya da silin.
*/
const URUNLER = [
  {
    id: "kuslu-kupa-ve-tabak",
    ad: "Kuşlu kupa ve tabak",
    fiyat: 1650,
    durum: "Mevcut",
    kategoriler: ["Kupalar", "Tabaklar", "Sonbahar"],
    aciklama: "Başında yaprağıyla dalda duran küçük bir kuş. Çizimler ve kiremit rengi kenar çizgisi elde boyandığı için her takım biraz farklıdır.",
    fotograflar: [{ dosya: "img/kus-takim.jpg", tarif: "Sonbahar yapraklı, kuş çizimli kupa ve tabak" }],
    bilgiler: { "Tabak": "22 cm", "Kupa": "300 ml, tek başına 850 TL", "Bakım": "Elde yıkanmalı", "Teslimat": "Kargo ya da atölyeden" }
  },
  {
    id: "incir-yapragi-tabak",
    ad: "İncir yaprağı tabak",
    fiyat: 1100,
    durum: "Mevcut",
    kategoriler: ["Tabaklar"],
    aciklama: "Damarlarına kadar işlenmiş, koyu yeşil parlak sırlı bir incir yaprağı.",
    fotograflar: [{ dosya: "img/yaprak.jpg", tarif: "Koyu yeşil sırlı incir yaprağı tabak" }],
    bilgiler: { "Ölçü": "24 x 22 cm", "Bakım": "Elde yıkanmalı", "Teslimat": "Kargo ya da atölyeden" }
  },
  {
    id: "fil-ve-kus",
    ad: "Fil ve kuş",
    fiyat: 1350,
    durum: "Mevcut",
    kategoriler: ["Figürler"],
    aciklama: "Hortumunu kaldırmış gri bir fil ve kulağına konmuş küçük arkadaşı.",
    fotograflar: [
      { dosya: "img/fil.jpg", tarif: "Kulağına kuş konmuş gri fil figürü" },
      { dosya: "img/raf-fil.webp", tarif: "Fil figürü, düz fonda", duzFon: true }
    ],
    bilgiler: { "Ölçü": "12 x 9 cm", "Teslimat": "Kargo ya da atölyeden" }
  },
  {
    id: "kosan-tilki-servis-tabagi",
    ad: "Koşan tilki servis tabağı",
    fiyat: 1450,
    durum: "Mevcut",
    kategoriler: ["Tabaklar", "Sonbahar"],
    aciklama: "Yapraklar, mantarlar ve atkısıyla koşan bir tilki. Benekli beyaz sır üstüne elde çizildi.",
    fotograflar: [{ dosya: "img/tilki.jpg", tarif: "Koşan tilki çizimli benekli servis tabağı" }],
    bilgiler: { "Ölçü": "32 x 18 cm", "Bakım": "Elde yıkanmalı", "Teslimat": "Kargo ya da atölyeden" }
  },
  {
    id: "sosis-kopek-vazo",
    ad: "Sosis köpek vazo",
    fiyat: 1250,
    durum: "Mevcut",
    kategoriler: ["Figürler"],
    aciklama: "Kuyruğunun ucunda kuru çiçek taşıyan uzun bir sosis köpek.",
    fotograflar: [
      { dosya: "img/sosis.jpg", tarif: "Kuyruğunda çiçek taşıyan sosis köpek vazo" },
      { dosya: "img/raf-sosis.webp", tarif: "Sosis köpek vazo, düz fonda", duzFon: true }
    ],
    bilgiler: { "Ölçü": "20 cm uzunluk", "Teslimat": "Kargo ya da atölyeden" }
  },
  {
    id: "kuslu-tabak",
    ad: "Kuşlu tabak",
    fiyat: 950,
    durum: "Mevcut",
    kategoriler: ["Tabaklar"],
    aciklama: "Kütüğün üstünde dinlenen bir kuş, çevresinde ince dallar. Kenarı kiremit rengi.",
    fotograflar: [
      { dosya: "img/kus-tabak.jpg", tarif: "Kütük üstünde kuş çizimli tabak" },
      { dosya: "img/raf-tabak.webp", tarif: "Kuşlu tabak, düz fonda", duzFon: true }
    ],
    bilgiler: { "Ölçü": "Çap 21 cm", "Bakım": "Elde yıkanmalı", "Teslimat": "Kargo ya da atölyeden" }
  },
  {
    id: "tatilci-kaz",
    ad: "Tatilci kaz",
    fiyat: 1600,
    durum: "Mevcut",
    kategoriler: ["Figürler"],
    aciklama: "Mayosunu giymiş, güneş kremini almış, kırmızı bavuluyla tatile çıkan bir kaz.",
    fotograflar: [
      { dosya: "img/kaz.jpg", tarif: "Mayolu ve bavullu kaz figürü" },
      { dosya: "img/raf-kaz.webp", tarif: "Tatilci kaz, düz fonda", duzFon: true }
    ],
    bilgiler: { "Ölçü": "18 cm yükseklik", "Teslimat": "Kargo ya da atölyeden" }
  },
  {
    id: "pelerinli-ordek-takimi",
    ad: "Pelerinli ördek takımı",
    fiyat: 1650,
    durum: "Mevcut",
    kategoriler: ["Kupalar", "Tabaklar", "Sonbahar"],
    aciklama: "Turuncu pelerini ve kırmızı çizmeleriyle yağmura hazır bir ördek. Kupa ve tabak birlikte.",
    fotograflar: [{ dosya: "img/ordek-takim.jpg", tarif: "Pelerinli ördek çizimli kupa ve tabak" }],
    bilgiler: { "Tabak": "22 cm", "Kupa": "300 ml", "Bakım": "Elde yıkanmalı", "Teslimat": "Kargo ya da atölyeden" }
  },
  {
    id: "yilbasi-kupasi",
    ad: "Yılbaşı kupası",
    fiyat: 1200,
    durum: "Mevcut",
    kategoriler: ["Kupalar", "Yılbaşı"],
    aciklama: "Çoban püskülü ve baston şeker kabartmalı, benekli kupa. Fiyat tek kupa içindir.",
    fotograflar: [
      { dosya: "img/yilbasi-kupa.jpg", tarif: "Üst üste duran iki benekli yılbaşı kupası" },
      { dosya: "img/raf-kupalar.webp", tarif: "Yılbaşı kupaları, düz fonda", duzFon: true }
    ],
    bilgiler: { "Ölçü": "350 ml", "Bakım": "Elde yıkanmalı", "Teslimat": "Kargo ya da atölyeden" }
  },
  {
    id: "yilbasi-takimi",
    ad: "Yılbaşı takımı",
    fiyat: 2400,
    durum: "Mevcut",
    kategoriler: ["Kupalar", "Tabaklar", "Yılbaşı"],
    aciklama: "Kırmızı kenarlı bir tabak ve iki kupa. Üstünde küçük yılbaşı çizimleri var.",
    fotograflar: [{ dosya: "img/yilbasi-takim.jpg", tarif: "Kırmızı kenarlı yılbaşı tabağı ve iki kupa" }],
    bilgiler: { "Tabak": "24 cm", "Kupa": "300 ml, iki adet", "Bakım": "Elde yıkanmalı", "Teslimat": "Kargo ya da atölyeden" }
  },
  {
    id: "yilbasi-cuceleri",
    ad: "Yılbaşı cüceleri",
    fiyat: 1500,
    durum: "Mevcut",
    kategoriler: ["Figürler", "Yılbaşı"],
    aciklama: "Sivri şapkalı, uzun sakallı üç cüce. Fiyat üçü içindir.",
    fotograflar: [{ dosya: "img/cuceler.jpg", tarif: "Kırmızı ve yeşil şapkalı üç yılbaşı cücesi" }],
    bilgiler: { "Ölçü": "14 ile 18 cm arası", "Teslimat": "Kargo ya da atölyeden" }
  }
];
