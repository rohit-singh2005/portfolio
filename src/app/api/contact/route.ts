import { NextResponse } from "next/server";
import { site } from "@/lib/site";

export const runtime = "nodejs";

// Naive in-memory rate limit (per server instance). Fine for a portfolio.
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60_000;
const MAX = 3;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  // Honeypot: bots fill the hidden field. Pretend success.
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (name.length < 2 || name.length > 100) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  if (message.length < 10 || message.length > 3000) return NextResponse.json({ error: "Message must be 10–3000 characters." }, { status: 400 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (limited(ip)) return NextResponse.json({ error: "Too many messages. Try again later." }, { status: 429 });

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
  const results: Promise<boolean>[] = [];

  if (RESEND_API_KEY) {
    results.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: [CONTACT_TO_EMAIL || site.email],
          reply_to: email,
          subject: `Portfolio message from ${name}`,
          html: `<p><b>${esc(name)}</b> &lt;${esc(email)}&gt;</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
        }),
      }).then((r) => r.ok).catch(() => false),
    );
  }

  if (SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY) {
    results.push(
      fetch(`${SUPABASE_URL}/rest/v1/contact_messages`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({ name, email, message }),
      }).then((r) => r.ok).catch(() => false),
    );
  }

  if (results.length === 0) {
    // No backend configured: log in dev so the form is testable, fail clearly in prod.
    if (process.env.NODE_ENV !== "production") {
      console.log("[contact] (no Resend/Supabase configured)", { name, email, message });
      return NextResponse.json({ ok: true, dev: true });
    }
    return NextResponse.json({ error: `Contact form isn't configured. Email me at ${site.email}.` }, { status: 503 });
  }

  // Success if at least one channel delivered.
  const ok = (await Promise.all(results)).some(Boolean);
  if (!ok) return NextResponse.json({ error: `Couldn't send right now. Email me at ${site.email}.` }, { status: 502 });
  return NextResponse.json({ ok: true });
}
