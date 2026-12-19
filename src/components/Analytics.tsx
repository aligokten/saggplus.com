"use client";

import Link from "next/link";
import Script from "next/script";
import { useSyncExternalStore } from "react";
import {
  getCookieChoice,
  setCookieChoice,
  subscribeCookieChoice,
  type CookieChoice,
} from "@/lib/cookieConsent";

// Sunucuda ve ilk çizimde tercih bilinmez; bu değerle ne şerit ne ölçüm kodu çıkar.
const UNKNOWN = "bilinmiyor";

/**
 * Google Analytics yalnızca ziyaretçi onay verirse yüklenir. Ölçüm kimliği
 * yönetim panelindeki Ayarlar sayfasından girilir; boşsa hiçbir şey gösterilmez.
 */
export default function Analytics({ gaId }: { gaId: string }) {
  const choice = useSyncExternalStore<CookieChoice | typeof UNKNOWN>(
    subscribeCookieChoice,
    getCookieChoice,
    () => UNKNOWN
  );

  if (!gaId || choice === UNKNOWN || choice === "ret") return null;

  if (choice === "kabul") {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
        <Script id="ga-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}', { anonymize_ip: true });`}
        </Script>
      </>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="Çerez tercihi"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-3xl glass-strong p-5 sm:inset-x-6 sm:bottom-6"
    >
      <p className="text-sm leading-relaxed text-ink-muted">
        Sitemizi geliştirmek için ziyaret istatistiklerini Google Analytics ile ölçmek istiyoruz.
        Bunun için tarayıcınıza analitik çerezleri yerleştirilir. Ayrıntılar{" "}
        <Link href="/kvkk" className="font-medium text-ink underline underline-offset-4 hover:text-accent">
          KVKK Aydınlatma Metni
        </Link>
        &apos;nde.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setCookieChoice("kabul")}
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-[#171717] hover:bg-accent transition-colors"
        >
          Kabul et
        </button>
        <button
          type="button"
          onClick={() => setCookieChoice("ret")}
          className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-ink hover:bg-white/10 transition-colors"
        >
          Reddet
        </button>
      </div>
    </div>
  );
}
