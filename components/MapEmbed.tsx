import { firm } from "@/lib/data";

export default function MapEmbed() {
  const q = encodeURIComponent(firm.addressOneLine);
  return (
    <iframe
      title={`Map showing ${firm.name} office`}
      src={`https://www.google.com/maps?q=${q}&output=embed`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="h-80 w-full border-0 bg-soft"
    />
  );
}
