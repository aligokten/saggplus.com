import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { normalizeGaId } from "@/lib/cookieConsent";
import { getSettings, updateSettings } from "@/lib/settings";

export async function GET() {
  return NextResponse.json(getSettings());
}

export async function PUT(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Yetkisiz." }, { status: 401 });

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }
  const b = body as Record<string, unknown>;

  const rawGa = typeof b.ga_id === "string" ? b.ga_id.trim() : "";
  if (rawGa && !normalizeGaId(rawGa)) {
    return NextResponse.json(
      { error: "Google Analytics ölçüm kimliği G- ile başlamalıdır (ör. G-AB12CD34EF)." },
      { status: 400 }
    );
  }

  const settings = updateSettings({
    hero_image: typeof b.hero_image === "string" && b.hero_image.trim() ? b.hero_image.trim() : "/hero.jpg",
    announcement_enabled: Boolean(b.announcement_enabled),
    announcement_text: typeof b.announcement_text === "string" ? b.announcement_text.trim() : "",
    ga_id: normalizeGaId(rawGa),
  });

  return NextResponse.json(settings);
}
