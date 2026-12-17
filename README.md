<div align="center">

<img src="src/assets/images/comu-afro-logo.png" alt="ÇOMÜ AFRO logosu" width="112">

# ÇOMÜ AFRO Öğrenci Kulübü — Web Sitesi

**Farklı kültürler, ortak bir gelecek.**

Çanakkale Onsekiz Mart Üniversitesi AFRO Öğrenci Kulübü'nün web sitesi.
Beş dilde, her cihazda çalışan, sunucusuz ve ücretsiz yayınlanan statik bir site.

[**Siteyi aç →**](http://asadmaiga.me/comu-afro/)

![Deploy](https://github.com/asad-maiga/comu-afro/actions/workflows/deploy.yml/badge.svg)
![Statik site](https://img.shields.io/badge/site-statik-382478)
![Diller](https://img.shields.io/badge/diller-TR%20·%20EN%20·%20FR%20·%20AR%20·%20PT-7653CF)
![Bağımlılık](https://img.shields.io/badge/bağımlılık-yok-2B1B5E)

</div>

---

## İçindekiler

- [Özellikler](#özellikler)
- [Hızlı başlangıç](#hızlı-başlangıç)
- [Proje yapısı](#proje-yapısı)
- [İçerik güncelleme](#içerik-güncelleme)
- [Yayına alma](#yayına-alma)
- [Dokümantasyon](#dokümantasyon)
- [Bilinen sınırlamalar](#bilinen-sınırlamalar)

## Özellikler

| | |
| --- | --- |
| 🌍 **Beş dil** | Türkçe, İngilizce, Fransızca, Arapça (sağdan sola) ve Portekizce. İlk ziyarette tarayıcının dili seçilir, tercih hatırlanır. |
| 📱 **Her cihazda** | Telefon (dikey/yatay), tablet ve masaüstü için ayarlı düzen; dokunmatik ekranlarda en az 44 px dokunma alanları, yapışkan üst menü. |
| 📨 **Formlar** | Üyelik başvurusu, iletişim ve etkinlik kaydı formları [Formspree](https://formspree.io) üzerinden kulüp e-postasına gönderilir. Spam tuzağı içerir. |
| 💬 **Tek dokunuşla iletişim** | E-posta, WhatsApp, telefon ve Instagram ikonları. |
| 🖼️ **Galeri** | Albümler, parmakla kaydırma ve klavye destekli fotoğraf görüntüleyici. |
| 🔍 **Paylaşıma hazır** | Her sayfada başlık ve açıklama, Open Graph önizlemesi, `sitemap.xml`, `robots.txt`. |
| 🔒 **KVKK uyumlu bilgilendirme** | Beş dilde gizlilik politikası ve aydınlatma metni; çerez ve takip aracı yok. |
| ♿ **Erişilebilir** | Anlamlı HTML, klavyeyle gezinme, görünür odak, ekran okuyucu etiketleri, azaltılmış hareket tercihi. |
| 💸 **Ücretsiz** | Sunucu, veritabanı ve derleme aracı yok. GitHub Pages'te yayınlanır; `main`'e her gönderimde kendini günceller. |

**Teknoloji:** HTML5 · CSS3 (özel değişkenler, mantıksal özellikler, RTL) · Vanilla JavaScript · GitHub Actions · GitHub Pages

## Hızlı başlangıç

Gerekenler: [Node.js 18+](https://nodejs.org) ve Python 3 (yalnızca yerel sunucu için).

```bash
git clone https://github.com/asad-maiga/comu-afro.git
cd comu-afro

npm run dev       # geliştirme sunucusu: http://localhost:8080
npm run check     # JS sözdizimi + dosya bağlantıları kontrolü
npm run preview   # GitHub Pages'in sunacağı hâl: http://localhost:8081
```

`npm` kullanmak istemezseniz: `python -m http.server 8080 --directory src`

## Proje yapısı

```text
comu-afro/
├── src/                      ← yayınlanan her şey burada
│   ├── *.html                14 sayfa (index, about, events, gallery, contact …)
│   ├── assets/
│   │   ├── css/              tasarım sistemi: değişkenler → temel → bileşenler → sayfalar → RTL → mobil
│   │   ├── js/
│   │   │   ├── core/         yapılandırma (diller, form adresi), çeviri
│   │   │   ├── utils/        DOM ve tarih yardımcıları
│   │   │   ├── services/     içerik okuma, form gönderme
│   │   │   ├── components/   üst menü ve alt bilgi, iletişim ikonları, kulüp bölümleri
│   │   │   └── pages/        sayfa denetleyicileri
│   │   ├── images/           logo, görseller, paylaşım görseli
│   │   ├── icons/            favicon'lar
│   │   └── fonts/            Arapça yazı tipi (yerel)
│   ├── data/                 ← site içeriği: etkinlik, duyuru, yönetim, galeri …
│   └── locales/              arayüz metinleri (tr, en, fr, ar, pt)
├── scripts/
│   ├── build.mjs             src/ → _site/ (önbellek sürümü, SEO etiketleri, sitemap)
│   ├── check.mjs             proje kontrolleri (yayın sırasında da çalışır)
│   └── serve_pages.py        _site/ için GitHub Pages benzeri yerel sunucu
├── docs/                     dokümantasyon
├── .github/workflows/        otomatik yayın
└── package.json              komut kısayolları (bağımlılık yok)
```

Ayrıntılar: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

## İçerik güncelleme

İçeriğin tamamı `src/data/` içindeki küçük dosyalardadır. Kod bilgisi gerekmez: GitHub'da dosyayı açın, ✏️ ile düzenleyin, **Commit changes**'e basın.

| Ne değişecek? | Dosya |
| --- | --- |
| Etkinlik eklemek | [`src/data/events.js`](src/data/events.js) |
| Duyuru eklemek | [`src/data/announcements.js`](src/data/announcements.js) |
| Danışman ve yönetim kurulu | [`src/data/leadership.js`](src/data/leadership.js) |
| İletişim bilgileri, kuruluş tarihi, kulüp tanıtımı | [`src/data/settings.js`](src/data/settings.js) |
| Fotoğraflar ve albümler | [`src/data/albums.js`](src/data/albums.js) + `src/assets/images/` |
| Amaçlar, faaliyet alanları, üyelik bilgileri | [`src/data/club.js`](src/data/club.js) |
| Gizlilik politikası ve aydınlatma metni | [`src/data/privacy.js`](src/data/privacy.js) |
| Buton ve menü yazıları | `src/locales/*.js` |

Adım adım örnekler: [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md)

## Yayına alma

`main` dalına yapılan her gönderimde [GitHub Actions](.github/workflows/deploy.yml):

1. projeyi kontrol eder (`scripts/check.mjs`),
2. `src/`'yi `_site/`'a derler (önbellek sürümü, canonical ve Open Graph etiketleri, sitemap),
3. GitHub Pages'e yayınlar (1–2 dakika).

Kurulum, formlar ve alan adı: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

## Dokümantasyon

| Belge | İçerik |
| --- | --- |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | Klasörler, sayfanın nasıl oluştuğu, çok dillilik, CSS katmanları |
| [CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) | Etkinlik, duyuru, yönetim, fotoğraf ve iletişim bilgisi güncelleme |
| [DEVELOPMENT.md](docs/DEVELOPMENT.md) | Yerel çalışma, kontroller, kod kuralları, cihaz test listesi |
| [DEPLOYMENT.md](docs/DEPLOYMENT.md) | GitHub Pages, formlar, alan adı, yayın öncesi kontrol listesi |
| [ASSETS.md](docs/ASSETS.md) | Görsellerin kaynağı ve kullanım yeri |
| [CHANGELOG.md](CHANGELOG.md) | Sürüm notları |

## Bilinen sınırlamalar

- **Yönetim paneli yok.** İçerik GitHub üzerinden düzenlenir; her değişiklik bir commit'tir.
- **Etkinlik kayıtları sayılmaz.** Her kayıt e-posta olarak gelir; kontenjan veya katılımcı listesi tutulmaz.
- **İçerik JavaScript ile oluşturulur.** Arama motorları için her sayfanın sabit başlığı, açıklaması ve sitemap kaydı vardır.
- **Temsili görseller.** Galerideki fotoğraflar yapay zekâ ile üretilmiş örneklerdir; gerçek kulüp fotoğraflarıyla değiştirilecektir.
- **Formspree ücretsiz planı** ayda sınırlı sayıda gönderim kabul eder.

## Kulüp

**ÇOMÜ AFRO Öğrenci Kulübü** · Çanakkale Onsekiz Mart Üniversitesi, Sağlık Kültür ve Spor Daire Başkanlığı
E-posta: [afrocomu17@gmail.com](mailto:afrocomu17@gmail.com) · Instagram: [@afrocomu](https://www.instagram.com/afrocomu/)

Lisans henüz belirlenmedi. Logo ve kulüp içeriği ÇOMÜ AFRO Öğrenci Kulübü'ne aittir.
