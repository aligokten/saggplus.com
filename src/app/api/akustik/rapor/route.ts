import { NextRequest, NextResponse } from "next/server";
import { AKUSTIK_COOKIE, verifyAkustikToken } from "@/lib/akustik";
import { DogrulamaHatasi, EN_BUYUK_PDF, raporYukle } from "@/lib/raporDogrulama";

export const dynamic = "force-dynamic";

/**
 * Akustik raporun dijital kopyasını doğrulama koduna yükler.
 *
 * Kimlik: web sürümünde (akustik.saggplus.com) oturum çerezi; masaüstü
 * uygulamasında giriş sırasında alınan anahtar `Authorization: Bearer …`
 * başlığıyla gelir. İkisi de aynı imzalı oturumdur.
 *
 * Gövde: multipart/form-data — pdf (dosya), kod, projeAd, raporKodu, uzman,
 * tarih (YYYY-AA-GG), uygulamaSurumu.
 */
export async function POST(req: NextRequest) {
  const bearer = req.headers.get("authorization")?.match(/^Bearer\s+(.+)$/i)?.[1];
  const user = await verifyAkustikToken(bearer || req.cookies.get(AKUSTIK_COOKIE)?.value);
  if (!user) {
    return NextResponse.json(
      { error: "Oturum bulunamadı. Lütfen akustik hesabınızla giriş yapın.", girisGerekli: true },
      { status: 401 }
    );
  }
  if (user.kind === "demo") {
    return NextResponse.json(
      { error: "Demo hesabıyla rapor doğrulamaya yüklenemez." },
      { status: 403 }
    );
  }

  const boy = Number(req.headers.get("content-length") || 0);
  if (boy > EN_BUYUK_PDF + 1024 * 1024) {
    return NextResponse.json({ error: "PDF dosyası 40 MB'tan büyük olamaz." }, { status: 413 });
  }

  const form = await req.formData().catch(() => null);
  const dosya = form?.get("pdf");
  if (!form || !(dosya instanceof Blob)) {
    return NextResponse.json({ error: "PDF dosyası gönderilmedi." }, { status: 400 });
  }

  try {
    const kayit = raporYukle({
      kod: String(form.get("kod") || ""),
      pdf: Buffer.from(await dosya.arrayBuffer()),
      projeAd: String(form.get("projeAd") || ""),
      raporKodu: String(form.get("raporKodu") || ""),
      uzman: String(form.get("uzman") || ""),
      tarih: String(form.get("tarih") || ""),
      uygulamaSurumu: String(form.get("uygulamaSurumu") || ""),
      yukleyen: { id: user.id, email: user.email },
    });
    return NextResponse.json({
      ok: true,
      kod: kayit.kod,
      adres: `/dogrula/${kayit.kod}`,
      yuklendi: kayit.guncelleme,
      sha256: kayit.sha256,
    });
  } catch (err) {
    if (err instanceof DogrulamaHatasi) {
      return NextResponse.json({ error: err.message }, { status: err.durum });
    }
    throw err;
  }
}
