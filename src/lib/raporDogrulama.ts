import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import db from "./db";

/**
 * Akustik rapor doğrulama.
 *
 * SAGG Akustik Hesap Aracı her rapora tahmin edilemez bir kod verir
 * (ör. 7KQ2-M9XA-3FHT) ve PDF'in kapağına / sayfa altlarına
 * https://akustik.saggplus.com/dogrula/<kod> adresini taşıyan bir QR basar.
 * PDF kaydedilince dijital kopyası bu kodla buraya yüklenir; QR'ı okutan
 * kişi /dogrula/<kod> sayfasında raporun kendisini görür.
 *
 * Kurallar:
 *  - Yalnızca etkin, demo olmayan akustik hesapları yükleyebilir.
 *  - Bir kod ilk yükleyenindir; başkası aynı koda yükleme yapamaz. Sahibi aynı
 *    kodu yeniden yükleyebilir (aynı rapor tekrar basıldığında).
 *  - Yönetici kaydı iptal edebilir; sayfa o zaman "iptal edildi" der.
 */

export const KOD_DESENI = /^[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$/;
export const EN_BUYUK_PDF = 40 * 1024 * 1024;

const KLASOR = path.join(process.cwd(), "data", "raporlar");

export type RaporKaydi = {
  kod: string;
  proje_ad: string;
  rapor_kodu: string;
  uzman: string;
  rapor_tarihi: string;
  uygulama_surumu: string;
  yukleyen_id: string;
  yukleyen_email: string;
  sha256: string;
  boyut: number;
  olusturma: string;
  guncelleme: string;
  iptal_tarihi: string | null;
};

export class DogrulamaHatasi extends Error {
  constructor(message: string, public durum = 400) {
    super(message);
  }
}

export function kodNormallestir(kod: string): string {
  return String(kod || "").trim().toUpperCase();
}

export function kodGecerli(kod: string): boolean {
  return KOD_DESENI.test(kod);
}

function dosyaYolu(kod: string): string {
  // Kod deseni yalnızca harf, rakam ve tire içerir; yine de klasör dışına
  // çıkılmadığı ayrıca denetlenir.
  const yol = path.join(KLASOR, `${kod}.pdf`);
  if (!yol.startsWith(KLASOR + path.sep)) throw new DogrulamaHatasi("Geçersiz kod.");
  return yol;
}

export function raporBul(kod: string): RaporKaydi | undefined {
  const k = kodNormallestir(kod);
  if (!kodGecerli(k)) return undefined;
  return db.prepare("SELECT * FROM rapor_dogrulama WHERE kod = ?").get(k) as RaporKaydi | undefined;
}

export function raporPdfOku(kod: string): Buffer | null {
  const k = raporBul(kod);
  if (!k) return null;
  try {
    return fs.readFileSync(dosyaYolu(k.kod));
  } catch {
    return null;
  }
}

export function raporlariListele(): RaporKaydi[] {
  return db
    .prepare("SELECT * FROM rapor_dogrulama ORDER BY guncelleme DESC")
    .all() as RaporKaydi[];
}

export type YuklemeGirdisi = {
  kod: string;
  pdf: Buffer;
  projeAd?: string;
  raporKodu?: string;
  uzman?: string;
  tarih?: string;
  uygulamaSurumu?: string;
  yukleyen: { id: string; email: string };
};

const kirp = (v: unknown, n = 200) => String(v ?? "").trim().slice(0, n);

export function raporYukle(g: YuklemeGirdisi, simdi = new Date()): RaporKaydi {
  const kod = kodNormallestir(g.kod);
  if (!kodGecerli(kod)) throw new DogrulamaHatasi("Doğrulama kodu geçersiz.");
  if (!g.pdf?.length) throw new DogrulamaHatasi("PDF dosyası boş.");
  if (g.pdf.length > EN_BUYUK_PDF) throw new DogrulamaHatasi("PDF dosyası 40 MB'tan büyük olamaz.", 413);
  if (g.pdf.subarray(0, 5).toString("latin1") !== "%PDF-") {
    throw new DogrulamaHatasi("Yüklenen dosya bir PDF değil.");
  }

  const onceki = raporBul(kod);
  if (onceki && onceki.yukleyen_id !== g.yukleyen.id) {
    throw new DogrulamaHatasi("Bu doğrulama kodu başka bir hesaba ait.", 409);
  }
  if (onceki?.iptal_tarihi) {
    throw new DogrulamaHatasi("Bu doğrulama kodu iptal edilmiş; raporu yeni kodla yeniden kaydedin.", 409);
  }

  const tarih = /^\d{4}-\d{2}-\d{2}$/.test(String(g.tarih || "")) ? String(g.tarih) : "";
  const iso = simdi.toISOString();
  fs.mkdirSync(KLASOR, { recursive: true });
  // Önce geçici dosyaya yaz, sonra yerine taşı: yarım yazılmış PDF görünmesin.
  const hedef = dosyaYolu(kod);
  const gecici = `${hedef}.${process.pid}.yukleniyor`;
  fs.writeFileSync(gecici, g.pdf);
  fs.renameSync(gecici, hedef);

  const kayit = {
    kod,
    proje_ad: kirp(g.projeAd),
    rapor_kodu: kirp(g.raporKodu, 60),
    uzman: kirp(g.uzman, 120),
    rapor_tarihi: tarih,
    uygulama_surumu: kirp(g.uygulamaSurumu, 30),
    yukleyen_id: g.yukleyen.id,
    yukleyen_email: g.yukleyen.email,
    sha256: createHash("sha256").update(g.pdf).digest("hex"),
    boyut: g.pdf.length,
    olusturma: onceki?.olusturma || iso,
    guncelleme: iso,
  };
  db.prepare(
    `INSERT INTO rapor_dogrulama
       (kod, proje_ad, rapor_kodu, uzman, rapor_tarihi, uygulama_surumu, yukleyen_id,
        yukleyen_email, sha256, boyut, olusturma, guncelleme)
     VALUES (@kod, @proje_ad, @rapor_kodu, @uzman, @rapor_tarihi, @uygulama_surumu, @yukleyen_id,
        @yukleyen_email, @sha256, @boyut, @olusturma, @guncelleme)
     ON CONFLICT(kod) DO UPDATE SET
       proje_ad = excluded.proje_ad, rapor_kodu = excluded.rapor_kodu, uzman = excluded.uzman,
       rapor_tarihi = excluded.rapor_tarihi, uygulama_surumu = excluded.uygulama_surumu,
       sha256 = excluded.sha256, boyut = excluded.boyut, guncelleme = excluded.guncelleme`
  ).run(kayit);
  return raporBul(kod)!;
}

export function raporIptal(kod: string, iptal: boolean, simdi = new Date()): void {
  db.prepare("UPDATE rapor_dogrulama SET iptal_tarihi = ? WHERE kod = ?").run(
    iptal ? simdi.toISOString() : null,
    kodNormallestir(kod)
  );
}

/** "2026-12-04" → "04.12.2026" */
export function tarihGunAyYil(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ""));
  return m ? `${m[3]}.${m[2]}.${m[1]}` : "";
}

/** Doğrulama sayfasında her rapor sayfasına basılan etiket. */
export function etiketMetni(k: Pick<RaporKaydi, "rapor_tarihi" | "uzman" | "olusturma">): string {
  const tarih = tarihGunAyYil(k.rapor_tarihi) || tarihGunAyYil(k.olusturma) || "—";
  return (
    `Bu akustik hesap raporu ${tarih} tarihinde SAGG AKUSTİK HESAP PROGRAMI © kullanılarak ` +
    `Akustik Uzmanı ${k.uzman || "—"} tarafından hazırlanmıştır.`
  );
}
