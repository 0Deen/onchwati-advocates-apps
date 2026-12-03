import Link from "next/link";
import Photo from "./Photo";
import { firm, whatsappLink } from "@/lib/data";

export default function ConsultCta({ title = "Facing a legal challenge?", text = "Get the clarity, guidance and legal representation you need to move forward." }: { title?: string; text?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-maroon text-white">
      <Photo name="cta-background" className="absolute inset-0 -z-10 opacity-30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-maroon-deep/95 via-maroon/90 to-maroon/70" />
      <div className="mx-auto grid max-w-page gap-8 px-6 py-20 md:grid-cols-[1.5fr_1fr] md:items-center">
        <div>
          <h2 className="font-serif text-4xl font-medium leading-tight md:text-5xl">{title}</h2>
          <p className="mt-4 max-w-xl text-lg text-white/85">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <Link href="/consultation" className="btn bg-white text-maroon hover:bg-soft">Request a Consultation</Link>
          <a href={firm.phoneHref} className="btn border border-white/50 text-white hover:bg-white/10">Call {firm.phone}</a>
          <a href={whatsappLink()} className="btn border border-white/50 text-white hover:bg-white/10">WhatsApp us</a>
        </div>
      </div>
    </section>
  );
}
