import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest } from "next/server";
import sharp from "sharp";
import { IMAGE_WIDTHS } from "@/lib/imageVariants";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PUBLIC_DIR = path.join(process.cwd(), "public");
const CACHE_DIR = path.join(process.cwd(), "data", "gorsel-cache");
const ALLOWED_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);

// Aynı görsel aynı anda birden çok kez istenirse dönüştürme bir kez yapılır.
const inFlight = new Map<string, Promise<Buffer>>();

function notFound() {
  return new Response("Bulunamadı", { status: 404 });
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ w: string; path: string[] }> }
) {
  const { w, path: segments } = await params;
  const width = Number(w);
  if (!(IMAGE_WIDTHS as readonly number[]).includes(width)) return notFound();

  // Yalnızca public/ altındaki görseller; klasör dışına çıkış engellenir.
  if (segments.some((s) => s === ".." || s.includes("\\") || s.includes("\0"))) return notFound();
  const file = path.join(PUBLIC_DIR, ...segments);
  if (!file.startsWith(PUBLIC_DIR + path.sep)) return notFound();
  if (!ALLOWED_EXT.has(path.extname(file).toLowerCase())) return notFound();

  const stat = await fs.stat(file).catch(() => null);
  if (!stat?.isFile()) return notFound();

  // Dosya değişirse (aynı adla yeniden yüklenirse) önbellek anahtarı da değişir.
  const key = createHash("sha1")
    .update(`${segments.join("/")}|${stat.mtimeMs}|${stat.size}|${width}`)
    .digest("hex");
  const cached = path.join(CACHE_DIR, `${key}.webp`);

  let body: Buffer | null = await fs.readFile(cached).catch(() => null);
  if (!body) {
    let job = inFlight.get(key);
    if (!job) {
      job = (async () => {
        const out = await sharp(file)
          .rotate() // telefon fotoğraflarındaki EXIF yönünü uygula
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: 76 })
          .toBuffer();
        await fs.mkdir(CACHE_DIR, { recursive: true });
        // Yarım yazılmış dosya okunmasın diye önce geçici ada yaz.
        const tmp = `${cached}.${process.pid}.tmp`;
        await fs.writeFile(tmp, out);
        await fs.rename(tmp, cached);
        return out;
      })().finally(() => inFlight.delete(key));
      inFlight.set(key, job);
    }
    try {
      body = await job;
    } catch (err) {
      console.error("Görsel küçültülemedi:", segments.join("/"), err);
      return notFound();
    }
  }

  // Yüklenen dosyaların adı rastgeledir ve değişmez; kalıcı önbelleğe alınabilir.
  const immutable = segments[0] === "uploads";
  return new Response(new Uint8Array(body), {
    headers: {
      "Content-Type": "image/webp",
      "Cache-Control": immutable
        ? "public, max-age=31536000, immutable"
        : "public, max-age=86400",
    },
  });
}
