import nodemailer from "nodemailer";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Strip CR/LF so user input can never inject extra mail headers. */
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

export interface ContactMessage {
  name: string;
  email: string;
  organization?: string;
  interest: string;
  message: string;
}

/** True when Gmail SMTP credentials are present. */
export function mailConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

/**
 * Sends a contact-form submission through Gmail SMTP.
 * Delivered to CONTACT_TO_EMAIL (comma-separated), falling back to SMTP_USER.
 * Reply-To is the visitor, so "Reply" in Gmail answers them directly.
 */
export async function sendContactEmail(msg: ContactMessage) {
  const user = process.env.SMTP_USER!;
  const pass = process.env.SMTP_PASS!;
  const to = (process.env.CONTACT_TO_EMAIL || user)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  const name = oneLine(msg.name);
  const email = oneLine(msg.email);
  const org = oneLine(msg.organization ?? "");
  const interest = oneLine(msg.interest);

  await transporter.sendMail({
    from: `"Neeva Portfolio Contact" <${user}>`,
    to,
    replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
    subject: `[Portfolio] ${interest} — ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      ...(org ? [`Organization: ${org}`] : []),
      `Interest: ${interest}`,
      "",
      msg.message.trim(),
    ].join("\n"),
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.5;color:#1C1A14">
        <h2 style="margin:0 0 12px">New message from the portfolio site</h2>
        <p style="margin:0"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin:0"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
        ${org ? `<p style="margin:0"><strong>Organization:</strong> ${escapeHtml(org)}</p>` : ""}
        <p style="margin:0 0 12px"><strong>Interest:</strong> ${escapeHtml(interest)}</p>
        <div style="white-space:pre-wrap;border-left:3px solid #8B7500;padding-left:12px">${escapeHtml(msg.message.trim())}</div>
      </div>`,
  });
}
