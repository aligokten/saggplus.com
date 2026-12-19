import { NextRequest, NextResponse } from "next/server";
import { clearHits, clientIp, isLimited, recordHit } from "@/lib/rateLimit";
import { checkCredentials, createSessionToken, SESSION_COOKIE, SESSION_MAX_AGE } from "@/lib/auth";

// Aynı IP'den 15 dakikada en fazla 8 hatalı giriş denemesi.
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_MAX_FAILS = 8;

export async function POST(req: NextRequest) {
  const limitKey = `admin-giris:${clientIp(req)}`;
  if (isLimited(limitKey, LOGIN_MAX_FAILS)) {
    return NextResponse.json(
      { error: "Çok fazla hatalı deneme. Lütfen 15 dakika sonra tekrar deneyin." },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  const username = typeof body?.username === "string" ? body.username.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!username || !password) {
    return NextResponse.json({ error: "Kullanıcı adı ve şifre gerekli." }, { status: 400 });
  }

  if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD || !process.env.ADMIN_SESSION_SECRET) {
    return NextResponse.json(
      { error: "Sunucu admin girişi için yapılandırılmamış (.env eksik)." },
      { status: 500 }
    );
  }

  if (!checkCredentials(username, password)) {
    recordHit(limitKey, LOGIN_WINDOW_MS);
    return NextResponse.json({ error: "Kullanıcı adı veya şifre hatalı." }, { status: 401 });
  }

  clearHits(limitKey);
  const token = await createSessionToken(username);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return res;
}
