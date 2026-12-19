import { NextRequest, NextResponse } from "next/server";
import { FORM_LIMIT_MESSAGE, formLimitExceeded } from "@/lib/rateLimit";
import { createContactSubmission } from "@/lib/contact";
import { sendPhoneNotification } from "@/lib/notify";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  const { name, email, phone, message, website } = body as {
    name?: string;
    email?: string;
    phone?: string;
    message?: string;
    website?: string; // honeypot field, must stay empty
  };

  // Honeypot: bots fill every field including hidden ones. Pretend success.
  if (website) {
    return NextResponse.json({ ok: true });
  }

  if ((body as { kvkk?: unknown }).kvkk !== true) {
    return NextResponse.json({ error: "Lütfen KVKK Aydınlatma Metni onay kutusunu işaretleyin." }, { status: 400 });
  }

  if (formLimitExceeded(req, "iletisim")) {
    return NextResponse.json({ error: FORM_LIMIT_MESSAGE }, { status: 429 });
  }

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json(
      { error: "Ad, e-posta ve mesaj alanları zorunludur." },
      { status: 400 }
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.trim())) {
    return NextResponse.json(
      { error: "Geçerli bir e-posta adresi girin." },
      { status: 400 }
    );
  }

  if (name.length > 200 || email.length > 200 || message.length > 5000) {
    return NextResponse.json({ error: "Girdi çok uzun." }, { status: 400 });
  }

  const submission = createContactSubmission({
    name: name.trim(),
    email: email.trim(),
    phone: phone?.trim() ?? "",
    message: message.trim(),
  });

  await sendPhoneNotification({
    title: "📩 Yeni iletişim mesajı",
    fields: [
      ["Ad", submission.name],
      ["E-posta", submission.email],
    ],
    phone: submission.phone,
    body: submission.message,
    adminPath: "/admin/messages",
    ntfyTags: ["envelope"],
  });

  // NOTE: email delivery to info@saggplus.com is not wired up yet — submissions
  // are stored in the database and visible in /admin. To enable email delivery,
  // add SMTP env vars and send via nodemailer here once credentials are ready.

  return NextResponse.json({ ok: true });
}
