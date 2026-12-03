import PageHero from "@/components/PageHero";
import InquiryForm from "@/components/InquiryForm";
import ContactDetails from "@/components/ContactDetails";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Request a consultation", "Request a consultation with an advocate at Onchwati and Associates, Advocates, in person, by video or by phone.", "/consultation");

export default function Consultation({ searchParams }: { searchParams: { service?: string } }) {
  return (
    <>
      <PageHero image="office-meeting" title="Request a consultation" intro="Choose how you would like to meet and when. We will confirm a time with you; this is a request, not a booked slot." crumbs={[{ label: "Home", href: "/" }, { label: "Consultation" }]} />
      <section className="container-x grid gap-12 py-20 lg:grid-cols-[1.3fr_1fr]">
        <InquiryForm variant="consultation" defaultService={searchParams.service ?? ""} />
        <div>
          <h2 className="font-serif text-3xl font-medium text-maroon">Prefer to talk now?</h2>
          <div className="mt-6"><ContactDetails /></div>
          <div className="mt-10 bg-soft p-6">
            <h3 className="font-serif text-2xl text-maroon">What to bring</h3>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
              <li>Your identification</li>
              <li>Any letters, agreements or court papers about the matter</li>
              <li>A short timeline of what has happened</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
