import nodemailer from "nodemailer";
import { site } from "@/data/site";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Fields = { name: string; email: string; phone: string; topic: string; cabin: string; dates: string; message: string };

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Contact form submissions, emailed to the hosts. Sends through, in order of preference:
 * 1. SMTP, when SMTP_HOST, SMTP_USER and SMTP_PASS are set. The domain's mail is Google
 *    Workspace, so this is smtp.gmail.com (port 465) with a Google App Password for the mailbox.
 * 2. Resend, when RESEND_API_KEY is set.
 * Otherwise demo mode: validates and logs, nothing is sent (and the client fires no
 * contact_form_success event). CONTACT_TO_EMAIL sets the inbox (default: the site email).
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "Something went wrong. Please try again." }, { status: 400 });

  // Honeypot: real visitors never see or fill this field.
  if (typeof body.company === "string" && body.company) return Response.json({ ok: true, mode: "sent" });

  const str = (k: keyof Fields, max: number) => (typeof body[k] === "string" ? (body[k] as string).trim().slice(0, max) : "");
  const f: Fields = {
    name: str("name", 100),
    email: str("email", 160),
    phone: str("phone", 40),
    topic: str("topic", 60),
    cabin: str("cabin", 80),
    dates: str("dates", 80),
    message: str("message", 3000),
  };

  const fieldErrors: Partial<Record<keyof Fields, string>> = {};
  if (!f.name) fieldErrors.name = "Please enter your name.";
  if (!EMAIL.test(f.email)) fieldErrors.email = "Please enter a valid email address.";
  if (f.message.length < 10) fieldErrors.message = "Please tell us a little more (at least 10 characters).";
  if (Object.keys(fieldErrors).length) return Response.json({ error: "Please check the highlighted fields.", fieldErrors }, { status: 400 });

  const rows = [
    ["Name", f.name],
    ["Email", f.email],
    ["Phone", f.phone],
    ["Topic", f.topic],
    ["Cabin", f.cabin],
    ["Dates", f.dates],
  ].filter(([, v]) => v);
  const html = `<h2>New message from vacaytothesmokies.com</h2>
<table cellpadding="6">${rows.map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escape(v)}</td></tr>`).join("")}</table>
<p style="white-space:pre-wrap">${escape(f.message)}</p>`;

  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const subject = `${f.topic || "Website enquiry"} from ${f.name}`;
  const text = [...rows.map(([k, v]) => `${k}: ${v}`), "", f.message].join("\n");
  const failed = () =>
    Response.json({ error: `We couldn't send your message. Please call us at ${site.phone} or email ${site.email}.` }, { status: 502 });

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
    const port = Number(SMTP_PORT) || 465;
    try {
      const transport = nodemailer.createTransport({
        host: SMTP_HOST,
        port,
        secure: port === 465, // 465 = TLS from the start; 587 upgrades with STARTTLS
        auth: { user: SMTP_USER, pass: SMTP_PASS },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 20_000,
      });
      await transport.sendMail({
        // Gmail only sends as the signed-in mailbox (or its aliases), so default to that address.
        from: process.env.CONTACT_FROM_EMAIL || `"Vacay To The Smokies website" <${SMTP_USER}>`,
        to,
        replyTo: { name: f.name, address: f.email },
        subject,
        text,
        html,
      });
    } catch (error) {
      console.error("[contact] SMTP error", error instanceof Error ? error.message : error);
      return failed();
    }
    return Response.json({ ok: true, mode: "sent" });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.info("[contact] demo mode, message not sent:", { ...f, message: f.message.slice(0, 200) });
    return Response.json({ ok: true, mode: "demo" });
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Vacay To The Smokies <onboarding@resend.dev>",
      to: [to],
      reply_to: f.email,
      subject,
      html,
    }),
  });
  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
    return failed();
  }
  return Response.json({ ok: true, mode: "sent" });
}
