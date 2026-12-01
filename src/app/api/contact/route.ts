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

const GENERIC_ERROR = "We couldn't send your inquiry right now. Please try again or email hello@codeloom.in.";

export async function POST(req: Request) {
  if (isRateLimited(req, "contact", 5, 60 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again later." },
      { status: 429 }
    );
  }

  const body = await readJson(req);
  if (!body) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Bots fill every field; pretend success so they don't retry.
  if (cleanString(body[HONEYPOT_FIELD], 200)) {
    return NextResponse.json({ success: true });
  }

  const name = cleanString(body.name, 120);
  const email = cleanString(body.email, 254);
  const company = cleanString(body.company, 200);
  const phone = cleanString(body.phone, 40);
  const budget = cleanString(body.budget, 80);
  const details = cleanString(body.details, 5000);
  const services = Array.isArray(body.services)
    ? body.services.map((s) => cleanString(s, 120)).filter(Boolean).slice(0, 10)
    : [];

  if (!name || !email) {
    return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  if (!resend) {
    console.error("Contact form: RESEND_API_KEY is missing.");
    return NextResponse.json({ error: GENERIC_ERROR }, { status: 500 });
  }

  const row = (label: string, value: string) => `
            <tr>
              <td style="padding: 8px 0; color: #666; width: 150px; vertical-align: top;"><strong>${label}:</strong></td>
              <td style="padding: 8px 0;">${value}</td>
            </tr>`;

  try {
    const { error } = await resend.emails.send({
      from: "Code Loom <hello@codeloom.in>",
      to: ["support@codeloom.in"],
      subject: headerSafe(`New Inquiry from ${name} - Code Loom`),
      replyTo: email,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 20px auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
          <h2 style="color: #000; border-bottom: 2px solid #ff5c00; padding-bottom: 10px;">New Lead Inquiry</h2>

          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            ${row("Client Name", escapeHtml(name))}
            ${row("Email", escapeHtml(email))}
            ${row("Phone", escapeHtml(phone || "Not provided"))}
            ${row("Company", escapeHtml(company || "Not provided"))}
            ${row("Budget", escapeHtml(budget || "Not provided"))}
            ${row("Services", escapeHtml(services.join(", ") || "Not specified"))}
          </table>

          <div style="margin-top: 30px; padding: 20px; background-color: #f9f9f9; border-radius: 8px;">
            <p style="margin-top: 0; color: #666;"><strong>Project Details:</strong></p>
            <p style="line-height: 1.6; color: #333; white-space: pre-wrap;">${escapeHtml(details || "No additional details provided.")}</p>
          </div>

          <p style="font-size: 12px; color: #999; margin-top: 30px; text-align: center; border-top: 1px solid #eee; padding-top: 20px;">
            This lead was generated from <a href="https://codeloom.in">codeloom.in</a>
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Contact form: Resend error", error);
      return NextResponse.json({ error: GENERIC_ERROR }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form: unexpected error", err);
    return NextResponse.json({ error: GENERIC_ERROR }, { status: 500 });
  }
}
