import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import ConsultCta from "@/components/ConsultCta";
import { team } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Our team", "Meet the advocates and staff of Onchwati and Associates, Advocates in Nairobi.", "/team");

export default function Team() {
  const [lead, ...others] = team;
  return (
    <>
      <PageHero image="office-library" title="Our team" intro="The people you will speak to, and who will work on your matter." crumbs={[{ label: "Home", href: "/" }, { label: "Team" }]} />

      <section className="container-x grid items-start gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <Photo name={lead.photo} className="aspect-[4/5] w-full max-w-md" />
        <div>
          <h2 className="font-serif text-5xl font-medium text-maroon">{lead.name}</h2>
          <p className="mt-1 font-serif text-2xl italic text-muted">{lead.title}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{lead.bio}</p>
          <dl className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
            <div><dt className="font-serif text-xl text-maroon">Areas of focus</dt><dd className="mt-2 text-muted">{lead.expertise.join(", ")}</dd></div>
            <div><dt className="font-serif text-xl text-maroon">Education</dt><dd className="mt-2 text-muted">{lead.education}</dd></div>
            <div className="sm:col-span-2"><dt className="font-serif text-xl text-maroon">Admission and memberships</dt><dd className="mt-2 text-muted">{lead.admission}</dd></div>
          </dl>
        </div>
      </section>

      <section className="bg-soft py-20">
        <div className="container-x">
          <h2 className="font-serif text-4xl font-medium text-maroon">The wider team</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((m) => (
              <article key={m.slug}>
                <Photo name={m.photo} alt={m.placeholder ? "Editorial legal-work portrait or professional still life" : m.name} className="aspect-[4/5]" />
                <h3 className="mt-4 font-serif text-2xl font-medium text-maroon">{m.name}</h3>
                <p className="text-muted">{m.title}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ConsultCta />
    </>
  );
}
