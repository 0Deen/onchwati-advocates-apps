import Icon from "./Icon";
import { whatsappLink } from "@/lib/data";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="hidden lg:fixed lg:bottom-5 lg:right-5 lg:z-30 lg:flex h-14 w-14 items-center justify-center rounded-full bg-maroon text-white shadow-lg ring-4 ring-white/80 transition hover:bg-maroon-rich focus-visible:outline-offset-4"
    >
      <Icon name="whatsapp" className="h-7 w-7" />
    </a>
  );
}
