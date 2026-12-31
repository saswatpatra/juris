
/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";

export const metadata = {
  title: "Drafting Petitions and Applications | JurisGuide",
  description:
    "Learn how to structure legal petitions and applications, identify procedural requirements, formulate grounds and reliefs, and prepare supporting documents.",
};

const sections = [
  { id: "understanding", title: "Understanding petitions and applications" },
  { id: "purpose", title: "Purpose and importance" },
  { id: "types", title: "Common types of petitions and applications" },
  { id: "preparation", title: "Before drafting" },
  { id: "structure", title: "Structure of a petition or application" },
  { id: "contents", title: "Essential contents" },
  { id: "grounds", title: "Drafting grounds and legal arguments" },
  { id: "reliefs", title: "Framing prayers and reliefs" },
  { id: "documents", title: "Supporting documents and annexures" },
  { id: "mistakes", title: "Common drafting mistakes" },
  { id: "exercise", title: "Practical drafting exercise" },
  { id: "test", title: "Test your understanding" },
];

export default function PetitionsAndApplicationsPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="font-serif text-2xl font-semibold">
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-[#172b3a]/65 md:flex">
            <Link href="/" className="hover:text-[#b69a65]">Home</Link>
            <Link href="/academic-writing" className="hover:text-[#b69a65]">Academic Writing</Link>
            <Link href="/citation-and-referencing" className="hover:text-[#b69a65]">Citation</Link>
            <Link href="/legal-research-hub" className="hover:text-[#b69a65]">Legal Research</Link>
            <Link href="/professional-legal-drafting" className="text-[#9b8050]">Legal Drafting</Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 pt-8 lg:px-10">
        <div className="text-sm text-[#172b3a]/50">
          <Link href="/" className="hover:text-[#b69a65]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/professional-legal-drafting" className="hover:text-[#b69a65]">
            Professional Legal Drafting
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#172b3a]/80">Petitions and Applications</span>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-14 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8050]">
              <span className="h-px w-9 bg-[#b69a65]" />
              Topic 06 · Professional Legal Drafting
            </div>

            <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-[1.13] tracking-tight sm:text-6xl">
              Drafting Petitions and Applications
              <span className="text-[#b69a65]">.</span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-[#172b3a]/65">
              Petitions and applications are formal documents used to request
              action, directions or relief from a court, tribunal or other
              competent authority. Learn how to identify the correct
              procedure, organise facts, formulate grounds and frame
              appropriate reliefs.
            </p>

            <div className="mt-10 flex flex-wrap gap-8 border-y border-[#172b3a]/10 py-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Section</p>
                <p className="mt-2 text-sm font-medium">Professional Skills</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Module</p>
                <p className="mt-2 text-sm font-medium">06 of 12</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Focus</p>
                <p className="mt-2 text-sm font-medium">Procedural Documents</p>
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
                "Understand petitions and applications",
                "Identify procedural requirements",
                "Organise facts and chronology",
                "Formulate legal grounds",
                "Frame appropriate reliefs",
                "Prepare supporting documents",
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
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">01 · Introduction</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Understanding petitions and applications
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A petition is a formal written request submitted to a court,
              tribunal or other competent authority seeking a particular
              decision, direction or legal remedy. The term is used in
              different procedural contexts and does not describe one
              universal document format.
            </p>

            <p className="mt-5 leading-8 text-[#172b3a]/70">
              An application is a formal request made within an existing
              proceeding or under a particular legal or administrative
              procedure. It may ask the authority to take a specific
              procedural step, grant permission or issue an order.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#b69a65]/40 bg-[#fbf9f4] p-6">
                <h3 className="font-serif text-xl">Petition</h3>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                  A formal request for a decision, remedy or direction.
                  Its form and purpose depend on the relevant legal process.
                </p>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <h3 className="font-serif text-xl">Application</h3>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                  A request seeking a particular order, permission or
                  procedural step under an applicable rule or process.
                </p>
              </div>
            </div>

            <h3 className="mt-8 font-serif text-2xl">Understanding the parties</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              The names used for parties vary according to the proceeding.
              A matter may involve a petitioner and respondent, applicant
              and opposite party, claimant and defendant, or other
              prescribed descriptions. The correct terminology should
              be taken from the applicable procedure.
            </p>

            <div className="mt-8 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-8">
                A petition or application is not simply a statement of
                complaint. It must identify the authority being approached,
                the legal basis of the request and the relief being sought.
              </p>
            </div>
          </section>

          <section id="purpose" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">02 · Purpose</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Purpose and importance
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Petitions and applications provide a structured way to place
              a request before an authority. They help the decision-maker
              understand the relevant facts, the legal basis and the action
              requested.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  title: "Seeking a legal remedy",
                  description:
                    "A petition may ask a court or tribunal to grant relief where the applicable law provides for it.",
                },
                {
                  title: "Requesting procedural directions",
                  description:
                    "An application may seek permission, an extension, an adjournment or another procedural order where available.",
                },
                {
                  title: "Protecting legal interests",
                  description:
                    "A properly framed request helps explain the legal interest or right that is said to require protection.",
                },
                {
                  title: "Presenting relevant facts",
                  description:
                    "The document organises the material facts and supporting records for consideration by the authority.",
                },
                {
                  title: "Clarifying the requested outcome",
                  description:
                    "The prayer or relief section tells the authority precisely what order or action is being requested.",
                },
              ].map((item, index) => (
                <div key={item.title} className="flex gap-5 border-b border-[#172b3a]/10 pb-5">
                  <span className="font-serif text-2xl text-[#b69a65]">0{index + 1}</span>
                  <div>
                    <h3 className="font-serif text-xl">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="types" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">03 · Document types</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Common types of petitions and applications
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              The names and categories of procedural documents differ
              between jurisdictions, courts and statutory systems.
              The following examples illustrate common contexts rather
              than a complete or universal list.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Constitutional petitions",
                  description:
                    "Requests invoking constitutional jurisdiction or remedies, subject to the relevant constitutional and procedural requirements.",
                },
                {
                  title: "Civil applications",
                  description:
                    "Requests made in civil proceedings, such as applications for interim directions or other procedural orders.",
                },
                {
                  title: "Criminal applications",
                  description:
                    "Requests made in criminal proceedings, where permitted by the applicable criminal procedure.",
                },
                {
                  title: "Writ petitions",
                  description:
                    "Petitions invoking a court's writ jurisdiction where the legal conditions for that remedy are satisfied.",
                },
                {
                  title: "Interim applications",
                  description:
                    "Requests for temporary or interlocutory relief while a proceeding is pending.",
                },
                {
                  title: "Review or appeal-related applications",
                  description:
                    "Requests connected with review, appeal or other corrective procedures where available.",
                },
                {
                  title: "Administrative applications",
                  description:
                    "Formal requests submitted to a government department, regulator or public authority.",
                },
                {
                  title: "Execution-related applications",
                  description:
                    "Requests made in connection with the enforcement or execution of an order or decree.",
                },
              ].map((item, index) => (
                <div key={item.title} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                  <span className="text-xs font-semibold text-[#b69a65]">0{index + 1}</span>
                  <h3 className="mt-3 font-serif text-xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">{item.description}</p>
                </div>
              ))}
            </div>

            <p className="mt-7 text-sm leading-7 text-[#172b3a]/55">
              A document's title does not determine whether the authority
              has jurisdiction or whether the requested remedy is available.
              Those questions must be examined separately.
            </p>
          </section>

          <section id="preparation" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">04 · Preparation</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Before drafting a petition or application
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Procedural drafting begins with identifying the correct
              authority and procedure. A well-written document can still
              fail if it is filed before the wrong forum or does not meet
              mandatory procedural requirements.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Step 1: Identify the forum</h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Determine which court, tribunal or authority is competent
              to consider the request. Check territorial, subject-matter
              and other jurisdictional requirements where relevant.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Step 2: Identify the procedure</h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Identify the relevant statute, procedural rules, regulations,
              practice directions and prescribed forms. Check whether
              the request must be made through a petition, application
              or another prescribed document.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Step 3: Check maintainability and limitation</h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Examine whether the applicant or petitioner is entitled
              to approach the forum, whether the requested procedure
              is available and whether any limitation period or
              preliminary condition applies.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Step 4: Collect facts and records</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Names and details of relevant parties.</li>
              <li>• A chronological account of material events.</li>
              <li>• Relevant orders, notices and communications.</li>
              <li>• Agreements, records and supporting documents.</li>
              <li>• Details of earlier proceedings, if any.</li>
              <li>• Information needed to identify the requested relief.</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">Step 5: Identify the legal basis</h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Determine the legal provision, jurisdiction or procedural
              rule under which the request is being made. Verify that
              the provision applies to the facts and the chosen forum.
            </p>

            <div className="mt-8 border border-[#b69a65]/30 bg-[#fbf9f4] p-7">
              <h3 className="font-serif text-xl">Pre-drafting checklist</h3>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#172b3a]/65">
                {[
                  "The correct forum and jurisdiction are identified.",
                  "The applicable procedure and prescribed format are checked.",
                  "The applicant's or petitioner's standing is considered.",
                  "Relevant limitation periods and conditions are checked.",
                  "Material facts and chronology are organised.",
                  "The legal basis is verified.",
                  "The precise relief being requested is identified.",
                  "Supporting documents are collected.",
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
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">05 · Document structure</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Structure of a petition or application
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Although formats vary, many petitions and applications
              contain a recognisable sequence of information. The
              prescribed format and rules of the particular forum
              always take priority over a generic structure.
            </p>

            <div className="mt-8 space-y-3">
              {[
                ["01", "Forum and case heading", "Identifies the court, tribunal or authority and any relevant case details."],
                ["02", "Parties", "Identifies the petitioner or applicant and the respondents or other parties."],
                ["03", "Title of the document", "States the nature of the petition or application."],
                ["04", "Introductory statement", "Briefly explains who is making the request and under which provision or procedure."],
                ["05", "Facts of the matter", "Sets out the material facts in a clear and chronological sequence."],
                ["06", "Grounds", "Explains the legal and factual reasons supporting the request."],
                ["07", "Interim relief, if applicable", "Identifies any temporary relief sought and its supporting basis."],
                ["08", "Final prayer or relief", "States the precise order or action requested from the authority."],
                ["09", "Verification and supporting statement", "Includes verification, affidavit or other required statement where prescribed."],
                ["10", "Documents and annexures", "Lists and attaches the supporting documents in the required manner."],
                ["11", "Signature and filing details", "Includes required signatures, dates, addresses and other formal particulars."],
              ].map(([number, title, description]) => (
                <div key={number} className="flex gap-5 border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <span className="font-serif text-xl text-[#b69a65]">{number}</span>
                  <div>
                    <h3 className="font-medium">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="contents" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">06 · Essential contents</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Essential contents of a petition or application
            </h2>

            <h3 className="mt-8 font-serif text-2xl">Parties and their details</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Identify the parties using the terminology and particulars
              required by the relevant forum. Verify names, addresses
              and legal descriptions carefully.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Material facts</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Material facts are those relevant to the legal issues
              and relief sought. Present them in a logical sequence.
              Avoid unnecessary background details that do not help
              explain the request.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#b69a65]/40 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Clear factual statement</p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                  "The applicant submitted the written request to the
                  authority on 10 February 2027 and received an
                  acknowledgement bearing reference number [number]."
                </p>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#172b3a]/40">Vague statement</p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                  "The authority has repeatedly ignored everything
                  and has acted improperly for a long time."
                </p>
              </div>
            </div>

            <h3 className="mt-8 font-serif text-2xl">Chronology of events</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              A chronology helps the reader understand how the dispute
              or request developed. Dates should be checked against
              supporting records. Where a date is uncertain, do not
              present an estimate as a verified fact.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Jurisdiction and legal basis</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Explain the basis on which the forum is being approached.
              Refer to applicable legal provisions accurately and
              distinguish jurisdictional facts from the legal arguments
              supporting the requested relief.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Previous proceedings and relevant disclosures</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Disclose earlier proceedings, orders or related applications
              where required. Do not omit material facts that the applicable
              rules or duties require the applicant to disclose.
            </p>
          </section>

          <section id="grounds" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">07 · Legal reasoning</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Drafting grounds and legal arguments
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Grounds explain why the authority should grant the requested
              relief. They connect the relevant facts with the legal
              provisions, principles or procedural requirements relied on.
            </p>

            <h3 className="mt-8 font-serif text-2xl">What makes an effective ground?</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• It identifies a relevant legal or factual issue.</li>
              <li>• It explains how the issue affects the applicant.</li>
              <li>• It refers to the applicable legal basis where appropriate.</li>
              <li>• It is supported by relevant facts and records.</li>
              <li>• It connects logically to the relief requested.</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">Organise grounds separately</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Where a document contains several grounds, each should
              address a distinct issue. Clear numbering makes it easier
              to identify, discuss and respond to each ground.
            </p>

            <div className="mt-7 border border-[#172b3a]/10 bg-[#fbf9f4] p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Illustrative structure of a ground</p>
              <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                "Because the impugned decision was made without
                considering [identified relevant material], the
                applicant contends that the decision requires
                examination under [applicable legal provision or
                principle]."
              </p>
              <p className="mt-4 text-xs leading-6 text-[#172b3a]/45">
                This is a drafting illustration, not a legal conclusion.
                The actual ground must be supported by the facts and law
                applicable to the matter.
              </p>
            </div>

            <h3 className="mt-8 font-serif text-2xl">Avoid unsupported allegations</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Serious allegations should not be included merely for
              rhetorical impact. Identify the supporting facts and
              evidence, use appropriate language and ensure that the
              allegations are relevant to the proceeding.
            </p>
          </section>

          <section id="reliefs" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">08 · Relief</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Framing prayers and reliefs
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              The prayer or relief section states what the petitioner
              or applicant wants the authority to order or decide.
              It should be clear, specific and consistent with the
              legal basis of the document.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Types of relief</h3>
            <div className="mt-6 space-y-4">
              {[
                ["Final relief", "The principal order or remedy requested at the conclusion of the proceeding."],
                ["Interim relief", "Temporary protection or directions requested while the main matter is pending, where legally available."],
                ["Procedural relief", "An order concerning a procedural step, permission or direction."],
                ["Consequential relief", "Additional directions that may be necessary to give effect to the principal relief, where permitted."],
              ].map(([title, description]) => (
                <div key={title} className="border-l-2 border-[#b69a65] bg-[#fbf9f4] p-5">
                  <h3 className="font-medium">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">{description}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-8 font-serif text-2xl">Make the requested outcome precise</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Avoid vague requests such as asking the authority to
              "do the needful". Identify the specific direction,
              decision or remedy sought, to the extent the facts and
              applicable law support it.
            </p>

            <div className="mt-7 border border-[#b69a65]/30 bg-[#fbf9f4] p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Illustrative prayer</p>
              <p className="mt-4 font-serif text-xl leading-8">
                "It is respectfully requested that the competent
                authority consider the application and grant such
                relief as may be available under the applicable law."
              </p>
              <p className="mt-4 text-sm leading-7 text-[#172b3a]/55">
                A real prayer must identify the particular relief sought.
                This example is intentionally general and is not a
                ready-to-file prayer clause.
              </p>
            </div>

            <h3 className="mt-8 font-serif text-2xl">Keep relief consistent with the grounds</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              The requested relief should follow from the facts and
              grounds pleaded. A document should not seek an order
              that has no clear connection with its legal basis.
            </p>
          </section>

          <section id="documents" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">09 · Supporting records</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Supporting documents and annexures
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Supporting documents help establish or explain the facts
              stated in a petition or application. Their relevance,
              admissibility and required method of filing depend on
              the applicable procedure.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Common supporting documents</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Copies of relevant orders and judgments.</li>
              <li>• Notices, replies and correspondence.</li>
              <li>• Contracts and agreements.</li>
              <li>• Official records and certificates.</li>
              <li>• Receipts, invoices and transaction records.</li>
              <li>• Relevant reports and other documentary evidence.</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">Prepare an annexure index</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Where annexures are required, prepare a clear index
              identifying each document, its date, description and
              corresponding label or page reference.
            </p>

            <div className="mt-7 overflow-x-auto border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                Illustrative annexure index
              </p>
              <table className="w-full min-w-[420px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#172b3a]/15 text-[#172b3a]/60">
                    <th className="py-3 pr-4 font-medium">Label</th>
                    <th className="py-3 pr-4 font-medium">Document</th>
                    <th className="py-3 font-medium">Date</th>
                  </tr>
                </thead>
                <tbody className="text-[#172b3a]/70">
                  <tr className="border-b border-[#172b3a]/10">
                    <td className="py-3 pr-4">A</td>
                    <td className="py-3 pr-4">Copy of notice</td>
                    <td className="py-3">[Date]</td>
                  </tr>
                  <tr className="border-b border-[#172b3a]/10">
                    <td className="py-3 pr-4">B</td>
                    <td className="py-3 pr-4">Copy of reply</td>
                    <td className="py-3">[Date]</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">C</td>
                    <td className="py-3 pr-4">Supporting record</td>
                    <td className="py-3">[Date]</td>
                  </tr>
                </tbody>
              </table>
              <p className="mt-4 text-xs leading-6 text-[#172b3a]/45">
                Illustrative only. Follow the forum's prescribed indexing,
                pagination and document-marking requirements.
              </p>
            </div>
          </section>

          <section id="mistakes" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">10 · Common mistakes</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Common drafting mistakes
            </h2>

            <div className="mt-7 space-y-4">
              {[
                [
                  "Approaching the wrong forum",
                  "Verify jurisdiction and the correct authority before preparing the document.",
                ],
                [
                  "Using the wrong procedural format",
                  "Check the governing rules, prescribed forms and current practice directions.",
                ],
                [
                  "Including unnecessary facts",
                  "Focus on material facts that explain the dispute, legal issue and requested relief.",
                ],
                [
                  "Presenting arguments as facts",
                  "Separate factual assertions from legal submissions and conclusions.",
                ],
                [
                  "Failing to explain the legal basis",
                  "Identify and verify the applicable statutory or procedural foundation.",
                ],
                [
                  "Drafting vague grounds",
                  "State the particular legal or factual issue and explain its relevance.",
                ],
                [
                  "Seeking unclear relief",
                  "Frame the prayer in precise terms that correspond to the grounds.",
                ],
                [
                  "Incorrectly identifying annexures",
                  "Check every document reference against the actual attached record.",
                ],
                [
                  "Ignoring earlier proceedings",
                  "Disclose relevant previous proceedings and orders where required.",
                ],
              ].map(([mistake, correction]) => (
                <div key={mistake} className="border border-[#172b3a]/10 p-6">
                  <h3 className="font-medium">{mistake}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                    <span className="font-medium text-[#9b8050]">Better approach:</span>{" "}
                    {correction}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="exercise" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">11 · Practical application</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Practical petition drafting exercise
            </h2>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#fbf9f4] p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Scenario</span>
              <h3 className="mt-4 font-serif text-2xl">
                An application for additional time
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A civil proceeding is pending before a competent court.
                One party has been directed to submit a particular document
                by a specified date. The party states that an unavoidable
                delay in obtaining an official record has affected their
                ability to comply within the original period.
              </p>

              <h4 className="mt-7 font-medium">Available information</h4>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
                <li>• A proceeding is already pending.</li>
                <li>• The court has issued a direction concerning a document.</li>
                <li>• A deadline has been specified.</li>
                <li>• An official record has not yet been obtained.</li>
                <li>• Correspondence relating to the delay is available.</li>
              </ul>

              <h4 className="mt-8 font-medium">Your task</h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>Identify the court and existing proceeding details.</li>
                <li>Check which procedural rule permits an extension request, if available.</li>
                <li>Prepare a chronological account of relevant events.</li>
                <li>Explain the reason for the delay using supported facts.</li>
                <li>Identify relevant correspondence or supporting records.</li>
                <li>Frame a specific request for additional time.</li>
              </ol>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal a suggested drafting outline
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    <strong className="text-[#172b3a]">Heading:</strong>{" "}
                    Identify the court, proceeding number and parties
                    according to the existing case record.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Introduction:</strong>{" "}
                    Identify the applicant and the procedural direction
                    for which additional time is requested.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Facts:</strong>{" "}
                    Explain the original deadline, the steps taken to
                    obtain the official record and the reason for delay.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Grounds:</strong>{" "}
                    Explain the factual and procedural basis supporting
                    the request, without making unsupported allegations.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Prayer:</strong>{" "}
                    Request a specific extension or direction that the
                    court is legally empowered to grant.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Supporting material:</strong>{" "}
                    Identify relevant correspondence and records, and
                    provide any affidavit or verification required.
                  </p>
                  <p>
                    This is an educational outline, not a ready-to-file
                    application. The correct procedural provision,
                    deadline and available relief must be independently
                    verified.
                  </p>
                </div>
              </details>
            </div>
          </section>

          <section id="test" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">12 · Knowledge check</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Test your understanding
            </h2>

            <p className="mt-5 leading-8 text-[#172b3a]/65">
              Review each question and reveal the answer with its explanation.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  question: "1. What is the main purpose of a petition or application?",
                  options: [
                    "To narrate every event in a person's life",
                    "To make a formal request to a competent authority",
                    "To replace all supporting evidence",
                    "To guarantee a favourable decision",
                  ],
                  answer: "To make a formal request to a competent authority.",
                  explanation:
                    "A petition or application asks an authority to consider a matter and grant a particular order, direction or remedy where legally available.",
                },
                {
                  question: "2. What should be checked before drafting a procedural document?",
                  options: [
                    "Only the document's font",
                    "Only the applicant's preferred wording",
                    "The forum, jurisdiction and applicable procedure",
                    "Only the number of pages",
                  ],
                  answer: "The forum, jurisdiction and applicable procedure.",
                  explanation:
                    "The correct authority and procedural requirements determine how a petition or application should be prepared and submitted.",
                },
                {
                  question: "3. What are grounds in a petition?",
                  options: [
                    "A list of annexures",
                    "Reasons supporting the requested relief",
                    "The names of all witnesses",
                    "The filing fee",
                  ],
                  answer: "Reasons supporting the requested relief.",
                  explanation:
                    "Grounds connect relevant facts with the legal or procedural reasons for granting the requested relief.",
                },
                {
                  question: "4. What is the purpose of the prayer section?",
                  options: [
                    "To repeat the entire factual history",
                    "To identify the relief or order requested",
                    "To list every legal textbook consulted",
                    "To provide the address of the drafter",
                  ],
                  answer: "To identify the relief or order requested.",
                  explanation:
                    "The prayer tells the authority what specific outcome the applicant or petitioner is seeking.",
                },
                {
                  question: "5. How should annexures be handled?",
                  options: [
                    "Attach documents without identifying them",
                    "Use inconsistent labels",
                    "Identify and organise them according to applicable requirements",
                    "Include every document available",
                  ],
                  answer: "Identify and organise them according to applicable requirements.",
                  explanation:
                    "Relevant documents should be clearly identified, accurately referenced and prepared in accordance with the forum's rules.",
                },
              ].map((item, index) => (
                <div key={index} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6 sm:p-7">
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
            <h2 className="mt-4 font-serif text-3xl">What you should take away</h2>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-[#172b3a]/65">
              <li>• Petitions and applications are formal requests made under a particular legal or administrative procedure.</li>
              <li>• The correct forum, jurisdiction and procedural requirements must be checked before drafting.</li>
              <li>• Material facts should be accurate, relevant and logically organised.</li>
              <li>• Grounds explain the reasons supporting the requested relief.</li>
              <li>• The prayer should clearly identify the order or action being requested.</li>
              <li>• Supporting documents must be properly identified and organised.</li>
            </ul>
          </section>

          <div className="border-t border-[#172b3a]/10 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Content and review note
            </p>
            <p className="mt-4 text-sm leading-7 text-[#172b3a]/55">
              This is an introductory educational resource, not legal
              advice or a ready-to-file petition. Procedural requirements,
              jurisdiction, limitation periods, prescribed formats,
              filing rules and available remedies vary by court,
              tribunal, authority and jurisdiction. Examples are
              illustrative. Actual documents must be checked against
              current legislation, procedural rules, practice directions
              and prescribed forms. Qualified legal review should be
              obtained where appropriate.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-5 border-t border-[#172b3a]/10 pt-8 sm:flex-row sm:items-center">
            <Link
              href="/professional-legal-drafting/affidavits-and-declarations"
              className="text-sm text-[#172b3a]/60 transition hover:text-[#9b8050]"
            >
              ← Previous: Affidavits and Declarations
            </Link>
            <Link
              href="/professional-legal-drafting/written-statements-and-replies"
              className="inline-flex items-center justify-center bg-[#172b3a] px-6 py-4 text-sm font-medium text-[#f6f3eb] transition hover:bg-[#294456]"
            >
              Next: Written Statements and Replies
              <span className="ml-3">→</span>
            </Link>
          </div>
        </article>
      </div>

      <footer className="border-t border-[#172b3a]/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-8 text-sm text-[#172b3a]/50 sm:flex-row lg:px-10">
          <Link href="/" className="font-serif text-lg font-semibold text-[#172b3a]">
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>
          <p>Learn. Research. Write. Draft.</p>
          <p>© 2026 JurisGuide</p>
        </div>
      </footer>
    </main>
  );
}
