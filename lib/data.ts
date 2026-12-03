/**
 * Single source of truth for the website's content.
 * Edit this file to change firm details, services, team profiles and articles.
 * Items marked CONFIRM or PLACEHOLDER need the advocate's input before launch.
 */

export const firm = {
  name: "Onchwati and Associates, Advocates",
  short: "Onchwati and Associates",
  tagline: "Commissioner for Oaths and Notary Public",
  motto: "Purpose Beyond",
  values: ["Justice", "Professionalism", "Integrity"],
  phone: "+254 721 137 562",
  phoneHref: "tel:+254721137562",
  whatsapp: "254721137562",
  email: "onchwatialbertadv@gmail.com",
  addressLines: ["Arch Business Centre, 2nd Floor", "Eastern Bypass, Opp. Aga Khan Hospital", "Nairobi, Kenya"],
  addressOneLine: "Arch Business Centre, 2nd Floor, Eastern Bypass, Opp. Aga Khan Hospital, Nairobi, Kenya",
  hours: "Monday to Friday, 8:00 am to 5:00 pm", // CONFIRM office hours
  social: [] as { label: string; href: string }[], // add Facebook, LinkedIn, X, Instagram links here
};

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.onchwatiadvocates.com").replace(/\/+$/, "");

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Our Services" },
  { href: "/team", label: "Our Team" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export const whatsappLink = (text = "Hello, I would like to inquire about your legal services.") =>
  `https://wa.me/${firm.whatsapp}?text=${encodeURIComponent(text)}`;

/* ------------------------------------------------------------------ */
/* Services — keep only practice areas the firm actually offers (CONFIRM)  */
/* ------------------------------------------------------------------ */

export type Faq = { q: string; a: string };
export type Service = {
  slug: string;
  title: string;
  icon: "shield" | "scale" | "home" | "briefcase" | "users" | "people" | "landmark" | "stamp";
  blurb: string;
  intro: string;
  covers: string[];
  situations: string[];
  why: string;
  faqs: Faq[];
  related: string[];
  articles: string[];
};

export const services: Service[] = [
  {
    slug: "criminal-law",
    title: "Criminal law and defence",
    icon: "shield",
    blurb: "Representation from the first police contact through bail, trial and appeal.",
    intro:
      "Being arrested, summoned or investigated is frightening, and the decisions made early often shape the outcome. We stand with suspects and accused persons from the first contact with the police through to trial and appeal, and we help people whose vehicles or property are being held by investigating agencies.",
    covers: [
      "Advice and attendance when you are summoned or arrested",
      "Bail and bond applications",
      "Representation in court, at plea and at trial",
      "Criminal appeals",
      "Applications for the release of impounded vehicles and other property",
      "Defence strategy and case preparation",
    ],
    situations: [
      "A family member has been arrested and you do not know what to do first",
      "You have been summoned to record a statement",
      "Your vehicle or property has been held by an investigating agency for months or years without explanation",
      "You have been charged and need a defence you can trust",
    ],
    why: "Early legal advice protects your rights, helps you avoid statements you later regret and keeps the process moving. Delay and silence rarely help a person whose liberty or property is at stake.",
    faqs: [
      { q: "Do I need an advocate if I am only summoned to record a statement?", a: "You are not required to go alone. An advocate can advise you before you record, help you understand the questions and make sure your rights are respected. The Constitution gives an arrested person the right to communicate with an advocate." },
      { q: "Can I be released while my case continues?", a: "The Constitution gives an arrested person the right to be released on bond or bail on reasonable conditions unless the court finds compelling reasons not to. We prepare the application and appear to argue it." },
      { q: "My vehicle has been held by an investigating agency for a long time. What can be done?", a: "The usual first step is a formal letter asking why the vehicle is held and requesting its release. If there is no answer, an application to court for its release may follow. Every matter turns on its facts, so bring the logbook, proof of ownership and anything the agency gave you." },
    ],
    related: ["constitutional-administrative-law", "litigation"],
    articles: ["impounded-vehicle"],
  },
  {
    slug: "litigation",
    title: "Litigation and dispute resolution",
    icon: "scale",
    blurb: "Civil and commercial disputes resolved in court, or without it where that serves you better.",
    intro:
      "Most disputes can be resolved faster and more cheaply than people fear, and some cannot be resolved without a court. We assess your position honestly, tell you what each route is likely to involve and then act for you with firm, well-prepared advocacy.",
    covers: [
      "Civil and commercial litigation",
      "Contract disputes",
      "Debt recovery",
      "Injunctions and urgent applications",
      "Negotiation and mediation",
      "Arbitration",
      "Appeals",
    ],
    situations: [
      "A contract has been breached and the other side will not respond",
      "You are owed money and payment has stalled",
      "You need urgent orders to protect your property or business",
      "You have been served with court papers and the deadline is close",
    ],
    why: "Court processes have strict timelines and procedure. A missed deadline or a badly framed claim can cost you a case you should have won.",
    faqs: [
      { q: "Do all disputes have to go to court?", a: "No. Many are settled through negotiation or mediation, and some contracts require arbitration. We tell you early which route is realistic for your matter." },
      { q: "I have been served with court papers. What should I do?", a: "Do not ignore them. Court documents carry time limits for responding. Bring everything you received to us as soon as possible so that a response can be filed in time." },
      { q: "Can you help me recover a debt?", a: "Yes. We usually begin with a formal demand and move to court action if payment is not made. Bring the agreement, invoices, messages and any proof of part payment." },
    ],
    related: ["corporate-commercial-law", "property-law"],
    articles: [],
  },
  {
    slug: "property-law",
    title: "Property and conveyancing",
    icon: "home",
    blurb: "Safe land and property transactions, from due diligence to registration.",
    intro:
      "A property purchase is usually the largest transaction a person makes. We check the title, prepare and review the documents, and see the transfer through to registration, so that what you pay for is what you receive.",
    covers: [
      "Property sales and purchases",
      "Title verification and official searches",
      "Transfers and conveyancing",
      "Lease agreements, residential and commercial",
      "Property and boundary disputes",
      "Advice for landlords and tenants",
    ],
    situations: [
      "You are buying land and want the title checked before you pay",
      "A transfer has been delayed and you are not sure why",
      "A tenant or landlord dispute needs resolving",
      "You need a lease prepared that protects you",
    ],
    why: "Mistakes in property transactions are expensive and hard to undo. Checking first costs far less than disputing later.",
    faqs: [
      { q: "When should I involve an advocate in buying land?", a: "Before you pay any deposit. The checks that matter most, such as confirming the owner and any charges on the title, happen before money changes hands." },
      { q: "What documents should I bring?", a: "A copy of the title or the seller's ownership documents, the seller's identification, any agreement or offer letter, and details of the plot." },
      { q: "Can you act for both buyer and seller?", a: "Each party is generally better served by their own advocate. We will advise you on what suits your situation." },
    ],
    related: ["litigation", "family-and-succession"],
    articles: ["buying-land"],
  },
  {
    slug: "corporate-commercial-law",
    title: "Corporate and commercial law",
    icon: "briefcase",
    blurb: "Practical legal support for starting, running and protecting a business.",
    intro:
      "From the day you register a business to the day you sign your first big contract, we help you build on solid ground. Our advice is practical: what you need to do, what can wait and what could cost you if ignored.",
    covers: [
      "Company registration and structuring",
      "Commercial contracts, drafting and review",
      "Shareholder and partnership agreements",
      "Corporate governance and compliance",
      "Business restructuring",
      "General business legal advisory",
    ],
    situations: [
      "You are starting a company and want the structure right from the beginning",
      "Partners disagree about ownership or roles",
      "You need a contract drafted or reviewed before you sign",
      "A supplier or customer has failed to honour an agreement",
    ],
    why: "A clear agreement and a sound structure prevent most business disputes. Fixing a weak contract after a falling-out is far harder than writing a good one first.",
    faqs: [
      { q: "Do I need an advocate to register a company?", a: "Registration can be started by the owners, but an advocate helps you choose the right structure and prepare ownership and director arrangements that protect you later." },
      { q: "Can you review a contract before I sign?", a: "Yes. We explain the terms in plain language, flag risks and suggest changes." },
      { q: "What should a shareholders' agreement cover?", a: "Who owns what, how decisions are made, what happens if someone leaves or wants to sell, and how disputes are resolved." },
    ],
    related: ["litigation", "employment-law"],
    articles: ["employment-contracts"],
  },
  {
    slug: "family-and-succession",
    title: "Family and succession",
    icon: "users",
    blurb: "Sensitive family matters handled with discretion, from custody to estates.",
    intro:
      "Family and estate matters are personal. We listen first, explain your options in plain terms and handle each step with discretion, whether you are separating, caring for children or settling the affairs of a loved one.",
    covers: [
      "Divorce and separation",
      "Child custody and maintenance",
      "Matrimonial property",
      "Wills and estate planning",
      "Probate and letters of administration",
      "Inheritance disputes",
    ],
    situations: [
      "A loved one has died and you need to administer the estate",
      "You are separating and need clear next steps",
      "You want to make a will so your family is protected",
      "Relatives disagree about an inheritance",
    ],
    why: "Families are best served by clear documents and early agreement. Where that is not possible, careful legal handling keeps the matter fair and keeps the temperature down.",
    faqs: [
      { q: "Why should I make a will?", a: "A will lets you decide who inherits and who looks after your dependants. Without one, the law decides, which may not match what you intended." },
      { q: "How do I start administering a relative's estate?", a: "Usually by applying to court for authority to act, either through probate where there is a will or letters of administration where there is none. Bring the death certificate and details of the family and assets." },
      { q: "Are family matters always decided in court?", a: "Not always. Many are settled by agreement. We pursue a negotiated settlement where it is in your interest and go to court where it is necessary." },
    ],
    related: ["property-law", "litigation"],
    articles: [],
  },
  {
    slug: "employment-law",
    title: "Employment and labour law",
    icon: "people",
    blurb: "Advice for employers and employees on contracts, discipline and termination.",
    intro:
      "Whether you employ people or work for someone else, clear contracts and fair process protect everyone. We advise employers on getting it right and represent employees whose rights have been ignored.",
    covers: [
      "Employment contracts",
      "Workplace policies and discipline",
      "Unfair termination",
      "Labour disputes",
      "Employment litigation",
      "Advice on exit and settlement terms",
    ],
    situations: [
      "You have been dismissed without a fair process",
      "You need compliant contracts for your staff",
      "You are an employer facing a labour claim",
      "You have been offered a settlement and are unsure whether to accept",
    ],
    why: "Procedure matters as much as the reason in employment disputes. Small steps taken correctly at the start can decide whether a dismissal is lawful.",
    faqs: [
      { q: "Should my employment contract be in writing?", a: "Yes. A written contract avoids disputes about pay, duties and notice, and the law expects longer-term contracts to be written." },
      { q: "I was dismissed suddenly. What are my options?", a: "Gather your contract, letters, payslips and any messages. We assess whether a fair reason and a fair process were followed and advise whether to negotiate or take the matter further." },
      { q: "Can you help me as an employer?", a: "Yes. We prepare contracts and policies and advise on discipline and termination so that your decisions stand up if challenged." },
    ],
    related: ["corporate-commercial-law", "litigation"],
    articles: ["employment-contracts"],
  },
  {
    slug: "constitutional-administrative-law",
    title: "Constitutional and administrative law",
    icon: "landmark",
    blurb: "Protecting your rights when a public body acts unfairly or without explanation.",
    intro:
      "Public bodies must act lawfully, reasonably and fairly. When a decision, or a failure to decide, affects your rights, we help you ask the right questions, press for answers and, where necessary, challenge the decision in court.",
    covers: [
      "Judicial review",
      "Enforcement of constitutional rights",
      "Challenges to administrative decisions",
      "Protection of property rights against public bodies",
      "Public law advisory",
    ],
    situations: [
      "A state agency has held your property for years without giving reasons",
      "A public decision affects you and was made without a fair hearing",
      "A public body will not respond to your written requests",
    ],
    why: "The Constitution protects the right to property and to fair administrative action. Those rights are only as strong as a person's willingness and ability to enforce them.",
    faqs: [
      { q: "What is judicial review?", a: "It is a court process that examines whether a public body acted lawfully, reasonably and fairly. The court can set aside a decision or order the body to act." },
      { q: "Do I have to write to the agency first?", a: "Usually it is sensible to. A clear letter records your request, gives the agency a chance to respond and becomes evidence if the matter goes to court." },
      { q: "Is there a time limit?", a: "Yes. Some court routes have strict time limits, so do not wait. Contact us as soon as you realise something is wrong." },
    ],
    related: ["criminal-law", "litigation"],
    articles: ["impounded-vehicle"],
  },
  {
    slug: "notary-and-oaths",
    title: "Notary public and commissioner for oaths",
    icon: "stamp",
    blurb: "Affidavits, declarations and document certification done properly.",
    intro:
      "We are a Commissioner for Oaths and Notary Public. We administer oaths and affirmations, witness and certify documents, and prepare them for use in court, with government offices, or abroad.",
    covers: [
      "Affidavits and statutory declarations",
      "Certification of documents",
      "Notarisation for use abroad",
      "Drafting of affidavits and declarations",
    ],
    situations: [
      "A court or agency has asked for a sworn statement",
      "A foreign institution requires a notarised document",
      "You need a document certified as a true copy",
    ],
    why: "A document that is signed or sworn incorrectly can be rejected, which costs you time. Getting it right the first time avoids delay.",
    faqs: [
      { q: "What should I bring to have a document commissioned or notarised?", a: "Your original identification, the document you need sworn or certified, and any supporting papers. Do not sign it beforehand; you sign in front of the advocate." },
      { q: "What is the difference between an affidavit and a notarised document?", a: "An affidavit is a sworn statement used mostly in local court and official processes. Notarisation is usually needed when a document will be used in another country." },
      { q: "Can you draft the affidavit for me?", a: "Yes. Tell us the facts and what the affidavit is for, and we will draft it for your review before you swear it." },
    ],
    related: ["corporate-commercial-law", "property-law"],
    articles: ["affidavit-notary"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/* ------------------------------------------------------------------ */
/* Home-page helpers                                                    */
/* ------------------------------------------------------------------ */

export const finder = [
  { label: "My vehicle or property is being held", slug: "criminal-law" },
  { label: "Arrest, bail or a police summons", slug: "criminal-law" },
  { label: "Buying or selling land", slug: "property-law" },
  { label: "Starting or running a company", slug: "corporate-commercial-law" },
  { label: "An estate, will or family matter", slug: "family-and-succession" },
  { label: "Dismissed from work", slug: "employment-law" },
  { label: "An affidavit or notarised document", slug: "notary-and-oaths" },
];

export const reasons: { icon: string; title: string; text: string }[] = [
  { icon: "users", title: "Client-focused representation", text: "You get a clear explanation of where you stand and what happens next." },
  { icon: "scale", title: "Strategic thinking", text: "We weigh each option, including whether to settle or to go to court." },
  { icon: "shield", title: "Professional integrity", text: "Honest advice, even when it is not what you hoped to hear." },
  { icon: "phone", title: "Responsive communication", text: "Calls and messages are answered, and you are updated as your matter moves." },
  { icon: "check", title: "Practical solutions", text: "We aim for the outcome that works in real life, not just on paper." },
  { icon: "lock", title: "Confidentiality", text: "What you tell us stays between you and your advocate." },
];

export const steps = [
  { title: "Reach out", text: "Call, send a WhatsApp message or submit the form. Tell us briefly what has happened." },
  { title: "Consult", text: "We meet in person, by phone or by video and go through your documents and options." },
  { title: "Agree a plan", text: "You get a clear plan, the likely steps and an explanation of the fees before we begin." },
  { title: "We act", text: "We write, negotiate and appear for you, and keep you informed at every stage." },
];

/* ------------------------------------------------------------------ */
/* Team — PLACEHOLDER entries must be replaced with real profiles       */
/* ------------------------------------------------------------------ */

export type Member = {
  slug: string;
  name: string;
  title: string;
  photo: string;
  placeholder?: boolean;
  bio: string;
  expertise: string[];
  education: string;
  admission: string;
};

export const team: Member[] = [
  {
    slug: "onchwati-albert",
    name: "Onchwati Albert",
    title: "Head of Chambers",
    photo: "advocate-portrait",
    bio: "Onchwati Albert leads Onchwati and Associates, Advocates, and is a Commissioner for Oaths and Notary Public. [PLACEHOLDER: add two or three sentences about his background, approach to clients and the matters he most often handles.]",
    expertise: ["Criminal law and defence", "Constitutional and administrative law", "Litigation", "Notary public"], // CONFIRM
    education: "[PLACEHOLDER: university and qualifications]",
    admission: "[PLACEHOLDER: year of admission as an advocate and professional memberships]",
  },
  {
    slug: "associate-1",
    name: "Associate advocate",
    title: "Profile coming soon",
    photo: "team-associate-1",
    placeholder: true,
    bio: "[PLACEHOLDER: name, role, short biography.]",
    expertise: [],
    education: "",
    admission: "",
  },
  {
    slug: "associate-2",
    name: "Associate advocate",
    title: "Profile coming soon",
    photo: "team-associate-2",
    placeholder: true,
    bio: "[PLACEHOLDER: name, role, short biography.]",
    expertise: [],
    education: "",
    admission: "",
  },
  {
    slug: "administrator",
    name: "Chambers administrator",
    title: "Profile coming soon",
    photo: "team-admin",
    placeholder: true,
    bio: "[PLACEHOLDER: name and role.]",
    expertise: [],
    education: "",
    admission: "",
  },
];

/* ------------------------------------------------------------------ */
/* Articles — drafts; the advocate must review before publication      */
/* ------------------------------------------------------------------ */

export type Article = {
  slug: string;
  category: string;
  title: string;
  desc: string;
  date: string; // ISO
  author: string;
  reviewed: boolean;
  photo: string;
  service: string;
  body: string[];
};

export const articles: Article[] = [
  {
    slug: "impounded-vehicle",
    category: "Criminal and public law",
    title: "What can you do when your vehicle is held for years without explanation?",
    desc: "Your options when an investigating agency keeps your property and gives no reasons.",
    date: "2026-11-29",
    author: "Onchwati and Associates",
    reviewed: false,
    photo: "art-impounded-vehicle",
    service: "criminal-law",
    body: [
      "Vehicles are sometimes taken by investigating agencies because they are needed as exhibits or are connected to an inquiry. That is not unusual. What is a problem is when a vehicle stays in custody for months or years, the owner is never called in and nobody explains why.",
      "The Constitution protects the right to own property, and it requires public bodies to act fairly. An owner is entitled to know why their property is held and what is needed for it to be released. A long silence does not make the detention lawful.",
      "Start by gathering your documents: the logbook, proof that you own the vehicle, your identification, insurance records, any receipt, inventory or reference number given when it was taken, and the names of the officers or office involved. Write down the date, place and circumstances while they are still fresh.",
      "The next step is a formal letter to the officer in charge, copied through the head of the agency where appropriate, asking for the reason the vehicle is held, the status of any inquiry and its release. A clear, dated letter creates a record and often prompts a response.",
      "If the agency still does not act, an application to court for the release of the vehicle may be the appropriate step. Which route is right depends on the facts, so speak to an advocate before deciding. This article is general information and not legal advice for your situation.",
    ],
  },
  {
    slug: "buying-land",
    category: "Property",
    title: "Before you pay for land: five checks every buyer should make",
    desc: "The searches and verification that protect a land purchase.",
    date: "2026-11-29",
    author: "Onchwati and Associates",
    reviewed: false,
    photo: "art-buying-land",
    service: "property-law",
    body: [
      "Most land disputes begin with something that could have been found before the money was paid. These five checks are the ones we most often recommend.",
      "First, carry out an official search at the land registry to confirm who the registered owner is and whether there are charges, caveats or restrictions on the title. Do not rely on a photocopy alone.",
      "Second, confirm the seller's identity and authority. The person you are dealing with should match the registered owner, or hold written authority to sell for them.",
      "Third, confirm that rates and any ground rent are paid, and find out how the land may lawfully be used. Where the land is agricultural, ask whether the consent of the Land Control Board is required for the sale.",
      "Fourth, visit the land. Check that the boundaries and beacons match the survey and that nobody else is occupying it. Fifth, put the agreement in writing, pay through traceable channels and have your advocate hold the documents until the transfer is registered. This article is general information, not legal advice.",
    ],
  },
  {
    slug: "employment-contracts",
    category: "Employment",
    title: "What a good employment contract should contain",
    desc: "A plain-language guide for employers and employees.",
    date: "2026-11-29",
    author: "Onchwati and Associates",
    reviewed: false,
    photo: "art-employment-contracts",
    service: "employment-law",
    body: [
      "A clear written contract is the best protection against a later dispute, for the employer and the employee. The law expects longer-term contracts to be in writing, and a vague one invites argument.",
      "At a minimum, a contract should name the parties, the job title and duties, the place of work, the start date and the type of contract: permanent, fixed term or probationary.",
      "It should set out pay and how it is calculated, working hours, leave entitlements, and any benefits. State the notice each side must give and the grounds on which the employer may end the contract.",
      "Good contracts also refer to the disciplinary process, confidentiality obligations and any restrictions after employment. If these are written down, everyone knows what to expect.",
      "Read before you sign, ask about anything unclear and keep a signed copy. If you are an employer, have your standard contract reviewed so that it matches how you actually operate. This article is general information, not legal advice.",
    ],
  },
  {
    slug: "affidavit-notary",
    category: "Notary and documents",
    title: "Affidavit, declaration or notarisation: which one do you need?",
    desc: "A short guide to getting a document accepted the first time.",
    date: "2026-11-29",
    author: "Onchwati and Associates",
    reviewed: false,
    photo: "art-affidavit-notary",
    service: "notary-and-oaths",
    body: [
      "People are often told to get a document sworn, commissioned or notarised without being told what each means. The right choice depends on who is asking for the document and where it will be used.",
      "An affidavit is a written statement of facts that you swear or affirm before a commissioner for oaths. It is commonly used in court and official processes. A statutory declaration is a similar solemn statement made in the form the law provides.",
      "Notarisation is performed by a notary public and is usually needed when a document will be used in another country. The notary confirms who signed it and that it was properly executed.",
      "Always ask the institution what form it needs. Bring your original identification and the document, and do not sign it until you are in front of the advocate.",
      "If you are unsure, bring the request letter to us and we will tell you what is needed. This article is general information, not legal advice.",
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const readingTime = (a: Article) => Math.max(1, Math.round(a.body.join(" ").split(/\s+/).length / 200));
export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
