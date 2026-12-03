import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import Photo from "@/components/Photo";
import ArticleCard from "@/components/ArticleCard";
import ConsultCta from "@/components/ConsultCta";
import JsonLd from "@/components/JsonLd";
import { articles, firm, formatDate, getArticle, getService, readingTime, siteUrl } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = getArticle(params.slug);
  return a ? pageMeta(a.title, a.desc, `/insights/${a.slug}`) : {};
}

export default function Article({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug);
  if (!a) notFound();
  const service = getService(a.service);
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  const url = `${siteUrl}/insights/${a.slug}`;
  const share = [
    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${a.title} ${url}`)}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { label: "Email", href: `mailto:?subject=${encodeURIComponent(a.title)}&body=${encodeURIComponent(url)}` },
  ];
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.desc,
    datePublished: a.date,
    author: { "@type": "Organization", name: a.author },
    publisher: { "@type": "Organization", name: firm.name },
    mainEntityOfPage: url,
  };

  return (
    <>
      <section className="bg-maroon-deep text-white">
        <div className="container-x pb-14 pt-10">
          <Breadcrumbs tone="light" items={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }, { label: a.category }]} />
          <p className="mt-8 font-medium text-white/80">{a.category}</p>
          <h1 className="mt-2 max-w-4xl font-serif text-4xl font-medium leading-[1.1] md:text-6xl">{a.title}</h1>
          <p className="mt-6 text-white/75">
            By {a.author}, <time dateTime={a.date}>{formatDate(a.date)}</time>, {readingTime(a)} min read
          </p>
        </div>
      </section>

      <article className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_16rem]">
        <div className="max-w-3xl">
          <Photo name={a.photo} className="mb-10 aspect-[3/2] w-full" />
          {!a.reviewed && (
            <p className="mb-8 border-l-4 border-maroon bg-soft p-4 text-[15px] text-muted">Draft article awaiting review by the advocate before publication.</p>
          )}
          <div className="prose-body">{a.body.map((p) => (<p key={p.slice(0, 40)}>{p}</p>))}</div>
          {service && <p className="mt-8">Related service: <Link href={`/services/${service.slug}`} className="font-semibold text-maroon underline underline-offset-4">{service.title}</Link></p>}
        </div>
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="font-serif text-2xl text-maroon">Share</h2>
          <ul className="mt-3 space-y-2">
            {share.map((s) => (<li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-maroon">{s.label}</a></li>))}
          </ul>
        </aside>
      </article>

      <section className="bg-soft py-16">
        <div className="container-x">
          <h2 className="font-serif text-4xl font-medium text-maroon">More insights</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">{more.map((m) => (<ArticleCard key={m.slug} article={m} />))}</div>
        </div>
      </section>
      <ConsultCta />
      <JsonLd data={ld} />
    </>
  );
}
