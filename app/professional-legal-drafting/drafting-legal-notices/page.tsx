
/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";

export const metadata = {
  title: "Drafting Legal Notices | JurisGuide",
  description:
    "Learn how to prepare legal notices, understand their purpose and structure, identify essential contents, and draft clear and effective notices.",
};

const sections = [
  { id: "understanding", title: "Understanding legal notices" },
  { id: "purpose", title: "Purpose and importance" },
  { id: "types", title: "Common types of legal notices" },
  { id: "before-drafting", title: "Before drafting a notice" },
  { id: "structure", title: "Structure of a legal notice" },
  { id: "essential-elements", title: "Essential contents" },
  { id: "language", title: "Language and drafting style" },
  { id: "service", title: "Addressing and serving a notice" },
  { id: "response", title: "Responses to legal notices" },
  { id: "mistakes", title: "Common drafting mistakes" },
  { id: "exercise", title: "Practical drafting exercise" },
  { id: "test", title: "Test your understanding" },
];

const noticeElements = [
  {
    number: "01",
    title: "Sender details",
    description:
      "Identify the person or organisation issuing the notice and include appropriate contact details.",
  },
  {
    number: "02",
    title: "Recipient details",
    description:
      "Identify the intended recipient accurately, including the relevant address or other required particulars.",
  },
  {
    number: "03",
    title: "Subject or heading",
    description:
      "State the general purpose of the communication clearly.",
  },
  {
    number: "04",
    title: "Relevant facts",
    description:
      "Present the material events in a logical sequence, supported by available records.",
  },
  {
    number: "05",
    title: "Legal basis",
    description:
      "Identify the relevant contractual provisions, legal rights or statutory basis where applicable and verified.",
  },
  {
    number: "06",
    title: "Demand or request",
    description:
      "Explain what action is being requested or required and specify a deadline where appropriate.",
  },
  {
    number: "07",
    title: "Consequences and reservation of rights",
    description:
      "Explain the proposed next steps accurately without making unsupported threats or claims.",
  },
  {
    number: "08",
    title: "Date and authentication",
    description:
      "Include the date, signature or authorised identification and any required enclosures.",
  },
];

export default function DraftingLegalNoticesPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="font-serif text-2xl font-semibold">
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-[#172b3a]/65 md:flex">
            <Link href="/" className="hover:text-[#b69a65]">
              Home
            </Link>
            <Link href="/academic-writing" className="hover:text-[#b69a65]">
              Academic Writing
            </Link>
            <Link
              href="/citation-and-referencing"
              className="hover:text-[#b69a65]"
            >
              Citation
            </Link>
            <Link href="/legal-research-hub" className="hover:text-[#b69a65]">
              Legal Research
            </Link>
            <Link
              href="/professional-legal-drafting"
              className="text-[#9b8050]"
            >
              Legal Drafting
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 pt-8 lg:px-10">
        <div className="text-sm text-[#172b3a]/50">
          <Link href="/" className="hover:text-[#b69a65]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link
            href="/professional-legal-drafting"
            className="hover:text-[#b69a65]"
          >
            Professional Legal Drafting
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#172b3a]/80">Drafting Legal Notices</span>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-14 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8050]">
              <span className="h-px w-9 bg-[#b69a65]" />
              Topic 03 · Professional Legal Drafting
            </div>

            <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-[1.13] tracking-tight sm:text-6xl">
              Drafting Legal Notices
              <span className="text-[#b69a65]">.</span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-[#172b3a]/65">
              A legal notice communicates a legal concern, demand, claim or
              proposed course of action to another party. Learn how to
              understand its purpose, organise relevant facts, identify
              essential contents and prepare a clear, professional notice.
            </p>

            <div className="mt-10 flex flex-wrap gap-8 border-y border-[#172b3a]/10 py-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">
                  Section
                </p>
                <p className="mt-2 text-sm font-medium">Professional Skills</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">
                  Module
                </p>
                <p className="mt-2 text-sm font-medium">03 of 12</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">
                  Focus
                </p>
                <p className="mt-2 text-sm font-medium">Legal Correspondence</p>
              </div>
            </div>
          </div>

          <aside className="h-fit border border-[#b69a65]/30 bg-[#fbf9f4] p-7">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              In this module
            </span>
            <h2 className="mt-4 font-serif text-2xl">What you will learn</h2>
            <ul className="mt-6 space-y-4 text-sm leading-6 text-[#172b3a]/65">
              {[
                "Understand the purpose of legal notices",
                "Identify different types of notices",
                "Organise facts and legal grounds",
                "Structure a formal notice",
                "Understand service and delivery",
                "Review and improve a draft",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-[#b69a65]">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 lg:grid-cols-[220px_1fr] lg:px-10">
        <aside className="h-fit lg:sticky lg:top-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
            On this page
          </p>
          <nav className="mt-5 space-y-1 border-l border-[#172b3a]/15">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="block py-2 pl-4 text-sm leading-5 text-[#172b3a]/55 transition hover:border-l-2 hover:border-[#b69a65] hover:text-[#172b3a]"
              >
                {section.title}
              </a>
            ))}
          </nav>
        </aside>

        <article className="min-w-0 max-w-3xl space-y-16">
          <section id="understanding" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              01 · Introduction
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Understanding legal notices
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A legal notice is a formal communication through which a person
              or organisation informs another party about a legal matter. It
              may communicate a demand, assert a right, raise a complaint,
              request compliance or provide information about an intended
              legal action.
            </p>

            <p className="mt-5 leading-8 text-[#172b3a]/70">
              The expression "legal notice" does not refer to one universal
              document with a single mandatory format. Its purpose, legal
              effect, contents and delivery requirements depend on the
              applicable law, contractual arrangements and circumstances.
            </p>

            <div className="mt-8 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-8">
                A notice is not simply a warning. It is a formal communication
                that should accurately explain the issue, the sender's
                position and the action being requested.
              </p>
            </div>

            <h3 className="mt-8 font-serif text-2xl">
              Legal notice and ordinary correspondence
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <h4 className="font-serif text-xl">Ordinary correspondence</h4>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                  May communicate routine information, ask questions, request
                  clarification or discuss an issue.
                </p>
              </div>
              <div className="border border-[#b69a65]/40 bg-[#fbf9f4] p-6">
                <h4 className="font-serif text-xl">Legal notice</h4>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                  Communicates a matter with legal significance, such as a
                  demand, assertion of rights or notice of intended action.
                </p>
              </div>
            </div>
          </section>

          <section id="purpose" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              02 · Purpose
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Purpose and importance
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A legal notice can serve several purposes depending on the
              legal context. It may create a formal record of communication,
              inform a party about an alleged breach or provide an opportunity
              to resolve a dispute before further proceedings.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  title: "Communicating a legal position",
                  description:
                    "The sender explains the relevant facts, identifies the concern and states the position being taken.",
                },
                {
                  title: "Requesting action",
                  description:
                    "The notice may request payment, performance of an obligation, correction of conduct or another specific action.",
                },
                {
                  title: "Recording a dispute",
                  description:
                    "It can create a documentary record of what was communicated and when, subject to proof of delivery and applicable rules.",
                },
                {
                  title: "Providing an opportunity to respond",
                  description:
                    "The recipient may be invited to provide an explanation, respond to allegations or resolve the matter.",
                },
                {
                  title: "Complying with legal requirements",
                  description:
                    "Certain laws or agreements may require prior notice before a claim, proceeding or other legal step can be taken.",
                },
              ].map((item, index) => (
                <div
                  key={item.title}
                  className="flex gap-5 border-b border-[#172b3a]/10 pb-5"
                >
                  <span className="font-serif text-2xl text-[#b69a65]">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-7 text-sm leading-7 text-[#172b3a]/55">
              A notice does not automatically establish that the allegations
              are true, guarantee settlement or ensure that a subsequent
              legal action will succeed.
            </p>
          </section>

          <section id="types" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              03 · Types of notices
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Common types of legal notices
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Legal notices can arise in different areas of law. Their
              contents and legal requirements are not interchangeable.
              A drafter must identify the specific legal context before
              choosing a format.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Demand notice",
                  description:
                    "Requests payment, performance or another action allegedly owed by the recipient.",
                },
                {
                  title: "Breach of contract notice",
                  description:
                    "Communicates an alleged failure to comply with contractual obligations.",
                },
                {
                  title: "Termination notice",
                  description:
                    "Communicates an intended or effective termination where permitted by the relevant agreement or law.",
                },
                {
                  title: "Property-related notice",
                  description:
                    "Addresses matters such as tenancy, possession, rent, occupation or property-related obligations.",
                },
                {
                  title: "Consumer dispute notice",
                  description:
                    "Communicates a consumer grievance and may request a remedy from a seller or service provider.",
                },
                {
                  title: "Statutory notice",
                  description:
                    "A notice required by a specific statutory provision before taking a particular legal step.",
                },
                {
                  title: "Employment-related notice",
                  description:
                    "Addresses matters such as contractual obligations, termination or other workplace disputes.",
                },
                {
                  title: "Cease-and-desist communication",
                  description:
                    "Requests that specified conduct stop, often in connection with an alleged infringement or interference with rights.",
                },
              ].map((item, index) => (
                <div
                  key={item.title}
                  className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6"
                >
                  <span className="text-xs font-semibold text-[#b69a65]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 font-serif text-xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 border-l-2 border-[#b69a65] pl-6">
              <p className="text-sm leading-7 text-[#172b3a]/65">
                <strong className="text-[#172b3a]">Important distinction:</strong>{" "}
                A statutory notice may have specific mandatory requirements
                concerning its contents, recipient, time period and mode of
                service. A general demand letter cannot automatically
                replace a notice required by statute.
              </p>
            </div>
          </section>

          <section id="before-drafting" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              04 · Preparation
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Before drafting a notice
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Drafting should begin with understanding the dispute, not with
              copying a template. The drafter needs to establish what
              happened, what the sender wants and what legal requirements
              apply.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Step 1: Understand the instructions
            </h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Clarify who is issuing the notice, who will receive it, what
              outcome is sought and whether any previous communication has
              taken place.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Step 2: Establish the facts
            </h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Prepare a chronological account of the relevant events. Record
              dates, payments, communications, promises, failures and other
              material details.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Step 3: Review supporting documents
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Agreements and contracts.</li>
              <li>• Invoices, receipts and payment records.</li>
              <li>• Emails, letters and messages.</li>
              <li>• Relevant photographs or inspection records.</li>
              <li>• Earlier notices or responses.</li>
              <li>• Other documents supporting the sender's account.</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">
              Step 4: Identify the legal basis
            </h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Identify the relevant contractual terms, statutory provisions
              or legal principles. Verify their applicability, current
              status and any specific procedural requirements.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Step 5: Determine the required action
            </h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Decide what the sender is seeking. This may involve payment,
              delivery, correction, cessation of conduct, an explanation or
              another legally appropriate response.
            </p>

            <div className="mt-8 border border-[#b69a65]/30 bg-[#fbf9f4] p-7">
              <h3 className="font-serif text-xl">Pre-drafting checklist</h3>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#172b3a]/65">
                {[
                  "The sender's identity and authority are established.",
                  "The recipient's identity and address are verified.",
                  "Relevant facts have been organised chronologically.",
                  "Supporting documents have been reviewed.",
                  "The applicable law or contract has been identified.",
                  "The purpose and requested outcome are clear.",
                  "Any mandatory notice requirements have been checked.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-[#b69a65]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="structure" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              05 · Document structure
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Structure of a legal notice
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A well-organised notice allows the recipient to understand
              who is communicating, what happened, why the matter is being
              raised and what response is expected.
            </p>

            <div className="mt-8 space-y-3">
              {[
                ["01", "Sender's details", "Name, address and relevant contact information."],
                ["02", "Recipient's details", "Correct name, designation and address."],
                ["03", "Date and subject", "Date of issue and a clear subject line."],
                ["04", "Opening statement", "Identification of the sender and the purpose of the communication."],
                ["05", "Statement of facts", "Chronological description of the relevant events."],
                ["06", "Legal or contractual basis", "Relevant rights, obligations or applicable provisions."],
                ["07", "Demand or request", "The action requested and any applicable deadline."],
                ["08", "Proposed next steps", "Accurate explanation of the intended course of action if the matter remains unresolved."],
                ["09", "Signature and enclosures", "Appropriate authentication and list of supporting documents, where applicable."],
              ].map(([number, title, description]) => (
                <div
                  key={number}
                  className="flex gap-5 border border-[#172b3a]/10 bg-[#fbf9f4] p-5"
                >
                  <span className="font-serif text-xl text-[#b69a65]">
                    {number}
                  </span>
                  <div>
                    <h3 className="font-medium">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm leading-7 text-[#172b3a]/55">
              This is a general educational structure. A particular statutory
              notice or professional format may require a different order or
              additional information.
            </p>
          </section>

          <section id="essential-elements" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              06 · Essential contents
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Essential contents of a legal notice
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              The contents of a notice depend on its purpose. The following
              elements provide a general drafting reference rather than a
              universal mandatory checklist.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {noticeElements.map((item) => (
                <div
                  key={item.number}
                  className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6"
                >
                  <span className="font-serif text-2xl text-[#b69a65]">
                    {item.number}
                  </span>
                  <h3 className="mt-4 font-serif text-xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <h3 className="mt-9 font-serif text-2xl">
              Facts and allegations must be distinguished
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              A notice should distinguish established facts from the sender's
              allegations, interpretations and legal conclusions. Do not
              present an unverified allegation as an established finding.
            </p>

            <div className="mt-6 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                Illustrative example
              </p>
              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                Instead of writing, "You deliberately cheated our client",
                a more factual formulation may be:
              </p>
              <p className="mt-3 font-serif text-xl leading-8">
                "Despite the payment made on 10 May, the agreed goods have
                not been delivered as of the date of this notice."
              </p>
              <p className="mt-3 text-sm leading-7 text-[#172b3a]/55">
                The revised statement identifies the transaction and alleged
                failure without asserting an unproven intention.
              </p>
            </div>
          </section>

          <section id="language" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              07 · Drafting language
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Language and drafting style
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Legal notices should generally use clear, formal and
              appropriately firm language. The tone should reflect the
              seriousness of the matter without becoming unnecessarily
              aggressive or threatening.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Use a factual and chronological approach
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Present the relevant events in a logical sequence. Avoid
              unrelated background details, emotional commentary and
              unnecessary repetition.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Make demands specific
            </h3>
            <div className="mt-5 border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
              <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">
                Vague request
              </p>
              <p className="mt-2 font-serif text-xl">
                You are requested to resolve the matter immediately.
              </p>
              <div className="my-5 border-t border-[#172b3a]/10" />
              <p className="text-xs uppercase tracking-wider text-[#9b8050]">
                More specific request
              </p>
              <p className="mt-2 font-serif text-xl">
                You are requested to pay the outstanding amount of ₹25,000
                within 15 days of receipt of this notice.
              </p>
              <p className="mt-4 text-sm leading-7 text-[#172b3a]/55">
                The amount and deadline are illustrative. Any actual demand
                must be supported by the facts and applicable legal
                requirements.
              </p>
            </div>

            <h3 className="mt-8 font-serif text-2xl">
              Be careful with legal threats
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Avoid threatening criminal proceedings, penalties or other
              consequences unless there is a proper legal basis. Do not
              exaggerate the sender's rights or suggest that a particular
              outcome is guaranteed.
            </p>
          </section>

          <section id="service" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              08 · Delivery and service
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Addressing and serving a notice
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Preparing a notice is only one part of the process. The drafter
              must also consider how it should be delivered, who must receive
              it and how delivery will be established.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Verify the recipient
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Check the recipient's correct legal name, relevant designation
              and address. For an organisation, confirm the appropriate
              recipient or authorised office where the applicable rules
              require it.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Consider the permitted delivery method
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Depending on the applicable law, contract or instructions,
              delivery may involve registered post, speed post, courier,
              personal delivery or electronic communication. Not every
              method is valid for every type of notice.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Preserve proof of service
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Keep a complete copy of the notice issued.</li>
              <li>• Retain postal or courier receipts.</li>
              <li>• Preserve tracking and delivery records.</li>
              <li>• Record the date and method of delivery.</li>
              <li>• Keep relevant electronic correspondence and acknowledgements.</li>
            </ul>

            <div className="mt-7 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-8">
                A copy of a notice and proof of its delivery are different
                things. Preserve both wherever the circumstances require it.
              </p>
            </div>
          </section>

          <section id="response" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              09 · Responding to notices
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Responses to legal notices
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A recipient may respond to a legal notice by accepting the
              demand, disputing the allegations, providing an explanation,
              requesting clarification or proposing a resolution.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Common approaches to a response
            </h3>
            <div className="mt-6 space-y-4">
              {[
                {
                  title: "Acceptance or compliance",
                  description:
                    "The recipient may accept the stated position or confirm that the requested action has been taken.",
                },
                {
                  title: "Denial of allegations",
                  description:
                    "The recipient may dispute factual claims and provide supporting information.",
                },
                {
                  title: "Clarification",
                  description:
                    "The response may explain circumstances that the original notice did not address.",
                },
                {
                  title: "Counter-position",
                  description:
                    "The recipient may state a different interpretation of the relevant facts, agreement or legal position.",
                },
                {
                  title: "Settlement proposal",
                  description:
                    "The parties may explore an appropriate resolution without necessarily admitting liability.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="border-b border-[#172b3a]/10 pb-4"
                >
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <h3 className="mt-8 font-serif text-2xl">
              Reviewing a notice received
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              A recipient should identify the sender, understand the
              allegations, examine relevant documents, note any response
              deadline and obtain appropriate legal advice where necessary.
              Ignoring a notice can have consequences depending on the
              circumstances and applicable law.
            </p>
          </section>

          <section id="mistakes" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              10 · Common mistakes
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Common drafting mistakes
            </h2>

            <div className="mt-7 space-y-4">
              {[
                [
                  "Using a generic template without checking the law",
                  "Identify the relevant legal context and verify any mandatory requirements before using a format.",
                ],
                [
                  "Including unsupported allegations",
                  "Distinguish documented facts from allegations and avoid presenting assumptions as established facts.",
                ],
                [
                  "Failing to identify the recipient correctly",
                  "Verify names, addresses and the appropriate person or entity to receive the notice.",
                ],
                [
                  "Making vague demands",
                  "State the requested action, relevant amount or obligation and applicable time period clearly.",
                ],
                [
                  "Using aggressive or threatening language",
                  "Maintain a professional tone and describe only legally supportable consequences.",
                ],
                [
                  "Citing incorrect legal provisions",
                  "Verify statutory references, amendments, applicability and procedural requirements.",
                ],
                [
                  "Ignoring service requirements",
                  "Check the legally required method of delivery and preserve evidence of service.",
                ],
                [
                  "Failing to retain records",
                  "Maintain copies of the notice, supporting documents and delivery evidence.",
                ],
              ].map(([mistake, correction]) => (
                <div
                  key={mistake}
                  className="border border-[#172b3a]/10 p-6"
                >
                  <h3 className="font-medium">{mistake}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                    <span className="font-medium text-[#9b8050]">
                      Better approach:
                    </span>{" "}
                    {correction}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="exercise" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              11 · Practical application
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Practical drafting exercise
            </h2>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#fbf9f4] p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                Scenario
              </span>
              <h3 className="mt-4 font-serif text-2xl">
                Drafting a payment demand notice
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A small business supplied office equipment to another
                business under an agreement. The supplier issued an invoice
                for ₹25,000. The purchaser received the equipment but has not
                paid the invoice despite earlier reminders.
              </p>

              <h4 className="mt-7 font-medium">Available information</h4>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
                <li>• Invoice date: 10 May 2027.</li>
                <li>• Invoice amount: ₹25,000.</li>
                <li>• Delivery was recorded on 15 May 2027.</li>
                <li>• Two payment reminders were sent.</li>
                <li>• Payment remains outstanding according to the supplier's records.</li>
              </ul>

              <h4 className="mt-8 font-medium">Your task</h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>Identify the sender and recipient.</li>
                <li>Prepare a chronological statement of facts.</li>
                <li>Identify the documents that should be reviewed.</li>
                <li>State the demand clearly.</li>
                <li>Determine what additional legal and contractual information is needed.</li>
              </ol>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal a suggested drafting outline
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    <strong className="text-[#172b3a]">
                      Suggested subject:
                    </strong>{" "}
                    Notice concerning outstanding payment of ₹25,000.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">
                      Statement of facts:
                    </strong>{" "}
                    The supplier states that office equipment was supplied
                    and delivered on 15 May 2027. An invoice dated 10 May
                    2027 was issued for ₹25,000. The supplier further states
                    that payment reminders were sent but the amount remains
                    outstanding.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">
                      Demand:
                    </strong>{" "}
                    The supplier may request payment of the verified
                    outstanding amount within the applicable or properly
                    selected period.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">
                      Documents to verify:
                    </strong>{" "}
                    The agreement, purchase order, invoice, delivery record,
                    reminders, payment records and any relevant
                    correspondence.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">
                      Further information:
                    </strong>{" "}
                    The drafter must verify contractual payment terms,
                    applicable interest provisions, the correct recipient,
                    any dispute regarding delivery and whether a specific
                    statutory notice requirement applies.
                  </p>
                  <p>
                    This is a drafting outline, not a complete notice or
                    verified legal demand. The facts and legal basis must be
                    checked before any actual notice is issued.
                  </p>
                </div>
              </details>
            </div>
          </section>

          <section id="test" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              12 · Knowledge check
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Test your understanding
            </h2>

            <p className="mt-5 leading-8 text-[#172b3a]/65">
              Review each question and reveal the answer with its explanation.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  question:
                    "1. What is the primary purpose of a legal notice?",
                  options: [
                    "To guarantee a favourable court decision",
                    "To communicate a legal concern, demand or position",
                    "To replace every court proceeding",
                    "To establish that all allegations are true",
                  ],
                  answer:
                    "To communicate a legal concern, demand or position.",
                  explanation:
                    "A legal notice formally communicates a matter that may have legal significance. It does not guarantee a particular outcome.",
                },
                {
                  question:
                    "2. What should a drafter do before preparing a legal notice?",
                  options: [
                    "Copy a general online template",
                    "Start with threatening language",
                    "Understand the facts, documents and applicable legal requirements",
                    "Avoid checking the agreement",
                  ],
                  answer:
                    "Understand the facts, documents and applicable legal requirements.",
                  explanation:
                    "A notice should be based on verified facts and the correct legal context.",
                },
                {
                  question:
                    "3. Why should a notice state its demand clearly?",
                  options: [
                    "To make the notice longer",
                    "To help the recipient understand the action requested",
                    "To avoid identifying the sender",
                    "To make the legal basis unnecessary",
                  ],
                  answer:
                    "To help the recipient understand the action requested.",
                  explanation:
                    "A clear demand identifies the requested action and any relevant deadline.",
                },
                {
                  question:
                    "4. Why is proof of service important?",
                  options: [
                    "It automatically proves the sender's allegations",
                    "It replaces the notice itself",
                    "It helps establish how and when the notice was delivered",
                    "It guarantees settlement",
                  ],
                  answer:
                    "It helps establish how and when the notice was delivered.",
                  explanation:
                    "Delivery records can be important evidence of communication, although their legal effect depends on the applicable rules.",
                },
                {
                  question:
                    "5. Are all legal notices governed by one universal format?",
                  options: [
                    "Yes, every notice follows the same statutory format",
                    "No, requirements depend on the legal context and applicable rules",
                    "Yes, provided a lawyer signs it",
                    "No, legal notices never have formal requirements",
                  ],
                  answer:
                    "No, requirements depend on the legal context and applicable rules.",
                  explanation:
                    "Specific laws and agreements may prescribe particular contents, deadlines, recipients or methods of service.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6 sm:p-7"
                >
                  <h3 className="font-medium leading-7">{item.question}</h3>
                  <ol className="mt-5 space-y-3 text-sm leading-6 text-[#172b3a]/65">
                    {item.options.map((option, optionIndex) => (
                      <li key={option}>
                        <span className="mr-2 text-[#b69a65]">
                          {String.fromCharCode(65 + optionIndex)}.
                        </span>
                        {option}
                      </li>
                    ))}
                  </ol>
                  <details className="mt-6 border-t border-[#172b3a]/10 pt-4">
                    <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                      Show answer and explanation
                    </summary>
                    <div className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                      <p>
                        <strong className="text-[#172b3a]">Answer:</strong>{" "}
                        {item.answer}
                      </p>
                      <p className="mt-2">{item.explanation}</p>
                    </div>
                  </details>
                </div>
              ))}
            </div>
          </section>

          <section className="border border-[#b69a65]/30 bg-[#fbf9f4] p-7 sm:p-9">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Module summary
            </span>
            <h2 className="mt-4 font-serif text-3xl">
              What you should take away
            </h2>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-[#172b3a]/65">
              <li>
                • A legal notice is a formal communication whose purpose and
                legal effect depend on the circumstances.
              </li>
              <li>
                • Drafting begins with understanding the facts, documents and
                applicable legal requirements.
              </li>
              <li>
                • A well-structured notice identifies the parties, facts,
                legal basis and requested action.
              </li>
              <li>
                • Clear, factual and professional language reduces
                unnecessary confusion.
              </li>
              <li>
                • Delivery requirements and proof of service must be
                considered before issuing a notice.
              </li>
            </ul>
          </section>

          <div className="border-t border-[#172b3a]/10 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Content and review note
            </p>
            <p className="mt-4 text-sm leading-7 text-[#172b3a]/55">
              This is an introductory educational resource. Legal notice
              requirements vary by jurisdiction, subject matter, applicable
              statute and contractual terms. The examples are illustrative
              and are not ready-to-issue legal notices. Any actual notice
              must be checked against the relevant facts, current law,
              procedural requirements and applicable professional standards.
              Qualified legal review should be obtained where appropriate.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-5 border-t border-[#172b3a]/10 pt-8 sm:flex-row sm:items-center">
            <Link
              href="/professional-legal-drafting/legal-drafting-principles-and-language"
              className="text-sm text-[#172b3a]/60 transition hover:text-[#9b8050]"
            >
              ← Previous: Legal Drafting Principles and Language
            </Link>
            <Link
              href="/professional-legal-drafting/contracts-and-agreements"
              className="inline-flex items-center justify-center bg-[#172b3a] px-6 py-4 text-sm font-medium text-[#f6f3eb] transition hover:bg-[#294456]"
            >
              Next: Drafting Contracts and Agreements
              <span className="ml-3">→</span>
            </Link>
          </div>
        </article>
      </div>

      <footer className="border-t border-[#172b3a]/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-8 text-sm text-[#172b3a]/50 sm:flex-row lg:px-10">
          <Link
            href="/"
            className="font-serif text-lg font-semibold text-[#172b3a]"
          >
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>
          <p>Learn. Research. Write. Draft.</p>
          <p>© 2026 JurisGuide</p>
        </div>
      </footer>
    </main>
  );
}
