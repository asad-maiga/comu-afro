# Yayına Alma (GitHub Pages — ücretsiz)

Site tamamen statiktir; sunucu, veritabanı veya ücretli barındırma gerekmez.

| | |
| --- | --- |
| **Depo** | [github.com/asad-maiga/comu-afro](https://github.com/asad-maiga/comu-afro) (herkese açık) |
| **Canlı adres** | http://asadmaiga.me/comu-afro/ |
| **İş akışı** | [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) |
| **Form servisi** | Formspree, adres [`src/assets/js/core/config.js`](../src/assets/js/core/config.js) içinde |

## Nasıl çalışır?

`main` dalına her gönderimde GitHub Actions şunları yapar:

```text
checkout → Node 22 → scripts/check.mjs → scripts/build.mjs → _site/ → GitHub Pages
```

Kontrol başarısız olursa yayın yapılmaz ve canlı site son başarılı hâlinde kalır. Durumu depodaki **Actions** sekmesinden izleyebilirsiniz; yayın genelde 1–2 dakika sürer.

## İlk kurulum (yeni bir depoya taşınırsa)

1. GitHub'da herkese açık bir depo oluşturun ve kodu gönderin:
   ```bash
   git remote add origin https://github.com/<kullanici>/comu-afro.git
   git push -u origin main
   ```
2. **Settings → Pages → Build and deployment → Source: GitHub Actions** seçin.
3. **Actions** sekmesinde "Deploy to GitHub Pages" iş akışının yeşil olmasını bekleyin.
   Site `https://<kullanici>.github.io/comu-afro/` adresinde açılır.

## Formlar (Formspree)

Üyelik, iletişim ve etkinlik kaydı formları [Formspree](https://formspree.io) üzerinden e-postaya iletilir. Ücretsiz plan ayda sınırlı sayıda gönderim kabul eder.

1. Formspree'de hesap açın, **+ New Form** ile bir form oluşturun ve bildirimin gideceği e-postayı (kulüp adresi) seçin.
2. Formspree'nin gönderdiği **doğrulama e-postasındaki bağlantıya tıklayın**. Doğrulanmamış adrese hiçbir gönderim iletilmez.
3. Formun adresini (`https://formspree.io/f/xxxxxxxx`) `config.js` içine yazın:
   ```js
   forms: Object.freeze({
     endpoint: 'https://formspree.io/f/xxxxxxxx',
     accessKey: ''
   })
   ```
4. Siteden bir deneme mesajı gönderin; Formspree panelindeki **Submissions** listesinde ve e-posta kutusunda (gerekirse **Spam** klasöründe) görünmelidir.

Bu adres tasarım gereği herkese açıktır ve depoya yazılması güvenlidir. Her gönderiye formun türü (`membership`, `contact`, `event-registration`) ve ziyaretçinin dili eklenir. Görünmeyen bir tuzak alanı (`_gotcha`) basit spam botlarını engeller; gerekirse Formspree panelinden ek koruma açılabilir.

`endpoint` boş bırakılırsa formlar **gönderim yapmaz** ve ziyaretçiye bunu açıkça söyler.

**Mesaj gelmiyorsa:** Formspree → form → **Submissions** (ve **Spam**) bölümüne bakın. Gönderi oradaysa sorun e-posta tarafındadır: hedef adresin doğrulandığını ve gelen kutusunun spam klasörünü kontrol edin. Orada da yoksa tarayıcı konsolundaki hatayı inceleyin.

## Özel alan adı

Site şu an kullanıcı sayfasının alan adı (`asadmaiga.me`) altında yayınlanıyor; bu ayar depoda değil, kullanıcı sayfası deposundadır.

Kulübe ait ayrı bir alan adı (ör. `comuafro.org`) kullanılacaksa:

1. `src/CNAME` dosyası oluşturup içine yalnızca alan adını yazın (derleme bunu `_site/`'a kopyalar).
2. Alan adı sağlayıcısında GitHub Pages DNS kayıtlarını ekleyin ([GitHub belgesi](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site)).
3. **Settings → Pages** altında alan adını girin, DNS doğrulandıktan sonra **Enforce HTTPS** kutusunu işaretleyin.

> **HTTPS:** Canlı adres şu an `http://` ile açılıyor. Kullanıcı sayfası deposunda **Settings → Pages → Enforce HTTPS** işaretlenmelidir; formlar ve tarayıcı uyarıları açısından önemlidir.

## Yayından önce kontrol listesi

- [x] Kuruluş tarihi, danışman, yönetim kurulu, iletişim kanalları
- [x] ÇOMÜ amblemli logonun kullanım onayı
- [x] Form servisinin bağlanması
- [ ] Formdan gönderilen deneme mesajının kulüp e-postasına ulaştığının doğrulanması
- [x] Gizlilik politikası ve aydınlatma metni (KVKK)
- [ ] Gizlilik metninin SKS Daire Başkanlığı / ÇOMÜ KVKK birimince gözden geçirilmesi
- [ ] Form verilerinin yurt dışına aktarımı için KVKK m. 9 dayanağının netleştirilmesi
- [ ] Denetleme Kurulu üyeleri
- [ ] Onaylı etkinlik ve duyurular
- [x] Temsili görsellerin gerçek fotoğraflarla değiştirilmesi
- [ ] Fotoğraflardaki kişilerin yayın izninin teyidi
- [ ] `https://` zorunlu hâle getirilmesi
- [ ] `npm run check` temiz ve [cihaz test listesi](DEVELOPMENT.md#yayından-önce-elle-test-listesi) tamam
