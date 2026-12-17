# Geliştirme

## Gereksinimler

- **Node.js 18+**: derleme ve kontrol betikleri için. Paket kurulumu yoktur; `npm install` gerekmez.
- **Python 3**: yerel sunucu için. Başka bir statik sunucu da olur (VS Code Live Server, `npx serve src`).

## Komutlar

| Komut | Ne yapar |
| --- | --- |
| `npm run dev` | `src/`'yi http://localhost:8080 adresinde sunar. Kaynak dosyalar doğrudan çalışır. |
| `npm run check` | Tüm JS dosyalarının sözdizimini ve HTML'deki her `src`/`href` dosyasının var olduğunu kontrol eder. Yayın sırasında da çalışır. |
| `npm run build` | `src/` → `_site/` derlemesi (varsayılan adres `http://localhost:8080/`). |
| `npm run preview` | Derler ve `_site/`'ı http://localhost:8081 adresinde GitHub Pages gibi sunar (bilinmeyen adres → `404.html`). |

Gerçek adresle derlemek için: `node scripts/build.mjs --base-url https://ornek.com/comu-afro/`

## Önbellek (`?v=`)

HTML dosyalarındaki her CSS/JS bağlantısında `?v=…` belirteci vardır. Yayında derleme bunu commit SHA'sı ile değiştirir, yani **yayın için elle bir şey yapmaya gerek yoktur**. Yerelde tarayıcı eski dosyayı gösterirse `Ctrl+Shift+R` ile sert yenileme yapın.

## Kod kuralları

- **Bağımlılık eklemeyin.** Site, derleme aracı veya paket olmadan çalışmak üzere tasarlandı.
- **DOM'u `D.el()` ile oluşturun**; `innerHTML` kullanmayın.
- **Yeni metin = beş dil.** Arayüz metni `src/locales/*.js` dosyalarının beşine de eklenir. Sayfaya özel kısa metinler, ilgili sayfa denetleyicisindeki `extra` nesnesinde tutulabilir.
- **Yön bağımsız CSS.** `left/right` yerine `inline-start/inline-end`, `margin-left` yerine `margin-inline-start` kullanın; Arapça otomatik olarak doğru görünür.
- **Dokunma alanları.** Tıklanabilir her öğe dokunmatik ekranda en az 44 px yüksekliğinde olmalı (`mobile.css` → `@media (pointer: coarse)`).
- **Form alanları en az 16 px yazı** boyutunda olmalı; aksi hâlde iOS Safari odaklanınca sayfayı yakınlaştırır.
- **Yeni sayfa eklerken:** mevcut bir HTML'i kopyalayın, `<title>`, açıklama ve `data-page` değerini değiştirin, denetleyiciye bir `render` fonksiyonu ekleyin, `scripts/build.mjs` içindeki `SITEMAP_PAGES` listesine yazın ve menüye bağlantı ekleyin (`public-shell.js`).
- **Dosya kodlaması** UTF-8, satır sonu LF, girinti 2 boşluk (`.editorconfig` ve `.gitattributes` bunu sağlar).

## Yayından önce elle test listesi

Otomatik kontrol sözdizimini yakalar, görünümü yakalamaz. Önemli bir değişiklikten sonra:

| Cihaz / boyut | Kontrol |
| --- | --- |
| Telefon 360–414 px (dikey) | Yatay kaydırma yok; **Menü** açılıyor, Esc/dışarı dokunma ile kapanıyor; formlarda yakınlaşma yok |
| Telefon yatay (≈ 844×390) | Üst menü ince, içerik görünüyor |
| Tablet 768 px | Kartlar iki sütun, metinler taşmıyor |
| iPad yatay 1024 px | Masaüstü menüsü sığıyor, dokunma alanları rahat |
| Masaüstü 1280–1920 px | İçerik ortalı, dil butonları görünür |
| **Arapça** | Sayfa sağdan sola; ikonlar ve oklar ayna; galeride kaydırma yönü doğru |
| Klavye | `Tab` ile tüm bağlantılara ulaşılıyor, odak çerçevesi görünüyor |
| Formlar | Gönderim sonrası yeşil başarı mesajı; e-posta kulüp adresine geliyor |

Tarayıcının geliştirici araçlarındaki cihaz modu (`F12` → `Ctrl+Shift+M`) çoğu durumu test eder; yine de büyük değişikliklerde gerçek bir iPhone ve Android telefonda bakılmalıdır.

## Git

- `main` dalına gönderilen her commit **canlı siteyi günceller**. Denemeleri ayrı bir dalda yapın.
- Commit mesajları İngilizce, kısa ve emir kipinde: `Add spring 2027 events`.
- Herkese açık depoda kişisel e-posta görünmemesi için GitHub'ın `noreply` adresini kullanın (**Settings → Emails → Keep my email addresses private**).
- `docs/private/` ve `.verification/` yerel çalışma klasörleridir; git'e girmez.
