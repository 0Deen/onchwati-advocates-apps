import PageHero from "@/components/PageHero";
import { firm } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Privacy policy", "How Onchwati and Associates, Advocates collects and uses personal information submitted through this website.", "/privacy");

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy policy" crumbs={[{ label: "Home", href: "/" }, { label: "Privacy policy" }]} />
      <section className="container-x prose-body max-w-3xl py-16">
        <p className="rounded border border-line bg-soft p-4 text-[15px]">Draft for the advocate to review and adapt before publication, including against the Data Protection Act, 2019.</p>
        <h2 className="mt-8 font-serif text-3xl text-maroon">What we collect</h2>
        <p>When you use the contact or consultation form we collect your name, telephone number, email address, the service you are interested in, your preferred contact method, an optional preferred date and the description you write.</p>
        <h2 className="mt-8 font-serif text-3xl text-maroon">How we use it</h2>
        <p>We use these details only to respond to your request and to arrange a consultation. We do not sell your information. Please do not include passwords, bank details or identity numbers in the form.</p>
        <h2 className="mt-8 font-serif text-3xl text-maroon">Confidentiality</h2>
        <p>Information you send is treated as confidential. Sending a form does not create an advocate-client relationship until we confirm that we have accepted your instructions.</p>
        <h2 className="mt-8 font-serif text-3xl text-maroon">Your rights</h2>
        <p>You may ask to see, correct or delete the personal information we hold about you by contacting us at {firm.email}.</p>
      </section>
    </>
  );
}
