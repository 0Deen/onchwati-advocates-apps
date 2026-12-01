import Icon from "./Icon";
import { firm, whatsappLink } from "@/lib/data";

export default function ContactDetails() {
  const rows = [
    { icon: "phone", label: "Phone", value: firm.phone, href: firm.phoneHref },
    { icon: "whatsapp", label: "WhatsApp", value: "Message us on WhatsApp", href: whatsappLink() },
    { icon: "mail", label: "Email", value: firm.email, href: `mailto:${firm.email}` },
    { icon: "pin", label: "Office", value: firm.addressOneLine },
    { icon: "clock", label: "Office hours", value: firm.hours },
  ];
  return (
    <ul className="space-y-5">
      {rows.map((r) => (
        <li key={r.label} className="flex gap-4">
          <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center bg-soft text-maroon"><Icon name={r.icon} className="h-5 w-5" /></span>
          <div>
            <p className="text-sm text-muted">{r.label}</p>
            {r.href ? <a href={r.href} className="break-words font-medium text-ink underline-offset-4 hover:text-maroon hover:underline">{r.value}</a> : <p className="font-medium text-ink">{r.value}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
