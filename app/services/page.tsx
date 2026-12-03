import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import ConsultCta from "@/components/ConsultCta";
import Link from "next/link";
import { finder, services } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Our services", "Legal services in Nairobi: criminal defence, litigation, property, corporate, family and succession, employment, constitutional law and notary public.", "/services");

export default function Services() {
  return (
    <>
      <PageHero image="svc-litigation" title="Our services" intro="Choose the area closest to your situation. If you are not sure, contact us and we will point you in the right direction." crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]} />
      <section className="container-x py-16">
        <h2 className="font-serif text-3xl text-maroon">Jump to what you need</h2>
        <ul className="mt-5 flex flex-wrap gap-3">
          {finder.map((f) => (
            <li key={f.label}><Link href={`/services/${f.slug}`} className="inline-flex min-h-[44px] items-center border border-line bg-white px-4 py-2 text-[15px] hover:border-maroon hover:text-maroon">{f.label}</Link></li>
          ))}
        </ul>
      </section>
      <section className="container-x grid gap-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (<ServiceCard key={s.slug} service={s} />))}
      </section>
      <ConsultCta />
    </>
  );
}
