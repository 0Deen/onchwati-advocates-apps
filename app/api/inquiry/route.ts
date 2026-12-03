import { NextResponse } from "next/server";
import { firm } from "@/lib/data";

export const runtime = "nodejs";

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const clean = (v: unknown, max: number) => typeof v === "string" ? v.replace(/<[^>]*>/g, "").replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, max) : "";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;");
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter(t => now - t < WINDOW_MS);
  recent.push(now); hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

async function sendMail(to: string, subject: string, html: string, replyTo?: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("Email is not configured yet. Please call us or try again later.");
  // During Resend testing, use its test sender. Once a domain is verified,
  // replace this with a sender address on that verified domain.
  const from = process.env.INQUIRY_FROM_EMAIL || "Onchwati and Associates <onboarding@resend.dev>";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, subject, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
  });
  const response = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(response?.message || response?.error || `Email provider error (${res.status})`);
  return response;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Too many requests. Please wait a few minutes or call us." }, { status: 429 });
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }); }
  if (clean(body.website, 50)) return NextResponse.json({ ok: true, reference: "ONC-0000-0000" });

  const d = {
    name: clean(body.name, 120), phone: clean(body.phone, 25), email: clean(body.email, 160),
    service: clean(body.service, 120), method: clean(body.method, 30), type: clean(body.type, 30),
    date: clean(body.date, 20), message: clean(body.message, 2000),
    variant: body.variant === "consultation" ? "Consultation request" : "General inquiry",
  };
  if (d.name.length < 2 || d.phone.length < 7 || d.message.length < 10 || !d.service)
    return NextResponse.json({ ok: false, error: "Please complete all required fields." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  if (body.consent !== "on" && body.consent !== true) return NextResponse.json({ ok: false, error: "Please accept the privacy notice to continue." }, { status: 400 });

  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const reference = `ONC-${stamp}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const rows = Object.entries({ Reference: reference, Type: d.variant, Name: d.name, Phone: d.phone, Email: d.email, Service: d.service, "Contact method": d.method, "Consultation type": d.type, "Preferred date": d.date, Message: d.message })
    .filter(([, v]) => v).map(([k, v]) => `<p><strong>${k}:</strong> ${esc(v)}</p>`).join("");

  try {
    // Firm notification is the required delivery. During Resend's trial this
    // should be the account owner's email address (the firm's Gmail).
    const to = process.env.INQUIRY_TO_EMAIL || firm.email;
    await sendMail(to, `${d.variant} ${reference}: ${d.name}`, rows, d.email);
  } catch (err) {
    console.error("[inquiry:delivery-error]", err);
    return NextResponse.json({ ok: false, error: "We could not email the chambers just now. Please call or WhatsApp us instead." }, { status: 502 });
  }

  // Client confirmation is best-effort: Resend trial accounts may only send to
  // their verified account address until a sending domain is verified.
  let confirmationSent = false;
  try {
    await sendMail(d.email, `We received your request (${reference})`, `<p>Dear ${esc(d.name)},</p><p>Thank you for contacting ${esc(firm.name)}. We have received your request, reference <strong>${reference}</strong>, and will respond by your preferred method, usually within one working day.</p><p>Sending a request does not mean the firm has accepted your instructions. For urgent matters call ${esc(firm.phone)}.</p>`);
    confirmationSent = true;
  } catch (err) { console.warn("[inquiry:client-confirmation-not-sent]", err); }

  return NextResponse.json({ ok: true, reference, confirmationSent });
}
