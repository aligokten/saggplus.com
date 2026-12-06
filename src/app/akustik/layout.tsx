import type { Metadata } from "next";
import AnimatedBackground from "@/components/AnimatedBackground";

// Sekme ikonu SAGG Akustik Hesap logosudur. Dosyalar hesap aracının kendi
// klasöründe (/var/www/akustik/assets) durur ve Nginx tarafından sunulur.
export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/assets/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/assets/uygulama.ico",
    apple: "/assets/apple-touch-icon.png",
  },
};

export default function AkustikLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col flex-1">
      <AnimatedBackground />
      {children}
    </div>
  );
}
