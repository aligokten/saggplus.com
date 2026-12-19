import { variantSrcSet, variantUrl } from "@/lib/imageVariants";

// Logo dosyası 1080 piksel; ekranda ~36 piksel gösterildiği için küçültülmüş hâli kullanılır.
export default function Logo({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={variantUrl("/logo.png", 96)}
      srcSet={variantSrcSet("/logo.png", 192)}
      sizes="40px"
      alt="SAGG+"
      className={className}
    />
  );
}
