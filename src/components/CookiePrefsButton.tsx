"use client";

import { setCookieChoice } from "@/lib/cookieConsent";

/** Verilmiş çerez tercihini siler; sayfa yenilenince tercih yeniden sorulur. */
export default function CookiePrefsButton() {
  return (
    <button
      type="button"
      onClick={() => {
        setCookieChoice("");
        window.location.reload();
      }}
      className="mt-4 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-ink hover:bg-white/10 transition-colors"
    >
      Çerez tercihimi sıfırla
    </button>
  );
}
