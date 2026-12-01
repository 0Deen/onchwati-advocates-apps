import Link from "next/link";
import Photo from "./Photo";
import Icon from "./Icon";
import type { Service } from "@/lib/data";

export default function ServiceCard({ service, large = false }: { service: Service; large?: boolean }) {
  return (
    <Link href={`/services/${service.slug}`} className="group block h-full overflow-hidden border border-line bg-white transition-colors hover:border-maroon">
      <Photo name={`svc-${service.slug}`} className={large ? "aspect-[16/10]" : "aspect-[4/3]"} />
      <div className="p-6">
        <span className="flex h-10 w-10 items-center justify-center bg-soft text-maroon"><Icon name={service.icon} className="h-5 w-5" /></span>
        <h3 className={`mt-4 font-serif font-medium text-maroon ${large ? "text-3xl" : "text-2xl"}`}>{service.title}</h3>
        <p className="mt-2 leading-relaxed text-muted">{service.blurb}</p>
        <span className="mt-5 inline-flex items-center gap-1 text-[15px] font-semibold text-maroon underline-offset-4 group-hover:underline">
          Explore service <Icon name="chevron" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
