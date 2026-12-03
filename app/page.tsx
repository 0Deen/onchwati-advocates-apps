import Link from "next/link";
import Photo from "@/components/Photo";
import Crescent from "@/components/Crescent";
import Icon from "@/components/Icon";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import ArticleCard from "@/components/ArticleCard";
import ConsultCta from "@/components/ConsultCta";
import ContactDetails from "@/components/ContactDetails";
import MapEmbed from "@/components/MapEmbed";
import { articles, finder, firm, reasons, services, steps, team } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Advocates in Nairobi, Kenya", "Criminal defence, litigation, property, corporate, family, employment, constitutional law and notary public services from Onchwati and Associates, Advocates in Nairobi.", "/");

export default function Home() {
  const advocate = team[0];
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-warm">
        <Crescent id="hero-bg" className="pointer-events-none absolute -left-40 top-10 h-[34rem] w-[34rem] text-maroon/[0.04]" />
        <div className="container-x grid items-center gap-12 pb-16 pt-12 lg:grid-cols-12 lg:pb-24 lg:pt-20">
          <div className="lg:col-span-7">
            <p className="rise flex items-center gap-3 text-[15px] font-medium text-maroon">
              <span className="h-px w-10 bg-maroon" />Advocates and Notary Public, Nairobi
            </p>
            <h1 className="rise rise-2 mt-6 font-serif text-[3.4rem] font-medium leading-[0.98] text-maroon sm:text-7xl lg:text-[5.6rem]">
              Legal excellence.<br />Built on trust.
            </h1>
            <p className="rise rise-3 mt-7 max-w-xl text-xl leading-relaxed text-muted">
              We represent individuals, families and businesses in court, in negotiation and at the notary desk. You get plain advice, steady communication and an advocate who stays with your matter.
            </p>
            <div className="rise rise-4 mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/services" className="btn btn-primary">Explore Our Services</Link>
              <Link href="/consultation" className="btn btn-outline">Speak to an Advocate</Link>
            </div>
          </div>

          <div className="rise rise-3 relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <Crescent id="hero-frame" className="absolute -right-8 -top-8 h-[88%] w-[88%] text-maroon/15" />
            <Photo name="hero-brand" priority rounded="rounded-t-[999px]" className="relative aspect-[4/5] w-full shadow-xl" />
            <div className="absolute -bottom-5 left-4 right-4 bg-white px-5 py-4 shadow-lg sm:left-auto sm:right-6 sm:max-w-[16rem]">
              <p className="font-serif text-xl font-medium text-maroon">{firm.motto}</p>
              <p className="text-sm text-muted">{firm.values.join(", ")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE FINDER */}
      <section className="bg-maroon-deep text-white">
        <div className="container-x py-12">
          <h2 className="font-serif text-3xl font-medium md:text-4xl">What do you need help with?</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {finder.map((f) => (
              <li key={f.label}>
                <Link href={`/services/${f.slug}`} className="inline-flex min-h-[44px] items-center border border-white/30 px-4 py-2 text-[15px] transition-colors hover:bg-white hover:text-maroon">
                  {f.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="container-x reveal grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <div className="grid grid-cols-5 gap-4">
          <Photo name="about-office" className="col-span-3 aspect-[3/4]" />
          <Photo name="office-meeting" className="col-span-2 mt-12 aspect-[2/3]" />
        </div>
        <div>
          <SectionHeading title="A chambers built around the client, not the case file" />
          <div className="mt-6 space-y-4 text-lg text-muted">
            <p>Onchwati and Associates, Advocates is a Nairobi chambers led by Onchwati Albert, Head of Chambers. We act in criminal defence, litigation, property, business, family and succession, employment and constitutional matters.</p>
            <p>When you come to us you can expect to be listened to, told honestly where you stand and kept informed as your matter moves. Our work is guided by justice, professionalism and integrity.</p>
          </div>
          <Link href="/about" className="mt-8 inline-block font-semibold text-maroon underline underline-offset-4">More about the firm</Link>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-soft py-20 lg:py-28">
        <div className="container-x reveal">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading title="Legal services" intro="Find the area closest to your situation. Each page explains what we do, when people come to us and what to expect." />
            <Link href="/services" className="btn btn-outline">View all services</Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-6">
            {services.map((s, i) => (
              <div key={s.slug} className={i < 2 ? "md:col-span-3" : "md:col-span-2"}>
                <ServiceCard service={s} large={i < 2} />
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* VALUES BAND */}
      <section className="relative isolate overflow-hidden bg-maroon-deep text-white">
        <Photo name="svc-criminal-law" className="absolute inset-0 -z-20 opacity-35 grayscale" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-maroon-deep via-maroon-deep/85 to-maroon/60" />
        <div className="container-x reveal py-24 lg:py-32">
          <p className="font-serif text-6xl font-medium leading-none sm:text-7xl lg:text-8xl">{firm.motto}</p>
          <p className="mt-6 max-w-xl text-lg text-white/80">Three words on our letterhead, and the standard we hold every matter to.</p>
          <dl className="mt-14 grid gap-10 border-t border-white/25 pt-10 md:grid-cols-3">
            {[
              ["Justice", "Your rights are taken seriously, whoever is on the other side."],
              ["Professionalism", "Prepared, punctual and clear in everything we file, say and send."],
              ["Integrity", "Honest advice, including when it is not what you hoped to hear."],
            ].map(([t, d]) => (
              <div key={t}>
                <dt className="font-serif text-3xl font-medium">{t}</dt>
                <dd className="mt-2 text-white/75">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="container-x grid gap-14 py-20 lg:grid-cols-[1fr_1.3fr] lg:py-28">
        <div>
          <SectionHeading title="Why clients choose us" intro="No promises about outcomes, just the way we work on every matter." />
          <Photo name="consultation" className="mt-10 aspect-[3/2]" />
        </div>
        <ul className="grid content-start gap-x-10 gap-y-9 sm:grid-cols-2">
          {reasons.map((r) => (
            <li key={r.title} className="border-t border-maroon pt-5">
              <Icon name={r.icon} className="h-7 w-7 text-maroon" />
              <h3 className="mt-3 font-serif text-2xl font-medium text-maroon">{r.title}</h3>
              <p className="mt-2 text-muted">{r.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ADVOCATE */}
      <section className="bg-maroon text-white">
        <div className="container-x grid items-center gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
          <Photo name={advocate.photo} className="mx-auto aspect-[4/5] w-full max-w-md" />
          <div>
            <h2 className="font-serif text-4xl font-medium md:text-5xl">{advocate.name}</h2>
            <p className="mt-2 font-serif text-2xl italic text-white/80">{advocate.title}</p>
            <p className="mt-6 max-w-xl text-lg text-white/85">{advocate.bio.replace(/\[PLACEHOLDER[^\]]*\]/, "").trim()}</p>
            <p className="mt-6 font-medium">Areas of focus</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {advocate.expertise.map((e) => (<li key={e} className="border border-white/30 px-3 py-1.5 text-[15px]">{e}</li>))}
            </ul>
            <Link href="/team" className="btn mt-8 bg-white text-maroon hover:bg-soft">Meet Our Advocate</Link>
          </div>
        </div>
      </section>


      {/* NOTARY FEATURE */}
      <section className="container-x grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <div className="reveal">
          <SectionHeading title="Need a document sworn, certified or notarised?" intro="As a Commissioner for Oaths and Notary Public, we can handle the formalities for you, usually in a single visit." />
          <ul className="mt-8 space-y-3">
            {["Affidavits and statutory declarations", "Certified copies of documents", "Notarisation for use abroad"].map((t) => (
              <li key={t} className="flex gap-3"><Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-maroon" /><span className="text-lg">{t}</span></li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/services/notary-and-oaths" className="btn btn-primary">About notary services</Link>
            <a href={firm.phoneHref} className="btn btn-outline">Call {firm.phone}</a>
          </div>
        </div>
        <Photo name="svc-notary-and-oaths" className="aspect-[4/3] shadow-xl" />
      </section>

      {/* PROCESS */}
      <section className="container-x reveal py-20 lg:py-28">
        <SectionHeading title="How working with us begins" />
        <ol className="mt-12 grid gap-8 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative border-l border-line pl-6">
              <span className="font-serif text-5xl text-maroon/30">{i + 1}</span>
              <h3 className="mt-2 font-serif text-2xl font-medium text-maroon">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>


      {/* GALLERY */}
      <section className="bg-soft py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading title="Inside the chambers" intro="A calm, private place to talk about difficult things." />
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2">
            <Photo name="about-office" className="col-span-2 row-span-2 aspect-[4/5] md:aspect-auto md:min-h-[28rem]" />
            <Photo name="office-library" className="aspect-[4/3]" />
            <Photo name="svc-property-law" className="aspect-[4/3]" />
            <Photo name="office-meeting" className="aspect-[4/3]" />
            <Photo name="office-reception" className="aspect-[4/3]" />
          </div>
        </div>
      </section>

      {/* SUPPLIED BRAND & LEGAL PHOTO GALLERY */}
  <section className="bg-maroon-deep py-16 text-white lg:py-24">
    <div className="container-x">
      <SectionHeading title="Our identity, in every detail" intro="A visual look at the chambers, its legal craft and the burgundy-and-ivory identity." tone="light" />
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        <Photo name="user-supplied/firm-business-cards" alt="Burgundy and ivory branded business cards" className="aspect-[3/4]" />
        <Photo name="user-supplied/firm-stationery" alt="Onchwati Advocates brand stationery mockup" className="aspect-[3/4]" />
        <Photo name="user-supplied/firm-office-sign" alt="Office wall signage" className="aspect-[3/4]" />
        <Photo name="user-supplied/law-office-still-life" alt="Legal robe and law books on a desk" className="aspect-[3/4]" />
        <Photo name="user-supplied/justice-scales" alt="Scales of justice in a law library" className="aspect-[3/4]" />
        <Photo name="user-supplied/advocate-portrait-reference" alt="Formal portrait reference of an advocate" className="aspect-[3/4]" />
        <Photo name="user-supplied/barrister-wig" alt="Traditional barrister wig" className="aspect-[3/4]" />
        <Photo name="user-supplied/advocate-milestone" alt="Advocate milestone portrait" className="aspect-[3/4]" />
      </div>
    </div>
  </section>

  {/* INSIGHTS */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading title="Legal insights" intro="Plain-language guides to common legal problems." />
            <Link href="/insights" className="btn btn-outline">All insights</Link>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {articles.slice(0, 3).map((a) => (<ArticleCard key={a.slug} article={a} />))}
          </div>
        </div>
      </section>

      <ConsultCta />

      {/* CONTACT */}
      <section className="container-x grid gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <SectionHeading title="Visit or contact the chambers" intro="Call, message or come in. We will tell you what we need to see before you arrive." />
          <div className="mt-10"><ContactDetails /></div>
          <Link href="/consultation" className="btn btn-primary mt-10">Request a consultation</Link>
        </div>
        <MapEmbed />
      </section>
    </>
  );
}
