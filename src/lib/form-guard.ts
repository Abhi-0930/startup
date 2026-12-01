// Shared input validation and abuse protection for the public form endpoints.

const EMAIL_RE = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/;

/** Escape user input before interpolating it into an HTML email body. */
export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Trim a value to a string of at most `max` characters; non-strings become "". */
export function cleanString(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function isValidEmail(value: string): boolean {
  return value.length <= 254 && EMAIL_RE.test(value);
}

/** Strip CR/LF so a value is safe to use in an email header such as the subject. */
export function headerSafe(value: string): string {
  return value.replace(/[\r\n]+/g, " ");
}

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

/**
 * Simple fixed-window rate limiter keyed by client IP.
 *
 * Note: this lives in memory, so on serverless hosting each warm instance keeps
 * its own counts. It stops casual abuse; for stronger protection back it with a
 * shared store (e.g. Upstash Redis / Vercel KV) or add a captcha.
 */
export function isRateLimited(req: Request, scope: string, limit: number, windowMs: number): boolean {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  const key = `${scope}:${ip}`;
  const now = Date.now();

  if (buckets.size > 5000) {
    for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
  }

  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }
  bucket.count += 1;
  return bucket.count > limit;
}

/** Parse a JSON body, returning null instead of throwing on malformed input. */
export async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json();
    return body && typeof body === "object" && !Array.isArray(body) ? (body as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

/** Name of the hidden honeypot field the forms include; real users leave it empty. */
export const HONEYPOT_FIELD = "website_url";
