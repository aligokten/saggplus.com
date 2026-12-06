"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Ban, ExternalLink, RotateCcw } from "lucide-react";
import type { RaporKaydi } from "@/lib/raporDogrulama";

function fmt(iso: string | null): string {
  return iso ? new Date(iso).toLocaleString("tr-TR") : "—";
}

/** Doğrulama sistemine yüklenmiş akustik raporlar; iptal / geri alma. */
export default function RaporDogrulamaList({ raporlar }: { raporlar: RaporKaydi[] }) {
  const router = useRouter();
  const [mesgul, setMesgul] = useState<string | null>(null);

  async function iptalEt(r: RaporKaydi, iptal: boolean) {
    const soru = iptal
      ? `${r.kod} kodlu rapor iptal edilsin mi? QR'ı okutan kişi raporun geçersiz olduğunu görür.`
      : `${r.kod} kodlu raporun iptali geri alınsın mı?`;
    if (!confirm(soru)) return;
    setMesgul(r.kod);
    await fetch(`/api/admin/akustik/raporlar/${r.kod}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ iptal }),
    });
    setMesgul(null);
    router.refresh();
  }

  if (raporlar.length === 0) {
    return <p className="text-sm text-ink-muted">Henüz doğrulamaya yüklenmiş rapor yok.</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      {raporlar.map((r) => (
        <div key={r.kod} className="rounded-2xl glass p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-medium">{r.proje_ad || "Adsız proje"}</p>
              <p className="mt-1 text-xs text-ink-muted">
                <code>{r.kod}</code>
                {r.rapor_kodu && ` · ${r.rapor_kodu}`} · Uzman: {r.uzman || "—"} · {r.yukleyen_email}
              </p>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs ${
                r.iptal_tarihi ? "bg-red-400/15 text-red-300" : "bg-emerald-400/15 text-emerald-300"
              }`}
            >
              {r.iptal_tarihi ? `İptal · ${fmt(r.iptal_tarihi)}` : "Geçerli"}
            </span>
          </div>
          <p className="mt-2 text-xs text-ink-muted">
            Yüklenme: {fmt(r.guncelleme)} · {(r.boyut / 1024).toFixed(0)} KB
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={`https://akustik.saggplus.com/dogrula/${r.kod}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-xs text-ink-muted hover:bg-white/10 hover:text-ink"
            >
              <ExternalLink size={13} /> Doğrulama sayfası
            </a>
            <button
              type="button"
              disabled={mesgul === r.kod}
              onClick={() => iptalEt(r, !r.iptal_tarihi)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-xs text-ink-muted hover:bg-red-400/15 hover:text-red-300 disabled:opacity-50"
            >
              {r.iptal_tarihi ? <RotateCcw size={13} /> : <Ban size={13} />}
              {r.iptal_tarihi ? "İptali geri al" : "İptal et"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
