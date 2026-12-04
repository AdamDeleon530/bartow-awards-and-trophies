import { NextRequest, NextResponse } from "next/server";
import { ConfidentialClientApplication } from "@azure/msal-node";
import nodemailer from "nodemailer";

function getMsalClient() {
  return new ConfidentialClientApplication({
    auth: {
      clientId: process.env.MSAL_CLIENT_ID!,
      authority: `https://login.microsoftonline.com/${process.env.MSAL_TENANT_ID}`,
      clientSecret: process.env.MSAL_CLIENT_SECRET!,
    },
  });
}

async function getAccessToken(): Promise<string> {
  const result = await getMsalClient().acquireTokenByClientCredential({
    scopes: ["https://graph.microsoft.com/.default"],
  });
  if (!result?.accessToken) throw new Error("Failed to acquire access token");
  return result.accessToken;
}

export async function POST(req: NextRequest) {
  const { name, email, phone, subject, message } = await req.json();

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  const sender = process.env.MAIL_USER;
  if (!sender) {
    console.error("MAIL_USER is not set.");
    return NextResponse.json({ error: "Email sending is not configured." }, { status: 500 });
  }

  const mailSubject = subject?.trim() || `New contact form message from ${name}`;
  const html = `
    <table style="font-family:sans-serif;font-size:14px;color:#333;border-collapse:collapse;width:100%;max-width:600px">
      <tr><td style="padding:8px 0"><strong>Name:</strong> ${name}</td></tr>
      <tr><td style="padding:8px 0"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></td></tr>
      ${phone ? `<tr><td style="padding:8px 0"><strong>Phone:</strong> ${phone}</td></tr>` : ""}
      <tr><td style="padding:16px 0;border-top:1px solid #eee;white-space:pre-wrap">${message.replace(/\n/g, "<br>")}</td></tr>
    </table>
  `;

  try {
    // Gmail senders can't use Microsoft Graph; send the same email over Gmail SMTP.
    if (/@(gmail|googlemail)\.com$/i.test(sender.trim())) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: sender, pass: process.env.MAIL_PASSWORD },
      });
      await transporter.sendMail({
        from: sender,
        to: process.env.MAIL_TO,
        replyTo: { name, address: email },
        subject: mailSubject,
        html,
      });
      return NextResponse.json({ ok: true });
    }

    const token = await getAccessToken();

    const res = await fetch(
      `https://graph.microsoft.com/v1.0/users/${sender}/sendMail`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: {
            subject: mailSubject,
            body: { contentType: "HTML", content: html },
            toRecipients: [{ emailAddress: { address: process.env.MAIL_TO } }],
            replyTo: [{ emailAddress: { address: email, name } }],
          },
        }),
      }
    );

    if (!res.ok) {
      const err = await res.json();
      console.error("Graph API error:", JSON.stringify(err, null, 2));
      return NextResponse.json({ error: err?.error?.message || "Failed to send message." }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Mail error:", err);
    return NextResponse.json({ error: "Failed to send message." }, { status: 500 });
  }
}
