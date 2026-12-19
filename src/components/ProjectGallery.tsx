"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { variantSrcSet, variantUrl } from "@/lib/imageVariants";
import SiteImage from "./SiteImage";

/** Proje detay sayfasındaki görsel galerisi: büyük görsel + küçük resimler. */
export default function ProjectGallery({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState(0);
  const count = images.length;

  useEffect(() => {
    if (count < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % count);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count]);

  if (count === 0) {
    return <div className="aspect-[16/10] rounded-3xl bg-gradient-to-br from-accent/20 to-accent-2/20" />;
  }

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-black/30">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={index}
            src={variantUrl(images[index], 1280)}
            srcSet={variantSrcSet(images[index], 1920)}
            sizes="(min-width: 1152px) 1104px, 100vw"
            alt={`${title} – görsel ${index + 1}`}
            fetchPriority={index === 0 ? "high" : undefined}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => setIndex((i) => (i - 1 + count) % count)}
              aria-label="Önceki görsel"
              className="absolute left-3 top-1/2 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full bg-black/45 text-ink hover:bg-black/65 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % count)}
              aria-label="Sonraki görsel"
              className="absolute right-3 top-1/2 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full bg-black/45 text-ink hover:bg-black/65 transition-colors"
            >
              <ChevronRight size={20} />
            </button>
            <span className="absolute bottom-3 right-3 rounded-full bg-black/55 px-3 py-1 text-xs text-ink">
              {index + 1} / {count}
            </span>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${i + 1}. görseli göster`}
              aria-current={i === index}
              className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-xl transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                i === index ? "ring-2 ring-accent" : "opacity-60 hover:opacity-100"
              }`}
            >
              <SiteImage src={src} alt="" sizes="96px" maxWidth={192} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
