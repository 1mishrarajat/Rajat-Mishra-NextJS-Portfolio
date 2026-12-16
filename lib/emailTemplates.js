import { CONTACT_EMAIL, buildWhatsAppUrl } from "@/lib/contact";

const SITE_URL = "https://rajat-mishra-portfolio.vercel.app";

export function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatTimestampIST() {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }).format(new Date()) + " IST";
  } catch {
    return new Date().toISOString();
  }
}

function renderEmailShell({ preheader, eyebrow, heading, subheading, bodyHtml, footerNote }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(heading)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f3f6fa;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#071426;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f3f6fa;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #d5e2f1;box-shadow:0 16px 40px rgba(7,20,38,0.08);">
          <!-- Top Sapphire Accent -->
          <tr>
            <td style="height:6px;background:linear-gradient(90deg,#005a9c 0%,#0ea5e9 100%);font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <!-- Dark Navy Header -->
          <tr>
            <td style="background-color:#071426;padding:28px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <span style="display:inline-block;background-color:#005a9c;color:#ffffff;font-weight:800;font-size:13px;letter-spacing:0.06em;padding:7px 11px;border-radius:8px;vertical-align:middle;">RM</span>
                    <span style="display:inline-block;margin-left:10px;color:#7dd3fc;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;vertical-align:middle;">${escapeHtml(eyebrow)}</span>
                  </td>
                </tr>
              </table>
              <h1 style="margin:18px 0 6px;font-size:24px;line-height:1.25;font-weight:800;color:#ffffff;">${escapeHtml(heading)}</h1>
              <p style="margin:0;font-size:14px;line-height:1.5;color:#cbd5e1;">${escapeHtml(subheading)}</p>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:30px 32px;">
              ${bodyHtml}
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background-color:#f8fbff;border-top:1px solid #e4ecf5;padding:20px 32px;">
              <p style="margin:0 0 8px;font-size:12px;line-height:1.6;color:#43556b;">${escapeHtml(footerNote)}</p>
              <p style="margin:0;font-size:12px;color:#64748b;">
                <a href="${SITE_URL}" style="color:#005a9c;font-weight:600;text-decoration:none;">Portfolio</a>
                &nbsp;&middot;&nbsp;
                <a href="${SITE_URL}/project" style="color:#005a9c;font-weight:600;text-decoration:none;">Projects</a>
                &nbsp;&middot;&nbsp;
                <a href="https://www.linkedin.com/in/rajat-mishra-6a0822255/" style="color:#005a9c;font-weight:600;text-decoration:none;">LinkedIn</a>
                &nbsp;&middot;&nbsp;
                <a href="https://github.com/1mishrarajat" style="color:#005a9c;font-weight:600;text-decoration:none;">GitHub</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildAdminLeadEmail({
  name,
  email,
  subject,
  message,
  inquiryType = "General Inquiry",
  timeline = "Not specified",
  source = "Portfolio Contact Form",
}) {
  const receivedAt = formatTimestampIST();
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeType = escapeHtml(inquiryType);
  const safeTimeline = escapeHtml(timeline);
  const safeSource = escapeHtml(source);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br />");

  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
    `Re: ${subject}`
  )}`;

  const bodyHtml = `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:separate;border-spacing:0 10px;">
      <tr>
        <td style="width:140px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#64748b;vertical-align:top;padding:6px 0;">Client Name</td>
        <td style="font-size:15px;font-weight:700;color:#071426;padding:6px 0;">${safeName}</td>
      </tr>
      <tr>
        <td style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#64748b;vertical-align:top;padding:6px 0;">Client Email</td>
        <td style="font-size:15px;font-weight:600;padding:6px 0;"><a href="mailto:${safeEmail}" style="color:#005a9c;text-decoration:none;">${safeEmail}</a></td>
      </tr>
      <tr>
        <td style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#64748b;vertical-align:top;padding:6px 0;">Inquiry Type</td>
        <td style="padding:4px 0;"><span style="display:inline-block;background-color:#edf4fa;border:1px solid #c8ddf0;color:#004478;font-size:12px;font-weight:700;padding:4px 12px;border-radius:999px;">${safeType}</span></td>
      </tr>
      <tr>
        <td style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#64748b;vertical-align:top;padding:6px 0;">Timeline</td>
        <td style="font-size:14px;font-weight:600;color:#071426;padding:6px 0;">${safeTimeline}</td>
      </tr>
      <tr>
        <td style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#64748b;vertical-align:top;padding:6px 0;">Subject</td>
        <td style="font-size:14px;font-weight:600;color:#071426;padding:6px 0;">${safeSubject}</td>
      </tr>
      <tr>
        <td style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#64748b;vertical-align:top;padding:6px 0;">Submitted</td>
        <td style="font-size:13px;color:#43556b;padding:6px 0;">${escapeHtml(receivedAt)} &middot; ${safeSource}</td>
      </tr>
    </table>

    <div style="margin-top:20px;background-color:#f8fbff;border:1px solid #d6e4f2;border-left:4px solid #005a9c;border-radius:12px;padding:18px 20px;">
      <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#005a9c;">Message Details</p>
      <p style="margin:0;font-size:14px;line-height:1.7;color:#071426;">${safeMessage}</p>
    </div>

    <table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:26px;">
      <tr>
        <td style="border-radius:999px;background-color:#005a9c;">
          <a href="${replyHref}" style="display:inline-block;padding:13px 26px;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;">Reply to ${safeName} &rarr;</a>
        </td>
      </tr>
    </table>
  `;

  const html = renderEmailShell({
    preheader: `New ${inquiryType} inquiry from ${name} (${email})`,
    eyebrow: "New Portfolio Lead",
    heading: `New inquiry from ${name}`,
    subheading: `${inquiryType} · Timeline: ${timeline}`,
    bodyHtml,
    footerNote: `Sent from your portfolio contact form (${source}). Clicking Reply opens a response directly to ${email}.`,
  });

  const text = [
    `NEW PORTFOLIO INQUIRY`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Inquiry Type: ${inquiryType}`,
    `Timeline: ${timeline}`,
    `Subject: ${subject}`,
    `Submitted: ${receivedAt} (${source})`,
    ``,
    `Message:`,
    message,
  ].join("\n");

  return { html, text };
}

export function buildVisitorThankYouEmail({
  name,
  subject,
  message,
  inquiryType = "General Inquiry",
  timeline = "Not specified",
}) {
  const firstName = String(name).trim().split(/\s+/)[0] || "there";
  const safeFirst = escapeHtml(firstName);
  const safeType = escapeHtml(inquiryType);
  const safeTimeline = escapeHtml(timeline);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br />");
  const waUrl = buildWhatsAppUrl(
    `Hi Rajat, I just submitted an inquiry on your portfolio (${subject}).`
  );

  const bodyHtml = `
    <p style="margin:0 0 14px;font-size:16px;line-height:1.6;color:#071426;">
      Hi <strong>${safeFirst}</strong>,
    </p>
    <p style="margin:0 0 18px;font-size:15px;line-height:1.7;color:#43556b;">
      Thank you for reaching out! I&apos;ve received your inquiry and will review your details personally. You can expect a reply within <strong>24 hours</strong>.
    </p>

    <div style="background-color:#f8fbff;border:1px solid #d6e4f2;border-top:4px solid #005a9c;border-radius:14px;padding:18px 20px;">
      <p style="margin:0 0 12px;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#005a9c;">Your Inquiry Summary</p>
      <p style="margin:0 0 6px;font-size:13px;color:#43556b;"><strong style="color:#071426;">Topic:</strong> ${safeType} (${safeTimeline})</p>
      <p style="margin:0 0 10px;font-size:13px;color:#43556b;"><strong style="color:#071426;">Subject:</strong> ${safeSubject}</p>
      <div style="border-top:1px solid #e4ecf5;padding-top:10px;font-size:13px;line-height:1.65;color:#33465c;">
        ${safeMessage}
      </div>
    </div>

    <p style="margin:22px 0 14px;font-size:14px;line-height:1.6;color:#43556b;">
      Need a faster response or want to discuss scope right away?
    </p>

    <table role="presentation" cellspacing="0" cellpadding="0">
      <tr>
        <td style="border-radius:999px;background-color:#16a34a;">
          <a href="${waUrl}" style="display:inline-block;padding:12px 22px;font-size:13px;font-weight:700;color:#ffffff;text-decoration:none;">Chat on WhatsApp</a>
        </td>
        <td style="width:12px;">&nbsp;</td>
        <td style="border-radius:999px;background-color:#edf4fa;border:1px solid #c8ddf0;">
          <a href="${SITE_URL}/project" style="display:inline-block;padding:12px 22px;font-size:13px;font-weight:700;color:#004478;text-decoration:none;">Explore Live Projects</a>
        </td>
      </tr>
    </table>

    <p style="margin:24px 0 0;font-size:14px;line-height:1.6;color:#071426;">
      Warm regards,<br />
      <strong>Rajat Mishra</strong><br />
      <span style="font-size:13px;color:#64748b;">Full Stack Developer · React, Next.js, PHP &amp; E-Commerce · Lucknow, India</span>
    </p>
  `;

  const html = renderEmailShell({
    preheader: `Thanks for contacting Rajat Mishra — your message was received.`,
    eyebrow: "Confirmation Received",
    heading: "Thanks for reaching out!",
    subheading: "Your inquiry is in my inbox — reply expected within 24 hours.",
    bodyHtml,
    footerNote: `You received this automatic confirmation because you submitted the contact form on ${SITE_URL}. Reply anytime to ${CONTACT_EMAIL}.`,
  });

  const text = [
    `Hi ${firstName},`,
    ``,
    `Thank you for reaching out! I've received your inquiry and will reply personally within 24 hours.`,
    ``,
    `--- Your Summary ---`,
    `Topic: ${inquiryType} (${timeline})`,
    `Subject: ${subject}`,
    `Message: ${message}`,
    ``,
    `Need to connect sooner? Chat on WhatsApp: ${waUrl}`,
    `Explore live work: ${SITE_URL}/project`,
    ``,
    `Warm regards,`,
    `Rajat Mishra — Full Stack Developer`,
    CONTACT_EMAIL,
  ].join("\n");

  return { html, text };
}
