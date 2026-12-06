"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LogIn, Menu, X } from "lucide-react";
import { akustikNav } from "@/lib/akustikContent";
// akustik.saggplus.com'da Nginx yalnızca /_next/ altını Next.js'e iletir; logo
// bu yüzden public/ yolundan değil, derlemeye gömülerek sunulur.
import logo from "../../../public/logo.png";

export const AKUSTIK_LOGIN_PATH = "/akustik/giris";

export default function AkustikHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all duration-300 ${
            scrolled ? "glass-frost shadow-xl shadow-black/30" : "bg-transparent"
          }`}
        >
          <a href="#top" aria-label="SAGG Akustik Hesap ana sayfa" className="flex items-center gap-3">
            {/* Hesap aracının kendi logosu; dosya araçla birlikte durur ve Nginx sunar.
                Bulunamazsa (yerel geliştirme) SAGG+ logosuna düşülür. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/logo.png"
              alt="SAGG Akustik Hesap"
              className="h-9 w-auto max-w-[9rem] object-contain"
              onError={(e) => {
                if (!e.currentTarget.src.endsWith(logo.src)) e.currentTarget.src = logo.src;
              }}
            />
            <span className="text-sm font-semibold leading-tight text-ink">
              Akustik Hesap
              <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-ink-muted">
                Paneli
              </span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {akustikNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-ink-muted hover:text-ink transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={AKUSTIK_LOGIN_PATH}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 sm:px-5 py-2.5 text-sm font-semibold text-[#171717] hover:bg-accent transition-colors"
            >
              <LogIn size={16} />
              Panele Giriş
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="md:hidden text-ink p-2 -mr-2"
              aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-4 mt-2 rounded-2xl glass-strong px-6 py-6 flex flex-col gap-5"
          >
            {[...akustikNav, { label: "Talep Formu", href: "#talep" }].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-ink-muted hover:text-ink transition-colors"
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
