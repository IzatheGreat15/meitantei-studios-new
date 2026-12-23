import { NextRequest, NextResponse } from "next/server";
import { sendGmail } from "@/lib/gmail";
import {
  BUDGETS,
  PROJECT_TYPES,
  TIMELINES,
} from "@/app/components/landing/contact-options";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  return trimmed.length > max ? null : trimmed;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Honeypot: real visitors never see or fill this field.
    if (typeof body.website === "string" && body.website.trim() !== "") {
      return NextResponse.json({ message: "Thanks! Your enquiry has been sent." });
    }

    const name = str(body.name, 120);
    const email = str(body.email, 254);
    const business = str(body.business, 160);
    const phone = str(body.phone, 40);
    const details = str(body.details, 5000);
    const budget = str(body.budget, 40);
    const timeline = str(body.timeline, 40);
    const services: string[] = Array.isArray(body.services)
      ? body.services.filter((s: unknown): s is string => typeof s === "string")
      : [];

    const valid =
      name &&
      email &&
      EMAIL_RE.test(email) &&
      business !== null &&
      phone !== null &&
      details &&
      services.length > 0 &&
      services.length <= PROJECT_TYPES.length &&
      services.every((s) => (PROJECT_TYPES as readonly string[]).includes(s)) &&
      budget !== null &&
      (budget === "" || (BUDGETS as readonly string[]).includes(budget)) &&
      timeline !== null &&
      (timeline === "" || (TIMELINES as readonly string[]).includes(timeline));

    if (!valid) {
      return NextResponse.json(
        { message: "Please check your details and try again." },
        { status: 400 },
      );
    }

    const recipient = process.env.CONTACT_RECIPIENT_EMAIL;
    if (!recipient) {
      throw new Error("CONTACT_RECIPIENT_EMAIL is not configured.");
    }

    // 1. Send the enquiry to Meitantei Studios.
    await sendGmail({
      to: recipient,
      subject: `New project enquiry: ${services.join(", ")}`,
      replyTo: email,
      text: [
        "You received a new project enquiry through Meitantei Studios.",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Business: ${business || "-"}`,
        `Phone: ${phone || "-"}`,
        "",
        `Looking for: ${services.join(", ")}`,
        `Budget: ${budget || "Not specified"}`,
        `Timeline: ${timeline || "Not specified"}`,
        "",
        "How the business runs / what they need:",
        details,
      ].join("\n"),
    });

    // 2. Send a confirmation to the visitor.
    await sendGmail({
      to: email,
      subject: "Thanks for contacting Meitantei Studios!",
      text: [
        `Hi ${name},`,
        "",
        "Thanks for reaching out to Meitantei Studios!",
        "I've received your project details and will read through them personally.",
        "I'll get back to you as soon as I can to arrange a time to talk.",
        "",
        "Best regards,",
        "Kathleen",
        "Meitantei Studios",
      ].join("\n"),
    });

    return NextResponse.json({ message: "Thanks! Your enquiry has been sent." });
  } catch (error) {
    console.error("Contact form submission failed:", error);
    return NextResponse.json(
      { message: "We couldn't send your enquiry right now. Please try again later." },
      { status: 500 },
    );
  }
}
