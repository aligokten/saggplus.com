import type { Metadata } from "next";
import AkustikHeader from "@/components/akustik/AkustikHeader";
import AkustikLanding from "@/components/akustik/AkustikLanding";
import MotionProvider from "@/components/motion/MotionProvider";
import { AKUSTIK_URL, akustik } from "@/lib/akustikContent";
import paylasim from "@/assets/akustik/paylasim.jpg";

// akustik.saggplus.com'un ana sayfası. Nginx, oturumu olmayan ziyaretçiye "/"
// adresinde bu sayfayı, oturumu olana hesap panelini gösterir; ikisi aynı
// adresi paylaştığı için sayfa tarayıcıda önbelleğe alınmamalıdır.
export const dynamic = "force-dynamic";

const title = `${akustik.name} | Ruhsat için akustik hesap paneli`;

export const metadata: Metadata = {
  title: { absolute: title },
  description: akustik.description,
  alternates: { canonical: `${AKUSTIK_URL}/` },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: `${AKUSTIK_URL}/`,
    siteName: akustik.name,
    title,
    description: akustik.description,
    images: [
      {
        url: `${AKUSTIK_URL}${paylasim.src}`,
        width: paylasim.width,
        height: paylasim.height,
        alt: "SAGG Akustik Hesap: Mimari projeden akustik rapora.",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export default function AkustikHomePage() {
  return (
    <MotionProvider>
      <div id="top" />
      <AkustikHeader />
      <AkustikLanding />
    </MotionProvider>
  );
}
