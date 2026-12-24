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
  beylikduzu: {
    slug: "beylikduzu-osb-personel-yemegi",
    path: "/beylikduzu-osb-personel-yemegi/",
    area: "Beylikdüzü",
    parent,
    label: "Beylikdüzü OSB Personel Yemeği",
    packagesTitle: "Paketler ve fiyatlar",
    packagesText:
      "Paketi seçin, kişi sayınızı yazın. Tahmini tutarı formda hemen görürsünüz.",
    faqTitle: "Beylikdüzü sanayi siteleri için sorular",
    title: "Beylikdüzü OSB ve Sanayi Siteleri Yemek | Demir Catering",
    description: `Birlik, Bakırcılar, Mermerciler, Beysan ve Haramidere sanayi sitelerindeki iş yerlerine personel yemeği. İlk hafta ${money(packages.standart.price)} + KDV, 51 kişide fiyat düşer.`,
    h1: ["Beylikdüzü OSB’ye", "personel yemeği"],
    summary:
      "Birlik, Bakırcılar, Mermerciler ve çevredeki sanayi siteleri için personel yemeği.",
    intro:
      "Beylikdüzü’ndeki sanayi sitelerinde üretim yapan ekipler için tabldot yemek. Sitenizin adını, blok numaranızı ve mola saatlerinizi yazın, teslimatı buna göre planlayalım.",
    photo: "personel",
    imageAlt:
      "Beylikdüzü sanayi sitelerindeki ekipler için tavuk sote, pilav ve salatadan oluşan personel yemeği örnek sunumu",
    defaultPackage: "standart",
    serviceName: "Beylikdüzü OSB ve sanayi siteleri personel yemeği",
    highlights: [
      "OSB içindeki ve dışındaki sanayi siteleri için planlama",
      "51. kişide bütün ekibin kişi başı fiyatı düşer",
      `İlk hafta kişi başı ${staffIntro}`,
    ],
    local: {
      heading: "Önce sitenizin adını yazın",
      lead: "Beylikdüzü OSB tek bir site değil. Birlik, Bakırcılar ve Pirinççiler ile Mermerciler siteleri OSB’nin içinde; Beysan, Haramidere ve Şirin siteleri dışında kalır. Aracın doğru kapıya gelmesi için site adı ve blok numarası gerekir.",
      cards: [
        {
          title: "Mermer, metal ve plastik üretimi",
          text: "Makineler durmasın diye ekip sırayla molaya çıkıyorsa her grubun saatini ve kişi sayısını ayrı yazın. Yemeğin geliş saatini ilk gruba göre konuşalım.",
        },
        {
          title: "Küçük imalat ve tamir atölyeleri",
          text: "Yemek yiyeceğiniz ayrı bir alan yoksa bunu baştan söyleyin. Tek tek kapta mı, toplu kapta mı istediğinizi teklifte netleştirelim.",
        },
        {
          title: "50 kişi sınırındaki fabrikalar",
          text: `Standart pakette 50 kişinin günlük tutarı ${money(personnelPrice("standart", 50, "regular") * 50)}, 51 kişinin ${money(personnelPrice("standart", 51, "regular") * 51)}’dir. Bir kişi fazla olmanız toplamı düşürür; sayınızı verirken bunu hesaba katın.`,
        },
      ],
      exampleTitle: "Sanayi sitesindeki bir fabrika günde ne öder?",
      exampleNote:
        "Standart paket, bir günlük menü tutarı. KDV hariçtir; teslimat ve servis kapsamı teklifinizde ayrıca yazılır.",
      examples: [
        exampleRow("Sınırın altı", "standart", 50),
        exampleRow("Sınırın üstü", "standart", 51),
        exampleRow("Büyük üretim tesisi", "standart", 90),
      ],
      checklistTitle: "Beylikdüzü OSB için teklif isterken yazın",
      checklist: [
        "Sanayi sitenizin adı, ada, blok ve kapı numarası",
        "Araç girişi için kayıt veya plaka bildirimi gerekip gerekmediği",
        "Mola grupları ve her grubun kişi sayısı",
        "Yemeği teslim alacak kişinin adı",
      ],
    },
    faqs: [
      {
        question:
          "OSB dışındaki sanayi sitelerine de yemek gönderiyor musunuz?",
        answer:
          "Beylikdüzü’nün tamamı hizmet bölgemizdedir; Beysan, Haramidere ve Şirin sanayi sitelerinden de teklif isteyebilirsiniz. Site adını ve blok numarasını yazın, teslimat saatini birlikte netleştirelim.",
      },
      {
        question: "Beysan Sanayi Sitesi’ndeyiz, hangi bölgeyi seçmeliyiz?",
        answer:
          "Beysan’ın bir bölümü Beylikdüzü’nde, bir bölümü Avcılar’dadır. İki ilçeye de hizmet veriyoruz, hangisini seçtiğiniz fiyatı değiştirmez. Açık adresinizi notlara eklemeniz yeterli.",
      },
      {
        question: "Kişi sayımız 50 ile 51 arasında değişiyorsa ne olur?",
        answer: `İlk haftadan sonra 21–50 kişi için Standart ${money(packages.standart.regular[1])}, 51–100 kişi için ${money(packages.standart.regular[2])} + KDV uygulanır. Sayınız günden güne değişiyorsa bunu yazın; hangi sayının esas alınacağını teklifte netleştirelim.`,
      },
    ],
    faqIndexes: [1, 3, 4, 5],
  },
  buyukcekmece: {
    slug: "buyukcekmece-personel-yemegi",
    path: "/buyukcekmece-personel-yemegi/",
    area: "Büyükçekmece",
    parent,
    label: "Büyükçekmece Personel Yemeği",
    packagesTitle: "Paketler ve fiyatlar",
    packagesText:
      "Paketi seçin, kişi sayınızı yazın. Tahmini tutarı formda hemen görürsünüz.",
    faqTitle: "Büyükçekmece için sık sorulanlar",
    title: "Büyükçekmece Personel Yemeği ve TÜYAP | Demir Catering",
    description: `Büyükçekmece’de fabrika, site ve otel çalışanlarına, TÜYAP’ta stant ekiplerine personel yemeği. İlk hafta kişi başı ${money(packages.standart.price)} + KDV. Teklif alın.`,
    h1: ["Büyükçekmece’de", "personel yemeği"],
    summary:
      "Fabrikaya düzenli, TÜYAP’taki stant ekibine fuar süresince planlanan yemek.",
    intro:
      "Mimarsinan ve Karaağaç’taki üretim tesislerinden TÜYAP’taki stant ekiplerine, sahil mahallelerindeki site ve otel çalışanlarına kadar. Kaç gün, kaç kişi olduğunuzu yazın, planı ona göre yapalım.",
    photo: "personel",
    imageAlt:
      "Büyükçekmece’deki fabrika, otel ve stant ekipleri için tavuk sote, pilav ve salatadan oluşan personel yemeği örnek sunumu",
    defaultPackage: "standart",
    serviceName: "Büyükçekmece personel yemeği ve fuar ekibi catering",
    highlights: [
      "Yıl boyu çalışan tesisler ve birkaç günlük fuar ekipleri",
      "Yaz ve kış kişi sayınız farklıysa ikisine göre teklif",
      `İlk hafta kişi başı ${staffIntro}`,
    ],
    local: {
      heading: "Fabrika her gün, fuar birkaç gün",
      lead: "Büyükçekmece’de bir üretim tesisinin yemeği aylarca aynı düzende gider. TÜYAP’taki bir stant ekibi ise yalnızca kurulum, fuar ve söküm günlerinde yemek ister. Bu iki işi ayrı planlıyoruz.",
      cards: [
        {
          title: "Fabrika ve imalathaneler",
          text: "Mimarsinan veya Karaağaç’taki tesisiniz için haftalık gün sayınızı ve öğle molanızı belirtin. Hafta içinde tekrar etmesini istemediğiniz yemekleri de ekleyin.",
        },
        {
          title: "TÜYAP’taki stant ekipleri",
          text: "Kurulum, fuar ve söküm günlerinin tarihlerini ve her gün kaç kişi olacağınızı ayrı yazın. Günler hafta sonuna denk geliyorsa bunu mutlaka belirtin, uygunluğu önceden konuşalım.",
        },
        {
          title: "Site, otel ve restoran çalışanları",
          text: "Mimaroba, Sinanoba veya Kumburgaz gibi sahil mahallelerinde ekip yazın büyüyebilir. Yaz ve kış sayınızı birlikte verin, teklif iki dönemi de kapsasın.",
        },
      ],
      exampleTitle: "Büyükçekmece’de bir ekip günde ne öder?",
      exampleNote:
        "Standart paket, bir günlük menü tutarı. KDV hariçtir; teslimat ve servis kapsamı teklifinizde ayrıca yazılır. Birkaç günlük fuar işleri için fiyatı teklifte teyit ederiz.",
      examples: [
        exampleRow("Site veya otel ekibi", "standart", 12),
        exampleRow("Stant kurulum ekibi", "standart", 25),
        exampleRow("Üretim tesisi", "standart", 80),
      ],
      checklistTitle: "Büyükçekmece için teklif isterken yazın",
      checklist: [
        "Mahalleniz; ilçe sahil boyunca uzun olduğu için saat buna bağlı",
        "Fuar içinse salon ve stant numaranız",
        "İşin sürekli mi, belirli tarihler arasında mı olduğu",
        "Mevsime göre değişen kişi sayınız",
      ],
    },
    faqs: [
      {
        question: "Yalnızca fuar günleri için personel yemeği alabilir miyiz?",
        answer:
          "Tarihleri ve her gün kaç kişi olacağınızı yazın. Gün sayısına, saate ve fuar alanının giriş kurallarına bakıp uygunluğu ve fiyatı size bildirelim.",
      },
      {
        question: "Standımızdaki ziyaretçilere ikram da hazırlıyor musunuz?",
        answer:
          "Evet, fuar ikramı ayrı bir iştir ve özel teklifle fiyatlanır. Teklif formunda “Özel gün / Organizasyon” seçeneğini işaretleyin, ziyaretçi sayınızı ve istediğiniz ikramı notlara yazın.",
      },
      {
        question: "TÜYAP’a teslimat için bizden ne istersiniz?",
        answer:
          "Araç ve malzeme girişinin kurallarını fuar yönetimi belirler. Giriş saatini ve izin gerekip gerekmediğini organizatörünüzden öğrenip salon ve stant numaranızla birlikte bize yazın.",
      },
    ],
    faqIndexes: [1, 3, 4, 5],
  },
  avcilar: {
    slug: "avcilar-personel-yemegi",
    path: "/avcilar-personel-yemegi/",
    area: "Avcılar",
    parent,
    label: "Avcılar Personel Yemeği",
    packagesTitle: "Paketler ve fiyatlar",
    packagesText:
      "Paketi seçin, kişi sayınızı yazın. Tahmini tutarı formda hemen görürsünüz.",
    faqTitle: "Avcılar için sık sorulanlar",
    title: "Avcılar Personel Yemeği: Ofis ve Atölye | Demir Catering",
    description: `Avcılar’da yemekhanesi olmayan ofis, klinik, mağaza ve atölyelere öğle yemeği. Fiyat 1 kişiden başlayan tabloda yazar: ilk hafta ${money(packages.standart.price)} + KDV. Teklif alın.`,
    h1: ["Avcılar’da", "personel yemeği"],
    summary:
      "Yemekhanesi olmayan ofis, klinik, mağaza ve atölyeler için günlük öğle yemeği.",
    intro:
      "Yemekhaneniz olmasa da ekibiniz öğlen çorbasıyla, ana yemeğiyle tam bir öğün yiyebilir. Kaç kişi olduğunuzu ve yemeği nerede yiyeceğinizi yazın, gerisini birlikte netleştirelim.",
    photo: "personel",
    imageAlt:
      "Avcılar’daki ofis, klinik ve atölyeler için tavuk sote, pilav ve salatadan oluşan personel yemeği örnek sunumu",
    defaultPackage: "standart",
    serviceName: "Avcılar ofis ve atölye personel yemeği",
    highlights: [
      "Yemekhanesi veya mutfağı olmayan iş yerleri için planlama",
      `21 kişide kişi başı fiyat ${money(packages.standart.regular[0])}’den ${money(packages.standart.regular[1])}’ye iner`,
      `İlk hafta kişi başı ${staffIntro}`,
    ],
    local: {
      heading: "Yemek nerede yenecek?",
      lead: "Kampüs çevresindeki bir ofisle Firuzköy yolundaki bir imalathanenin öğle düzeni aynı olmaz. Avcılar’da ilk sorumuz bu yüzden kişi sayısı değil, yemeğin yeneceği yer.",
      cards: [
        {
          title: "Ofis, klinik ve kurslar",
          text: "Toplantı odası ya da küçük bir mutfak yetiyorsa bunu yazın. Kapların nasıl olacağını, artanların ve boş kapların ne zaman alınacağını teklifte belirleyelim.",
        },
        {
          title: "Mağaza, kafe ve kuaförler",
          text: "Dükkân boş kalmasın diye ekip sırayla yiyorsa ilk ve son kişinin saatini belirtin. Yemeğin ne kadar bekleyeceği paketlemeyi değiştirir.",
        },
        {
          title: "Metal ve tekstil atölyeleri",
          text: "Firuzköy yolu çevresindeki atölyeniz için aracın yanaşabileceği noktayı ve kaçıncı katta olduğunuzu ekleyin.",
        },
      ],
      exampleTitle: "20 kişi mi, 21 kişi mi?",
      exampleNote:
        "Standart paket, bir günlük menü tutarı. İlk haftadan sonra 21. kişi günlük toplamı neredeyse hiç artırmaz. KDV hariçtir; teslimat ve servis kapsamı teklifinizde ayrıca yazılır.",
      examples: [
        exampleRow("Klinik veya küçük ofis", "standart", 8),
        exampleRow("Kalabalık ofis", "standart", 20),
        exampleRow("Bir kişi daha", "standart", 21),
      ],
      checklistTitle: "Avcılar için teklif isterken yazın",
      checklist: [
        "Yemeği yiyeceğiniz yer: mutfak, toplantı odası, atölye",
        "Bina adı, kat ve asansör olup olmadığı",
        "Aracın kısa süre durabileceği en yakın nokta",
        "Ekip sırayla yiyorsa ilk ve son saat",
      ],
    },
    faqs: [
      {
        question: "Yemekhanemiz yok, yine de personel yemeği alabilir miyiz?",
        answer:
          "Evet, teklif isteyebilirsiniz. Yemeği nerede yiyeceğinizi ve mutfağınızda ne olduğunu yazın. Tabak, çatal ve servis ihtiyacınızı teklifin kapsamında netleştiririz.",
      },
      {
        question: "8 kişilik bir ofise yemek gelir mi?",
        answer: `Fiyat tablomuz 1 kişiden başlar. 8 kişi için ilk hafta günlük menü tutarı Standart pakette ${money(personnelPrice("standart", 8, "intro") * 8)} + KDV’dir. Adresinize ve teslimat planına göre uygunluğu teklif sırasında teyit ederiz.`,
      },
      {
        question: "Ekipte her gün aynı kişi sayısı olmuyor, sorun olur mu?",
        answer:
          "Hangi günler kaç kişi olduğunuzu kabaca yazın. Sayıyı en geç ne zaman bildireceğinizi ve değişikliğin fiyata etkisini teklifte birlikte belirleriz.",
      },
    ],
    faqIndexes: [1, 3, 4, 5],
  },
};

export const areaPageList = Object.values(areaPages);
