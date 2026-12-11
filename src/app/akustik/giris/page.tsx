"use client";

import { Suspense, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, AudioLines, LoaderCircle } from "lucide-react";
import SifreAlani, { type SifreAlaniKolu, type SifreDurumu } from "@/components/akustik/SifreAlani";

/** Yalnızca aynı sitedeki bir yola dönülür; açık yönlendirmeye izin verilmez. */
function safeNext(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) {
    return "/";
  }
  return value;
}

function LoginForm() {
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const [sifre, setSifre] = useState("");
  const [durum, setDurum] = useState<SifreDurumu>("bos");
  const kart = useRef<HTMLDivElement>(null);
  const sifreAlani = useRef<SifreAlaniKolu>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (durum !== "bos") return;
    setDurum("yukleniyor");
    setError("");

    const data = new FormData(e.currentTarget);
    let hata = "";
    try {
      const res = await fetch("/api/akustik/giris", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), password: sifre }),
      });
      if (!res.ok) {
        const result = await res.json().catch(() => ({}));
        hata = result.error ?? "Giriş başarısız.";
      }
    } catch {
      hata = "Sunucuya ulaşılamadı. Bağlantınızı denetleyip yeniden deneyin.";
    }

    if (hata) {
      // Yanlış şifre: noktalar kutudan dökülür, alan boşalır.
      sifreAlani.current?.dok();
      setSifre("");
      setError(hata);
      setDurum("bos");
      return;
    }

    setDurum("basarili");
    // Onay animasyonu görünsün; hesap aracı statik uygulamadır, tam sayfa yüklenir.
    const hedef = safeNext(searchParams.get("next"));
    setTimeout(() => {
      window.location.href = hedef;
    }, 1100);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">
        {/* akustik.saggplus.com'da "/" Next.js rotası değil, Nginx'in yönettiği
            adrestir; bu yüzden <Link> değil, tam sayfa yükleyen <a> kullanılır. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
        >
          <ArrowLeft size={16} /> Ana sayfa
        </a>
      </div>
      <div ref={kart} className="mt-4 w-full max-w-sm rounded-3xl glass p-8">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent">
          <AudioLines size={22} />
        </div>
        <h1 className="mt-6 text-xl font-semibold">SAGG Akustik Hesap Paneli</h1>
        <p className="mt-1 text-sm text-ink-muted">
          Size iletilen e-posta adresi ve şifre ile giriş yapın.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
          <label className="block text-xs font-medium text-ink-muted">
            E-posta
            <input
              name="email"
              type="email"
              required
              autoComplete="username"
              className="mt-2 w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </label>
          <div className="text-xs font-medium text-ink-muted">
            <label htmlFor="akustik-sifre">Şifre</label>
            <SifreAlani
              ref={sifreAlani}
              id="akustik-sifre"
              value={sifre}
              onChange={(deger) => {
                setSifre(deger);
                if (error) setError("");
              }}
              durum={durum}
              zemin={kart}
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={durum !== "bos"}
            className="mt-2 inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-[#171717] hover:bg-accent transition-colors disabled:opacity-80"
          >
            {durum === "yukleniyor" ? (
              <>
                <LoaderCircle size={16} className="mr-2 animate-spin" /> Giriş yapılıyor
              </>
            ) : durum === "basarili" ? (
              "Hoş geldiniz"
            ) : (
              "Giriş Yap"
            )}
          </button>
        </form>

        <p className="mt-6 text-xs text-ink-muted">
          Demo hesapları ilk girişten itibaren 24 saat geçerlidir. Hesabınız yoksa{" "}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/#talep" className="text-ink underline">
            demo ya da abonelik talep edin
          </a>
          .
        </p>
      </div>
    </div>
  );
}

export default function AkustikLoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
