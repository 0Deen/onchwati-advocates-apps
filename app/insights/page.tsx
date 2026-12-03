import PageHero from "@/components/PageHero";
import ArticleCard from "@/components/ArticleCard";
import ConsultCta from "@/components/ConsultCta";
import { articles } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Legal insights", "Plain-language legal guides and updates from Onchwati and Associates, Advocates.", "/insights");

export default function Insights() {
  return (
    <>
      <PageHero image="svc-constitutional-administrative-law" title="Legal insights" intro="Guides to common legal problems, written to be understood without a law degree." crumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]} />
      <section className="container-x grid gap-12 py-20 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (<ArticleCard key={a.slug} article={a} />))}
      </section>
      <ConsultCta />
    </>
  );
}
