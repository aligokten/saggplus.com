"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Doğrulanan raporun sayfalarını gösterir; her sayfanın üstünde
 * "Bu akustik hesap raporu … hazırlanmıştır." etiketi bulunur.
 *
 * PDF, tarayıcının kendi görüntüleyicisi yerine pdf.js ile çizilir: telefon
 * tarayıcılarının çoğu (QR genellikle telefonla okutulur) gömülü PDF'in
 * yalnızca ilk sayfasını gösterir ya da hiç göstermez, ve etiket ancak
 * sayfalar ayrı ayrı çizildiğinde her sayfaya konabilir.
 */
export default function RaporGoruntuleyici({ kod, etiket }: { kod: string; etiket: string }) {
  const kap = useRef<HTMLDivElement>(null);
  const [durum, setDurum] = useState<"yukleniyor" | "hazir" | "hata">("yukleniyor");
  const [sayfaSayisi, setSayfaSayisi] = useState(0);

  useEffect(() => {
    let iptal = false;
    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/build/pdf.worker.min.mjs",
          import.meta.url
        ).toString();
        const belge = await pdfjs.getDocument({ url: `/api/dogrula/${kod}/pdf` }).promise;
        if (iptal || !kap.current) return;
        setSayfaSayisi(belge.numPages);
        kap.current.innerHTML = "";
        const genislik = Math.min(kap.current.clientWidth || 800, 900);
        const oran = window.devicePixelRatio || 1;

        for (let i = 1; i <= belge.numPages; i += 1) {
          if (iptal) return;
          const sayfa = await belge.getPage(i);
          const taban = sayfa.getViewport({ scale: 1 });
          const olcek = genislik / taban.width;
          const gorunum = sayfa.getViewport({ scale: olcek * oran });

          const cerceve = document.createElement("figure");
          cerceve.className = "rapor-sayfa";
          const bant = document.createElement("figcaption");
          bant.className = "rapor-sayfa-etiket";
          bant.textContent = etiket;
          const no = document.createElement("span");
          no.className = "rapor-sayfa-no";
          no.textContent = `Sayfa ${i} / ${belge.numPages}`;
          bant.appendChild(no);

          const tuval = document.createElement("canvas");
          tuval.width = Math.floor(gorunum.width);
          tuval.height = Math.floor(gorunum.height);
          tuval.style.width = `${Math.floor(gorunum.width / oran)}px`;
          tuval.style.height = `${Math.floor(gorunum.height / oran)}px`;
          cerceve.append(bant, tuval);
          kap.current.appendChild(cerceve);
          await sayfa.render({ canvas: tuval, viewport: gorunum }).promise;
        }
        if (!iptal) setDurum("hazir");
      } catch {
        if (!iptal) setDurum("hata");
      }
    })();
    return () => {
      iptal = true;
    };
  }, [kod, etiket]);

  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold">
        Raporun dijital kopyası{sayfaSayisi ? ` · ${sayfaSayisi} sayfa` : ""}
      </h2>
      {durum === "yukleniyor" && <p className="mt-3 text-sm text-ink-muted">Rapor yükleniyor…</p>}
      {durum === "hata" && (
        <p className="mt-3 text-sm text-red-300">
          Rapor görüntülenemedi. Yukarıdaki düğmeyle PDF&apos;i indirip açabilirsiniz.
        </p>
      )}
      <div ref={kap} className="mt-4 flex flex-col items-center gap-6" />
    </section>
  );
}
