import { NextRequest, NextResponse } from "next/server";
import { isRateLimited } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  if (isRateLimited(req, "contact", 5, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  try {
    const { name, email, organization, interest, message } = await req.json();

    if (!name?.trim() || !email || !interest || !message?.trim()) {
      return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
    }

    if (name.length > 200 || email.length > 200 || message.length > 5000 || (organization?.length ?? 0) > 200) {
      return NextResponse.json({ error: "One or more fields are too long." }, { status: 400 });
    }

    // TODO: Replace console.log with an email service (Resend, SendGrid, Nodemailer, etc.)
    // e.g. await sendEmail({ to: process.env.ADMIN_EMAIL, subject: `Contact: ${interest}`, ... })
    console.log("[Contact Form]", { name, email: email.trim(), organization, interest, message: message.trim() });

    return NextResponse.json({ message: "Thank you for reaching out! I'll get back to you within a few days." });
  } catch {
    return NextResponse.json({ error: "Failed to send message. Please try again." }, { status: 500 });
  }
}
