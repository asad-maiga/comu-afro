# Yayına Alma Rehberi (GitHub Pages — ücretsiz)

Site tamamen statiktir; sunucu, veritabanı veya ücretli hosting gerekmez.

## 1. GitHub'a yükleme (bir kez)

1. GitHub'da yeni bir depo oluşturun (örn. `comu-afro`). Herkese açık (public) depo, ücretsiz hesapta Pages için gereklidir.
2. Bu klasörü depoya gönderin:
   ```bash
   git add .
   git commit -m "İlk sürüm"
   git remote add origin https://github.com/<kullanici>/comu-afro.git
   git push -u origin main
   ```
3. GitHub'da **Settings → Pages → Build and deployment → Source: GitHub Actions** seçin.
4. **Actions** sekmesinde "Deploy to GitHub Pages" iş akışının yeşil olmasını bekleyin. Site şu adreste açılır:
   `https://<kullanici>.github.io/comu-afro/`

Bundan sonra `main` dalına yapılan her push siteyi otomatik günceller (1–2 dakika).

## 2. Formları çalıştırma (ücretsiz)

Formlar (üyelik, iletişim, etkinlik kaydı) bir form servisi bağlanana kadar **demo modundadır**: hiçbir veri gönderilmez ve formda bunu söyleyen bir uyarı görünür.

İki ücretsiz seçenek var; birini seçin:

| Servis | Ücretsiz limit | Ne yapılır |
| --- | --- | --- |
| **Web3Forms** (önerilen) | Ayda 250 gönderim, kayıt gerekmez | [web3forms.com](https://web3forms.com) adresinde kulüp e-postasını girin, gelen **Access Key**'i alın. |
| **Formspree** | Ayda 50 gönderim | [formspree.io](https://formspree.io) hesabı açın, yeni form oluşturun, `https://formspree.io/f/xxxxxxx` adresini alın. |

Ardından [assets/js/core/config.js](../assets/js/core/config.js) dosyasında:

```js
forms: Object.freeze({
  endpoint: 'https://api.web3forms.com/submit',   // veya 'https://formspree.io/f/xxxxxxx'
  accessKey: 'web3forms-access-key'               // yalnızca Web3Forms için
})
```

Kaydedip push edin. Bu değerler herkese açık olacak şekilde tasarlanmıştır, depoya yazılması güvenlidir.

Formlar bağlandığında site otomatik olarak:
- "Demo" uyarılarını kaldırır,
- gizlilik sayfasında form verilerinin nasıl işlendiğini (KVKK) anlatan metni gösterir,
- her gönderide hangi formdan geldiğini (`form: membership | contact | event-registration`) ve ziyaretçinin dilini e-postaya ekler.

Spam koruması: görünmeyen bir tuzak alanı (honeypot) vardır. Formspree/Web3Forms panelinden ek olarak reCAPTCHA/hCaptcha açılabilir.

## 3. Özel alan adı (isteğe bağlı)

Örn. `comuafro.org`:
1. Kök dizine `CNAME` adında bir dosya ekleyin, içine sadece alan adını yazın.
2. Alan adı sağlayıcınızda GitHub Pages DNS kayıtlarını ekleyin ([GitHub belgesi](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site)).
3. **Settings → Pages** altında alan adını girin ve **Enforce HTTPS**'i işaretleyin.

## 4. İçerik güncelleme

İçerik `data/demo/*.js` dosyalarındadır (etkinlikler, duyurular, yönetim, galeri). GitHub web arayüzünde dosyayı açıp kalem simgesiyle düzenleyip "Commit" etmek yeterli; site otomatik güncellenir. Arayüz metinleri `locales/*.js` içindedir.

Push etmeden önce yerelde denemek için:

```bash
node scripts/build.mjs --base-url http://localhost:8081/
python scripts/serve_pages.py 8081 _site
```

## 5. Yayından önce kontrol listesi

- [ ] Kulüp başkanından: kuruluş tarihi, yönetim kadrosu, iletişim kanalları (`data/demo/settings.js`, `leadership.js`)
- [x] ÇOMÜ amblemli logonun herkese açık kullanımı için izin (teyit edildi)
- [ ] Temsili (yapay zekâ ile üretilmiş) görsellerin gerçek, izinli fotoğraflarla değiştirilmesi
- [ ] Gerçek etkinlik ve duyurular (şu an örnek/önerilen içerik)
- [ ] Form servisinin bağlanması ve bir deneme gönderimi
