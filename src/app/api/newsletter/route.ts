import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  HONEYPOT_FIELD,
  cleanString,
  escapeHtml,
  headerSafe,
  isRateLimited,
  isValidEmail,
  readJson,
} from "@/lib/form-guard";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const GENERIC_ERROR = "Couldn't subscribe right now. Please try again later.";

export async function POST(req: Request) {
  // Tight limit: this endpoint emails the address it's given, so it must not
  // become a way to send mail to strangers from our domain.
  if (isRateLimited(req, "newsletter", 3, 60 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Too many attempts. Please try again later." },
      { status: 429 }
    );
  }

  const body = await readJson(req);
  if (!body) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (cleanString(body[HONEYPOT_FIELD], 200)) {
    return NextResponse.json({ success: true });
  }

  const email = cleanString(body.email, 254);
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  if (!resend) {
    console.error("Newsletter: RESEND_API_KEY is missing.");
    return NextResponse.json({ error: GENERIC_ERROR }, { status: 500 });
  }

  try {
    // 1. Notify the agency
    const { error } = await resend.emails.send({
      from: "Code Loom <hello@codeloom.in>",
      to: ["hello@codeloom.in"],
      subject: headerSafe(`New Newsletter Subscriber: ${email}`),
      replyTo: email,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 20px auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
          <h2 style="color: #000; border-bottom: 2px solid #ff5c00; padding-bottom: 10px;">New Newsletter Subscriber</h2>
          <p style="font-size: 16px; color: #333;">You have a new subscriber to the Code Loom newsletter!</p>
          <div style="background: #f9f9f9; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0; color: #666;"><strong>Subscriber Email:</strong></p>
            <p style="font-size: 18px; color: #000; margin-top: 5px;">${escapeHtml(email)}</p>
          </div>
          <p style="font-size: 12px; color: #999; margin-top: 30px; text-align: center; border-top: 1px solid #eee; padding-top: 20px;">
            This subscriber was captured on <a href="https://codeloom.in">codeloom.in</a>
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Newsletter: Resend error", error);
      return NextResponse.json({ error: GENERIC_ERROR }, { status: 502 });
    }

    // 2. Welcome email to the subscriber (best effort)
    await resend.emails.send({
      from: "Code Loom <hello@codeloom.in>",
      to: [email],
      subject: "Welcome to Code Loom!",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 20px auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
          <h2 style="color: #000; border-bottom: 2px solid #ff5c00; padding-bottom: 10px;">You're In!</h2>
          <p style="font-size: 16px; color: #333; line-height: 1.6;">Thanks for subscribing to the Code Loom newsletter.</p>
          <p style="font-size: 16px; color: #333; line-height: 1.6;">You'll now receive insights on design, performance engineering, and AI-driven growth directly in your inbox.</p>
          <div style="margin-top: 30px; text-align: center;">
            <a href="https://codeloom.in" style="background: #000; color: #fff; padding: 12px 25px; border-radius: 50px; text-decoration: none; font-weight: bold;">Visit our site</a>
          </div>
          <p style="font-size: 12px; color: #999; margin-top: 40px; text-align: center;">
            Didn't sign up? You can ignore this email, or reply to it and we'll remove your address.
          </p>
          <p style="font-size: 12px; color: #999; text-align: center;">
            © ${new Date().getFullYear()} Code Loom.
          </p>
        </div>
      `,
    }).catch((err) => console.error("Newsletter: welcome email failed", err));

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Newsletter: unexpected error", err);
    return NextResponse.json({ error: GENERIC_ERROR }, { status: 500 });
  }
}
