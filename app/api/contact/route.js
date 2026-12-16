import nodemailer from "nodemailer";
import { CONTACT_EMAIL as DEFAULT_CONTACT_EMAIL } from "@/lib/contact";
import {
  buildAdminLeadEmail,
  buildVisitorThankYouEmail,
} from "@/lib/emailTemplates";

export const runtime = "nodejs";

function sanitizeHeaderValue(value = "") {
  return String(value).replace(/[\r\n]+/g, " ").trim();
}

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
    const body = await request.json();
    const name = String(body?.name || "").trim();
    const email = sanitizeHeaderValue(body?.email || "");
    const subject = sanitizeHeaderValue(body?.subject || "");
    const message = String(body?.message || "").trim();
    const inquiryType = sanitizeHeaderValue(body?.inquiryType || "General Inquiry");
    const timeline = sanitizeHeaderValue(body?.timeline || "Not specified");
    const source = sanitizeHeaderValue(body?.source || "Portfolio Contact Form");

    if (!name || !email || !subject || !message) {
      return Response.json({ error: "All fields are required." }, { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: "Invalid email address." }, { status: 400 });
    }

    if (name.length > 150 || email.length > 200 || subject.length > 240 || message.length > 8000) {
      return Response.json({ error: "Input exceeds maximum allowed length." }, { status: 400 });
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

    const leadPayload = {
      name,
      email,
      subject,
      message,
      inquiryType,
      timeline,
      source,
    };

    const adminEmail = buildAdminLeadEmail(leadPayload);
    await transporter.sendMail({
      from: `"Rajat Mishra Portfolio" <${cfg.from}>`,
      to: cfg.to,
      replyTo: `"${name.replace(/["\r\n]/g, "")}" <${email}>`,
      subject: `[Portfolio · ${inquiryType}] ${subject}`,
      text: adminEmail.text,
      html: adminEmail.html,
    });

    let autoReplySent = false;
    try {
      const thankYouEmail = buildVisitorThankYouEmail(leadPayload);
      await transporter.sendMail({
        from: `"Rajat Mishra" <${cfg.from}>`,
        to: email,
        replyTo: `"Rajat Mishra" <${cfg.to}>`,
        subject: `Thanks for reaching out, ${name.split(/\s+/)[0] || "friend"}!`,
        text: thankYouEmail.text,
        html: thankYouEmail.html,
      });
      autoReplySent = true;
    } catch (replyErr) {
      console.error("Auto-reply error:", replyErr?.message || replyErr);
    }

    return Response.json({ success: true, autoReplySent });
  } catch (error) {
    console.error("SMTP error:", error?.message || error);
    return Response.json({ error: "Failed to send email." }, { status: 500 });
  }
}
