import Icon from "./Icon";
import type { Faq as FaqItem } from "@/lib/data";

export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-serif text-xl font-medium text-maroon [&::-webkit-details-marker]:hidden">
            {f.q}
            <Icon name="plus" className="mt-1 h-5 w-5 shrink-0 transition-transform group-open:rotate-45" />
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
