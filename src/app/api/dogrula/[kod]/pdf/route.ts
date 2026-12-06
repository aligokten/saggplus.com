import { NextRequest } from "next/server";
import { raporBul, raporPdfOku } from "@/lib/raporDogrulama";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ kod: string }> };

/** Doğrulanan raporun PDF'i. İptal edilmiş raporun PDF'i sunulmaz. */
export async function GET(req: NextRequest, { params }: Params) {
  const { kod } = await params;
  const kayit = raporBul(kod);
  const pdf = kayit && !kayit.iptal_tarihi ? raporPdfOku(kayit.kod) : null;
  if (!kayit || !pdf) return new Response("Bulunamadı", { status: 404 });

  const indir = req.nextUrl.searchParams.has("indir");
  const ad = `akustik-rapor-${kayit.kod}.pdf`;
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Length": String(pdf.length),
      "Content-Disposition": `${indir ? "attachment" : "inline"}; filename="${ad}"`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
