import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import Photo from "@/components/Photo";
import Icon from "@/components/Icon";
import Faq from "@/components/Faq";
import ServiceCard from "@/components/ServiceCard";
import ArticleCard from "@/components/ArticleCard";
import ConsultCta from "@/components/ConsultCta";
import ContactDetails from "@/components/ContactDetails";
import JsonLd from "@/components/JsonLd";
import { articles, firm, getService, services, siteUrl } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getService(params.slug);
  if (!s) return {};
  return pageMeta(s.title, s.blurb, `/services/${s.slug}`);
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const s = getService(params.slug);
  if (!s) notFound();

  const related = s.related.map(getService).filter(Boolean) as typeof services;
  const posts = articles.filter((a) => s.articles.includes(a.slug));

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const serviceLd = { "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.blurb, url: `${siteUrl}/services/${s.slug}`, provider: { "@type": "LegalService", name: firm.name } };

  return (
    <>
      <section className="bg-maroon-deep text-white">
        <div className="container-x grid items-center gap-10 pb-16 pt-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Breadcrumbs tone="light" items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: s.title }]} />
            <h1 className="mt-8 font-serif text-5xl font-medium leading-[1.05] md:text-6xl">{s.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{s.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={`/consultation?service=${encodeURIComponent(s.title)}`} className="btn bg-white text-maroon hover:bg-soft">Request a Consultation</Link>
              <a href={firm.phoneHref} className="btn border border-white/50 text-white hover:bg-white/10">Call {firm.phone}</a>
            </div>
          </div>
          <Photo name={`svc-${s.slug}`} className="aspect-[4/3] w-full" />
        </div>
      </section>

      <div className="container-x grid gap-16 py-20 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-16">
          <section>
            <h2 className="font-serif text-4xl font-medium text-maroon">What this service covers</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {s.covers.map((c) => (
                <li key={c} className="flex gap-3 border border-line bg-white p-4"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-maroon" /><span>{c}</span></li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-4xl font-medium text-maroon">Situations where people come to us</h2>
            <ul className="mt-6 space-y-3">
              {s.situations.map((c) => (<li key={c} className="border-l-2 border-maroon pl-4 text-lg">{c}</li>))}
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-4xl font-medium text-maroon">How we help</h2>
            <ol className="mt-6 space-y-4">
              {["We listen and review your documents so we understand what actually happened.", "We explain your options, the likely steps and the risks in plain language.", "We act for you: writing, negotiating and appearing in court where needed, and we keep you updated."].map((t, i) => (
                <li key={t} className="flex gap-4"><span className="font-serif text-3xl text-maroon/40">{i + 1}</span><p className="pt-1.5 text-lg">{t}</p></li>
              ))}
            </ol>
          </section>

          <section className="bg-soft p-8">
            <h2 className="font-serif text-3xl font-medium text-maroon">Why professional guidance matters</h2>
            <p className="mt-3 text-lg text-muted">{s.why}</p>
          </section>

          <section>
            <h2 className="font-serif text-4xl font-medium text-maroon">Frequently asked questions</h2>
            <div className="mt-6"><Faq items={s.faqs} /></div>
            <p className="mt-4 text-sm text-muted">These answers are general information, not legal advice for your situation.</p>
          </section>
        </div>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="border border-line bg-white p-6">
            <h2 className="font-serif text-2xl font-medium text-maroon">Speak to an advocate</h2>
            <p className="mt-2 text-[15px] text-muted">Tell us briefly what has happened and we will advise on next steps.</p>
            <div className="mt-5"><ContactDetails /></div>
            <Link href={`/consultation?service=${encodeURIComponent(s.title)}`} className="btn btn-primary mt-6 w-full">Request a Consultation</Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="bg-soft py-20">
          <div className="container-x">
            <h2 className="font-serif text-4xl font-medium text-maroon">Related services</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">{related.map((r) => (<ServiceCard key={r.slug} service={r} />))}</div>
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="container-x py-20">
          <h2 className="font-serif text-4xl font-medium text-maroon">Related articles</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">{posts.map((a) => (<ArticleCard key={a.slug} article={a} />))}</div>
        </section>
      )}

      <ConsultCta />
      <JsonLd data={faqLd} />
      <JsonLd data={serviceLd} />
    </>
  );
}
