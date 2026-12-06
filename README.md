# SAGG+ Web Sitesi

SAGG+ (Sinem Ali Gökten Grup İnşaat Mimarlık Akustik Müh. San. Tic. Ltd. Şti.) için
Next.js ile geliştirilmiş kurumsal web sitesi. Proje yönetimi için bir admin paneli içerir.

## Özellikler

- **Anasayfa**: Hero, Hizmetlerimiz, Projeler, Hakkımızda, İletişim bölümleri, dinamik
  koyu gradient arkaplan.
- **Projeler**: Glassmorphism kart slider'ı; bir projeye tıklanınca arkaplanı
  buzlu (blur) bir modal içinde görsel slaytı, başlık ve proje bilgileri açılır.
- **İletişim formu**: Gönderilen mesajlar veritabanına kaydedilir ve `/admin/messages`
  sayfasında listelenir. **E-posta gönderimi şu an aktif değildir** (bkz. aşağıdaki
  "E-posta gönderimini aktifleştirme" bölümü).
- **Footer**: tadilatbodrum.com ve ruhsat360.com girişim linkleri, ofis konumunu
  gösteren düşük opasiteli harita arkaplanı.
- **Admin paneli** (`/admin`): Şifre korumalı, proje ekleme/düzenleme/silme/sıralama,
  görsel yükleme, gelen iletişim mesajlarını görüntüleme.

## Teknoloji

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion ·
better-sqlite3 · Leaflet (harita) · jose (admin oturumu)

## Kurulum

```bash
npm install
cp .env.example .env
```

`.env` dosyasını açıp aşağıdaki değerleri doldurun:

```bash
ADMIN_USERNAME=admin
ADMIN_PASSWORD=guclu-bir-sifre-belirleyin
ADMIN_SESSION_SECRET=$(openssl rand -base64 48)   # rastgele üretin
```

Örnek projelerle başlamak isterseniz (isteğe bağlı, veritabanı boşsa çalışır):

```bash
node scripts/gen-placeholders.mjs   # örnek görselleri üretir
node scripts/seed.mjs               # örnek projeleri veritabanına ekler
```

## Geliştirme

```bash
npm run dev
```

## Production build & çalıştırma (VPS)

```bash
npm run build
npm start        # varsayılan olarak :3000 portunda çalışır
```

Sunucuda kalıcı çalıştırmak için `pm2` veya benzeri bir process manager, önünde de
Nginx/Caddy ile ters vekil (reverse proxy) + SSL kullanılması önerilir.

### Veri ve görsel depolama hakkında

Proje verileri `data/saggplus.db` (SQLite) dosyasında, admin panelden yüklenen
proje görselleri ise `public/uploads/` klasöründe tutulur. Bu klasörlerin
**sunucuda kalıcı bir diskte** olduğundan emin olun; sunucusuz (serverless,
örn. Vercel) barındırmada bu dosyalar her deploy'da sıfırlanır ve bu kurulum
biçimiyle uyumlu değildir.

## Admin Paneli

- Giriş: `/admin/login` — `.env` içindeki `ADMIN_USERNAME` / `ADMIN_PASSWORD` ile giriş yapılır.
- `/admin` — Projeleri listele, sırala (yukarı/aşağı oklar), düzenle, sil.
- `/admin/projects/new` — Yeni proje ekle: başlık, kategori, konum, yıl, kısa özet,
  detaylı açıklama ve görseller (JPG/PNG/WEBP/GIF, en fazla 10MB).
- `/admin/messages` — İletişim formundan gelen mesajları görüntüle.
- `/admin/akustik` — akustik.saggplus.com demo / tam lisans hesaplarını yönet (bkz. aşağıda).

## Akustik Hesap Aracı girişi (akustik.saggplus.com)

akustik.saggplus.com'daki SAGG Akustik Hesap Aracı'na giriş bu uygulama üzerinden yönetilir.
Hesaplar admin panelindeki **Akustik Kullanıcıları** (`/admin/akustik`) sayfasından açılır.

| Hesap türü | Süre |
|---|---|
| **Demo** | İlk başarılı girişten itibaren **24 saat**. Süre dolunca şifre veritabanından silinir, hesap "Süresi doldu" olarak kapanır ve açık oturum bir sonraki istekte düşer. Aynı şifreyle yeniden giriş yapılamaz. |
| **Tam lisans** | Süresiz; yönetici iptal edene dek geçerli (oturum 7 günde bir yenilenir). |

- Hesap oluşturulunca şifre **yalnızca bir kez** gösterilir; "Kopyala" ya da "E-posta taslağı aç"
  ile kullanıcıya iletilir (SMTP gerekmez, e-posta istemcinizde hazır metin açılır).
- **Yeni şifre**: eski şifreyi ve açık oturumları geçersiz kılar; demo süresini uzatmaz.
- **İptal et**: hesabı hemen kapatır. **Sil**: kaydı siler; aynı e-postaya yeniden hesap açılabilir.
- Bir e-postaya aynı anda tek hesap tanımlanabilir.
- Hatalı girişler IP ve e-posta başına 15 dakikada 10 denemeyle sınırlıdır.

### Kurulum

1. `.env` dosyasına `AKUSTIK_SESSION_SECRET` ekleyin (`openssl rand -base64 48`; admin anahtarından farklı).
2. Uygulamayı yeniden derleyip başlatın (`npm run build && pm2 restart ...`). Tablo ilk açılışta
   kendiliğinden oluşur.
3. Nginx'te akustik.saggplus.com sunucu bloğunu [`docs/akustik-nginx.conf`](docs/akustik-nginx.conf)
   örneğine göre düzenleyin, eski `auth_basic` satırlarını kaldırın, `nginx -t && systemctl reload nginx`.
4. Kendinize bir **Tam lisans** hesabı açıp giriş yapın.

Akış: Nginx her isteği `auth_request` ile `/api/akustik/dogrula` ucuna sorar; oturum yoksa
`/akustik/giris` sayfasına yönlendirir. Hesap aracı `/api/akustik/oturum` ucundan demo kalan süresini
okuyup üst çubukta gösterir; süre dolunca sayfayı yeniler ve kullanıcı giriş sayfasına düşer.

### Tanıtım sayfası ve talep formu

Giriş yapmamış ziyaretçi akustik.saggplus.com ana adresinde tek sayfalık tanıtım sayfasını görür
(`src/app/akustik/page.tsx`; Nginx `/` isteğini oturum yoksa `/akustik` rotasına yönlendirir).
Giriş yapmış kullanıcı aynı adreste doğrudan hesap aracını görür. Sağ üstteki **Panele Giriş**
düğmesi `/akustik/giris` sayfasına gider.

- Sayfadaki metinler (özellikler, abonelik ve ödeme koşulları): `src/lib/akustikContent.ts`.
- Talep formu `/api/akustik/talep` ucuna gönderilir; kayıt admin panelinde **Mesajlar**
  (`/admin/messages`) altına düşer ve telefon bildirimi (Telegram / ntfy) gönderilir.
- Bu sayfa için Nginx'te ek `location` blokları gerekir; güncel hali
  [`docs/akustik-nginx.saggplus.conf`](docs/akustik-nginx.saggplus.conf) dosyasındadır.

## Telefon bildirimleri (Telegram / ntfy)

İletişim formu veya staj başvuru formu gönderildiğinde telefona anlık bildirim
gider. `.env` içinde hangi kanalın değişkenleri doluysa o kullanılır; ikisi
birlikte de açık olabilir. Bildirim gönderilemezse form yine kaydedilir; hata
`pm2 logs saggplus` içinde görünür.

### Telegram (önerilen)

Bildirimde ad, e-posta, telefon ve mesaj yer alır. Telefon numarasına dokununca
arama açılır, altında **WhatsApp** ve **Panel** düğmeleri olur.

1. Telegram'da **@BotFather**'a `/newbot` yazın, bota bir ad verin. Verdiği
   tokenı (`123456789:AA...`) saklayın.
2. Yeni botunuzu açıp **Başlat**'a basın ve herhangi bir mesaj yazın.
3. Sunucuda sohbet kimliğinizi bulun:
   `curl -s https://api.telegram.org/bot<TOKEN>/getUpdates` →
   `"chat":{"id":123456789` içindeki sayı.
4. `.env` dosyasına `TELEGRAM_BOT_TOKEN=<token>` ve `TELEGRAM_CHAT_ID=<id>`
   ekleyip `pm2 restart saggplus --update-env` çalıştırın. Birden fazla kişiye
   göndermek için kimlikleri virgülle ayırın.

### ntfy

1. Telefona **ntfy** uygulamasını kurun (App Store / Google Play).
2. Tahmin edilemeyecek bir konu adı üretin: `echo "saggplus-$(openssl rand -hex 12)"`.
   ntfy.sh konuları herkese açıktır; adı bilen herkes bildirimleri okuyabilir.
3. Uygulamada **+ → Subscribe to topic** ile bu adı ekleyin.
4. Sunucuda `.env` dosyasına `NTFY_TOPIC=<konu-adı>` ekleyip
   `pm2 restart saggplus --update-env` çalıştırın.

## Akustik rapor doğrulama (QR kod)

SAGG Akustik Hesap Aracı, rapor PDF'inin kapağına ve sayfa altlarına
`https://akustik.saggplus.com/dogrula/<kod>` adresini taşıyan bir QR kod basar. PDF
kaydedilince dijital kopyası bu uygulamaya yüklenir; QR'ı okutan kişi doğrulama sayfasında
raporun her sayfasını şu etiketle görür:

> Bu akustik hesap raporu [tarih] tarihinde SAGG AKUSTİK HESAP PROGRAMI © kullanılarak
> Akustik Uzmanı [ad soyad] tarafından hazırlanmıştır.

| Yol | Ne yapar |
|---|---|
| `GET /dogrula/<kod>` | Herkese açık doğrulama sayfası: etiket, künye, SHA-256, sayfalar (pdf.js), PDF indirme. Kayıtsız kod "doğrulanamadı", iptal edilen "iptal edilmiştir" der. |
| `GET /api/dogrula/<kod>/pdf` | PDF'in kendisi (`?indir` ile indirme). İptal edilen raporda 404. |
| `POST /api/akustik/rapor` | Yükleme (multipart: `pdf`, `kod`, `projeAd`, `raporKodu`, `uzman`, `tarih`, `uygulamaSurumu`). Kimlik: akustik oturum çerezi ya da `Authorization: Bearer` (masaüstü). |
| `PATCH /api/admin/akustik/raporlar/<kod>` | Yönetici: `{ "iptal": true/false }`. |

Kurallar: yalnızca etkin, demo olmayan akustik hesapları yükleyebilir; bir kod ilk
yükleyenindir (başka hesap 409 alır), sahibi yeniden yükleyebilir; PDF en çok 40 MB ve `%PDF-`
ile başlamalıdır. Masaüstü uygulaması `/api/akustik/giris` isteğine `X-Sagg-Istemci: masaustu`
başlığı ekler ve oturum anahtarını yanıtın gövdesinde alır.

PDF'ler `data/raporlar/<kod>.pdf`, kayıtlar SQLite `rapor_dogrulama` tablosunda tutulur
(`data/` kalıcı diskte olmalı, yedeğe dahil edin). Yönetim: `/admin/akustik` sayfasının altındaki
**Doğrulanmış raporlar** listesi (iptal / geri al).

Nginx: `/dogrula/`, `/api/dogrula/` korumasız, `/api/akustik/rapor` için
`client_max_body_size 45m` (bkz. `docs/akustik-nginx.saggplus.conf`). Hesap aracının bloğunda
bilinmeyen adres `=404` döner; `/index.html`'e düşmek, `/dogrula/` bloğu yokken QR adresinin
hesap aracını biçimsiz (css/js'siz) açmasına yol açıyordu.

**Sunucuda kurulum/güncelleme** (tek adım; denetimleri de yapar):

```bash
cd ~/saggplus.com
git fetch origin claude/wonderful-darwin-9oyzk0
git merge --ff-only origin/claude/wonderful-darwin-9oyzk0
bash scripts/akustik-sunucu-guncelle.sh
```

## E-posta gönderimini aktifleştirme

Şu an iletişim formu gönderileri yalnızca veritabanına kaydediliyor ve
`/admin/messages` sayfasında görüntülenebiliyor; `info@saggplus.com` adresine
otomatik e-posta gönderimi henüz bağlanmadı. Aktifleştirmek için:

1. Bir SMTP hesabı edinin (Gmail uygulama şifresi, şirket e-posta sağlayıcınız,
   veya Resend/SendGrid gibi bir transactional email servisi).
2. `nodemailer` paketini kurun: `npm install nodemailer`.
3. `.env` dosyasına `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` değişkenlerini
   ekleyin.
4. `src/app/api/contact/route.ts` içinde, `createContactSubmission(...)` çağrısının
   hemen altına e-posta gönderme kodunu ekleyin.

## Proje Yapısı

```
src/
  app/
    (site)/          Genel site (anasayfa) — Header + arkaplan animasyonu içerir
    admin/           Admin paneli sayfaları
    api/             API route'ları (projeler, iletişim, admin auth)
  components/        Site bileşenleri (Hero, Projects, ProjectModal, Footer, ...)
  components/admin/  Admin paneli bileşenleri
  lib/               content.ts (statik metinler), db.ts, projects.ts, contact.ts, auth.ts
data/                SQLite veritabanı (git'e dahil değil)
public/uploads/      Proje görselleri
scripts/             Örnek veri/görsel üretme script'leri
```

## Düzenlenmesi Gereken İçerik

`src/lib/content.ts` dosyasında şirket bilgileri, hakkımızda metni, misyon/vizyon,
ekip üyeleri ve hizmetler bulunur. Özellikle:

- **Ekip**: `team` dizisindeki 3. ve 4. üyeler yer tutucudur (`Proje Mimarı`,
  `Akustik & Saha Uzmanı`) — gerçek isim, unvan ve fotoğraflarla güncelleyin.
- **Logo**: Şu an metin logosu (`SAGG+`) kullanılıyor; gerçek logo dosyanız varsa
  `Header.tsx` ve `Footer.tsx` içine `<img>`/`next/image` olarak eklenebilir.
- **Harita konumu**: `company.mapCoords` Milas merkez koordinatlarına yakın bir
  değerdir; ofisin tam konumunu Google Maps'ten alıp güncelleyebilirsiniz.
