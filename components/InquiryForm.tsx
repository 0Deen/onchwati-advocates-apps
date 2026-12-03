"use client";

import { useState, type FormEvent } from "react";
import Icon from "./Icon";
import { services, firm, whatsappLink } from "@/lib/data";

type Props = { variant?: "contact" | "consultation"; defaultService?: string };
type Result = { reference: string; variant: string; confirmationSent?: boolean };

export default function InquiryForm({ variant = "contact", defaultService = "" }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const booking = variant === "consultation";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, variant }) });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong.");
      setResult({ reference: json.reference, variant, confirmationSent: json.confirmationSent });
      form.reset();
      setStatus("idle");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (result) {
    return (
      <div role="status" className="border border-line bg-white p-8 md:p-10">
        <span className="flex h-12 w-12 items-center justify-center bg-maroon text-white"><Icon name="check" /></span>
        <h3 className="mt-5 font-serif text-3xl font-medium text-maroon">{booking ? "Your consultation request has been received" : "Your message has been received"}</h3>
        <p className="mt-3 text-muted">Your reference number is <strong className="text-ink">{result.reference}</strong>. Please quote it if you contact us about this request.</p>
        {!result.confirmationSent && <p className="mt-3 border border-line bg-soft p-3 text-sm text-muted">Your request has been sent to the chambers. An automatic email copy may not be available while email delivery is in test mode; please save your reference number.</p>}
        <h4 className="mt-6 font-serif text-xl text-maroon">What happens next</h4>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
          <li>A member of the chambers reviews your message, usually within one working day.</li>
          <li>We contact you by your preferred method to {booking ? "confirm a time" : "discuss how we can help"}.</li>
          <li>If your matter is urgent, call {firm.phone} or message us on WhatsApp.</li>
        </ul>
        <p className="mt-6 border-t border-line pt-4 text-sm text-muted">Sending this request does not mean the firm has accepted your instructions. Representation begins only when we confirm it to you in writing.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={firm.phoneHref} className="btn btn-outline">Call us</a>
          <a href={whatsappLink()} className="btn btn-outline">WhatsApp</a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate={false} className="border border-line bg-white p-6 md:p-10" aria-describedby="privacy-note">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-medium">Full name</label>
          <input id="name" name="name" required minLength={2} maxLength={120} autoComplete="name" className="field" />
        </div>
        <div>
          <label htmlFor="phone" className="font-medium">Telephone</label>
          <input id="phone" name="phone" type="tel" required minLength={7} maxLength={25} autoComplete="tel" placeholder="+254 ..." className="field" />
        </div>
        <div>
          <label htmlFor="email" className="font-medium">Email</label>
          <input id="email" name="email" type="email" required maxLength={160} autoComplete="email" className="field" />
        </div>
        <div>
          <label htmlFor="service" className="font-medium">Legal service required</label>
          <select id="service" name="service" required defaultValue={defaultService} className="field">
            <option value="" disabled>Select a service</option>
            {services.map((s) => (<option key={s.slug} value={s.title}>{s.title}</option>))}
            <option value="Not sure">I am not sure</option>
          </select>
        </div>
        <div>
          <label htmlFor="method" className="font-medium">Preferred contact method</label>
          <select id="method" name="method" required defaultValue="Phone call" className="field">
            <option>Phone call</option>
            <option>WhatsApp</option>
            <option>Email</option>
          </select>
        </div>
        {booking ? (
          <div>
            <label htmlFor="type" className="font-medium">Consultation type</label>
            <select id="type" name="type" required defaultValue="In person" className="field">
              <option>In person</option>
              <option>Video call</option>
              <option>Phone call</option>
            </select>
          </div>
        ) : (
          <div>
            <label htmlFor="date" className="font-medium">Preferred consultation date <span className="font-normal text-muted">(optional)</span></label>
            <input id="date" name="date" type="date" className="field" />
          </div>
        )}
        {booking && (
          <div className="md:col-span-2">
            <label htmlFor="date" className="font-medium">Preferred date <span className="font-normal text-muted">(optional, we will confirm availability)</span></label>
            <input id="date" name="date" type="date" className="field md:max-w-xs" />
          </div>
        )}
        <div className="md:col-span-2">
          <label htmlFor="message" className="font-medium">Brief description of the issue</label>
          <textarea id="message" name="message" required minLength={10} maxLength={2000} rows={5} className="field" placeholder="A few lines are enough. Please do not include passwords, bank details or identity numbers." />
        </div>
      </div>

      {/* Honeypot: real visitors never see or fill this */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="mt-6 flex items-start gap-3 text-[15px] text-muted">
        <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 accent-maroon" />
        <span id="privacy-note">I agree that the firm may use these details to respond to my request, as described in the <a href="/privacy" className="text-maroon underline">privacy policy</a>. Sending this form does not create an advocate-client relationship.</span>
      </label>

      {status === "error" && <p role="alert" className="mt-5 border border-maroon bg-soft p-3 text-[15px] text-maroon">{error} You can also call {firm.phone}.</p>}

      <button type="submit" disabled={status === "sending"} className="btn btn-primary mt-6 w-full disabled:opacity-60 md:w-auto">
        {status === "sending" ? "Sending..." : booking ? "Request consultation" : "Send message"}
      </button>
    </form>
  );
}
