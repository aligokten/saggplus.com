import { SITE_URL } from "@/lib/seo";

/**
 * Formların gönder düğmesinden önce yer alan zorunlu onay kutusu. Bağlantı tam
 * adresle verilir; akustik.saggplus.com üzerindeki formda da ana sitedeki metni açar.
 */
export default function KvkkConsent({ className = "" }: { className?: string }) {
  return (
    <label className={`flex items-start gap-3 text-xs leading-relaxed text-ink-muted ${className}`}>
      <input
        type="checkbox"
        name="kvkk"
        required
        className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/20 accent-[#f25623]"
      />
      <span>
        <a
          href={`${SITE_URL}/kvkk`}
          target="_blank"
          rel="noopener"
          className="font-medium text-ink underline underline-offset-4 hover:text-accent"
        >
          KVKK Aydınlatma Metni
        </a>
        &apos;ni okudum; bilgilerimin talebime dönüş yapılması amacıyla işlenmesini kabul ediyorum.
      </span>
    </label>
  );
}
