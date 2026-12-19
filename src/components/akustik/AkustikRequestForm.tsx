"use client";

import KvkkConsent from "@/components/KvkkConsent";
import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";
export type AkustikRequestType = "demo" | "abonelik";

/** Plan kartlarındaki düğmeler formdaki talep türünü bu olayla seçer. */
export const AKUSTIK_PLAN_EVENT = "akustik:plan-sec";

const inputClass =
  "mt-2 w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 focus:ring-accent";

export default function AkustikRequestForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [type, setType] = useState<AkustikRequestType>("abonelik");

  useEffect(() => {
    const onPick = (e: Event) => {
      const picked = (e as CustomEvent<AkustikRequestType>).detail;
      if (picked === "demo" || picked === "abonelik") setType(picked);
    };
    window.addEventListener(AKUSTIK_PLAN_EVENT, onPick);
    return () => window.removeEventListener(AKUSTIK_PLAN_EVENT, onPick);
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      company: String(data.get("company") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      type,
      payment: String(data.get("payment") ?? ""),
      note: String(data.get("note") ?? ""),
      kvkk: data.get("kvkk") === "on",
      website: String(data.get("website") ?? ""), // honeypot
    };

    try {
      const res = await fetch("/api/akustik/talep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(result.error ?? "Bir şeyler ters gitti, tekrar deneyin.");
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMsg("Bağlantı hatası. Lütfen tekrar deneyin.");
    }
  }

  if (status === "success") {
    return (
      <div className="glass rounded-3xl p-8 sm:p-10 text-center">
        <CheckCircle2 className="mx-auto text-accent" size={44} strokeWidth={1.5} />
        <h3 className="mt-5 text-xl font-semibold">Talebiniz bize ulaştı</h3>
        <p className="mt-2 text-sm text-ink-muted">
          {type === "demo"
            ? "Demo hesabınızın giriş bilgilerini e-posta ile ileteceğiz."
            : "Abonelik teklifini ve ödeme bilgilerini e-posta ile ileteceğiz."}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-medium text-ink underline underline-offset-4 hover:text-accent"
        >
          Yeni talep gönder
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass rounded-3xl p-6 sm:p-8 flex flex-col gap-5">
      <fieldset>
        <legend className="text-xs font-medium text-ink-muted">Talep türü *</legend>
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(
            [
              ["abonelik", "Abonelik", "Fiyat teklifi isteyin"],
              ["demo", "Ücretsiz Demo", "24 saat deneyin"],
            ] as const
          ).map(([value, label, hint]) => (
            <label
              key={value}
              className={`cursor-pointer rounded-2xl border px-4 py-3 transition-colors ${
                type === value
                  ? "border-accent bg-accent/10"
                  : "border-white/10 bg-white/5 hover:bg-white/10"
              }`}
            >
              <input
                type="radio"
                name="type"
                value={value}
                checked={type === value}
                onChange={() => setType(value)}
                className="sr-only"
              />
              <span className="block text-sm font-semibold text-ink">{label}</span>
              <span className="block text-xs text-ink-muted">{hint}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <label className="block text-xs font-medium text-ink-muted">
          Ad Soyad *
          <input name="name" required maxLength={200} autoComplete="name" className={inputClass} />
        </label>
        <label className="block text-xs font-medium text-ink-muted">
          Firma / Ofis
          <input name="company" maxLength={200} autoComplete="organization" className={inputClass} />
        </label>
        <label className="block text-xs font-medium text-ink-muted">
          E-posta *
          <input
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            className={inputClass}
          />
        </label>
        <label className="block text-xs font-medium text-ink-muted">
          Telefon
          <input name="phone" type="tel" maxLength={50} autoComplete="tel" className={inputClass} />
        </label>
      </div>

      {type === "abonelik" && (
        <label className="block text-xs font-medium text-ink-muted">
          Ödeme tercihi
          <select name="payment" defaultValue="havale" className={`${inputClass} appearance-none`}>
            <option value="havale" className="bg-[#171717]">
              Havale / EFT
            </option>
            <option value="kart" className="bg-[#171717]">
              Kredi kartı (ödeme linki)
            </option>
          </select>
        </label>
      )}

      <label className="block text-xs font-medium text-ink-muted">
        Notunuz
        <textarea
          name="note"
          rows={4}
          maxLength={5000}
          placeholder={
            type === "abonelik"
              ? "Kullanıcı sayısı, fatura bilgisi ya da sormak istedikleriniz"
              : "Denemek istediğiniz proje ya da sormak istedikleriniz"
          }
          className={`${inputClass} resize-y`}
        />
      </label>

      {/* Honeypot: gerçek ziyaretçi bu alanı görmez. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <KvkkConsent />

      {status === "error" && <p className="text-sm text-red-400">{errorMsg}</p>}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-sm text-xs text-ink-muted">
          Bilgileriniz yalnızca talebinize dönüş yapmak için kullanılır.
        </p>
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-[#171717] hover:bg-accent transition-colors disabled:opacity-60"
        >
          <Send size={16} />
          {status === "loading" ? "Gönderiliyor..." : "Talebi Gönder"}
        </button>
      </div>
    </form>
  );
}
