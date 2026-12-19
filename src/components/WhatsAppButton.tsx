import { whatsappUrl } from "@/lib/content";
import WhatsAppIcon from "./icons/WhatsAppIcon";

/** Her sayfanın sağ alt köşesinde duran WhatsApp'tan yazma düğmesi. */
export default function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp'tan yazın"
      className="group fixed bottom-5 right-5 z-30 inline-flex h-14 items-center gap-2 rounded-full bg-[#25d366] pl-4 pr-4 text-[#0b2a16] shadow-xl shadow-black/40 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon size={26} />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </a>
  );
}
