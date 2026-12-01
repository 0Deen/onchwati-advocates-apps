import Link from "next/link";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import SectionHeading from "@/components/SectionHeading";
import ConsultCta from "@/components/ConsultCta";
import Icon from "@/components/Icon";
import { firm, reasons, team } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("About the firm", "About Onchwati and Associates, Advocates: our approach, values and commitment to clients in Nairobi.", "/about");

export default function About() {
  const advocate = team[0];
  return (
    <>
      <PageHero image="about-office" title="About the firm" intro="A Nairobi chambers that puts clear advice, honest assessment and steady communication first." crumbs={[{ label: "Home", href: "/" }, { label: "About" }]} />

      <section className="container-x grid items-center gap-12 py-20 lg:grid-cols-2">
        <div className="prose-body">
          <h2 className="font-serif text-4xl font-medium text-maroon">Who we are</h2>
          <p className="mt-5">{firm.name} is a firm of advocates based in Nairobi. We are also a Commissioner for Oaths and Notary Public, so many clients can have their legal advice and document formalities handled in one place.</p>
          <p>Our motto, {firm.motto}, reflects how we approach the work: a matter is more than a file number. It is a person, a family or a business that needs a result.</p>
          <p className="text-muted">[PLACEHOLDER: add the year the firm was founded and a short founding story, if you would like it shown.]</p>
        </div>
        <Photo name="about-office" className="aspect-[4/3]" />
      </section>

      <section className="bg-soft py-20">
        <div className="container-x grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-4xl font-medium text-maroon">Our vision</h2>
            <p className="mt-4 text-lg text-muted">To be the chambers people in our community trust first when a legal problem needs a calm, capable advocate.</p>
          </div>
          <div>
            <h2 className="font-serif text-4xl font-medium text-maroon">Our mission</h2>
            <p className="mt-4 text-lg text-muted">To give clients clear advice and committed representation, and to protect their rights with professionalism and integrity.</p>
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <SectionHeading title="Values and approach" intro={`${firm.values.join(", ")}: the three words on our letterhead, and the standard we hold ourselves to.`} />
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {reasons.map((r) => (
            <li key={r.title} className="border-t border-maroon pt-5">
              <Icon name={r.icon} className="h-7 w-7 text-maroon" />
              <h3 className="mt-3 font-serif text-2xl font-medium text-maroon">{r.title}</h3>
              <p className="mt-2 text-muted">{r.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-maroon text-white">
        <div className="container-x grid items-center gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <Photo name={advocate.photo} className="mx-auto aspect-[4/5] w-full max-w-sm" />
          <div>
            <h2 className="font-serif text-4xl font-medium">{advocate.name}</h2>
            <p className="mt-1 font-serif text-2xl italic text-white/80">{advocate.title}</p>
            <p className="mt-5 max-w-xl text-lg text-white/85">{advocate.bio}</p>
            <Link href="/team" className="btn mt-8 bg-white text-maroon hover:bg-soft">View team</Link>
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <SectionHeading title="Inside the chambers" intro="A calm, private place to talk about difficult things." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <Photo name="office-reception" className="aspect-[4/3]" />
          <Photo name="office-library" className="aspect-[4/3]" />
          <Photo name="office-meeting" className="aspect-[4/3]" />
        </div>
      </section>

      <section className="container-x pb-20">
        <div className="max-w-3xl border-l-4 border-maroon bg-soft p-8">
          <h2 className="font-serif text-3xl font-medium text-maroon">Confidentiality</h2>
          <p className="mt-3 text-lg text-muted">What you tell an advocate in the course of seeking legal advice is confidential. We treat every conversation, document and message with that in mind.</p>
        </div>
      </section>
      <ConsultCta />
    </>
  );
}
