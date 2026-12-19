#!/bin/sh
# Sunucuda siteyi günceller: son kodu çeker, kurar, derler ve yeniden başlatır.
# Kullanım (sunucuda):  cd saggplus.com && sh guncelle.sh
set -e
cd "$(dirname "$0")"
git pull origin claude/beautiful-galileo-i4tzjg
npm install
npm run build
pm2 restart saggplus --update-env
echo "Tamam: site güncellendi."
