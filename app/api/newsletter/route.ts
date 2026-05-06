import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { email, name } = await req.json();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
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
