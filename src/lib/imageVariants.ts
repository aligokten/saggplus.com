/**
 * Site görselleri /gorsel/<genişlik>/<yol> adresinden küçültülmüş WebP olarak
 * sunulur (bkz. src/app/gorsel). Orijinal dosyalar olduğu gibi kalır; panelden
 * yüklenen büyük fotoğraflar ziyaretçiye ekranına uygun boyutta gider.
 */
export const IMAGE_WIDTHS = [96, 192, 384, 640, 960, 1280, 1920] as const;

const OPTIMIZABLE = /\.(jpe?g|png|webp)$/i;

/** Yalnızca sitenin kendi JPG/PNG/WEBP dosyaları küçültülür (SVG, GIF, dış adresler değil). */
export function isOptimizable(src: string): boolean {
  return src.startsWith("/") && !src.startsWith("//") && OPTIMIZABLE.test(src);
}

export function variantUrl(src: string, width: number): string {
  return isOptimizable(src) ? `/gorsel/${width}${src}` : src;
}

/** `maxWidth`e kadar olan genişlikler için srcset; küçültülemeyen görselde undefined. */
export function variantSrcSet(src: string, maxWidth: number): string | undefined {
  if (!isOptimizable(src)) return undefined;
  return IMAGE_WIDTHS.filter((w) => w <= maxWidth)
    .map((w) => `/gorsel/${w}${src} ${w}w`)
    .join(", ");
}
