import type { ImgHTMLAttributes } from "react";
import { variantSrcSet, variantUrl } from "@/lib/imageVariants";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> & {
  src: string;
  /** Görselin ekranda kapladığı genişlik, ör. "(min-width: 1024px) 25vw, 100vw". */
  sizes: string;
  /** Gerekebilecek en büyük genişlik (piksel). */
  maxWidth?: number;
  /** Sayfa açılışında görünen görsel: hemen ve öncelikli yüklenir. */
  priority?: boolean;
};

/** Ekrana uygun boyutta, WebP olarak ve (varsayılan) kaydırınca yüklenen görsel. */
export default function SiteImage({ src, sizes, maxWidth = 1920, priority = false, alt, ...rest }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={variantUrl(src, Math.min(maxWidth, 960))}
      srcSet={variantSrcSet(src, maxWidth)}
      sizes={sizes}
      alt={alt ?? ""}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      {...rest}
    />
  );
}
