import Link from "next/link";
import Logo from "./Logo";
import Crescent from "./Crescent";
import { firm, nav, services, whatsappLink } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-maroon-deep text-white/80">
      <Crescent id="footer" className="pointer-events-none absolute -bottom-40 -right-32 h-[34rem] w-[34rem] text-white/[0.04]" />
      <div className="relative mx-auto grid max-w-page gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed">
            Advocates and {firm.tagline.toLowerCase()} in Nairobi, acting for individuals, families and businesses with {firm.values.join(", ").toLowerCase().replace(/, ([^,]*)$/, " and $1")}.
          </p>
          <p className="mt-6 font-serif text-xl italic text-white">{firm.motto}</p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="font-serif text-xl text-white">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-white">{n.label}</Link></li>
            ))}
            <li><Link href="/consultation" className="hover:text-white">Book a consultation</Link></li>
          </ul>
        </nav>

        <nav aria-label="Legal services">
          <h2 className="font-serif text-xl text-white">Legal services</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`} className="hover:text-white">{s.title}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-serif text-xl text-white">Contact</h2>
          <address className="mt-4 space-y-2.5 text-[15px] not-italic">
            {firm.addressLines.map((l) => (<p key={l}>{l}</p>))}
            <p className="pt-2"><a href={firm.phoneHref} className="hover:text-white">{firm.phone}</a></p>
            <p><a href={`mailto:${firm.email}`} className="break-all hover:text-white">{firm.email}</a></p>
            <p><a href={whatsappLink()} className="hover:text-white">WhatsApp</a></p>
            <p className="pt-2 text-white/60">{firm.hours}</p>
          </address>
          {firm.social.length > 0 && (
            <ul className="mt-4 flex gap-4 text-[15px]">
              {firm.social.map((s) => (<li key={s.href}><a href={s.href} rel="noopener noreferrer" target="_blank" className="hover:text-white">{s.label}</a></li>))}
            </ul>
          )}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-page px-6 py-6 text-[13px] leading-relaxed text-white/60">
          <p className="max-w-3xl">
            The information on this website is general and is not legal advice. Contacting the firm, or submitting a form, does not create an advocate-client relationship until the firm confirms that it has accepted your instructions.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p>&copy; {new Date().getFullYear()} {firm.name}. All rights reserved.</p>
            <p className="flex gap-5"><Link href="/privacy" className="hover:text-white">Privacy policy</Link><Link href="/terms" className="hover:text-white">Terms</Link></p>
          </div>
        </div>
      </div>
    </footer>
  );
}
