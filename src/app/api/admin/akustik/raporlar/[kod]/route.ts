import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { raporBul, raporIptal } from "@/lib/raporDogrulama";

type Params = { params: Promise<{ kod: string }> };

/** { iptal: true } raporu iptal eder; { iptal: false } iptali geri alır. */
export async function PATCH(req: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Yetkisiz." }, { status: 401 });
  const { kod } = await params;
  if (!raporBul(kod)) return NextResponse.json({ error: "Bulunamadı." }, { status: 404 });
  const body = await req.json().catch(() => null);
  raporIptal(kod, !!body?.iptal);
  return NextResponse.json({ ok: true });
}
