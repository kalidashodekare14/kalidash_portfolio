import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactFormSchema } from "@/lib/validations";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getSmtpConfig() {
  const host = process.env.SMTP_HOST;
  const portRaw = process.env.SMTP_PORT;
  const secureRaw = process.env.SMTP_SECURE;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !portRaw || !secureRaw || !user || !pass) {
    return null;
  }

  const port = Number(portRaw);
  if (!Number.isFinite(port) || port <= 0) {
    return null;
  }

  const secure = secureRaw.toLowerCase() === "true";

  return { host, port, secure, auth: { user, pass } };
}

function buildEmailContent(data: { name: string; email: string; message: string }) {
  const timestamp = new Intl.DateTimeFormat("en-US", {
    dateStyle: "full",
    timeStyle: "long",
    timeZone: "UTC",
  }).format(new Date());

  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeMessage = escapeHtml(data.message).replace(/\r?\n/g, "<br />");

  const subject = `Portfolio inquiry from ${data.name}`;

  const text = [
    "New portfolio inquiry",
    "",
    `Sender Name: ${data.name}`,
    `Sender Email: ${data.email}`,
    `Submission Timestamp (UTC): ${timestamp}`,
    "",
    "Role / Interview Details:",
    data.message,
  ].join("\n");

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#F4F1EA;font-family:Inter,Arial,sans-serif;color:#1C1917;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F4F1EA;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background-color:#FFFFFF;border:1px solid #E7E5E4;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:28px 28px 20px 28px;border-bottom:1px solid #E7E5E4;background-color:#FBF9F5;">
                <p style="margin:0 0 8px 0;font-size:12px;line-height:1.5;letter-spacing:0.08em;text-transform:uppercase;color:#1E40AF;font-weight:600;">
                  Portfolio Contact
                </p>
                <h1 style="margin:0;font-size:24px;line-height:1.3;color:#1C1917;font-weight:700;">
                  New inquiry received
                </h1>
                <p style="margin:10px 0 0 0;font-size:14px;line-height:1.7;color:#57534E;">
                  You received a new message from your portfolio contact form.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 28px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                  <tr>
                    <td style="padding:0 0 14px 0;width:180px;font-size:13px;line-height:1.6;color:#57534E;vertical-align:top;font-weight:600;">Sender Name</td>
                    <td style="padding:0 0 14px 0;font-size:14px;line-height:1.7;color:#1C1917;vertical-align:top;">${safeName}</td>
                  </tr>
                  <tr>
                    <td style="padding:0 0 14px 0;width:180px;font-size:13px;line-height:1.6;color:#57534E;vertical-align:top;font-weight:600;">Sender Email</td>
                    <td style="padding:0 0 14px 0;font-size:14px;line-height:1.7;color:#1C1917;vertical-align:top;">
                      <a href="mailto:${safeEmail}" style="color:#1E40AF;text-decoration:underline;">${safeEmail}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:0;width:180px;font-size:13px;line-height:1.6;color:#57534E;vertical-align:top;font-weight:600;">Submission Timestamp</td>
                    <td style="padding:0;font-size:14px;line-height:1.7;color:#1C1917;vertical-align:top;">${escapeHtml(timestamp)}</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:0 28px 28px 28px;">
                <p style="margin:0 0 10px 0;font-size:13px;line-height:1.6;color:#57534E;font-weight:600;">
                  Role / Interview Details
                </p>
                <div style="padding:16px 18px;border:1px solid #E7E5E4;border-radius:12px;background-color:#FBF9F5;font-size:14px;line-height:1.8;color:#1C1917;">
                  ${safeMessage}
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 28px;border-top:1px solid #E7E5E4;background-color:#FFFFFF;">
                <p style="margin:0;font-size:12px;line-height:1.7;color:#57534E;">
                  Reply directly to this email to respond to <span style="color:#1C1917;font-weight:600;">${safeName}</span>.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check the form fields and try again.", issues: parsed.error.flatten().fieldErrors },
        { status: 400 },
      );
    }

    const smtpConfig = getSmtpConfig();
    if (!smtpConfig) {
      return NextResponse.json(
        { error: "Email service is not configured. Please try again later." },
        { status: 500 },
      );
    }

    const { name, email, message } = parsed.data;
    const to = process.env.CONTACT_TO_EMAIL || "kalidashodekare14@gmail.com";
    const from = process.env.CONTACT_FROM_EMAIL || process.env.SMTP_USER;

    const transporter = nodemailer.createTransport(smtpConfig);
    const { subject, text, html } = buildEmailContent({ name, email, message });

    await transporter.sendMail({
      from: from ? `Kalidash Portfolio <${from}>` : smtpConfig.auth.user,
      to,
      replyTo: email,
      subject,
      text,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form email delivery failed:", error);
    return NextResponse.json(
      { error: "Unable to send your message right now. Please try again later." },
      { status: 500 },
    );
  }
}
