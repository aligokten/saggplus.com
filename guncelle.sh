#!/bin/sh
# Sunucuda siteyi günceller: son kodu çeker, kurar, derler ve yeniden başlatır.
# Kullanım (sunucuda):  cd saggplus.com && sh guncelle.sh
set -e
cd "$(dirname "$0")"
# Tüm adımlar tek blokta: güncelleme bu dosyayı değiştirse bile çalışan kopya etkilenmez.
{
  # Sunucuda yerel değişiklik olsa da soru sormadan birleştirir.
  git pull --no-rebase --no-edit origin claude/beautiful-galileo-i4tzjg
  npm install
  npm run build
  pm2 restart saggplus --update-env
  echo "Tamam: site güncellendi."
  exit 0
}
