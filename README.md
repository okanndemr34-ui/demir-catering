# Demir Catering — Next.js kaynak kodu

Next.js App Router ile hazırlanmıştır. Sunucuya ihtiyaç duymayan statik çıktı üretir.

## Çalıştırma

Node.js 22.9+ (önerilen: 24 LTS).

```sh
npm ci
npm run dev
npm test
npm run build
```

Üretim çıktısı `out/` klasörüdür. İstediğiniz statik sunucuda yayımlanabilir. Geliştirme sunucusu `http://localhost:3000` adresindedir.

## Dosya yapısı

- `app/`: sayfa, ana layout, metadata, robots, sitemap ve 404.
- `components/`: başlık, hizmetler, menü sekmeleri, fiyat kartları, teklif formu, galeri ve alt bilgi.
- `lib/catalog.js`: menü fiyatları ve iletişim bilgileri.
- `lib/pricing.js`: kişi aralıkları, tanışma/normal tarife ve tasarruf hesabı.
- `lib/whatsapp.js`: mesaj oluşturma ve güvenli hedef numarası seçimi.
- `lib/email.js`: aynı bilgilerle e-posta metni; adres `lib/site.js` içindeki `email` alanıdır.
- `lib/area-pages.js`: bölge sayfalarının metinleri.
- `lib/seo.js`: doğrulanmış işletme bilgileriyle Organization, Service ve FAQ yapılandırılmış verileri.
- `lib/images.js`: görsellerin dosya adı, gerçek boyutu ve ekrana göre kopyaları.
- `lib/weekly-menu.js`: sitede gösterilen örnek haftalık menü.
- `styles/site.css`: tasarımın tamamı (renkler, yazı tipleri, telefon düzeni).
- `public/assets/`: logo, yemek ve davet görselleri, afişler; `fonts/` Anton ve Barlow (SIL OFL 1.1).
- `tests/`: tarife sınırları ve WhatsApp mesaj testleri.

## İçerik ve SEO

Alan adı değişirse `lib/site.js` içindeki `url` alanını güncelleyin; canonical, sitemap ve sosyal paylaşım adresleri buradan türetilir. SEO meta verileri ve tüm menüler ilk HTML yanıtında yer alır. Schema FAQ verileri arama sonuçlarında zengin görünüm garantisi vermez. Dizine eklenme ve sıralama arama motoruna bağlıdır.

Fiyatlar `lib/catalog.js` içindedir; fiyat kartları ve hesaplayıcı bu tek kaynaktan beslenir. SSS metinleri ve SSS şeması `lib/faq.js` kaynağını paylaşır. Form veri saklamaz; WhatsApp mesajını veya e-postayı hazırlar, son gönderimi ziyaretçi yapar.

## Tasarım

Siyah zemin, kırmızı ve beyaz. Başlıklar Anton, etiketler Barlow Condensed, metin Barlow; afişlerle aynı yazı ailesi. Fotoğraflar 3:2 oranında durur, afişler 3:4 oranında ve kırpılmadan gösterilir. Fotoğrafların üzerine yazı gömülmez.
