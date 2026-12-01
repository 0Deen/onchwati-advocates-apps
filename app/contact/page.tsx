import PageHero from "@/components/PageHero";
import InquiryForm from "@/components/InquiryForm";
import ContactDetails from "@/components/ContactDetails";
import MapEmbed from "@/components/MapEmbed";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Contact us", "Contact Onchwati and Associates, Advocates in Nairobi by phone, WhatsApp, email or the inquiry form.", "/contact");

export default function Contact() {
  return (
    <>
      <PageHero image="office-reception" title="Contact us" intro="Call, message or send a short description of your matter. We will respond by your preferred method." crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <section className="container-x grid gap-12 py-20 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <ContactDetails />
        </div>
        <InquiryForm variant="contact" />
      </section>
      <section className="container-x pb-24"><MapEmbed /></section>
    </>
  );
}
