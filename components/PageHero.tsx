import Breadcrumbs from "./Breadcrumbs";
import Photo from "./Photo";
import Crescent from "./Crescent";

export default function PageHero({ title, intro, crumbs, image }: { title: string; intro?: string; crumbs: { label: string; href?: string }[]; image?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-maroon-deep text-white">
      {image && <Photo name={image} className="absolute inset-0 -z-20 opacity-40" />}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-maroon-deep via-maroon-deep/90 to-maroon-deep/40" />
      <Crescent id={`ph-${title}`} className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[26rem] w-[26rem] text-white/[0.06]" />
      <div className="mx-auto max-w-page px-6 pb-16 pt-10 md:pb-24">
        <Breadcrumbs items={crumbs} tone="light" />
        <h1 className="mt-8 max-w-3xl font-serif text-5xl font-medium leading-[1.05] md:text-6xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{intro}</p>}
      </div>
    </section>
  );
}
