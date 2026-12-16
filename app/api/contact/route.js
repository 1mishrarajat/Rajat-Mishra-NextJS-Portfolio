import nodemailer from "nodemailer";
import { CONTACT_EMAIL as DEFAULT_CONTACT_EMAIL } from "@/lib/contact";

export const runtime = "nodejs";

const escapeHtml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

function getSmtpConfig() {
  const host = (process.env.SMTP_HOST || process.env.EMAIL_SMTP_HOST || "").trim();
  const portRaw = (process.env.SMTP_PORT || process.env.EMAIL_SMTP_PORT || "587").trim();
  const port = Number(portRaw) || 587;
  const user = (process.env.SMTP_USER || process.env.EMAIL_SMTP_USER || "").trim();
  const pass = (process.env.SMTP_PASS || process.env.EMAIL_SMTP_PASS || "").trim();
  const from = (
    process.env.SMTP_FROM ||
    process.env.EMAIL_FROM_EMAIL ||
    user
  ).trim();
  const to = (process.env.CONTACT_EMAIL || DEFAULT_CONTACT_EMAIL).trim();
  const secureEnv = process.env.SMTP_SECURE;
  const secure =
    secureEnv !== undefined ? secureEnv === "true" : port === 465;

  return { host, port, user, pass, from, to, secure };
}

export async function POST(request) {
  try {
    const { name, email, subject, message } = await request.json();

    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      return Response.json({ error: "All fields are required." }, { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: "Invalid email address." }, { status: 400 });
    }

    const cfg = getSmtpConfig();
    if (!cfg.host || !cfg.user || !cfg.pass || !cfg.from || !cfg.to) {
      console.error("Missing SMTP configuration keys.");
      return Response.json(
        { error: "Email service is not configured." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: cfg.host,
      port: cfg.port,
      secure: cfg.secure,
      auth: {
        user: cfg.user,
        pass: cfg.pass,
      },
    });

    await transporter.sendMail({
      from: `"Rajat Mishra Portfolio" <${cfg.from}>`,
      to: cfg.to,
      replyTo: `"${name.replace(/["\r\n]/g, "")}" <${email.trim()}>`,
      subject: `[Portfolio] ${subject.replace(/[\r\n]/g, " ")}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <h2>New project inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <hr />
        <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
      `,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("SMTP error:", error?.message || error);
    return Response.json({ error: "Failed to send email." }, { status: 500 });
  }
}
