"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Box,
  Check,
  CheckCircle2,
  Database,
  FileText,
  Info,
  Layers,
  Mail,
  Ruler,
  Scale,
} from "lucide-react";
import { company } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";
import {
  AKUSTIK_INSTAGRAM,
  akustik,
  akustikAccountTerms,
  akustikFeatures,
  akustikPaymentNotes,
  akustikPaymentSteps,
  akustikPlans,
  akustikSteps,
  type AkustikFeatureIcon,
} from "@/lib/akustikContent";
import SectionHeading from "../SectionHeading";
import InstagramIcon from "../icons/InstagramIcon";
import RevealText from "../motion/RevealText";
import TiltCard from "../motion/TiltCard";
import { AKUSTIK_LOGIN_PATH } from "./AkustikHeader";
import AkustikRequestForm, { AKUSTIK_PLAN_EVENT, type AkustikRequestType } from "./AkustikRequestForm";

const EASE = [0.22, 1, 0.36, 1] as const;

const FEATURE_ICONS: Record<AkustikFeatureIcon, typeof Ruler> = {
  ruler: Ruler,
  scale: Scale,
  layers: Layers,
  database: Database,
  box: Box,
  file: FileText,
};

function pickPlan(type: AkustikRequestType) {
  window.dispatchEvent(new CustomEvent(AKUSTIK_PLAN_EVENT, { detail: type }));
}

export default function AkustikLanding() {
  return (
    <>
      <main className="flex-1">
        <Hero />
        <Features />
        <Steps />
        <Plans />
        <Payment />
        <Request />
      </main>
      <Footer />
    </>
  );
}

/* ------------------------------------------------------------------ Hero */

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center px-4 sm:px-6 pt-32 pb-20 overflow-hidden">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs sm:text-sm font-medium text-ink-muted mb-6"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            {company.name} İnşaat Mimarlık Akustik ürünü
          </motion.p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
            <RevealText mode="load" delay={0.2} stagger={0.07} text="Ruhsat için" />{" "}
            <RevealText
              mode="load"
              delay={0.34}
              stagger={0.07}
              text="akustik hesabı,"
              wordClassName="bg-gradient-to-r from-accent via-[#ff8a5c] to-accent-3 bg-clip-text text-transparent"
            />{" "}
            <RevealText mode="load" delay={0.48} stagger={0.07} text="yönetmeliğe uygun ve hızlı." />
          </h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, delay: 0.9, ease: EASE }}
            className="mt-6 h-[2px] w-32 origin-left bg-gradient-to-r from-accent to-transparent"
          />

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0, ease: EASE }}
            className="mt-6 max-w-xl text-base sm:text-lg text-ink-muted"
          >
            {akustik.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.2, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#talep"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-[#171717] hover:bg-accent transition-colors"
            >
              Erişim Talep Et
              <ArrowRight size={16} />
            </a>
            <a
              href="#program"
              className="inline-flex items-center rounded-full glass px-6 py-3.5 text-sm font-semibold text-ink hover:bg-white/10 transition-colors"
            >
              Programı İncele
            </a>
          </motion.div>
        </div>

        <PanelPreview />
      </div>
    </section>
  );
}

// Temsili katmanlar: genişlikler görsel amaçlıdır, gerçek bir hesap sonucu değildir.
const PREVIEW_LAYERS = [
  { name: "Alçı sıva", detail: "2 cm", width: "22%" },
  { name: "Tuğla duvar", detail: "19 cm", width: "78%" },
  { name: "Taş yünü", detail: "5 cm", width: "44%" },
  { name: "Alçı levha", detail: "1,25 cm", width: "18%" },
];

/** Panelin nasıl çalıştığını anlatan hareketli, temsili arayüz kartı. */
function PanelPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 12 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1.1, delay: 0.5, ease: EASE }}
      style={{ transformPerspective: 1200 }}
      className="relative"
      aria-hidden="true"
    >
      <div className="glass-strong rounded-3xl p-6 sm:p-7 shadow-2xl shadow-black/40">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              Katman editörü
            </p>
            <p className="mt-1 text-sm font-semibold text-ink">Daireler arası duvar</p>
          </div>
          <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-widest text-ink-muted">
            Temsili ekran
          </span>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          {PREVIEW_LAYERS.map((layer, i) => (
            <div key={layer.name}>
              <div className="flex items-center justify-between text-xs">
                <span className="text-ink">{layer.name}</span>
                <span className="tabular-nums text-ink-muted">{layer.detail}</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: layer.width }}
                  transition={{ duration: 1, delay: 1.1 + i * 0.18, ease: EASE }}
                  className="h-full rounded-full bg-gradient-to-r from-accent to-[#ff8a5c]"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Duvara çarpıp sönümlenen ses dalgası */}
        <svg viewBox="0 0 400 70" className="mt-6 w-full" fill="none">
          <motion.path
            d="M0 35 Q 12 5 24 35 T 48 35 T 72 35 T 96 35 T 120 35 T 144 35 T 168 35"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, delay: 1.6, ease: "easeInOut" }}
          />
          <motion.rect
            x="176"
            y="4"
            width="22"
            height="62"
            rx="4"
            fill="rgba(255,255,255,0.12)"
            stroke="rgba(255,255,255,0.3)"
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ duration: 0.6, delay: 1.3, ease: EASE }}
          />
          <motion.path
            d="M206 35 Q 218 25 230 35 T 254 35 T 278 35 T 302 35 T 326 35 T 350 35 T 374 35 T 398 35"
            stroke="rgba(245,247,251,0.45)"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, delay: 2.6, ease: "easeInOut" }}
          />
        </svg>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 3.4, ease: EASE }}
          className="mt-5 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
        >
          <div>
            <p className="text-[11px] uppercase tracking-widest text-ink-muted">Yönetmelik kontrolü</p>
            <p className="mt-0.5 text-sm font-semibold text-ink">Sınır değeri karşılıyor</p>
          </div>
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 14, delay: 3.6 }}
            className="grid h-10 w-10 place-items-center rounded-full bg-accent/15 text-accent"
          >
            <CheckCircle2 size={22} />
          </motion.span>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* -------------------------------------------------------------- Features */

function Features() {
  return (
    <section id="program" className="relative py-24 sm:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Program" title="Akustik raporu kendi masanızda hazırlayın" />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mt-6 max-w-3xl text-base sm:text-lg leading-relaxed text-ink-muted"
        >
          Akustik rapor ruhsatta formalite değildir: yanlış seçilen bir duvar tipini inşaattan
          sonra düzeltmek pahalıdır. {akustik.name} ile duvar ve döşeme elemanlarınızı tasarım
          aşamasında kendiniz kontrol eder, sonucu yönetmelik sınır değeriyle birlikte görürsünüz.
        </motion.p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 [perspective:1200px]">
          {akustikFeatures.map((feature, i) => {
            const Icon = FEATURE_ICONS[feature.icon];
            return (
              <TiltCard
                key={feature.title}
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: EASE }}
                className="glass rounded-3xl p-7 sm:p-8 hover:bg-white/10 transition-colors overflow-hidden"
              >
                <span
                  aria-hidden="true"
                  className="absolute right-6 top-6 text-sm font-semibold tabular-nums text-white/15 transition-colors group-hover:text-accent/60"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon size={24} strokeWidth={1.75} />
                </div>
                <h3 className="relative mt-6 text-lg font-semibold text-ink">{feature.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-ink-muted">{feature.text}</p>
              </TiltCard>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-8 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-ink-muted"
        >
          <Info size={18} className="mt-0.5 shrink-0 text-accent" />
          {akustik.disclaimer}
        </motion.p>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Steps */

function Steps() {
  return (
    <section id="nasil-calisir" className="relative py-24 sm:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Nasıl Çalışır" title="Üç adımda hesap ve rapor" />

        <div className="relative mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Adımları birbirine bağlayan, çizilerek gelen çizgi */}
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.4, ease: EASE }}
            className="absolute left-0 right-0 top-[3.25rem] hidden h-px origin-left bg-gradient-to-r from-accent via-accent/40 to-transparent md:block"
          />
          {akustikSteps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: EASE }}
              className="relative glass rounded-3xl p-7"
            >
              <span className="relative grid h-12 w-12 place-items-center rounded-full bg-[#171717] text-base font-bold text-accent ring-1 ring-accent/50">
                {i + 1}
              </span>
              <h3 className="mt-6 text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Plans */

function Plans() {
  return (
    <section id="abonelik" className="relative py-24 sm:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Abonelik" title="Önce deneyin, sonra abone olun" />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {akustikPlans.map((plan, i) => {
            const featured = plan.id === "abonelik";
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
                className={`relative flex flex-col rounded-3xl p-8 ${
                  featured ? "glass-strong ring-1 ring-accent/60" : "glass"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold text-ink">{plan.name}</h3>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-widest ${
                      featured ? "bg-accent text-[#171717]" : "bg-white/10 text-ink-muted"
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>
                <p className="mt-2 text-sm text-ink-muted">{plan.summary}</p>

                <p className="mt-6 text-3xl font-extrabold tracking-tight text-ink">
                  {featured ? "Teklif alın" : "Ücretsiz"}
                </p>

                <ul className="mt-6 flex flex-col gap-3">
                  {plan.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-ink-muted">
                      <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href="#talep"
                  onClick={() => pickPlan(plan.id)}
                  className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors ${
                    featured
                      ? "bg-ink text-[#171717] hover:bg-accent"
                      : "glass text-ink hover:bg-white/10"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight size={16} />
                </a>
              </motion.div>
            );
          })}
        </div>

        <motion.ul
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {akustikAccountTerms.map((term) => (
            <li
              key={term}
              className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-ink-muted"
            >
              {term}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Payment */

function Payment() {
  return (
    <section id="odeme" className="relative py-24 sm:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Ödeme Koşulları" title="Talepten erişime dört adım" />

        <ol className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {akustikPaymentSteps.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: EASE }}
              className="glass rounded-3xl p-6"
            >
              <span className="text-4xl font-extrabold tabular-nums text-white/15">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.text}</p>
            </motion.li>
          ))}
        </ol>

        <motion.ul
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mt-8 flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8"
        >
          {akustikPaymentNotes.map((note) => (
            <li key={note} className="flex items-start gap-3 text-sm text-ink-muted">
              <Check size={16} className="mt-0.5 shrink-0 text-accent" />
              {note}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Request */

function Request() {
  return (
    <section id="talep" className="relative py-24 sm:py-32 px-4 sm:px-6">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <SectionHeading eyebrow="Talep Formu" title="Demo ya da abonelik talep edin" />
          <p className="mt-6 text-base leading-relaxed text-ink-muted">
            Formu doldurun; demo hesabınızı açalım ya da abonelik teklifini e-posta ile iletelim.
          </p>
          <a
            href={`mailto:${company.email}`}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent transition-colors"
          >
            <Mail size={16} /> {company.email}
          </a>
          <p className="mt-8 text-sm text-ink-muted">
            Hesabınız var mı?{" "}
            <a href={AKUSTIK_LOGIN_PATH} className="font-semibold text-ink underline underline-offset-4 hover:text-accent">
              Panele giriş yapın
            </a>
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="lg:col-span-3"
        >
          <AkustikRequestForm />
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Footer */

function Footer() {
  return (
    <footer className="relative border-t border-white/10 px-4 sm:px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-ink">{akustik.name}</p>
          <p className="mt-1 max-w-md text-xs text-ink-muted">{company.legalName}</p>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-sm text-ink-muted">
          <a href={SITE_URL} className="hover:text-ink transition-colors">
            saggplus.com
          </a>
          <a href={`mailto:${company.email}`} className="hover:text-ink transition-colors">
            {company.email}
          </a>
          <a
            href={AKUSTIK_INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram: @saggakustikhesap"
            className="hover:text-ink transition-colors"
          >
            <InstagramIcon size={18} />
          </a>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl text-xs text-ink-muted/70">
        © {new Date().getFullYear()} {company.name}. {akustik.disclaimer}
      </p>
    </footer>
  );
}
