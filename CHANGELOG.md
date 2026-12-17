# Sürüm Notları

Biçim [Keep a Changelog](https://keepachangelog.com/tr-TR/1.1.0/) esas alınarak yazılmıştır.

## [Yayınlanmadı]

### Değişti
- Proje yapısı: yayınlanan tüm dosyalar `src/` altına taşındı; içerik `src/data/` altında tek düzeye indirildi (`data/demo/*` → `data/*`, `data/club/charter.js` → `data/club.js`).
- Kod içindeki adlar sadeleştirildi: `DEMO_DATA` → `CONTENT`, `CharterBlocks` → `ClubBlocks`.
- Dokümantasyon baştan yazıldı: README, mimari, içerik rehberi, geliştirme, yayın ve görseller belgeleri.

### Eklendi
- Kulübün gerçek fotoğrafları: 6 albümde 14 fotoğraf (tanıtım günleri, dil dersleri ve Speaking Club, doğa gezisi, sertifika töreni, futbol, ülke tanıtımı). Ana sayfa, faaliyet kartları ve galeri bu fotoğrafları kullanıyor.
- Beş dilde Gizlilik Politikası ve Aydınlatma Metni (KVKK m. 10–11, 5651 künye bilgisi); içindekiler ve bölüm bağlantıları.
- `npm run dev | check | build | preview` komutları (bağımlılık yok).
- `scripts/check.mjs`: JS sözdizimi ve kırık dosya bağlantısı kontrolü; yayın sırasında da çalışır.
- `.editorconfig`, `.gitattributes`, duyurular için kopyala-doldur şablonu.

### Düzeltildi
- Form onay kutusu artık metni okuduğunuzu teyit eder ve verilerin yurt dışındaki hizmetlerden geçeceğini söyler (aydınlatma ≠ rıza).
- Menüde, sekme başlığında ve 404 sayfasında kalan eski “Demo” ve “geçici merkez” ifadeleri.

### Kaldırıldı
- Yapay zekâ ile üretilmiş 6 temsili görsel ve “temsili görsel” uyarısı.
- Kullanılmayan 11 görsel (eski geçici logolar, kurgusal avatarlar, kullanılmayan fotoğraflar).
- Hiçbir sayfanın okumadığı kod ve içerik: dil dosyalarında her dilde 158 metinden kullanılmayan 100’ü, 6 kullanılmayan yardımcı fonksiyon, eski bilet kartı ve sayfa başlığı stilleri, 3 CSS değişkeni, `settings.js` içindeki okunmayan alanlar ve Web3Forms kalıntıları.

## 2026-12-17

### Eklendi
- Gerçek kulüp bilgileri: kuruluş tarihi (14 Ekim 2026), akademik danışman, 9 kişilik yönetim kurulu, kulüp e-postası.
- Instagram (@afrocomu), telefon ve WhatsApp; iletişim kanalları tıklanabilir ikonlar olarak.
- Formların Formspree ile e-postaya bağlanması.

### Düzeltildi
- Yapışkan üst menü hiçbir ekranda çalışmıyordu.
- iOS Safari'de dil seçicilerine dokununca sayfa yakınlaşıyordu.
- Dokunmatik ekranlarda (iPad yatay dahil) 44 px dokunma alanları.
- Yatay telefonda daha ince üst menü; mobil menüde düzenli dil ızgarası.
- Arapçada galeri kaydırma ve ok tuşları okuma yönüne göre çalışıyor.
- Galeri kapak görselinde sayfa kayması.

## 2026-12-15

### Eklendi
- GitHub Pages için ücretsiz, sunucusuz yayın (GitHub Actions, sitemap, Open Graph).
- Kulüp içeriği: amaçlar, faaliyet alanları, ilkeler, üyelik ve kulüp organları.
- Beş dil desteği (TR, EN, FR, AR, PT) ve duyarlı tasarım.
