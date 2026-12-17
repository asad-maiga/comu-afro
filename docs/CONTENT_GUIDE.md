# İçerik Rehberi

Bu rehber, kod bilmeyen bir kulüp üyesinin siteyi güncelleyebilmesi için yazıldı.

## Temel yöntem (GitHub web arayüzü)

1. [github.com/asad-maiga/comu-afro](https://github.com/asad-maiga/comu-afro) adresinde düzenlemek istediğiniz dosyayı açın.
2. Sağ üstteki ✏️ (**Edit this file**) simgesine tıklayın.
3. Değişikliği yapın; tırnak işaretlerine ve virgüllere dikkat edin.
4. **Commit changes…** → kısa bir açıklama yazın (ör. "Afrika Günleri etkinliği eklendi") → **Commit changes**.
5. 1–2 dakika sonra site kendiliğinden güncellenir. **Actions** sekmesinde yeşil ✓ görürseniz yayın başarılıdır; kırmızı ✗ görürseniz değişiklikte bir yazım hatası vardır ve canlı site eski hâlinde kalır.

> **Dil kuralı:** Her metin alanı `{ tr: '…', en: '…', fr: '…', ar: '…', pt: '…' }` biçimindedir. Eksik dil İngilizceye düşer; başlamak için `tr` ve `en` yeterlidir.
>
> **Tırnak kuralı:** Metin içinde kesme işareti kullanacaksanız düz `'` yerine `’` yazın (ör. `Çanakkale’de`). Düz `'` dosyayı bozar.

---

## Etkinlik eklemek

Dosya: [`src/data/events.js`](../src/data/events.js)

Dosyanın başındaki şablonu `return [` ile `];` arasına kopyalayıp doldurun:

```js
return [
  {
    id: 'evt-2027-afrika-gunleri',
    slug: 'afrika-kultur-gunleri-2027',
    category: 'culture',                    // culture | academic | community | career | social
    status: 'published',
    allowRegistration: true,                // kayıt formu gösterilsin mi?
    startDate: '2027-04-15T18:00:00+03:00', // tarih ve saat (Türkiye saati)
    location: { tr: 'ÇOMÜ Terzioğlu Yerleşkesi, Kongre Merkezi', en: 'ÇOMÜ Terzioğlu Campus, Congress Centre' },
    title:    { tr: 'Afrika Kültür Günleri', en: 'African Cultural Days' },
    summary:  { tr: 'Müzik, yemek ve ülke tanıtımlarıyla bir akşam.', en: 'An evening of music, food and country presentations.' },
    description: { tr: 'Ayrıntılı açıklama…', en: 'Full description…' },
    coverMediaId: 'med-cultural',           // galerideki bir fotoğrafın kimliği
    albumId: null
  }
];
```

- Birden fazla etkinlik için nesneleri virgülle ayırın.
- Geçmiş tarihli etkinlikler otomatik olarak "geçmiş" kısmında listelenir.
- Yalnızca **Kulüp Danışmanının ve üniversitenin onayladığı** etkinlikleri yayınlayın.

## Duyuru eklemek

Dosya: [`src/data/announcements.js`](../src/data/announcements.js). Şablon dosyanın başındadır.

- `pinned: true` duyuruyu en üstte tutar.
- `expiresAt: '2027-05-01T00:00:00+03:00'` verilirse duyuru o tarihten sonra kendiliğinden gizlenir.
- `status: 'draft'` duyuruyu yayınlamadan saklar.

## Yönetim kurulunu güncellemek

Dosya: [`src/data/leadership.js`](../src/data/leadership.js)

Her kişi tek satırdır:

```js
person('ldr-board-1', 10, 'board', 'Mufid Sime SAKA', { en: 'President', fr: 'Président', tr: 'Başkan', ar: 'الرئيس', pt: 'Presidente' }),
```

| Alan | Anlamı |
| --- | --- |
| `'ldr-board-1'` | Benzersiz kimlik |
| `10` | Sıra (küçük olan önce) |
| `'board'` | Grup: `advisor` (danışman), `board` (yönetim kurulu) |
| `'Mufid Sime SAKA'` | Ad soyad (her dilde aynı) |
| `{ … }` | Görev adı, beş dilde |

Yeni dönemde isimleri değiştirmek yeterlidir. Sayfada şu an yalnızca danışman ve yönetim kurulu bölümleri var; Denetleme Kurulu üyeleri eklenecekse sayfaya yeni bir bölüm gerekir (geliştiriciye iletin).

Kulüp isteği üzerine yönetim kurulu için **fotoğraf kullanılmaz**.

## İletişim bilgileri ve kuruluş tarihi

Dosya: [`src/data/settings.js`](../src/data/settings.js)

```js
foundedDate: '2026-10-14',
contact: {
  email: 'afrocomu17@gmail.com',
  instagram: 'afrocomu',          // @ olmadan
  phone: '+905446624521',         // uluslararası biçim
  whatsapp: '+905446624521',
  …
}
```

Boş bırakılan (`''`) kanalın ikonu sitede görünmez.

## Fotoğraf eklemek

1. Fotoğrafı **WebP** biçiminde, uzun kenarı en fazla **1600 px** ve tercihen **300 KB'den küçük** olacak şekilde hazırlayın ([squoosh.app](https://squoosh.app) ücretsizdir).
2. `src/assets/images/photos/` klasörüne yükleyin (GitHub'da **Add file → Upload files**). Dosya adında Türkçe karakter ve boşluk kullanmayın: `afrika-gunleri-2027-01.webp`.
3. [`src/data/albums.js`](../src/data/albums.js) içindeki `PHOTOS` listesine bir satır ekleyin:

```js
['med-afrika-gunleri-01', 'alb-afrika-gunleri', 'afrika-gunleri-2027-01.webp', false,
  L('Opening speech', 'Discours d’ouverture', 'Açılış konuşması', 'كلمة الافتتاح', 'Discurso de abertura'),
  L('Club president speaking on stage', '…', 'Sahnede konuşma yapan kulüp başkanı', '…', '…')],
```

   Sıra: kimlik, albüm kimliği, dosya adı, ana sayfa kaydırıcısında gösterilsin mi (`true`/`false`), başlık, `alt` metni. `L(...)` içindeki dil sırası: İngilizce, Fransızca, Türkçe, Arapça, Portekizce.

4. Yeni bir albüm için `ALBUMS` listesine bir kayıt ekleyin (`id`, `slug`, `order`, `coverMediaId`, `title`, `description`). `order` küçük olan önce gösterilir.

> **İzin:** Fotoğraflarda yüzü seçilebilen herkesin paylaşıma izin vermiş olması gerekir.
>
> **`alt` metni:** Görme engelli ziyaretçiler için fotoğrafta ne olduğunu bir cümleyle anlatın.

Yeni fotoğraf eklediğinizde [ASSETS.md](ASSETS.md) tablosunu da güncelleyin.

## Kulüp tanıtımı (amaçlar, faaliyetler, üyelik)

Dosya: [`src/data/club.js`](../src/data/club.js). Hakkımızda, Etkinlikler ve Üyelik sayfalarındaki bölümler buradan gelir. Her madde `L('İngilizce', 'Fransızca', 'Türkçe', 'Arapça', 'Portekizce')` biçimindedir; **sıra önemlidir**.

## Gizlilik politikası

Dosya: [`src/data/privacy.js`](../src/data/privacy.js). Beş dilde tam metin; **Türkçesi esastır**.

Şunlardan biri değişirse metin de **aynı gün** güncellenmelidir; aksi hâlde aydınlatma metni gerçeği yansıtmaz (KVKK m. 10):

- formlara yeni bir alan eklenmesi veya bir alanın kaldırılması,
- yeni bir hizmetin (form servisi, e-posta, analiz aracı, harita, video …) kullanılmaya başlanması,
- kulüp e-posta adresinin veya adresin değişmesi,
- saklama sürelerinin değişmesi.

Her değişiklikte beş dili de düzenleyin ve dosyanın başındaki `UPDATED` tarihini yenileyin.

## Arayüz metinleri

Menü, buton ve başlık yazıları `src/locales/<dil>.js` dosyalarındadır. Bir yazıyı değiştirirken **beş dosyada da** aynı anahtarı güncelleyin.

## Bir değişiklik siteyi bozarsa

GitHub'da **Actions** sekmesindeki kırmızı ✗'e tıklayın; hata mesajı hangi dosyanın hangi satırında sorun olduğunu söyler. Canlı site son başarılı hâlinde kalır. Geri almak için dosyanın **History** sayfasından önceki sürümü açıp içeriği geri yapıştırabilirsiniz.
