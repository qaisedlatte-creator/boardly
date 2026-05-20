import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { waitlistSchema } from "@/lib/validations";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = waitlistSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          error: "Please check your input and try again.",
          issues: result.error.issues.map((i) => ({
            field: i.path[0],
            message: i.message,
          })),
        },
        { status: 400 }
      );
    }

    const { email, whatsapp, grade, source } = result.data;

    // Check for duplicate
    const existing = await prisma.waitlist.findUnique({ where: { email } });

    if (existing) {
      return NextResponse.json({
        success: true,
        message:
          "You're already on the list! We'll notify you the moment your class launches.",
        alreadyRegistered: true,
      });
    }

    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";
    const ua = (request.headers.get("user-agent") || "unknown").substring(0, 512);

    await prisma.waitlist.create({
      data: {
        email,
        whatsapp,
        grade,
        source: source || "hero-form",
        ipAddress: ip,
        userAgent: ua,
      },
    });

    return NextResponse.json({
      success: true,
      message:
        "You're on the list. We'll reach out on WhatsApp the moment your class is live.",
    });
  } catch (error) {
    console.error("[waitlist]", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again in a moment." },
      { status: 500 }
    );
  }
}
