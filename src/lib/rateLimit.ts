import type { NextRequest } from "next/server";

/**
 * Süreç belleğinde basit istek sınırı. Tek pm2 süreci için yeterli; süreç yeniden
 * başlarsa sayaçlar sıfırlanır.
 */
const sayaclar = new Map<string, { count: number; resetAt: number }>();

/** İsteği yapanın IP adresi. Nginx X-Real-IP başlığını kendisi yazar. */
export function clientIp(req: NextRequest): string {
  const real = req.headers.get("x-real-ip")?.trim();
  if (real) return real;
  // X-Forwarded-For'un son değeri Nginx'in eklediğidir; baştakiler taklit edilebilir.
  const forwarded = req.headers.get("x-forwarded-for")?.split(",").pop()?.trim();
  return forwarded || "bilinmiyor";
}

/** Anahtar, pencere içinde sınıra ulaştı mı? (Sayaç artırmaz.) */
export function isLimited(key: string, max: number, now = Date.now()): boolean {
  const e = sayaclar.get(key);
  return !!e && e.resetAt > now && e.count >= max;
}

/** Anahtar için bir deneme kaydeder. */
export function recordHit(key: string, windowMs: number, now = Date.now()): void {
  const e = sayaclar.get(key);
  if (!e || e.resetAt <= now) {
    sayaclar.set(key, { count: 1, resetAt: now + windowMs });
  } else {
    e.count++;
  }
  if (sayaclar.size > 10_000) {
    for (const [k, v] of sayaclar) if (v.resetAt <= now) sayaclar.delete(k);
  }
}

export function clearHits(key: string): void {
  sayaclar.delete(key);
}

const FORM_PENCERESI_MS = 10 * 60 * 1000;
const FORM_EN_FAZLA = 5;

/**
 * Herkese açık formlar için: aynı IP 10 dakikada en fazla 5 gönderim yapabilir.
 * Sınır aşıldıysa true döner; aşılmadıysa gönderimi sayar.
 */
export function formLimitExceeded(req: NextRequest, form: string): boolean {
  const ip = clientIp(req);
  // IP bilinmiyorsa (vekil sunucu başlık göndermiyorsa) herkesi tek sayaçta
  // toplamamak için sınır uygulanmaz.
  if (ip === "bilinmiyor") return false;
  const key = `form:${form}:${ip}`;
  if (isLimited(key, FORM_EN_FAZLA)) return true;
  recordHit(key, FORM_PENCERESI_MS);
  return false;
}

export const FORM_LIMIT_MESSAGE =
  "Kısa sürede çok fazla gönderim yapıldı. Lütfen birkaç dakika sonra tekrar deneyin veya bizi telefonla arayın.";
