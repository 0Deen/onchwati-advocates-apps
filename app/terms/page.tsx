import PageHero from "@/components/PageHero";
import { firm } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Terms of use", "Terms of use for the Onchwati and Associates, Advocates website.", "/terms");

export default function Terms() {
  return (
    <>
      <PageHero title="Terms of use" crumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]} />
      <section className="container-x prose-body max-w-3xl py-16">
        <p className="rounded border border-line bg-soft p-4 text-[15px]">Draft for the advocate to review and adapt before publication.</p>
        <h2 className="mt-8 font-serif text-3xl text-maroon">General information only</h2>
        <p>The content of this website is general information and is not legal advice. Laws change, and your circumstances are unique, so please speak to an advocate before acting.</p>
        <h2 className="mt-8 font-serif text-3xl text-maroon">No advocate-client relationship</h2>
        <p>Visiting this website, contacting the firm or submitting a form does not create an advocate-client relationship. Representation begins only when {firm.name} confirms that it has accepted your instructions.</p>
        <h2 className="mt-8 font-serif text-3xl text-maroon">Links and accuracy</h2>
        <p>We take care to keep information accurate but do not guarantee that it is complete or current. We are not responsible for the content of external websites.</p>
      </section>
    </>
  );
}
