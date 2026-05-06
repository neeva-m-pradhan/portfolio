import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { name, email, organization, interest, message } = await req.json();

    if (!name?.trim() || !email || !interest || !message?.trim()) {
      return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
    }

    // TODO: Replace console.log with an email service (Resend, SendGrid, Nodemailer, etc.)
    // e.g. await sendEmail({ to: process.env.ADMIN_EMAIL, subject: `Contact: ${interest}`, ... })
    console.log("[Contact Form]", { name, email: email.trim(), organization, interest, message: message.trim() });

    return NextResponse.json({ message: "Thank you for reaching out! I'll get back to you within a few days." });
  } catch {
    return NextResponse.json({ error: "Failed to send message. Please try again." }, { status: 500 });
  }
}
