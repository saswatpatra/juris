
/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";

export const metadata = {
  title: "Practical Legal Drafting Exercises | JurisGuide",
  description:
    "Practise professional legal drafting through realistic exercises involving legal notices, contracts, affidavits, petitions, written statements, memoranda and policy documents.",
};

const sections = [
  { id: "approach", title: "How to approach drafting exercises" },
  { id: "notices", title: "Exercise 1: Legal notice" },
  { id: "contracts", title: "Exercise 2: Contract drafting" },
  { id: "affidavits", title: "Exercise 3: Affidavit" },
  { id: "petitions", title: "Exercise 4: Petition or application" },
  { id: "replies", title: "Exercise 5: Written statement and reply" },
  { id: "memoranda", title: "Exercise 6: Legal memorandum" },
  { id: "opinions", title: "Exercise 7: Legal opinion" },
  { id: "policy", title: "Exercise 8: Policy drafting" },
  { id: "review", title: "Exercise 9: Document review" },
  { id: "assessment", title: "Self-assessment framework" },
  { id: "test", title: "Test your understanding" },
];

export default function PracticalLegalDraftingExercisesPage() {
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
          <span className="text-[#172b3a]/80">Practical Legal Drafting Exercises</span>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-14 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8050]">
              <span className="h-px w-9 bg-[#b69a65]" />
              Topic 11 · Professional Legal Drafting
            </div>

            <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-[1.13] tracking-tight sm:text-6xl">
              Practical Legal Drafting Exercises
              <span className="text-[#b69a65]">.</span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-[#172b3a]/65">
              Legal drafting improves through practice. Work through
              realistic scenarios involving different legal documents,
              identify the information each document requires and
              develop structured drafts using clear and precise language.
              These exercises focus on practical application rather
              than memorising document formats.
            </p>

            <div className="mt-10 flex flex-wrap gap-8 border-y border-[#172b3a]/10 py-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Section</p>
                <p className="mt-2 text-sm font-medium">Professional Skills</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Module</p>
                <p className="mt-2 text-sm font-medium">11 of 12</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Focus</p>
                <p className="mt-2 text-sm font-medium">Practical Application</p>
              </div>
            </div>
          </div>

          <aside className="h-fit border border-[#b69a65]/30 bg-[#fbf9f4] p-7">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Practice areas
            </span>
            <h2 className="mt-4 font-serif text-2xl">What you will practise</h2>
            <ul className="mt-6 space-y-4 text-sm leading-6 text-[#172b3a]/65">
              {[
                "Legal notices",
                "Contracts and agreements",
                "Affidavits",
                "Petitions and applications",
                "Written statements and replies",
                "Legal memoranda and opinions",
                "Policy documents",
                "Document review",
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
          <section id="approach" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">01 · Preparation</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              How to approach drafting exercises
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A drafting exercise tests more than your ability to
              reproduce a document format. It tests whether you can
              understand the instructions, identify relevant facts,
              recognise the legal issues and prepare a document
              that serves its intended purpose.
            </p>

            <h3 className="mt-8 font-serif text-2xl">A practical drafting process</h3>

            <div className="mt-7 space-y-3">
              {[
                ["Understand the instructions", "Identify what document is required, who will read it and what it must achieve."],
                ["Organise the facts", "Separate established facts, disputed facts, assumptions and missing information."],
                ["Identify legal issues", "Determine the relevant legal questions and research the applicable law."],
                ["Plan the structure", "Prepare headings and arrange the information in a logical sequence."],
                ["Prepare the draft", "Use clear, precise and appropriate language for the document."],
                ["Review and revise", "Check legal accuracy, completeness, consistency and presentation."],
              ].map(([title, description], index) => (
                <div key={title} className="flex gap-5 border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#172b3a] text-sm text-[#f6f3eb]">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-medium">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-8">
                Draft the document that the facts and instructions
                require, not simply the document format that you
                find easiest to reproduce.
              </p>
            </div>

            <h3 className="mt-8 font-serif text-2xl">Important practice rules</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Do not invent facts to fill gaps in a scenario.</li>
              <li>• Identify information that requires confirmation.</li>
              <li>• Do not assume every dispute requires the same legal procedure.</li>
              <li>• Verify applicable law and procedural requirements.</li>
              <li>• Clearly distinguish illustrative drafting from an actual legal document.</li>
            </ul>
          </section>

          <section id="notices" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">02 · Exercise 01</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Drafting a legal notice
            </h2>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#fbf9f4] p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Scenario</span>
              <h3 className="mt-4 font-serif text-2xl">Unpaid payment for supplied goods</h3>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A supplier based in Cuttack supplied office furniture
                worth ₹85,000 to a business under an agreed payment
                arrangement. The goods were delivered and acknowledged.
                The buyer has not paid the outstanding amount despite
                several communications.
              </p>

              <h4 className="mt-7 font-medium">Available information</h4>
              <ul className="mt-4 space-y-2 text-sm leading-7 text-[#172b3a]/65">
                <li>• Supplier: Eastern Office Solutions.</li>
                <li>• Buyer: Sunrise Business Services.</li>
                <li>• Invoice amount: ₹85,000.</li>
                <li>• Delivery acknowledgement is available.</li>
                <li>• Written payment reminders have been sent.</li>
                <li>• No payment has been received as of the drafting date.</li>
              </ul>

              <h4 className="mt-7 font-medium">Your task</h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>Identify the parties and their relationship.</li>
                <li>Prepare a factual chronology of the transaction.</li>
                <li>Identify the documents needed to support the claim.</li>
                <li>Identify the legal and contractual issues requiring verification.</li>
                <li>Prepare a structured draft legal notice.</li>
                <li>State the relief or response sought from the recipient.</li>
              </ol>

              <h4 className="mt-7 font-medium">Suggested document structure</h4>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  "Sender and recipient details",
                  "Subject of the notice",
                  "Background of the transaction",
                  "Delivery and payment details",
                  "Outstanding amount",
                  "Relevant contractual terms",
                  "Demand and requested response",
                  "Signature and authorisation",
                ].map((item, index) => (
                  <div key={item} className="flex gap-3 border border-[#172b3a]/10 p-3 text-sm text-[#172b3a]/65">
                    <span className="text-[#b69a65]">0{index + 1}</span>
                    {item}
                  </div>
                ))}
              </div>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal drafting guidance
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    <strong className="text-[#172b3a]">Opening:</strong>{" "}
                    Identify the sender, recipient and purpose of the
                    communication.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Facts:</strong>{" "}
                    Describe the supply arrangement, delivery,
                    acknowledgement and outstanding payment in
                    chronological order.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Legal basis:</strong>{" "}
                    Identify the relevant agreement, payment terms
                    and applicable legal provisions after verification.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Demand:</strong>{" "}
                    State the amount claimed and the response or
                    payment sought. Any deadline should be based on
                    applicable law, contract or reasonable instructions,
                    not an assumed universal notice period.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Evidence:</strong>{" "}
                    Verify the invoice, delivery acknowledgement,
                    communications and payment records.
                  </p>
                  <p>
                    Do not invent addresses, dates, contractual clauses,
                    statutory grounds or a legal deadline.
                  </p>
                </div>
              </details>
            </div>
          </section>

          <section id="contracts" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">03 · Exercise 02</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Drafting a service agreement
            </h2>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#fbf9f4] p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Scenario</span>
              <h3 className="mt-4 font-serif text-2xl">Website development agreement</h3>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A small business engages an independent developer
                to build a website for ₹60,000. The parties have
                agreed on an initial payment, a delivery milestone
                and a final payment after the website is reviewed.
              </p>

              <h4 className="mt-7 font-medium">Your task</h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>Identify the parties and define relevant terms.</li>
                <li>Draft the scope of services and deliverables.</li>
                <li>Prepare a payment clause with clearly stated milestones.</li>
                <li>Address the project timeline and delay management.</li>
                <li>Draft provisions for review, revisions and acceptance.</li>
                <li>Consider confidentiality and ownership of deliverables.</li>
                <li>Address termination and dispute resolution.</li>
              </ol>

              <h4 className="mt-7 font-medium">Possible clause headings</h4>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "Parties",
                  "Definitions",
                  "Scope of work",
                  "Deliverables",
                  "Fees and payment",
                  "Timeline",
                  "Revisions",
                  "Confidentiality",
                  "Intellectual property",
                  "Termination",
                  "Dispute resolution",
                ].map((item) => (
                  <span key={item} className="border border-[#172b3a]/15 px-3 py-2 text-xs text-[#172b3a]/65">
                    {item}
                  </span>
                ))}
              </div>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal drafting guidance
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    A useful agreement should identify exactly what
                    the developer must deliver. "Build a website"
                    is not a sufficiently detailed scope by itself.
                  </p>
                  <p>
                    The parties should specify the initial payment,
                    milestone payment, final payment, due dates
                    and the circumstances in which payment becomes due.
                  </p>
                  <p>
                    Address the number of revisions, approval process,
                    project delays, responsibilities for content and
                    access credentials, intellectual property rights
                    and post-delivery support.
                  </p>
                  <p>
                    Contractual provisions must reflect the actual
                    agreement and be checked against applicable
                    contract, stamp, registration and other legal
                    requirements where relevant.
                  </p>
                </div>
              </details>
            </div>
          </section>

          <section id="affidavits" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">04 · Exercise 03</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Preparing an affidavit
            </h2>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#fbf9f4] p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Scenario</span>
              <h3 className="mt-4 font-serif text-2xl">Statement of factual events</h3>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A person is required to submit a sworn statement
                concerning a transaction. The person personally
                attended a meeting, signed a written agreement
                and later received correspondence about the matter.
              </p>

              <h4 className="mt-7 font-medium">Your task</h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>Identify the person making the affidavit.</li>
                <li>Prepare a chronological statement of relevant events.</li>
                <li>Separate facts personally known from information received from others.</li>
                <li>Identify documents that may be attached as exhibits.</li>
                <li>Prepare an appropriate verification paragraph.</li>
                <li>Identify the applicable oath or attestation requirements.</li>
              </ol>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal drafting guidance
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    Use numbered paragraphs and deal with one
                    relevant factual point at a time.
                  </p>
                  <p>
                    Distinguish between facts based on personal
                    knowledge and statements based on information
                    received or records examined. Identify the
                    source of information where appropriate.
                  </p>
                  <p>
                    Refer to supporting documents clearly and
                    ensure that exhibits are properly identified.
                  </p>
                  <p>
                    Verification, oath, affirmation, attestation
                    and exhibit requirements depend on the
                    applicable law, forum and purpose of the affidavit.
                  </p>
                </div>
              </details>
            </div>
          </section>

          <section id="petitions" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">05 · Exercise 04</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Drafting a petition or application
            </h2>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#fbf9f4] p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Scenario</span>
              <h3 className="mt-4 font-serif text-2xl">Application for correction of an official record</h3>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                An individual discovers that their name has been
                incorrectly recorded in an official institutional
                record. The individual has supporting identity
                documents and has previously submitted a written
                correction request, but the issue remains unresolved.
              </p>

              <h4 className="mt-7 font-medium">Your task</h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>Identify the appropriate authority or forum.</li>
                <li>Set out the relevant facts chronologically.</li>
                <li>Explain the discrepancy and supporting evidence.</li>
                <li>Identify the applicable correction procedure.</li>
                <li>Prepare appropriate grounds for the request.</li>
                <li>Draft a clear prayer or request for relief.</li>
                <li>Identify supporting documents and annexures.</li>
              </ol>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal drafting guidance
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    Start by identifying the correct authority
                    and the procedure available for correcting
                    the record. Do not assume that every correction
                    requires a court petition.
                  </p>
                  <p>
                    Explain the incorrect entry, the correct
                    information, the supporting records and
                    any previous request made.
                  </p>
                  <p>
                    The prayer should state the specific action
                    requested from the authority. Include only
                    relevant documents and follow the applicable
                    filing and verification requirements.
                  </p>
                </div>
              </details>
            </div>
          </section>

          <section id="replies" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">06 · Exercise 05</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Drafting a written statement and reply
            </h2>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#fbf9f4] p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Scenario</span>
              <h3 className="mt-4 font-serif text-2xl">Dispute concerning incomplete services</h3>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A business has received a claim alleging that it
                failed to complete a service contract worth ₹50,000.
                The business states that it received ₹30,000,
                completed part of the agreed work and requested
                additional information from the claimant before
                proceeding further.
              </p>

              <h4 className="mt-7 font-medium">Your task</h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>Identify the allegations made by the claimant.</li>
                <li>Separate admitted facts from disputed allegations.</li>
                <li>Identify the relevant agreement and communications.</li>
                <li>Examine the payment and work-completion records.</li>
                <li>Identify possible legal and contractual defences.</li>
                <li>Prepare a structured response to the allegations.</li>
                <li>Identify the documents required to support the response.</li>
              </ol>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal drafting guidance
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    Respond to each material allegation separately.
                    Clearly distinguish admissions, denials and
                    matters that require further information.
                  </p>
                  <p>
                    Examine the contract, payment records, work
                    completed, instructions received and
                    communications between the parties.
                  </p>
                  <p>
                    Do not deny facts that are supported by the
                    available records. Do not invent defences
                    or assume that partial performance automatically
                    resolves the dispute.
                  </p>
                  <p>
                    The appropriate pleading or response depends
                    on the forum, applicable procedural law and
                    the actual claims made.
                  </p>
                </div>
              </details>
            </div>
          </section>

          <section id="memoranda" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">07 · Exercise 06</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Preparing a legal memorandum
            </h2>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#fbf9f4] p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Scenario</span>
              <h3 className="mt-4 font-serif text-2xl">Researching a contractual payment dispute</h3>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A supervising lawyer asks you to prepare a legal
                memorandum concerning a client who supplied goods
                under a written agreement but has not received
                the agreed payment.
              </p>

              <h4 className="mt-7 font-medium">Your task</h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>Prepare a concise statement of relevant facts.</li>
                <li>Identify the legal issues requiring research.</li>
                <li>Identify relevant contractual provisions.</li>
                <li>Research applicable legislation and judicial authorities.</li>
                <li>Analyse the facts against the relevant legal principles.</li>
                <li>Present a reasoned conclusion.</li>
              </ol>

              <h4 className="mt-7 font-medium">Suggested memorandum structure</h4>
              <div className="mt-4 space-y-3">
                {[
                  ["To / From / Date / Subject", "Identify the recipient, author, date and issue."],
                  ["Question presented", "State the legal question clearly."],
                  ["Brief answer", "Summarise the preliminary conclusion."],
                  ["Relevant facts", "Present the material facts without unnecessary detail."],
                  ["Applicable law", "Identify relevant legal authorities."],
                  ["Analysis", "Apply the legal rules to the facts."],
                  ["Conclusion", "Provide the reasoned outcome and any qualifications."],
                ].map(([title, description]) => (
                  <div key={title} className="border border-[#172b3a]/10 p-4">
                    <h3 className="text-sm font-medium">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">{description}</p>
                  </div>
                ))}
              </div>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal analytical guidance
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    Use a structured analytical method such as
                    IRAC: Issue, Rule, Application and Conclusion.
                    It is a useful framework, not a compulsory
                    format for every memorandum.
                  </p>
                  <p>
                    The analysis should explain how the relevant
                    legal rules apply to the facts. Do not simply
                    list statutory provisions and case names.
                  </p>
                  <p>
                    Identify missing facts, evidentiary limitations
                    and areas of legal uncertainty. The conclusion
                    should not promise a guaranteed outcome.
                  </p>
                </div>
              </details>
            </div>
          </section>

          <section id="opinions" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">08 · Exercise 07</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Drafting a legal opinion
            </h2>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#fbf9f4] p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Scenario</span>
              <h3 className="mt-4 font-serif text-2xl">Advising on a proposed business arrangement</h3>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A client plans to enter into a business arrangement
                with another company. The proposed agreement contains
                payment obligations, confidentiality provisions,
                service commitments and a termination clause.
                The client seeks an assessment of the principal
                legal and contractual risks before signing.
              </p>

              <h4 className="mt-7 font-medium">Your task</h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>Identify the scope of the instructions.</li>
                <li>List the relevant legal and commercial issues.</li>
                <li>Examine the payment and performance obligations.</li>
                <li>Review confidentiality and termination provisions.</li>
                <li>Identify ambiguous or one-sided terms.</li>
                <li>Research the applicable legal framework.</li>
                <li>Prepare a reasoned opinion with recommendations and qualifications.</li>
              </ol>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal drafting guidance
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    Begin by defining the scope of the opinion
                    and identifying the documents and assumptions
                    on which the analysis relies.
                  </p>
                  <p>
                    Analyse each material clause, explain its
                    legal or commercial significance and identify
                    uncertainties or potential exposure.
                  </p>
                  <p>
                    Present practical recommendations, such as
                    clarifying payment milestones, defining
                    deliverables or revising an ambiguous
                    termination provision.
                  </p>
                  <p>
                    Distinguish established legal requirements
                    from commercial recommendations. State
                    material limitations and assumptions.
                  </p>
                </div>
              </details>
            </div>
          </section>

          <section id="policy" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">09 · Exercise 08</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Drafting a policy proposal
            </h2>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#fbf9f4] p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Scenario</span>
              <h3 className="mt-4 font-serif text-2xl">Improving access to legal aid information</h3>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A public institution has identified that many
                people do not know where to obtain information
                about available legal aid services. Information
                is spread across several offices and online
                resources, making access difficult for some groups.
              </p>

              <h4 className="mt-7 font-medium">Your task</h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>Define the access-to-information problem.</li>
                <li>Identify the people and institutions affected.</li>
                <li>Set clear policy objectives.</li>
                <li>Consider online, offline and institutional solutions.</li>
                <li>Assess costs, accessibility and implementation.</li>
                <li>Prepare a structured policy proposal.</li>
                <li>Explain whether legislative change appears necessary and why.</li>
              </ol>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal drafting guidance
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    Define the problem using available evidence
                    and avoid assuming that every information
                    gap requires new legislation.
                  </p>
                  <p>
                    Consider a central information portal,
                    standardised public guidance, help desks,
                    referral arrangements and accessible
                    communication channels.
                  </p>
                  <p>
                    Evaluate the resources, institutional
                    responsibilities and accessibility
                    requirements of each option.
                  </p>
                  <p>
                    Recommend a proportionate approach and
                    explain how the institution could measure
                    improvements in public access.
                  </p>
                </div>
              </details>
            </div>
          </section>

          <section id="review" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">10 · Exercise 09</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Reviewing a legal document
            </h2>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#fbf9f4] p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Scenario</span>
              <h3 className="mt-4 font-serif text-2xl">Identify errors in a draft agreement</h3>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                You have been asked to review the following
                draft clauses before an agreement is finalised.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  ["Clause 1", "The supplier shall deliver the products whenever convenient."],
                  ["Clause 2", "The buyer shall pay ₹25,000. The total contract price is ₹30,000."],
                  ["Clause 3", "The customer shall provide the specifications. The Client shall approve the specifications."],
                  ["Clause 4", "The agreement may be terminated in accordance with the relevant clause."],
                ].map(([title, content]) => (
                  <div key={title} className="border border-[#172b3a]/10 bg-[#f6f3eb] p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#172b3a]/40">{title}</p>
                    <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">"{content}"</p>
                  </div>
                ))}
              </div>

              <h4 className="mt-7 font-medium">Your task</h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>Identify ambiguity in the delivery obligation.</li>
                <li>Identify the inconsistent contract amounts.</li>
                <li>Identify inconsistent defined terminology.</li>
                <li>Check whether the termination cross-reference is meaningful and accurate.</li>
                <li>Prepare a short review note with suggested corrections.</li>
              </ol>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal review findings
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    <strong className="text-[#172b3a]">Clause 1:</strong>{" "}
                    "Whenever convenient" does not establish an
                    objective delivery obligation. The parties
                    should specify the delivery date or schedule.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Clause 2:</strong>{" "}
                    The payment amount and total contract price
                    conflict. Confirm the agreed commercial terms.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Clause 3:</strong>{" "}
                    "Customer" and "Client" appear inconsistent.
                    Use the defined party name consistently.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Clause 4:</strong>{" "}
                    The termination reference should identify
                    the correct provision. If no relevant
                    provision exists, one must be drafted
                    according to the parties' instructions.
                  </p>
                </div>
              </details>
            </div>
          </section>

          <section id="assessment" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">11 · Evaluation</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Self-assessment framework
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              After completing an exercise, assess your draft
              against a consistent set of criteria. The purpose
              is to identify what needs improvement rather than
              simply deciding whether the document looks complete.
            </p>

            <div className="mt-8 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#172b3a]/20">
                    <th className="py-4 pr-4 font-semibold">Assessment area</th>
                    <th className="py-4 px-3 font-semibold">What to check</th>
                    <th className="py-4 pl-3 font-semibold">Weight</th>
                  </tr>
                </thead>
                <tbody className="text-[#172b3a]/65">
                  {[
                    ["Purpose and instructions", "Does the document address the required task?", "10%"],
                    ["Facts and completeness", "Are relevant facts included and verified?", "15%"],
                    ["Legal accuracy", "Are legal issues and authorities correctly addressed?", "20%"],
                    ["Structure and organisation", "Is the document logically arranged?", "15%"],
                    ["Clarity and language", "Is the drafting precise and understandable?", "15%"],
                    ["Consistency and references", "Are terms, citations and references accurate?", "15%"],
                    ["Presentation and review", "Is the final document professionally presented?", "10%"],
                  ].map(([area, check, weight]) => (
                    <tr key={area} className="border-b border-[#172b3a]/10">
                      <td className="py-4 pr-4 font-medium text-[#172b3a]">{area}</td>
                      <td className="px-3 py-4 leading-6">{check}</td>
                      <td className="py-4 pl-3 font-medium">{weight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-5 text-xs leading-6 text-[#172b3a]/50">
              This is an illustrative self-assessment framework,
              not an official examination or professional
              accreditation rubric. The weight assigned to
              each criterion may be adapted to the exercise.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Questions to ask after every draft</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Did I understand the instructions correctly?</li>
              <li>• Have I included all relevant facts without inventing information?</li>
              <li>• Have I identified the legal issues that matter?</li>
              <li>• Does the structure suit the document's purpose?</li>
              <li>• Can the intended reader understand the document?</li>
              <li>• Are the legal references and factual statements verified?</li>
              <li>• What would I change if I reviewed this document again?</li>
            </ul>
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
                  question: "1. What should a drafter do before preparing a legal document?",
                  options: [
                    "Start writing without reading the instructions",
                    "Understand the purpose, facts and document requirements",
                    "Copy an unrelated document",
                    "Assume all missing facts",
                  ],
                  answer: "Understand the purpose, facts and document requirements.",
                  explanation:
                    "Understanding the instructions and available facts provides the foundation for a relevant and accurate draft.",
                },
                {
                  question: "2. What is an important feature of a legal notice?",
                  options: [
                    "It should contain emotional accusations",
                    "It should present relevant facts and clearly state the demand or requested response",
                    "It must always follow one universal format",
                    "It should avoid identifying the parties",
                  ],
                  answer: "It should present relevant facts and clearly state the demand or requested response.",
                  explanation:
                    "A notice should communicate the relevant circumstances and the action sought, subject to applicable requirements.",
                },
                {
                  question: "3. What should be checked when drafting a contract?",
                  options: [
                    "Only the title",
                    "Only the signature page",
                    "Obligations, payment, performance, risks and relevant legal requirements",
                    "Only the number of pages",
                  ],
                  answer: "Obligations, payment, performance, risks and relevant legal requirements.",
                  explanation:
                    "A contract must accurately express the parties' agreement and address its material terms.",
                },
                {
                  question: "4. Why should a drafter distinguish personal knowledge from information received in an affidavit?",
                  options: [
                    "To make the affidavit longer",
                    "To identify the basis of factual statements",
                    "To avoid identifying supporting documents",
                    "To remove the need for verification",
                  ],
                  answer: "To identify the basis of factual statements.",
                  explanation:
                    "The distinction helps communicate how the person knows the facts being stated.",
                },
                {
                  question: "5. What is the purpose of self-assessment?",
                  options: [
                    "To guarantee professional approval",
                    "To identify strengths, weaknesses and areas for improvement",
                    "To avoid reviewing the draft",
                    "To replace legal verification",
                  ],
                  answer: "To identify strengths, weaknesses and areas for improvement.",
                  explanation:
                    "Structured assessment helps develop better drafting habits through repeated practice and revision.",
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
              <li>• Practical drafting begins with understanding instructions, facts and purpose.</li>
              <li>• Different legal documents require different structures and approaches.</li>
              <li>• Facts, legal authorities and procedural requirements must be verified.</li>
              <li>• A clear draft should distinguish established information from assumptions and missing details.</li>
              <li>• Review and revision are essential parts of the drafting process.</li>
              <li>• Repeated practice and structured self-assessment help improve drafting skills.</li>
            </ul>
          </section>

          <div className="border-t border-[#172b3a]/10 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Content and review note
            </p>
            <p className="mt-4 text-sm leading-7 text-[#172b3a]/55">
              All scenarios in this module are fictional and
              designed for educational practice. They are not
              actual client matters, legal advice or ready-to-file
              documents. Actual legal documents must be prepared
              using verified facts, current law, applicable
              jurisdictional and procedural requirements and
              appropriate professional review. No facts, addresses,
              statutory provisions or legal deadlines should be
              invented to complete an exercise.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-5 border-t border-[#172b3a]/10 pt-8 sm:flex-row sm:items-center">
            <Link
              href="/professional-legal-drafting/reviewing-and-editing-legal-documents"
              className="text-sm text-[#172b3a]/60 transition hover:text-[#9b8050]"
            >
              ← Previous: Reviewing and Editing Legal Documents
            </Link>
            <Link
              href="/professional-legal-drafting/legal-drafting-ethics-and-responsibility"
              className="inline-flex items-center justify-center bg-[#172b3a] px-6 py-4 text-sm font-medium text-[#f6f3eb] transition hover:bg-[#294456]"
            >
              Next: Legal Drafting Ethics and Responsibility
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
