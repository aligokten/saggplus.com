#!/usr/bin/env bash
# akustik-sunucu-guncelle.sh — saggplus.com sunucusunda akustik giriş ve
# rapor doğrulama (QR) sistemini kurar/günceller.
#
# Kullanım (sunucuda, ~/saggplus.com içinde):
#   git fetch origin claude/wonderful-darwin-9oyzk0
#   git merge --ff-only origin/claude/wonderful-darwin-9oyzk0
#   bash scripts/akustik-sunucu-guncelle.sh
#
# Tarayıcı tabanlı SSH konsoluna uzun komutlar yapıştırmak hata yapıyordu;
# bütün adımlar bu dosyada ve her adım bir öncekinin başarısına bağlı.
set -euo pipefail
cd "$(dirname "$0")/.."

PM2_ADI="${PM2_ADI:-saggplus}"
NGINX_HEDEF="/etc/nginx/sites-available/akustik"
AKUSTIK_KLASORU="/var/www/akustik"

adim() { printf '\n\033[1;33m▶ %s\033[0m\n' "$*"; }
tamam() { printf '\033[1;32m✓ %s\033[0m\n' "$*"; }
hata() { printf '\033[1;31m✗ %s\033[0m\n' "$*"; }

adim "1/6 Ortam denetimi"
if ! grep -q '^AKUSTIK_SESSION_SECRET=.\+' .env 2>/dev/null; then
  hata ".env içinde AKUSTIK_SESSION_SECRET yok. Ekleyin: echo \"AKUSTIK_SESSION_SECRET=\$(openssl rand -base64 48)\" >> .env"
  exit 1
fi
tamam ".env hazır"

adim "2/6 Bağımlılıklar (npm ci)"
npm ci --no-audit --no-fund

adim "3/6 Derleme (npm run build)"
npm run build

adim "4/6 Uygulamayı yeniden başlatma (pm2 restart $PM2_ADI)"
pm2 restart "$PM2_ADI" --update-env
sleep 4

adim "5/6 Nginx yapılandırması"
sudo cp "$NGINX_HEDEF" "$NGINX_HEDEF.yedek-$(date +%Y%m%d%H%M%S)" 2>/dev/null || true
sudo cp docs/akustik-nginx.saggplus.conf "$NGINX_HEDEF"
sudo nginx -t
sudo systemctl reload nginx
tamam "Nginx yeniden yüklendi (eski yapılandırma $NGINX_HEDEF.yedek-* olarak saklandı)"

if [ -d "$AKUSTIK_KLASORU/.git" ]; then
  adim "Akustik hesap aracı dosyaları ($AKUSTIK_KLASORU) güncelleniyor"
  sudo git -C "$AKUSTIK_KLASORU" pull --ff-only
  tamam "Hesap aracı sürümü: $(grep -o "UYGULAMA_SURUMU = '[^']*'" "$AKUSTIK_KLASORU/js/veri/lisans.js" || echo '?')"
else
  printf '\n%s bir git kopyası değil; hesap aracı dosyalarını her zamanki yönteminizle güncelleyin.\n' "$AKUSTIK_KLASORU"
fi

adim "6/6 Denetim"
basarisiz=0
denetle() { # açıklama, beklenen kod, curl argümanları…
  local aciklama="$1" beklenen="$2"; shift 2
  local kod; kod=$(curl -s -o /dev/null -w '%{http_code}' "$@" || echo 000)
  if [ "$kod" = "$beklenen" ]; then tamam "$aciklama ($kod)"; else hata "$aciklama: $kod (beklenen $beklenen)"; basarisiz=1; fi
}
denetle "Doğrulama sayfası (uygulama)" 200 http://127.0.0.1:3000/dogrula/AAAA-AAAA-AAAA
denetle "Doğrulama sayfası (akustik.saggplus.com)" 200 https://akustik.saggplus.com/dogrula/AAAA-AAAA-AAAA
denetle "Rapor yükleme ucu oturum istiyor" 401 -X POST https://akustik.saggplus.com/api/akustik/rapor
denetle "Tanıtım sayfası (girişsiz /)" 200 https://akustik.saggplus.com/
denetle "Hesap aracı dosyaları girişle korunuyor" 302 https://akustik.saggplus.com/js/uygulama.js

if [ "$basarisiz" = 0 ]; then
  printf '\n\033[1;32mKurulum tamam. Rapordaki QR kod artık doğrulama sayfasını açar.\033[0m\n'
else
  printf '\n\033[1;31mBazı denetimler başarısız. Bu çıktının tamamını iletin.\033[0m\n'
  exit 1
fi
