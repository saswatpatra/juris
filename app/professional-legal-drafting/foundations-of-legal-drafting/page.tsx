
import Link from "next/link";

export const metadata = {
  title: "Foundations of Professional Legal Drafting | JurisGuide",
  description:
    "Understand the purpose, nature, structure and essential characteristics of professional legal drafting.",
};

const sections = [
  { id: "meaning", title: "What is professional legal drafting?" },
  { id: "purpose", title: "Purpose and importance of legal drafting" },
  { id: "documents", title: "Types of legal documents" },
  { id: "characteristics", title: "Characteristics of effective legal drafting" },
  { id: "process", title: "The legal drafting process" },
  { id: "audience", title: "Understanding the reader and purpose" },
  { id: "structure", title: "Structure and organisation of legal documents" },
  { id: "law-and-facts", title: "Working with facts and legal authorities" },
  { id: "mistakes", title: "Common drafting mistakes" },
  { id: "exercise", title: "Practical exercise" },
  { id: "test", title: "Test your understanding" },
];

const documentTypes = [
  {
    title: "Transactional documents",
    description:
      "Documents that record or regulate legal relationships and transactions.",
    examples: "Contracts, agreements, deeds and memoranda of understanding.",
  },
  {
    title: "Litigation documents",
    description:
      "Documents prepared in connection with legal proceedings and disputes.",
    examples: "Petitions, applications, written statements and replies.",
  },
  {
    title: "Advisory documents",
    description:
      "Documents that communicate legal analysis, advice or professional assessments.",
    examples: "Legal opinions, research memoranda and advisory notes.",
  },
  {
    title: "Formal declarations",
    description:
      "Documents that formally record statements, confirmations or declarations.",
    examples: "Affidavits, declarations and statutory statements.",
  },
  {
    title: "Notices and correspondence",
    description:
      "Documents used to communicate legal positions, demands or relevant information.",
    examples: "Legal notices, demand letters and formal replies.",
  },
  {
    title: "Legislative and policy documents",
    description:
      "Documents used in developing, explaining or communicating legal and policy measures.",
    examples: "Bills, draft regulations, policy briefs and explanatory notes.",
  },
];

const characteristics = [
  {
    title: "Clarity",
    description:
      "The intended meaning should be understandable without unnecessary effort.",
  },
  {
    title: "Precision",
    description:
      "Words and expressions should communicate the exact intended legal meaning.",
  },
  {
    title: "Accuracy",
    description:
      "Facts, dates, names, legal provisions and references must be correct.",
  },
  {
    title: "Consistency",
    description:
      "Terminology, formatting, defined expressions and document references should remain consistent.",
  },
  {
    title: "Completeness",
    description:
      "The document should address the matters necessary for its intended purpose.",
  },
  {
    title: "Appropriate structure",
    description:
      "Information should appear in a logical order that supports the document's function.",
  },
];

export default function FoundationsOfLegalDraftingPage() {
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
            <Link
              href="/academic-writing"
              className="hover:text-[#b69a65]"
            >
              Academic Writing
            </Link>
            <Link
              href="/citation-and-referencing"
              className="hover:text-[#b69a65]"
            >
              Citation
            </Link>
            <Link
              href="/legal-research-hub"
              className="hover:text-[#b69a65]"
            >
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
          <span className="text-[#172b3a]/80">Foundations</span>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-14 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8050]">
              <span className="h-px w-9 bg-[#b69a65]" />
              Topic 01 · Professional Legal Drafting
            </div>

            <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-[1.13] tracking-tight sm:text-6xl">
              Foundations of Professional Legal Drafting
              <span className="text-[#b69a65]">.</span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-[#172b3a]/65">
              Legal drafting is the process of preparing documents that
              communicate legal rights, obligations, arguments, decisions
              and intentions. This module introduces the principles behind
              effective legal documents and the process of preparing them
              responsibly.
            </p>

            <div className="mt-10 flex flex-wrap gap-8 border-y border-[#172b3a]/10 py-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">
                  Section
                </p>
                <p className="mt-2 text-sm font-medium">
                  Professional Skills
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">
                  Module
                </p>
                <p className="mt-2 text-sm font-medium">01 of 12</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">
                  Focus
                </p>
                <p className="mt-2 text-sm font-medium">
                  Core Concepts and Principles
                </p>
              </div>
            </div>
          </div>

          <aside className="h-fit border border-[#b69a65]/30 bg-[#fbf9f4] p-7">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              In this module
            </span>
            <h2 className="mt-4 font-serif text-2xl">
              What you will learn
            </h2>
            <ul className="mt-6 space-y-4 text-sm leading-6 text-[#172b3a]/65">
              {[
                "Understand legal drafting",
                "Identify different document types",
                "Recognise drafting principles",
                "Understand the drafting process",
                "Avoid common drafting mistakes",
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
          <section id="meaning" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              01 · Meaning
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              What is professional legal drafting?
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Professional legal drafting refers to the preparation of
              documents for legal, transactional, advisory, administrative
              or procedural purposes. It involves selecting relevant
              information, organising it logically and expressing it in
              language appropriate to the document&apos;s purpose.
            </p>

            <p className="mt-5 leading-8 text-[#172b3a]/70">
              A legal document is not simply a collection of formal
              expressions. Its structure and wording can affect how rights,
              duties, requests, facts and legal positions are understood.
              A poorly drafted document may create uncertainty, omit
              important information or communicate an unintended meaning.
            </p>

            <div className="mt-8 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-8">
                Effective legal drafting converts a legal purpose into a
                document that communicates that purpose accurately.
              </p>
            </div>

            <h3 className="mt-8 font-serif text-2xl">
              Legal drafting and academic legal writing
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Academic legal writing generally explains, examines or
              evaluates legal questions. Professional legal drafting
              generally prepares documents intended to perform a particular
              legal or practical function. The two may overlap, but their
              immediate objectives are different.
            </p>

            <div className="mt-6 overflow-x-auto border border-[#172b3a]/10">
              <table className="w-full min-w-[500px] text-left text-sm">
                <thead className="bg-[#172b3a] text-[#f6f3eb]">
                  <tr>
                    <th className="p-4 font-medium">Academic legal writing</th>
                    <th className="p-4 font-medium">Professional legal drafting</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#172b3a]/10">
                  <tr>
                    <td className="p-4 text-[#172b3a]/65">
                      Develops and communicates legal analysis.
                    </td>
                    <td className="p-4 text-[#172b3a]/65">
                      Prepares a document for a defined legal purpose.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 text-[#172b3a]/65">
                      Often uses essays, papers and case comments.
                    </td>
                    <td className="p-4 text-[#172b3a]/65">
                      Uses notices, agreements, pleadings and opinions.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 text-[#172b3a]/65">
                      Emphasises research and critical evaluation.
                    </td>
                    <td className="p-4 text-[#172b3a]/65">
                      Emphasises purpose, accuracy and legal effect.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="purpose" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              02 · Purpose
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Purpose and importance of legal drafting
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Legal documents help individuals, organisations, lawyers,
              courts and public authorities communicate and record matters
              that have legal significance. Their purpose depends on the
              nature of the document and the circumstances in which it is
              used.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Recording legal relationships",
                  description:
                    "Agreements can record the rights and responsibilities accepted by parties.",
                },
                {
                  title: "Communicating legal positions",
                  description:
                    "Notices and formal replies communicate claims, demands or responses.",
                },
                {
                  title: "Presenting matters before authorities",
                  description:
                    "Petitions and applications place relevant requests or issues before a competent forum.",
                },
                {
                  title: "Providing legal analysis",
                  description:
                    "Memoranda and opinions organise legal issues, authorities and conclusions.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6"
                >
                  <h3 className="font-serif text-xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-7 leading-8 text-[#172b3a]/70">
              Drafting also helps reduce misunderstandings. When a document
              clearly identifies the parties, relevant facts, obligations
              and intended actions, it becomes easier for readers to
              understand what is being communicated.
            </p>
          </section>

          <section id="documents" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              03 · Document types
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Types of legal documents
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Legal drafting covers several categories of documents. Each
              category has its own purpose, conventions and requirements.
              The following classification is introductory rather than
              exhaustive.
            </p>

            <div className="mt-8 space-y-4">
              {documentTypes.map((item, index) => (
                <div
                  key={item.title}
                  className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6 sm:p-7"
                >
                  <div className="flex gap-5">
                    <span className="font-serif text-2xl text-[#b69a65]">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-[#172b3a]/65">
                        {item.description}
                      </p>
                      <p className="mt-3 text-sm leading-6 text-[#172b3a]/50">
                        <strong className="font-medium text-[#172b3a]/75">
                          Examples:
                        </strong>{" "}
                        {item.examples}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="characteristics" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              04 · Characteristics
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Characteristics of effective legal drafting
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              An effective legal document should be suitable for its
              intended purpose. Although the exact requirements differ
              across document types and jurisdictions, several general
              qualities are widely useful.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {characteristics.map((item, index) => (
                <div
                  key={item.title}
                  className="border-t border-[#b69a65]/60 bg-[#fbf9f4] p-6"
                >
                  <span className="text-xs font-semibold tracking-widest text-[#b69a65]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 font-serif text-xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 border border-[#172b3a]/10 p-6">
              <h3 className="font-serif text-xl">
                A note on plain language
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#172b3a]/65">
                Plain language does not mean removing necessary legal
                terminology. It means using language that communicates the
                intended legal meaning clearly, without unnecessary
                complexity. Technical terms should be retained where they
                are necessary and used accurately.
              </p>
            </div>
          </section>

          <section id="process" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              05 · Process
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              The legal drafting process
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Drafting is not simply writing the first version of a
              document. It usually involves a sequence of activities that
              help ensure the document is appropriate, accurate and
              complete.
            </p>

            <div className="mt-8 space-y-0">
              {[
                {
                  title: "Understand the instructions",
                  description:
                    "Identify what the client, organisation or requesting authority needs the document to accomplish.",
                },
                {
                  title: "Identify the relevant facts",
                  description:
                    "Collect the necessary information, distinguish confirmed facts from assumptions and identify missing details.",
                },
                {
                  title: "Research the applicable law",
                  description:
                    "Check relevant legislation, case law, procedural rules and other applicable legal materials.",
                },
                {
                  title: "Plan the document",
                  description:
                    "Select an appropriate structure and identify the matters that need to be addressed.",
                },
                {
                  title: "Prepare the first draft",
                  description:
                    "Write the document using appropriate terminology, organisation and formatting.",
                },
                {
                  title: "Review and verify",
                  description:
                    "Check facts, legal references, internal consistency, completeness and compliance with applicable requirements.",
                },
                {
                  title: "Finalise the document",
                  description:
                    "Make necessary corrections and complete any required approval, execution or filing process.",
                },
              ].map((item, index) => (
                <div
                  key={item.title}
                  className="relative flex gap-5 border-l border-[#b69a65]/50 pb-9 pl-7 last:border-transparent last:pb-0"
                >
                  <span className="absolute -left-[13px] top-0 flex h-6 w-6 items-center justify-center rounded-full border border-[#b69a65] bg-[#f6f3eb] text-xs text-[#9b8050]">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#172b3a]/65">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="audience" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              06 · Audience
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Understanding the reader and purpose
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A document should be drafted with its intended reader and
              function in mind. A contract, a court petition and an internal
              legal memorandum do not communicate information in the same
              way.
            </p>

            <p className="mt-5 leading-8 text-[#172b3a]/70">
              Before drafting, consider the following questions:
            </p>

            <ul className="mt-5 space-y-3 text-sm leading-7 text-[#172b3a]/70">
              {[
                "Who will read or receive this document?",
                "What is the document intended to achieve?",
                "What information does the reader need?",
                "Does the document need to request, record, explain, advise or respond?",
                "Are there prescribed legal or procedural requirements?",
                "What action, if any, should follow from the document?",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-[#b69a65]">•</span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 bg-[#172b3a] p-7 text-[#f6f3eb]">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b69a65]">
                Illustrative example
              </p>
              <h3 className="mt-4 font-serif text-2xl">
                One issue, different documents
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#f6f3eb]/65">
                Suppose a business dispute arises over an unpaid invoice.
                A legal notice may communicate a demand for payment. A legal
                memorandum may analyse the available remedies. A petition or
                application may seek relief before a competent forum where
                legally appropriate. The facts may be similar, but each
                document serves a different purpose and reader.
              </p>
            </div>
          </section>

          <section id="structure" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              07 · Structure
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Structure and organisation of legal documents
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A document&apos;s structure should reflect its function.
              There is no single structure that applies to every legal
              document. However, many documents contain some combination
              of the following elements:
            </p>

            <div className="mt-8 border border-[#172b3a]/10 bg-[#fbf9f4] p-7">
              {[
                ["01", "Heading or title", "Identifies the nature of the document."],
                ["02", "Parties or addressee", "Identifies the relevant individuals, organisations or authority."],
                ["03", "Background or facts", "Provides the relevant factual context."],
                ["04", "Legal basis or provisions", "Identifies applicable legal rules where relevant."],
                ["05", "Main content", "Sets out the rights, obligations, arguments, requests or declarations."],
                ["06", "Relief or conclusion", "States the requested outcome or final position where appropriate."],
                ["07", "Signature and supporting material", "Includes execution details, verification or attachments where required."],
              ].map((item, index) => (
                <div
                  key={item[0]}
                  className={`flex gap-5 py-5 ${
                    index !== 6 ? "border-b border-[#172b3a]/10" : ""
                  }`}
                >
                  <span className="font-serif text-xl text-[#b69a65]">
                    {item[0]}
                  </span>
                  <div>
                    <h3 className="font-medium">{item[1]}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#172b3a]/55">
                      {item[2]}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm leading-7 text-[#172b3a]/60">
              These are possible document elements, not a universal
              checklist. Some documents require prescribed formats,
              additional sections or specific formalities. Always verify
              the requirements applicable to the document being prepared.
            </p>
          </section>

          <section id="law-and-facts" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              08 · Research and verification
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Working with facts and legal authorities
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Legal drafting often depends on accurate factual information
              and an understanding of applicable law. A document may be
              grammatically polished yet legally unreliable if its facts
              or legal references are incorrect.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Handling factual information
            </h3>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Verify names, dates, amounts and other material details.</li>
              <li>• Distinguish established facts from allegations and assumptions.</li>
              <li>• Identify missing or inconsistent information.</li>
              <li>• Do not invent facts to make a document appear complete.</li>
              <li>• Keep supporting records organised and traceable.</li>
            </ul>

            <h3 className="mt-9 font-serif text-2xl">
              Checking legal authorities
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Where a document relies on legislation, judgments or
              procedural rules, the drafter should verify the relevant
              source, jurisdiction, current status and applicability.
              A legal provision or judgment should not be included merely
              because it appears relevant in a secondary source.
            </p>

            <div className="mt-7 border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
              <h3 className="font-serif text-xl">Useful Indian legal sources</h3>
              <ul className="mt-5 space-y-4 text-sm">
                <li>
                  <a
                    href="https://www.indiacode.nic.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-[#9b8050] underline underline-offset-4"
                  >
                    India Code
                  </a>
                  <p className="mt-1 text-[#172b3a]/55">
                    Central legislation and related statutory materials.
                  </p>
                </li>
                <li>
                  <a
                    href="https://www.sci.gov.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-[#9b8050] underline underline-offset-4"
                  >
                    Supreme Court of India
                  </a>
                  <p className="mt-1 text-[#172b3a]/55">
                    Official court information and judicial materials.
                  </p>
                </li>
                <li>
                  <a
                    href="https://egazette.gov.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-[#9b8050] underline underline-offset-4"
                  >
                    e-Gazette of India
                  </a>
                  <p className="mt-1 text-[#172b3a]/55">
                    Official Gazette publications and notifications.
                  </p>
                </li>
              </ul>
            </div>
          </section>

          <section id="mistakes" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              09 · Common mistakes
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Common drafting mistakes
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              New drafters often concentrate on formal language while
              overlooking the document&apos;s actual purpose. The following
              mistakes can affect clarity, reliability and usefulness.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  mistake: "Using unnecessarily complicated language",
                  correction:
                    "Prefer clear expressions while retaining necessary legal terminology.",
                },
                {
                  mistake: "Including irrelevant information",
                  correction:
                    "Keep the document focused on its intended purpose and material facts.",
                },
                {
                  mistake: "Using inconsistent terminology",
                  correction:
                    "Use defined terms and expressions consistently throughout the document.",
                },
                {
                  mistake: "Making unsupported factual statements",
                  correction:
                    "Check the factual basis and identify allegations or assumptions accurately.",
                },
                {
                  mistake: "Relying on unverified legal provisions",
                  correction:
                    "Check current legislation, judgments and applicable procedural rules.",
                },
                {
                  mistake: "Ignoring document-specific requirements",
                  correction:
                    "Verify the required format, formalities and jurisdiction-specific rules.",
                },
              ].map((item) => (
                <div
                  key={item.mistake}
                  className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6"
                >
                  <h3 className="font-medium">{item.mistake}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                    <span className="font-medium text-[#9b8050]">
                      Better approach:
                    </span>{" "}
                    {item.correction}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="exercise" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              10 · Practical application
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Practical exercise
            </h2>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#fbf9f4] p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#9b8050]">
                Scenario
              </span>
              <h3 className="mt-4 font-serif text-2xl">
                Choosing the appropriate legal document
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A company has entered into a written agreement with a
                supplier. The supplier has failed to deliver goods as
                agreed. The company wants to understand its legal position,
                formally communicate its complaint and consider possible
                legal remedies.
              </p>

              <h4 className="mt-8 font-medium">
                Questions to consider
              </h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>
                  Which documents might be relevant to this situation?
                </li>
                <li>
                  What factual information should be collected before
                  preparing any document?
                </li>
                <li>
                  Why should the original agreement and applicable law be
                  examined?
                </li>
                <li>
                  How would the purpose of a legal notice differ from that
                  of an internal legal memorandum?
                </li>
              </ol>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal suggested approach
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    <strong className="text-[#172b3a]">
                      1. Relevant documents:
                    </strong>{" "}
                    The original agreement, delivery records, invoices,
                    correspondence and other supporting material should
                    first be examined. Depending on the circumstances, a
                    legal memorandum, formal notice or subsequent
                    proceeding-related document may be relevant.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">
                      2. Factual information:
                    </strong>{" "}
                    Collect the parties&apos; details, contractual terms,
                    delivery obligations, relevant dates, communications
                    and evidence of non-performance.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">
                      3. Legal verification:
                    </strong>{" "}
                    The agreement and applicable law help determine the
                    parties&apos; obligations, available remedies and any
                    relevant contractual or statutory requirements.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">
                      4. Different purposes:
                    </strong>{" "}
                    A legal notice may communicate a formal position or
                    demand. An internal memorandum may analyse the facts,
                    applicable law, risks and possible courses of action.
                  </p>
                  <p>
                    The appropriate document and legal response depend on
                    the actual agreement, facts and applicable law.
                  </p>
                </div>
              </details>
            </div>
          </section>

          <section id="test" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              11 · Knowledge check
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Test your understanding
            </h2>
            <p className="mt-5 leading-8 text-[#172b3a]/65">
              Answer the following questions to check your understanding
              of the foundations of professional legal drafting.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  question: "1. What is the primary purpose of professional legal drafting?",
                  options: [
                    "To use as many legal terms as possible",
                    "To prepare documents that communicate a defined legal purpose",
                    "To make every legal document follow the same format",
                    "To avoid explaining legal obligations",
                  ],
                  answer: "To prepare documents that communicate a defined legal purpose.",
                  explanation:
                    "Legal drafting prepares documents for particular legal, transactional, advisory or procedural functions.",
                },
                {
                  question: "2. Which of the following is a characteristic of effective legal drafting?",
                  options: [
                    "Unnecessary complexity",
                    "Ambiguous terminology",
                    "Accuracy and consistency",
                    "Unsupported factual statements",
                  ],
                  answer: "Accuracy and consistency.",
                  explanation:
                    "Facts, legal references and terminology should be accurate and used consistently.",
                },
                {
                  question: "3. What should generally happen before preparing a legal document?",
                  options: [
                    "The drafter should immediately write the final version",
                    "The drafter should understand the purpose and relevant instructions",
                    "The drafter should avoid examining supporting material",
                    "The drafter should select a format without checking requirements",
                  ],
                  answer:
                    "The drafter should understand the purpose and relevant instructions.",
                  explanation:
                    "Understanding the document's purpose and gathering relevant information are important early steps.",
                },
                {
                  question: "4. Why should legal authorities be verified?",
                  options: [
                    "To make the document longer",
                    "To replace factual research",
                    "To ensure legal references are relevant and accurate",
                    "To avoid using primary sources",
                  ],
                  answer:
                    "To ensure legal references are relevant and accurate.",
                  explanation:
                    "Unverified or outdated legal references can make a document unreliable.",
                },
                {
                  question: "5. Is there one universal structure for every legal document?",
                  options: [
                    "Yes, every document must follow the same structure",
                    "No, structure depends on the document's purpose and applicable requirements",
                    "Yes, only the title changes",
                    "No, legal documents do not require structure",
                  ],
                  answer:
                    "No, structure depends on the document's purpose and applicable requirements.",
                  explanation:
                    "Different documents serve different functions and may be subject to specific rules or prescribed formats.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6 sm:p-7"
                >
                  <h3 className="font-medium leading-7">
                    {item.question}
                  </h3>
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
              <li>• Legal drafting prepares documents for defined legal purposes.</li>
              <li>• Different document types serve different functions and readers.</li>
              <li>• Clarity, precision, accuracy and consistency are essential qualities.</li>
              <li>• Effective drafting involves planning, research, writing and review.</li>
              <li>• Facts, legal authorities and document-specific requirements must be verified.</li>
            </ul>
          </section>

          <div className="border-t border-[#172b3a]/10 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Content and review note
            </p>
            <p className="mt-4 text-sm leading-7 text-[#172b3a]/55">
              This is an introductory educational resource. It does not
              constitute legal advice or a substitute for professional
              drafting instruction. Document formats, legal requirements
              and procedural rules vary by jurisdiction and context.
              References and examples should be verified and the material
              reviewed by an appropriately qualified legal or academic
              reviewer before publication as an authoritative resource.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-5 border-t border-[#172b3a]/10 pt-8 sm:flex-row sm:items-center">
            <Link
              href="/professional-legal-drafting"
              className="text-sm text-[#172b3a]/60 transition hover:text-[#9b8050]"
            >
              ← Back to Professional Legal Drafting
            </Link>

            <Link
              href="/professional-legal-drafting/legal-drafting-principles-and-language"
              className="inline-flex items-center justify-center bg-[#172b3a] px-6 py-4 text-sm font-medium text-[#f6f3eb] transition hover:bg-[#294456]"
            >
              Next: Legal Drafting Principles and Language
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
