import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Giriş | SAGG Akustik Hesap" },
  robots: { index: false, follow: false },
};

export default function AkustikLoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
