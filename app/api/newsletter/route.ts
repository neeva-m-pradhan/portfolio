import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isRateLimited } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  if (isRateLimited(req, "newsletter", 5, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  try {
    const { email, name } = await req.json();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
      return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
    }

    if (name && name.length > 200) {
      return NextResponse.json({ error: "Name is too long." }, { status: 400 });
    }

    const existing = await prisma.newsletter.findUnique({ where: { email } });

    if (existing) {
      if (!existing.active) {
        await prisma.newsletter.update({ where: { email }, data: { active: true } });
        return NextResponse.json({ message: "Welcome back! You've been re-subscribed." });
      }
      return NextResponse.json({ message: "You're already subscribed. Thank you!" });
    }

    await prisma.newsletter.create({ data: { email, name: name?.trim() || null } });

    return NextResponse.json({ message: "Thank you for subscribing!" }, { status: 201 });
  } catch (error) {
    console.error("Newsletter subscription error:", error);
    return NextResponse.json({ error: "Subscription failed. Please try again." }, { status: 500 });
  }
}
