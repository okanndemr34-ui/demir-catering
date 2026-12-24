import { packages } from "./catalog.js";
import { money, personnelPrice } from "./pricing.js";

const staffIntro = `Standart ${money(packages.standart.price)} + KDV, Premium ${money(packages.premium.price)} + KDV`;

// Örnek hesap satırları fiyatı her zaman lib/catalog.js üzerinden alır
function exampleRow(label, key, count) {
  return {
    label,
    count,
    intro: money(personnelPrice(key, count, "intro") * count),
    regular: money(personnelPrice(key, count, "regular") * count),
  };
}

const parent = { label: "Personel Yemeği", path: "/personel-yemegi/" };

// Bölgeye özel personel yemeği sayfalarının tek metin kaynağı
export const areaPages = {
  esenyurt: {
    slug: "esenyurt-personel-yemegi",
    path: "/esenyurt-personel-yemegi/",
    area: "Esenyurt",
    parent,
    label: "Esenyurt Personel Yemeği",
    packagesTitle: "Paketler ve fiyatlar",
    packagesText:
      "Paketi seçin, kişi sayınızı yazın. Tahmini tutarı formda hemen görürsünüz.",
    faqTitle: "Esenyurt için sık sorulanlar",
    title: "Esenyurt Personel Yemeği ve Tabldot | Demir Catering",
    description: `Esenyurt’ta atölye, fabrika ve ofislere günlük personel yemeği. Küçük ekipler için de fiyat belli: ilk hafta ${money(packages.standart.price)} + KDV. WhatsApp’tan teklif alın.`,
    h1: ["Esenyurt’ta", "personel yemeği"],
    summary:
      "Küçük atölyeden üretim hattına, Esenyurt’taki ekipler için kişi başı fiyatı belli öğün.",
    intro:
      "Birkaç kişilik atölyeden kalabalık üretim hattına, Esenyurt’taki ekibiniz için çorbası, ana yemeği ve yardımcı yemeğiyle tam bir öğün. Kişi sayınızı yazın, fiyatınızı hemen görün.",
    photo: "personel",
    imageAlt:
      "Esenyurt’taki iş yerleri için tavuk sote, pilav ve salatadan oluşan personel yemeği örnek sunumu",
    defaultPackage: "standart",
    serviceName: "Esenyurt personel yemeği ve tabldot catering",
    highlights: [
      `İlk hafta kişi başı ${staffIntro}`,
      "Fiyat tablosu 1 kişiden başlar, küçük ekipler de fiyatını görür",
      "Akçaburgaz ve Kıraç’taki üretim tesislerinden merkezdeki ofislere",
    ],
    local: {
      heading: "Atölye başka, ofis başka",
      lead: "Esenyurt’ta dikim atölyesinden makine imalatına, ofisten mağazaya çok farklı iş yerleri var. Yemek planını sizinkinin düzenine göre kuralım.",
      cards: [
        {
          title: "Küçük atölyeler",
          text: "Ekibiniz 20 kişiyi geçmiyorsa da kişi başı fiyatınız bellidir. Tekstil, ayakkabı veya makine atölyeniz için kişi sayısını ve mola saatini yazmanız yeterli.",
        },
        {
          title: "Üretim tesisleri",
          text: "Akçaburgaz ve Kıraç çevresindeki tesislerde ekip büyüdükçe kişi başı fiyat düşer. 21 ve 51 kişide bir alt fiyata geçersiniz.",
        },
        {
          title: "Ofis ve mağazalar",
          text: "Yemekhaneniz yoksa bunu notlara ekleyin. Yemeğin nasıl teslim edileceğini ve servis ihtiyacınızı teklifte birlikte netleştirelim.",
        },
      ],
      exampleTitle: "Esenyurt’ta bir atölye günde ne öder?",
      exampleNote:
        "Standart paket, bir günlük menü tutarı. KDV hariçtir; teslimat ve servis kapsamı teklifinizde ayrıca yazılır.",
      examples: [
        exampleRow("Küçük atölye", "standart", 15),
        exampleRow("Orta ölçekli imalathane", "standart", 35),
        exampleRow("Üretim tesisi", "standart", 60),
      ],
      checklistTitle: "Esenyurt için teklif isterken yazın",
      checklist: [
        "Mahalleniz ve açık adresiniz",
        "Site veya iş hanındaysanız blok, kat ve kapı numarası",
        "Öğle molanızın saati",
        "Haftada kaç gün yemek istediğiniz",
      ],
    },
    faqs: [
      {
        question: "Esenyurt’un hangi mahallelerine yemek gönderiyorsunuz?",
        answer:
          "Esenyurt hizmet bölgemizdedir. Mahallenizi ve açık adresinizi yazın, adresinize uygun teslimat saatini teklif sırasında netleştirelim.",
      },
      {
        question: "10–15 kişilik bir atölye için de fiyat alabilir miyim?",
        answer: `Evet. 1–20 kişi aralığında ilk hafta ${staffIntro}; sonrasında Standart ${money(packages.standart.regular[0])} + KDV, Premium ${money(packages.premium.regular[0])} + KDV uygulanır. Teslimat planına göre uygunluğu teklif sırasında teyit ederiz.`,
      },
      {
        question: "Ekibimiz büyürse fiyat değişir mi?",
        answer: `Evet, kişi başı fiyat düşer. İlk haftadan sonra Standart paket 1–20 kişide ${money(packages.standart.regular[0])}, 21–50 kişide ${money(packages.standart.regular[1])}, 51–100 kişide ${money(packages.standart.regular[2])} + KDV’dir. Kişi sayısı değişikliğini nasıl bildireceğinizi teklifte netleştiririz.`,
      },
    ],
    faqIndexes: [1, 3, 4, 5],
  },
  hadimkoy: {
    slug: "hadimkoy-personel-yemegi",
    path: "/hadimkoy-personel-yemegi/",
    area: "Hadımköy",
    parent,
    label: "Hadımköy Personel Yemeği",
    packagesTitle: "Paketler ve fiyatlar",
    packagesText:
      "Paketi seçin, kişi sayınızı yazın. Tahmini tutarı formda hemen görürsünüz.",
    faqTitle: "Hadımköy için sık sorulanlar",
    title: "Hadımköy Personel Yemeği: Fabrika ve Depo | Demir Catering",
    description: `Hadımköy’deki fabrika, depo ve lojistik tesislerine vardiya düzeninize göre personel yemeği. 100 kişi üzeri özel teklif, ilk hafta ${money(packages.standart.price)} + KDV.`,
    h1: ["Hadımköy’de", "personel yemeği"],
    summary:
      "Fabrika, depo ve lojistik tesisleri için vardiyaya göre planlanan personel yemeği.",
    intro:
      "Ağır işte çalışan ekip doyurucu yemek ister. Hadımköy’deki tesisinizin vardiya saatlerini ve her vardiyadaki kişi sayısını paylaşın, yemek planını buna göre hazırlayalım.",
    photo: "personel",
    imageAlt:
      "Hadımköy’deki fabrika ve depolar için tavuk sote, pilav ve salatadan oluşan personel yemeği örnek sunumu",
    defaultPackage: "premium",
    serviceName: "Hadımköy fabrika ve depo personel yemeği",
    highlights: [
      "Vardiya düzeninize ve kişi sayınıza göre planlama",
      "51–100 kişide en düşük tarife, 100 kişi üzerinde özel teklif",
      `İlk hafta kişi başı ${staffIntro}`,
    ],
    local: {
      heading: "Plan vardiyayla başlar",
      lead: "Hadımköy’deki bir tesiste üretim hattı, depo ve yükleme rampası aynı anda mola vermeyebilir. Bu yüzden önce saatlerinizi ve tesisinizin giriş düzenini soruyoruz.",
      cards: [
        {
          title: "Vardiyalı fabrikalar",
          text: "Vardiya saatlerini ve her vardiyada kaç kişinin yiyeceğini ayrı ayrı yazın. Hangi öğünlerin hangi saatte uygun olduğunu teklifte netleştirelim.",
        },
        {
          title: "Depo ve lojistik",
          text: "Kişi sayınız yoğun günlerde artıyorsa normal ve yoğun gün sayınızı birlikte verin. Teklifi konuşurken iki durumu da hesaba katalım.",
        },
        {
          title: "Ağır iş, doyurucu öğün",
          text: "Premium paket; ana yemek, yardımcı yemek, çorba ve salatanın yanına tatlı ve içecek ekler. Ekmek ve su iki pakette de vardır.",
        },
      ],
      exampleTitle: "Hadımköy’de bir tesis günde ne öder?",
      exampleNote:
        "Premium paket, bir günlük menü tutarı. KDV hariçtir; teslimat ve servis kapsamı teklifinizde ayrıca yazılır. 100 kişi üzeri için özel teklif verilir.",
      examples: [
        exampleRow("Depo ekibi", "premium", 40),
        exampleRow("Üretim hattı", "premium", 75),
        exampleRow("Fabrika", "premium", 100),
      ],
      checklistTitle: "Hadımköy için teklif isterken yazın",
      checklist: [
        "Vardiya saatleri ve her vardiyadaki kişi sayısı",
        "Güvenlik girişi veya araç kaydı gerekip gerekmediği",
        "Yemeğin bırakılacağı yer: yemekhane, idari bina veya rampa",
        "Adresinizin bağlı olduğu ilçe ve mahalle",
      ],
    },
    faqs: [
      {
        question:
          "Adresim Hadımköy Yolu’nda ama ilçem Esenyurt görünüyor, fark eder mi?",
        answer:
          "Hayır. Hadımköy, Arnavutköy’e bağlı bir mahalle; Hadımköy Yolu üzerindeki bazı adresler ise Esenyurt’tadır. İki bölgeye de hizmet veriyoruz. Doğru planlama için ilçe ve mahallenizi mutlaka yazın.",
      },
      {
        question: "Gece vardiyası için yemek isteyebilir miyiz?",
        answer:
          "Vardiya saatlerinizi ve gece çalışan kişi sayısını teklif notuna yazın. Saatin uygunluğunu ve teslimat kapsamını teklif sırasında size bildirelim.",
      },
      {
        question: "100 kişiden kalabalığız, fiyatı nasıl öğreniriz?",
        answer:
          "Sitedeki fiyat tablosu 100 kişiye kadardır. Daha kalabalık tesislere özel teklif hazırlıyoruz. Toplam kişi sayısını, vardiya dağılımını ve haftalık gün sayısını iletmeniz yeterli.",
      },
    ],
    faqIndexes: [1, 3, 4, 5],
  },
};

export const areaPageList = Object.values(areaPages);
