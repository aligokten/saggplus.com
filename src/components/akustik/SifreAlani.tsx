"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type RefObject,
} from "react";
import { Check, Eye, EyeOff } from "lucide-react";

export type SifreDurumu = "bos" | "yukleniyor" | "basarili";

export type SifreAlaniKolu = {
  /** Yanlış şifrede noktaları kutudan aşağı döker. Ardından değer temizlenmelidir. */
  dok: () => void;
};

type Props = {
  id: string;
  value: string;
  onChange: (deger: string) => void;
  durum: SifreDurumu;
  /** Noktaların üzerine düşüp yuvarlanacağı kutu (alt kenarı zemin olur). */
  zemin: RefObject<HTMLElement | null>;
};

const HARF_SURESI = 650;
const YERCEKIMI = 2600; // px/s²
const OMUR = 2300; // ms

function azHareket(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Şifre alanı: yazılan harf kısa süre görünür, sonra noktaya dönüşür.
 * Yanlış şifrede noktalar kutudan dökülüp zeminde sekerek dağılır; doğru
 * şifrede ortada birleşip onay işaretine dönüşür. Gerçek <input type="password">
 * altta durur; şifre yöneticileri ve ekran okuyucular onu görür.
 */
const SifreAlani = forwardRef<SifreAlaniKolu, Props>(function SifreAlani(
  { id, value, onChange, durum, zemin },
  ref,
) {
  const [goster, setGoster] = useState(false);
  const [odak, setOdak] = useState(false);
  const [acikHarf, setAcikHarf] = useState(-1);
  const noktalar = useRef<HTMLDivElement>(null);
  const onay = useRef<HTMLSpanElement>(null);
  const harfSayaci = useRef<ReturnType<typeof setTimeout> | null>(null);
  const kare = useRef(0);
  const sahne = useRef<HTMLDivElement | null>(null);

  const basarili = durum === "basarili";
  const kilitli = durum !== "bos";

  function degisti(e: ChangeEvent<HTMLInputElement>) {
    const yeni = e.target.value;
    if (harfSayaci.current) clearTimeout(harfSayaci.current);
    // Yalnızca sona tek harf eklendiğinde göster (yapıştırma/otomatik doldurma değil).
    if (yeni.length === value.length + 1 && yeni.startsWith(value)) {
      setAcikHarf(yeni.length - 1);
      harfSayaci.current = setTimeout(() => setAcikHarf(-1), HARF_SURESI);
    } else {
      setAcikHarf(-1);
    }
    onChange(yeni);
  }

  // Uzun şifrede son noktalar görünür kalsın.
  useLayoutEffect(() => {
    const el = noktalar.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [value]);

  // Doğru şifre: noktalar ortada birleşir, yerini onay işareti alır.
  useEffect(() => {
    if (!basarili) return;
    const kap = noktalar.current;
    const rozet = onay.current;
    if (!kap || !rozet) return;
    const hizli = azHareket();
    const k = kap.getBoundingClientRect();
    const orta = k.left + k.width / 2;
    kap.querySelectorAll<HTMLElement>("[data-nokta]").forEach((n) => {
      const r = n.getBoundingClientRect();
      n.animate(
        [
          { transform: "translateX(0)", opacity: 1 },
          { transform: `translateX(${orta - (r.left + r.width / 2)}px)`, opacity: 1, offset: 0.85 },
          { transform: `translateX(${orta - (r.left + r.width / 2)}px)`, opacity: 0 },
        ],
        { duration: hizli ? 1 : 420, easing: "cubic-bezier(.6,0,.2,1)", fill: "forwards" },
      );
    });
    rozet.animate(
      [
        { transform: "translate(-50%,-50%) scale(0.3)", opacity: 0 },
        { transform: "translate(-50%,-50%) scale(1.15)", opacity: 1, offset: 0.7 },
        { transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
      ],
      { duration: hizli ? 1 : 380, delay: hizli ? 0 : 340, easing: "ease-out", fill: "forwards" },
    );
  }, [basarili]);

  useEffect(
    () => () => {
      if (harfSayaci.current) clearTimeout(harfSayaci.current);
      cancelAnimationFrame(kare.current);
      sahne.current?.remove();
    },
    [],
  );

  useImperativeHandle(ref, () => ({
    dok() {
      const kap = noktalar.current;
      if (!kap || azHareket()) return;
      const kutu = kap.getBoundingClientRect();
      const kaynak = Array.from(kap.querySelectorAll<HTMLElement>("[data-nokta]"))
        .map((n) => n.getBoundingClientRect())
        .filter((r) => r.right > kutu.left && r.left < kutu.right);
      if (!kaynak.length) return;

      cancelAnimationFrame(kare.current);
      sahne.current?.remove();
      const katman = document.createElement("div");
      katman.setAttribute("aria-hidden", "true");
      katman.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden";
      document.body.appendChild(katman);
      sahne.current = katman;

      const cap = 8;
      const parcalar = kaynak.map((r, i) => {
        const el = document.createElement("span");
        el.style.cssText = `position:absolute;left:0;top:0;width:${cap}px;height:${cap}px;border-radius:50%;background:var(--ink);will-change:transform,opacity`;
        katman.appendChild(el);
        return {
          el,
          x: r.left + r.width / 2 - cap / 2,
          y: r.top + r.height / 2 - cap / 2,
          vx: (Math.random() - 0.5) * 260 + (i - kaynak.length / 2) * 14,
          vy: -Math.random() * 120,
          gecikme: i * 28,
        };
      });

      const basla = performance.now();
      let once = basla;
      const adim = (simdi: number) => {
        const dt = Math.min(0.032, (simdi - once) / 1000);
        once = simdi;
        const gecen = simdi - basla;
        // Hata iletisi kutuyu uzatabilir; zemin her karede yeniden ölçülür.
        const taban = (zemin.current?.getBoundingClientRect().bottom ?? window.innerHeight) - cap - 6;
        for (const p of parcalar) {
          if (gecen >= p.gecikme) {
            p.vy += YERCEKIMI * dt;
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            if (p.y >= taban) {
              p.y = taban;
              // Sekme: her çarpışta enerji kaybeder, sonunda yuvarlanır.
              p.vy = Math.abs(p.vy) > 90 ? -p.vy * 0.42 : 0;
              p.vx *= 0.985;
            }
          }
          const soluk = Math.max(0, Math.min(1, (OMUR - gecen) / 500));
          p.el.style.transform = `translate(${p.x}px,${p.y}px)`;
          p.el.style.opacity = String(soluk);
        }
        if (gecen < OMUR) {
          kare.current = requestAnimationFrame(adim);
        } else {
          katman.remove();
          if (sahne.current === katman) sahne.current = null;
        }
      };
      kare.current = requestAnimationFrame(adim);
    },
  }));

  const gizli = !goster;

  return (
    <div
      className={`relative mt-2 rounded-2xl border bg-white/5 transition-colors duration-300 ${
        basarili
          ? "border-emerald-400 ring-2 ring-emerald-400/40"
          : odak
            ? "border-white/10 ring-2 ring-accent"
            : "border-white/10"
      }`}
    >
      <input
        id={id}
        name="password"
        type={goster ? "text" : "password"}
        required
        readOnly={kilitli}
        autoComplete="current-password"
        value={value}
        onChange={degisti}
        onFocus={() => setOdak(true)}
        onBlur={() => setOdak(false)}
        className={`w-full rounded-2xl bg-transparent py-3 pl-4 pr-11 text-sm focus:outline-none ${
          gizli ? "text-transparent caret-transparent" : "text-ink"
        } ${basarili ? "opacity-0" : ""}`}
      />

      {gizli && (
        <div
          ref={noktalar}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-4 right-11 flex items-center gap-[5px] overflow-hidden"
        >
          {Array.from(value).map((harf, i) =>
            i === acikHarf && !kilitli ? (
              <span key={i} data-nokta className="shrink-0 text-sm leading-none text-ink">
                {harf}
              </span>
            ) : (
              <span key={i} data-nokta className="h-2 w-2 shrink-0 rounded-full bg-ink" />
            ),
          )}
          {odak && !kilitli && <span className="h-4 w-px shrink-0 animate-pulse bg-ink" />}
        </div>
      )}

      {basarili && (
        <span
          ref={onay}
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400 text-[#06301c] opacity-0"
          style={{ transform: "translate(-50%,-50%) scale(0.3)" }}
        >
          <Check size={15} strokeWidth={3} />
        </span>
      )}

      <button
        type="button"
        onClick={() => setGoster((g) => !g)}
        disabled={kilitli}
        aria-label={goster ? "Şifreyi gizle" : "Şifreyi göster"}
        aria-pressed={goster}
        className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-2xl text-ink-muted transition-colors hover:text-ink disabled:opacity-40"
      >
        {goster ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
  );
});

export default SifreAlani;
