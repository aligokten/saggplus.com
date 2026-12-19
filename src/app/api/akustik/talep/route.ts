import { NextRequest, NextResponse } from "next/server";
import { FORM_LIMIT_MESSAGE, formLimitExceeded } from "@/lib/rateLimit";
import { createContactSubmission } from "@/lib/contact";
import { sendPhoneNotification } from "@/lib/notify";

const REQUEST_TYPES: Record<string, string> = {
  demo: "Ücretsiz 24 saat demo",
  abonelik: "Abonelik (fiyat teklifi)",
};

const PAYMENT_METHODS: Record<string, string> = {
  havale: "Havale / EFT",
  kart: "Kredi kartı (ödeme linki)",
};

/** akustik.saggplus.com tanıtım sayfasındaki demo / abonelik talep formu. */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  const { name, company, email, phone, type, payment, note, website } = body as Record<
    string,
    string | undefined
  >;

  // Honeypot: botlar gizli alanı da doldurur. Başarılı gibi davran.
  if (website) {
    return NextResponse.json({ ok: true });
  }

  if ((body as { kvkk?: unknown }).kvkk !== true) {
    return NextResponse.json({ error: "Lütfen KVKK Aydınlatma Metni onay kutusunu işaretleyin." }, { status: 400 });
  }

  if (formLimitExceeded(req, "akustik-talep")) {
    return NextResponse.json({ error: FORM_LIMIT_MESSAGE }, { status: 429 });
  }

  if (!name?.trim() || !email?.trim() || !type) {
    return NextResponse.json(
      { error: "Ad soyad, e-posta ve talep türü zorunludur." },
      { status: 400 }
    );
  }

  if (!(type in REQUEST_TYPES)) {
    return NextResponse.json({ error: "Geçersiz talep türü." }, { status: 400 });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.trim())) {
    return NextResponse.json(
      { error: "Geçerli bir e-posta adresi girin." },
      { status: 400 }
    );
  }

  if (
    name.length > 200 ||
    email.length > 200 ||
    (company?.length ?? 0) > 200 ||
    (phone?.length ?? 0) > 50 ||
    (note?.length ?? 0) > 5000
  ) {
    return NextResponse.json({ error: "Girdi çok uzun." }, { status: 400 });
  }

  const clean = {
    name: name.trim(),
    company: company?.trim() ?? "",
    email: email.trim(),
    phone: phone?.trim() ?? "",
    type: REQUEST_TYPES[type],
    // Ödeme tercihi yalnızca abonelik talebinde anlamlıdır.
    payment: type === "abonelik" && payment && payment in PAYMENT_METHODS ? PAYMENT_METHODS[payment] : "",
    note: note?.trim() ?? "",
  };

  // Talepler ayrı bir tablo yerine admin panelindeki Mesajlar kutusuna düşer.
  createContactSubmission({
    name: clean.name,
    email: clean.email,
    phone: clean.phone,
    message: [
      "AKUSTİK HESAP TALEBİ",
      "",
      `Talep: ${clean.type}`,
      `Ad Soyad: ${clean.name}`,
      `Firma / Ofis: ${clean.company || "-"}`,
      `Telefon: ${clean.phone || "-"}`,
      ...(clean.payment ? [`Ödeme tercihi: ${clean.payment}`] : []),
      "",
      "Not:",
      clean.note || "-",
    ].join("\n"),
  });

  await sendPhoneNotification({
    title: type === "demo" ? "🎧 Akustik demo talebi" : "🎧 Akustik abonelik talebi",
    fields: [
      ["Talep", clean.type],
      ["Ad Soyad", clean.name],
      ["Firma / Ofis", clean.company],
      ["E-posta", clean.email],
      ["Ödeme tercihi", clean.payment],
    ],
    phone: clean.phone,
    body: clean.note,
    // Hesap buradan açılır; talebin kendisi Mesajlar sayfasında da durur.
    adminPath: "/admin/akustik",
    ntfyTags: ["headphones"],
  });

  return NextResponse.json({ ok: true });
}
