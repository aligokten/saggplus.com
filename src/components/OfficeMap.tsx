"use client";

import { useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import { company, directionsUrl, mapEmbedUrl } from "@/lib/content";

/**
 * Ofis haritası. Google Haritalar yalnızca ziyaretçi "Haritayı göster"e
 * basınca yüklenir: sayfa açılışını yavaşlatmaz ve ziyaretçi istemeden
 * Google'a bağlantı kurulmaz.
 */
export default function OfficeMap() {
  const [shown, setShown] = useState(false);

  return (
    <div className="glass rounded-3xl overflow-hidden">
      <div className="relative h-72 sm:h-80 bg-black/20">
        {shown ? (
          <iframe
            src={mapEmbedUrl()}
            title={`${company.name} ofis konumu`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-accent/15 text-accent">
              <MapPin size={22} aria-hidden="true" />
            </span>
            <p className="max-w-sm text-sm text-ink-muted">{company.address}</p>
            <button
              type="button"
              onClick={() => setShown(true)}
              className="inline-flex items-center rounded-full glass-strong px-5 py-3 text-sm font-semibold text-ink hover:bg-white/10 transition-colors"
            >
              Haritayı göster
            </button>
          </div>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
        <p className="text-sm text-ink-muted">Ofisimize bekleriz.</p>
        <a
          href={directionsUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-[#171717] hover:bg-accent transition-colors"
        >
          <Navigation size={15} aria-hidden="true" /> Yol tarifi al
        </a>
      </div>
    </div>
  );
}
