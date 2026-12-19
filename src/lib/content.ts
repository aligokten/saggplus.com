// Static site content. Edit here for copy changes that aren't project data.

export const company = {
  name: "SAGG+",
  legalName:
    "Sinem Ali Gökten Grup İnşaat Mimarlık Akustik Müh. San. Tic. Ltd. Şti.",
  tagline: "Hayallerin gerçeğe dönüştüğü yere hoşgeldiniz.",
  shortDescription:
    "Mimarlık, iç mekan tasarımı, akustik mühendislik ve anahtar teslim inşaat hizmetlerini tek çatı altında sunan Ege Bölgesi merkezli tasarım & yapı ofisi.",
  founded: "2020",
  city: "Milas, Muğla",
  address: "İsmetpaşa Mahallesi, Zafer Caddesi No:42/C-D, Milas / Muğla",
  email: "info@saggplus.com",
  phone: "0541 348 88 33",
  instagram: "https://www.instagram.com/sagg.insaat/",
  // Approximate coordinates for Milas, Muğla city center — update with the exact
  // office coordinates if you have them (e.g. from Google Maps "share location").
  mapCoords: { lat: 37.3164, lng: 27.7839 },
};

/** Türkiye numarasını uluslararası biçime çevirir: "0541 348 88 33" → "905413488833". */
function internationalDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("0") ? `9${digits}` : digits;
}

/** Telefonda aramayı açan bağlantı (yurt dışından da çalışır). */
export function phoneHref(): string {
  return `tel:+${internationalDigits(company.phone)}`;
}

/** WhatsApp sohbetini hazır bir selamlama ile açar. */
export function whatsappUrl(message = "Merhaba, web sitenizden yazıyorum."): string {
  return `https://wa.me/${internationalDigits(company.phone)}?text=${encodeURIComponent(message)}`;
}

// Harita, yaklaşık koordinat yerine açık adresle aranır; Google ofisi adresten bulur.
const mapQuery = encodeURIComponent(`${company.name}, ${company.address}`);

export function mapEmbedUrl(): string {
  return `https://www.google.com/maps?q=${mapQuery}&hl=tr&z=16&output=embed`;
}

export function directionsUrl(): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;
}

export const about = {
  intro: `SAGG+, 2020 yılından bu yana Mimar Ali Gökten ve Mimar H. Sinem Helvacıoğlu Gökten
ortaklığında Milas merkezli olarak Milas ve Bodrum bölgesinde hizmet veren bir mimarlık,
akustik mühendislik ve inşaat ofisidir. Bir yapının ilk eskizinden sahadaki son
uygulamasına kadar tüm süreci kendi bünyemizdeki mimar kadromuz ile planlıyor,
güvenilir iş ortaklarımız ve uzman taşeron ekiplerimizle birlikte eksiksiz şekilde
hayata geçiriyoruz.`,
  mission: `Müşterilerimizin ihtiyaç ve taleplerine uygun, işlevsel ve estetik değeri yüksek
mekanlar üretmek; tasarımdan uygulamaya kadar tüm süreçte şeffaflık, kalite ve
güvenilirliği bir arada sunmak.`,
  vision: `Mimari proje, akustik, mühendislik, inşaat, taahhüt ve tadilat hizmetlerinde
Ege Bölgesi'nde öncü bir konuma ulaşmak; uzman kadromuz ve sürekli yenilikçi
yaklaşımımızla sektörde referans gösterilen bir marka olmak.`,
};

export type Venture = {
  name: string;
  url: string;
  description: string;
};

export const ventures: Venture[] = [
  {
    name: "tadilatbodrum.com",
    url: "https://tadilatbodrum.com",
    description: "Bodrum bölgesine özel tadilat ve yenileme hizmetleri",
  },
  {
    name: "ruhsat360.com",
    url: "https://ruhsat360.com",
    description: "Yapı ruhsatı ve izin süreçleri danışmanlığı",
  },
];

// Root-relative so the links also resolve from pages other than the homepage
// (e.g. /projeler), where the section anchors don't exist.
export const nav = [
  { href: "/projeler", label: "Projeler" },
  { href: "/#hizmetlerimiz", label: "Hizmetlerimiz" },
  { href: "/#hakkimizda", label: "Hakkımızda" },
  { href: "/#iletisim", label: "İletişim" },
];
