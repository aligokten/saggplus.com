import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { company } from "@/lib/content";
import { SITE_TITLE, SITE_URL, localBusinessJsonLd } from "@/lib/seo";

// Manrope (SIL Open Font License) dosyaları depoda durur; derleme sırasında
// Google Fonts'a bağlanmak gerekmez. Türkçe harflerin bir kısmı (ğ, ş, İ)
// "latin-ext" dosyasındadır; tarayıcı ilk dosyada bulamadığı harfi ikinciden alır.
const manropeLatin = localFont({
  src: "./fonts/manrope-latin.woff2",
  weight: "200 800",
  variable: "--font-manrope-latin",
  display: "swap",
  adjustFontFallback: false,
});
const manropeLatinExt = localFont({
  src: "./fonts/manrope-latin-ext.woff2",
  weight: "200 800",
  variable: "--font-manrope-ext",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${company.name}`,
  },
  description: company.shortDescription,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: company.name,
    title: SITE_TITLE,
    description: company.shortDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: company.shortDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${manropeLatin.variable} ${manropeLatinExt.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd()).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
