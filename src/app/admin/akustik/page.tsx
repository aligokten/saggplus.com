import AdminShell from "@/components/admin/AdminShell";
import AkustikUsersList from "@/components/admin/AkustikUsersList";
import RaporDogrulamaList from "@/components/admin/RaporDogrulamaList";
import { DEMO_SURESI_SAAT, listAkustikUsers } from "@/lib/akustik";
import { raporlariListele } from "@/lib/raporDogrulama";

export const dynamic = "force-dynamic";

export default function AkustikUsersPage() {
  const users = listAkustikUsers();
  const raporlar = raporlariListele();

  return (
    <AdminShell>
      <h1 className="text-2xl font-bold">Akustik Kullanıcıları</h1>
      <p className="mt-1 text-sm text-ink-muted">
        akustik.saggplus.com giriş hesapları. Demo hesabı ilk girişten itibaren{" "}
        {DEMO_SURESI_SAAT} saat geçerlidir; süre dolunca şifre silinir ve hesap kapanır.
      </p>

      <div className="mt-6">
        <AkustikUsersList users={users} demoHours={DEMO_SURESI_SAAT} />
      </div>

      <h2 className="mt-12 text-xl font-bold">Doğrulanmış raporlar</h2>
      <p className="mt-1 text-sm text-ink-muted">
        QR kodla doğrulanabilen akustik rapor PDF&apos;leri ({raporlar.length}). İptal edilen raporun
        doğrulama sayfası &quot;iptal edildi&quot; der ve PDF&apos;i gösterilmez.
      </p>
      <div className="mt-6">
        <RaporDogrulamaList raporlar={raporlar} />
      </div>
    </AdminShell>
  );
}
