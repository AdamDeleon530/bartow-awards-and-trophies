import { NextRequest, NextResponse } from "next/server";
import { business } from "@/config/business";

interface QuoteLineItem {
  id: string;
  name: string;
  quantity: number;
  notes?: string;
}

interface QuotePayload {
  items: QuoteLineItem[];
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  organization?: string;
  message: string;
  eventDate?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body: QuotePayload = await req.json();

    const { items, customerName, customerEmail, message } = body;

    if (!customerName?.trim() || !customerEmail?.trim() || !message?.trim()) {
      return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
    }

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "At least one item is required." }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customerEmail)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    // Build a plain-text summary of the quote
    const itemLines = items
      .map((item) => `  • ${item.id} — ${item.name} (qty: ${item.quantity})${item.notes ? `\n    Note: ${item.notes}` : ""}`)
      .join("\n");

    const emailBody = [
      `New Quote Request — ${business.name}`,
      ``,
      `Customer: ${customerName}`,
      `Email:    ${customerEmail}`,
      body.customerPhone ? `Phone:    ${body.customerPhone}` : null,
      body.organization ? `Org:      ${body.organization}` : null,
      body.eventDate ? `Event:    ${body.eventDate}` : null,
      ``,
      `Items Requested:`,
      itemLines,
      ``,
      `Message:`,
      message,
    ]
      .filter((l) => l !== null)
      .join("\n");

    // In production you'd send this via a mail service (e.g. Resend, SendGrid, Nodemailer).
    // For now we log and return success so the form works end-to-end.
    console.log("QUOTE REQUEST:\n", emailBody);

    // Optionally: send via Resend / SMTP here
    // await sendEmail({ to: "sam@mcbroomsstamps.com", subject: `New Quote Request from ${customerName}`, body: emailBody });

    return NextResponse.json({
      success: true,
      message: "Quote request received. We'll be in touch shortly!",
      summary: {
        customerName,
        customerEmail,
        itemCount: items.length,
      },
    });
  } catch {
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
