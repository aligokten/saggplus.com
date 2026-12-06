import type { Metadata } from "next";
import { BadgeCheck, Ban, Download, ShieldAlert } from "lucide-react";
import RaporGoruntuleyici from "@/components/RaporGoruntuleyici";
import { etiketMetni, kodNormallestir, raporBul, tarihGunAyYil } from "@/lib/raporDogrulama";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Akustik rapor doğrulama | SAGG+",
  robots: { index: false, follow: false },
};

type Props = { params: Promise<{ kod: string }> };

function Satir({ etiket, deger }: { etiket: string; deger: string }) {
  if (!deger) return null;
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
      <dt className="text-ink-muted sm:w-44 shrink-0">{etiket}</dt>
      <dd className="font-medium break-all">{deger}</dd>
    </div>
  );
}

export default async function RaporDogrulamaSayfasi({ params }: Props) {
  const { kod: hamKod } = await params;
  const kod = kodNormallestir(decodeURIComponent(hamKod));
  const kayit = raporBul(kod);

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="mx-auto w-full max-w-4xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-ink-muted uppercase">
          SAGG Akustik Hesap Programı · Belge doğrulama
        </p>

        {!kayit ? (
          <section className="mt-5 rounded-3xl border border-red-400/40 bg-red-400/10 p-6 sm:p-8">
            <ShieldAlert className="text-red-300" size={30} />
            <h1 className="mt-4 text-2xl font-bold">Belge doğrulanamadı</h1>
            <p className="mt-2 text-sm text-ink-muted">
              <b className="text-ink">{kod || "—"}</b> doğrulama koduyla kayıtlı bir akustik rapor bulunamadı.
              Rapor henüz doğrulama sistemine yüklenmemiş olabilir ya da belge gerçek değildir.
              Şüpheli durumlarda raporu hazırlayan uzmana ya da{" "}
              <a className="underline" href="mailto:info@saggplus.com">info@saggplus.com</a> adresine başvurun.
            </p>
          </section>
        ) : kayit.iptal_tarihi ? (
          <section className="mt-5 rounded-3xl border border-amber-400/40 bg-amber-400/10 p-6 sm:p-8">
            <Ban className="text-amber-300" size={30} />
            <h1 className="mt-4 text-2xl font-bold">Bu rapor iptal edilmiştir</h1>
            <p className="mt-2 text-sm text-ink-muted">
              <b className="text-ink">{kayit.kod}</b> kodlu rapor{" "}
              {tarihGunAyYil(kayit.iptal_tarihi)} tarihinde iptal edilmiştir ve geçerli değildir.
            </p>
          </section>
        ) : (
          <>
            <section className="mt-5 rounded-3xl border border-emerald-400/40 bg-emerald-400/10 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <BadgeCheck className="text-emerald-300 shrink-0" size={30} />
                <h1 className="text-2xl font-bold">Belge doğrulandı</h1>
              </div>
              <p className="mt-4 text-base leading-relaxed">{etiketMetni(kayit)}</p>

              <dl className="mt-6 grid gap-2 text-sm">
                <Satir etiket="Doğrulama kodu" deger={kayit.kod} />
                <Satir etiket="Proje" deger={kayit.proje_ad} />
                <Satir etiket="Rapor kodu" deger={kayit.rapor_kodu} />
                <Satir etiket="Akustik uzmanı" deger={kayit.uzman} />
                <Satir etiket="Rapor tarihi" deger={tarihGunAyYil(kayit.rapor_tarihi)} />
                <Satir
                  etiket="Sisteme yüklenme"
                  deger={new Date(kayit.guncelleme).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" })}
                />
                <Satir etiket="PDF özeti (SHA-256)" deger={kayit.sha256} />
              </dl>

              <a
                href={`/api/dogrula/${kayit.kod}/pdf?indir`}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-[#171717] hover:bg-accent transition-colors"
              >
                <Download size={16} /> Orijinal PDF&apos;i indir
              </a>
              <p className="mt-3 text-xs text-ink-muted">
                Elinizdeki PDF&apos;in bu kopyayla aynı olduğunu, dosyanın SHA-256 özetini yukarıdakiyle
                karşılaştırarak doğrulayabilirsiniz.
              </p>
            </section>

            <RaporGoruntuleyici kod={kayit.kod} etiket={etiketMetni(kayit)} />
          </>
        )}
      </div>
    </main>
  );
}
