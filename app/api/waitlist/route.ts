import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[0-9][0-9\s\-()]{5,24}$/;
const VALID_ROLES = ["event_planner", "decorator", "venue_staff", "other_creative_pro"];

export async function POST(req: Request) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const { email, firstName, lastName, role, phone, whatsappOn, feedbackGroupConsentAt } = body || {};

  // Validation
  const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
  const cleanFirst = typeof firstName === "string" ? firstName.trim() : "";
  const cleanLast = typeof lastName === "string" ? lastName.trim() : "";
  const cleanPhone = typeof phone === "string" ? phone.trim() : "";
  const cleanRole = typeof role === "string" && VALID_ROLES.includes(role) ? role : "event_planner";

  if (!cleanFirst) {
    return NextResponse.json(
      { ok: false, message: "First name is required." },
      { status: 400 }
    );
  }

  if (!cleanLast) {
    return NextResponse.json(
      { ok: false, message: "Last name is required." },
      { status: 400 }
    );
  }

  if (!cleanEmail || !EMAIL_RE.test(cleanEmail)) {
    return NextResponse.json(
      { ok: false, message: "Please enter a valid work email address." },
      { status: 400 }
    );
  }

  if (!cleanPhone || !PHONE_RE.test(cleanPhone.replace(/^\+/, ""))) {
    return NextResponse.json(
      { ok: false, message: "Please enter a valid WhatsApp phone number." },
      { status: 400 }
    );
  }

  // 1. Post to Render backend
  const backendBaseUrl = (
    process.env.NEXT_PUBLIC_BACKEND_BASE_URL || "https://eventspacepro-backend.onrender.com"
  ).replace(/\/$/, "");

  const payload = {
    email: cleanEmail,
    firstName: cleanFirst,
    lastName: cleanLast,
    name: `${cleanFirst} ${cleanLast}`,
    role: cleanRole,
    phone: cleanPhone,
    whatsappOn: Boolean(whatsappOn),
    feedbackGroupConsentAt:
      typeof feedbackGroupConsentAt === "string" && feedbackGroupConsentAt.trim()
        ? feedbackGroupConsentAt.trim()
        : new Date().toISOString(),
  };

  let backendRes: Response;
  try {
    backendRes = await fetch(`${backendBaseUrl}/api/waitlist`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (err: any) {
    console.error("[Waitlist API] Backend fetch error:", err);
    return NextResponse.json(
      { ok: false, message: "Cannot reach the waitlist server. Please try again." },
      { status: 502 }
    );
  }

  let backendData: any = null;
  try {
    backendData = await backendRes.json();
  } catch {}

  // Handle duplicate email (409)
  if (backendRes.status === 409) {
    return NextResponse.json(
      {
        ok: false,
        status: 409,
        message: "This email is already registered on the waitlist. You can continue to log in or sign up.",
        isDuplicate: true,
      },
      { status: 409 }
    );
  }

  // Handle rate limiting (429)
  if (backendRes.status === 429) {
    const retryAfter =
      typeof backendData?.retryAfter === "number" ? Math.max(1, backendData.retryAfter) : 60;
    const minutes = Math.ceil(retryAfter / 60);
    return NextResponse.json(
      {
        ok: false,
        status: 429,
        message: `Too many sign-ups from this connection. Please try again in about ${minutes} minute${minutes === 1 ? "" : "s"}.`,
      },
      { status: 429 }
    );
  }

  if (!backendRes.ok) {
    const errorMsg =
      backendData?.message || backendData?.error || "We couldn't add you right now. Please try again.";
    return NextResponse.json(
      { ok: false, status: backendRes.status, message: errorMsg },
      { status: backendRes.status }
    );
  }

  // 2. Backend handles syncing to Mailchimp and sending the welcome email via Resend.
  return NextResponse.json({
    ok: true,
    status: 201,
    message: "You're in! We've also emailed you the link.",
    data: backendData?.data,
  });
}
