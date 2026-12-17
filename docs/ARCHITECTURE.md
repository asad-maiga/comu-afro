# Mimari

Site **derleme aracı olmayan statik bir uygulamadır**: tarayıcı HTML'i yükler, JavaScript içeriği `src/data/` dosyalarından okuyup sayfayı oluşturur. Sunucu tarafı kod, veritabanı veya paket bağımlılığı yoktur.

## Klasörler

| Yol | Görev |
| --- | --- |
| `src/` | Yayınlanan sitenin tamamı. GitHub Pages yalnızca bunun derlenmiş hâlini (`_site/`) sunar. |
| `src/*.html` | Her sayfa için ince bir kabuk: `<head>` (başlık, açıklama, stiller, betikler) ve boş `#site-header-host`, `<main>`, `#site-footer-host`. |
| `src/assets/css/` | Tasarım sistemi (aşağıda). |
| `src/assets/js/` | Uygulama kodu (aşağıda). |
| `src/data/` | Site içeriği. Her dosya `window.COMU_AFRO.CONTENT` altına bir fonksiyon ekler. |
| `src/locales/` | Arayüz metinleri; her dil bir dosya. |
| `scripts/` | Derleme, kontrol ve yerel önizleme araçları. Yayınlanmaz. |
| `docs/` | Bu belgeler. Yayınlanmaz. |
| `_site/` | Derleme çıktısı (git'e girmez). |

## Bir sayfa nasıl oluşur?

```text
HTML yüklenir
  └─ <script defer> dosyaları sırayla çalışır:
       core/config.js         → COMU_AFRO.CONFIG (diller, saat dilimi, form adresi)
       utils/dom.js           → COMU_AFRO.DOM   (D.el, dil seçimi, tarih biçimi)
       locales/*.js           → COMU_AFRO.LOCALES
       core/i18n.js           → COMU_AFRO.I18n  (I.t('nav.home'))
       data/*.js              → COMU_AFRO.CONTENT (settings, events, albums …)
       services/*.js          → DataService (içerik okuma), FormService (form gönderme)
       components/*.js        → PublicShell, ContactIcons, ClubBlocks
       pages/public-*.js      → sayfa denetleyicisi
  └─ DOMContentLoaded
       denetleyici <body data-page="…"> değerine bakar
       PublicShell.initPublicPage(sayfa, render)
         ├─ dili ve yönü (ltr/rtl) uygular, sekme başlığını yazar
         ├─ üst menüyü ve alt bilgiyi çizer
         └─ render() → <main> içeriğini çizer
```

Dil değiştirildiğinde seçim `localStorage`'a yazılır ve aynı `render()` yeniden çalışır; sayfa yenilenmez.

### Kurallar

- **DOM yalnızca `D.el(etiket, öznitelikler, çocuklar)` ile oluşturulur.** `innerHTML` kullanılmaz; içerik her zaman metin olarak eklenir. Bu, XSS riskini ortadan kaldırır.
- **Modüller global ad alanına bağlanır** (`window.COMU_AFRO`). Paketleyici olmadığı için yükleme sırası HTML'deki `<script>` sırasıdır.
- **Çok dilli alanlar** `{ tr, en, fr, ar, pt }` nesneleridir. `D.pickLocalized(alan, dil)` istenen dili, yoksa İngilizceyi döndürür.

## JavaScript modülleri

| Dosya | Sorumluluk |
| --- | --- |
| `core/config.js` | Desteklenen diller, varsayılan dil, saat dilimi, **form servisi adresi** |
| `core/i18n.js` | `I.t(anahtar, dil)` ile arayüz metni |
| `utils/dom.js` | `el`, `clear`, `getLang`/`setLang`, `formatDate`, `pickLocalized`, dialog yardımcıları |
| `services/data-service.js` | `src/data/` içeriğini okur, filtreler (yayın durumu, tarih), sıralar |
| `services/form-service.js` | Form alanları, onay kutusu, spam tuzağı, gönderim ve durum mesajları |
| `components/public-shell.js` | Üst menü, mobil menü, alt bilgi, dil seçimi, fotoğraf görüntüleyici |
| `components/contact-icons.js` | E-posta / WhatsApp / telefon / Instagram ikon butonları |
| `components/club-blocks.js` | Amaçlar, faaliyet alanları, ilkeler, üyelik ve yönetim notları bölümleri |
| `pages/public-home.js` | Ana sayfa |
| `pages/public-events.js` | Etkinlik listesi ve detay |
| `pages/public-gallery.js` | Galeri ve albüm |
| `pages/public-community.js` | Hakkımızda, yönetim, duyurular, rehber, üyelik, iletişim, gizlilik (`data/privacy.js`), 404 |

## CSS katmanları

Stiller bu sırayla yüklenir; sonraki dosya öncekini ezebilir.

| Dosya | İçerik |
| --- | --- |
| `variables.css` | Renkler, boşluklar, köşe yarıçapları, gölgeler, yazı tipleri (tasarım belirteçleri) |
| `base.css` | Sıfırlama, tipografi, odak stili |
| `components.css` | Buton, etiket, panel, form alanı, uyarı kutusu, fotoğraf görüntüleyici, iletişim ikonları |
| `layout.css` | Üst menü, mobil menü, alt bilgi, kapsayıcılar |
| `pages.css` | Sayfaya özel bölümler (kahraman alanı, kartlar, yönetim, kuruluş kartı …) |
| `animations.css` | Geçişler ve `prefers-reduced-motion` |
| `rtl.css` | Arapça için sağdan sola düzeltmeler |
| `mobile.css` | Kırılım noktaları, dokunmatik ekran (`pointer: coarse`) ve yatay telefon ayarları |

**Kırılım noktaları:** 640 px (büyük telefon), 860 px (iki sütun), 980 px (masaüstü menüsü), 1366 px (tam dil satırı).
Mümkün olan her yerde mantıksal özellikler (`margin-inline`, `padding-block`, `inset-inline-start`) kullanılır; böylece aynı CSS hem soldan sağa hem sağdan sola çalışır.

## Derleme (`scripts/build.mjs`)

1. `src/` içindeki `assets/`, `data/`, `locales/` klasörlerini `_site/`'a kopyalar (`.md` hariç).
2. Her HTML'de `?v=` önbellek belirtecini commit SHA'sı ile değiştirir; ziyaretçiler hep güncel dosyayı alır.
3. `canonical`, Open Graph ve Twitter etiketlerini ekler.
4. `404.html`'e sabit `<base>` ekler (iç içe adreslerde de stiller yüklensin diye).
5. `sitemap.xml`, `robots.txt` ve `.nojekyll` üretir; `src/CNAME` varsa kopyalar.

## Güvenlik ve gizlilik

- Tarayıcıda yalnızca seçilen arayüz dili saklanır (`localStorage`). Çerez yok, analiz aracı yok.
- Form verisi yalnızca kullanıcı onay kutusunu işaretleyip gönderdiğinde Formspree'ye iletilir.
- Formspree adresi tasarım gereği herkese açıktır; gizli anahtar içermez.
