import { NextRequest, NextResponse } from "next/server";
import { FORM_LIMIT_MESSAGE, formLimitExceeded } from "@/lib/rateLimit";
import { createInternshipApplication } from "@/lib/internship";
import { createContactSubmission } from "@/lib/contact";
import { sendPhoneNotification } from "@/lib/notify";

const INTERNSHIP_TYPES = new Set(["Ofis Stajı", "Şantiye Stajı"]);

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);

  if (!body) {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  if ((body as { kvkk?: unknown }).kvkk !== true) {
    return NextResponse.json({ error: "Lütfen KVKK Aydınlatma Metni onay kutusunu işaretleyin." }, { status: 400 });
  }

  if (formLimitExceeded(req, "staj")) {
    return NextResponse.json({ error: FORM_LIMIT_MESSAGE }, { status: 429 });
  }

  const {
    full_name,
    school,
    department,
    term,
    internship_type,
    required_duration,
    email,
    phone,
    notes,
  } = body as Record<string, string | undefined>;

  if (
    !full_name?.trim() ||
    !school?.trim() ||
    !department?.trim() ||
    !term?.trim() ||
    !internship_type?.trim() ||
    !required_duration?.trim() ||
    !email?.trim()
  ) {
    return NextResponse.json(
      { error: "Zorunlu alanları eksiksiz doldurun." },
      { status: 400 }
    );
  }

  if (!INTERNSHIP_TYPES.has(internship_type.trim())) {
    return NextResponse.json({ error: "Geçersiz staj türü." }, { status: 400 });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email.trim())) {
    return NextResponse.json(
      { error: "Geçerli bir e-posta adresi girin." },
      { status: 400 }
    );
  }

  if (
    full_name.length > 200 ||
    school.length > 200 ||
    department.length > 200 ||
    email.length > 200 ||
    (notes?.length ?? 0) > 5000
  ) {
    return NextResponse.json({ error: "Girdi çok uzun." }, { status: 400 });
  }

  const cleanApplication = {
    full_name: full_name.trim(),
    school: school.trim(),
    department: department.trim(),
    term: term.trim(),
    internship_type: internship_type.trim(),
    required_duration: required_duration.trim(),
    email: email.trim(),
    phone: phone?.trim() ?? "",
    notes: notes?.trim() ?? "",
  };

  createInternshipApplication(cleanApplication);

  createContactSubmission({
    name: cleanApplication.full_name,
    email: cleanApplication.email,
    phone: cleanApplication.phone,
    message: [
      "STAJ BAŞVURUSU",
      "",
      `Ad Soyad: ${cleanApplication.full_name}`,
      `Okul: ${cleanApplication.school}`,
      `Bölüm: ${cleanApplication.department}`,
      `Bitirilen Dönem: ${cleanApplication.term}`,
      `Staj Türü: ${cleanApplication.internship_type}`,
      `Zorunlu Staj Süresi: ${cleanApplication.required_duration}`,
      `Telefon: ${cleanApplication.phone || "-"}`,
      "",
      "Ek Not:",
      cleanApplication.notes || "-",
    ].join("\n"),
  });

  await sendPhoneNotification({
    title: "🎓 Yeni staj başvurusu",
    fields: [
      ["Ad Soyad", cleanApplication.full_name],
      ["Staj", `${cleanApplication.internship_type} · ${cleanApplication.required_duration}`],
      ["Okul", `${cleanApplication.school} – ${cleanApplication.department}`],
      ["Dönem", cleanApplication.term],
      ["E-posta", cleanApplication.email],
    ],
    phone: cleanApplication.phone,
    body: cleanApplication.notes,
    adminPath: "/admin/staj",
    ntfyTags: ["mortar_board"],
  });

  return NextResponse.json({ ok: true });
}
