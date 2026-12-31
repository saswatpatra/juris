
/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";

export const metadata = {
  title: "Drafting Contracts and Agreements | JurisGuide",
  description:
    "Learn the foundations of contract drafting, essential clauses, contractual structure, interpretation and review of legal agreements.",
};

const sections = [
  { id: "understanding", title: "Understanding contracts and agreements" },
  { id: "purpose", title: "Purpose and importance" },
  { id: "types", title: "Types of contracts and agreements" },
  { id: "preparation", title: "Before drafting a contract" },
  { id: "structure", title: "Structure of a contract" },
  { id: "clauses", title: "Essential contractual clauses" },
  { id: "language", title: "Contractual language and interpretation" },
  { id: "performance", title: "Performance and enforcement" },
  { id: "review", title: "Reviewing and finalising an agreement" },
  { id: "mistakes", title: "Common drafting mistakes" },
  { id: "exercise", title: "Practical drafting exercise" },
  { id: "test", title: "Test your understanding" },
];

const clauses = [
  {
    number: "01",
    title: "Title and identification",
    description:
      "Identifies the agreement and the parties entering into it.",
  },
  {
    number: "02",
    title: "Recitals and background",
    description:
      "Provides relevant context and explains the background to the transaction.",
  },
  {
    number: "03",
    title: "Definitions and interpretation",
    description:
      "Explains important terms and establishes how the agreement should be read.",
  },
  {
    number: "04",
    title: "Scope and obligations",
    description:
      "Describes what each party must do, provide or refrain from doing.",
  },
  {
    number: "05",
    title: "Payment and consideration",
    description:
      "Sets out financial terms, payment methods, due dates and related obligations.",
  },
  {
    number: "06",
    title: "Representations and warranties",
    description:
      "Records specified statements or assurances made by the parties.",
  },
  {
    number: "07",
    title: "Confidentiality",
    description:
      "Addresses the handling and disclosure of specified confidential information.",
  },
  {
    number: "08",
    title: "Indemnity and liability",
    description:
      "Allocates certain risks, liabilities and responsibilities between the parties.",
  },
  {
    number: "09",
    title: "Term and termination",
    description:
      "Explains the duration of the agreement and circumstances in which it may end.",
  },
  {
    number: "10",
    title: "Dispute resolution",
    description:
      "Sets out the agreed process for addressing disputes, where applicable.",
  },
  {
    number: "11",
    title: "Governing law and jurisdiction",
    description:
      "Identifies the law and forum relevant to the agreement, subject to applicable legal restrictions.",
  },
  {
    number: "12",
    title: "Execution and signatures",
    description:
      "Records how the agreement is authenticated and executed by the parties.",
  },
];

export default function ContractsAndAgreementsPage() {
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
          <span className="text-[#172b3a]/80">
            Drafting Contracts and Agreements
          </span>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-14 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8050]">
              <span className="h-px w-9 bg-[#b69a65]" />
              Topic 04 · Professional Legal Drafting
            </div>

            <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-[1.13] tracking-tight sm:text-6xl">
              Drafting Contracts and Agreements
              <span className="text-[#b69a65]">.</span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-[#172b3a]/65">
              Contracts turn agreed arrangements into legally significant
              documents. Learn how to identify the parties, organise
              contractual obligations, draft essential clauses, allocate
              risks and review an agreement before execution.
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
                <p className="mt-2 text-sm font-medium">04 of 12</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">
                  Focus
                </p>
                <p className="mt-2 text-sm font-medium">Contract Drafting</p>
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
                "Understand contractual relationships",
                "Identify different types of agreements",
                "Organise contractual obligations",
                "Understand essential clauses",
                "Draft clear contractual language",
                "Review agreements before execution",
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
              Understanding contracts and agreements
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A contract is an agreement that creates legally enforceable
              obligations between parties. It establishes what the parties
              have agreed to do, what they are entitled to receive and what
              may happen if their obligations are not fulfilled.
            </p>

            <p className="mt-5 leading-8 text-[#172b3a]/70">
              The words "contract" and "agreement" are sometimes used
              interchangeably in everyday communication. However, an
              agreement is not automatically an enforceable contract.
              Enforceability depends on the applicable law and the facts
              surrounding its formation.
            </p>

            <div className="mt-8 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-8">
                Good contract drafting makes the parties' rights,
                responsibilities and agreed procedures understandable before
                a disagreement arises.
              </p>
            </div>

            <h3 className="mt-8 font-serif text-2xl">
              Agreement and contract
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <h4 className="font-serif text-xl">Agreement</h4>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                  A mutual understanding or arrangement between parties.
                  Its legal effect depends on the applicable law and
                  circumstances.
                </p>
              </div>
              <div className="border border-[#b69a65]/40 bg-[#fbf9f4] p-6">
                <h4 className="font-serif text-xl">Contract</h4>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                  An agreement recognised as legally enforceable under the
                  applicable legal framework.
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-7 text-[#172b3a]/55">
              In India, the Indian Contract Act, 1872 provides a central
              statutory framework for important aspects of contract law.
              The application of particular provisions must be checked
              against the relevant facts and other applicable legislation.
            </p>

            <a
              href="https://www.indiacode.nic.in/"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex text-sm font-medium text-[#9b8050] underline underline-offset-4"
            >
              Explore India Code →
            </a>
          </section>

          <section id="purpose" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              02 · Purpose
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Purpose and importance
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Contracts provide a framework for relationships involving
              business, employment, services, property, commercial
              transactions and other arrangements. Their purpose is not
              simply to record promises but to define how the relationship
              should operate.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  title: "Defining obligations",
                  description:
                    "A contract identifies what each party must do, provide, pay or refrain from doing.",
                },
                {
                  title: "Allocating responsibilities",
                  description:
                    "It establishes who is responsible for particular tasks, costs, risks and decisions.",
                },
                {
                  title: "Reducing uncertainty",
                  description:
                    "Clear terms help parties understand their arrangement and reduce avoidable disagreements.",
                },
                {
                  title: "Managing risk",
                  description:
                    "Appropriate provisions address issues such as delay, non-performance, confidentiality and liability.",
                },
                {
                  title: "Providing a dispute framework",
                  description:
                    "The agreement may establish procedures for addressing disagreements and identifying applicable forums.",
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
          </section>

          <section id="types" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              03 · Types of agreements
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Types of contracts and agreements
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Different transactions require different contractual
              structures. A service agreement will not necessarily contain
              the same provisions as a lease, employment agreement or
              partnership arrangement.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Service agreements",
                  description:
                    "Define the services to be provided, performance standards, fees and responsibilities.",
                },
                {
                  title: "Employment agreements",
                  description:
                    "Address employment terms, duties, compensation, confidentiality and termination.",
                },
                {
                  title: "Non-disclosure agreements",
                  description:
                    "Regulate the disclosure and use of specified confidential information.",
                },
                {
                  title: "Lease and rental agreements",
                  description:
                    "Set out the rights and responsibilities of landlords and tenants or other parties.",
                },
                {
                  title: "Sale and purchase agreements",
                  description:
                    "Record the subject matter, price, delivery, payment and related transaction terms.",
                },
                {
                  title: "Partnership agreements",
                  description:
                    "Address contributions, management, profit-sharing, responsibilities and exit arrangements.",
                },
                {
                  title: "Licensing agreements",
                  description:
                    "Set out permission to use specified intellectual property, assets or rights.",
                },
                {
                  title: "Loan agreements",
                  description:
                    "Record the amount advanced, repayment obligations, interest and applicable conditions.",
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
          </section>

          <section id="preparation" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              04 · Preparation
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Before drafting a contract
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Contract drafting should begin with understanding the
              transaction and the commercial or personal objectives of
              the parties. A template cannot replace this process.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Step 1: Identify the parties
            </h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Establish the correct legal names and identities of the
              parties. Determine whether an individual, company,
              partnership, trust or another legal entity is entering
              into the agreement.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Step 2: Understand the transaction
            </h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Clarify what is being exchanged, what each party expects
              and how the arrangement will operate in practice.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Step 3: Identify rights and obligations
            </h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Record the responsibilities of each party. Avoid vague
              statements that leave important performance requirements
              undefined.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Step 4: Identify possible risks
            </h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Consider delay, non-payment, defective performance,
              confidentiality, changes in circumstances and possible
              disputes.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Step 5: Check legal requirements
            </h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Verify whether the transaction is subject to specific
              statutory requirements, restrictions, registration,
              stamping, witnessing or execution formalities.
            </p>

            <div className="mt-8 border border-[#b69a65]/30 bg-[#fbf9f4] p-7">
              <h3 className="font-serif text-xl">Pre-drafting checklist</h3>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#172b3a]/65">
                {[
                  "Correct legal identity of all parties.",
                  "Clear description of the transaction.",
                  "Agreed rights and responsibilities.",
                  "Payment terms and relevant dates.",
                  "Duration and termination expectations.",
                  "Potential risks and allocation of responsibility.",
                  "Applicable laws and execution requirements.",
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
              Structure of a contract
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A contract should be organised so that the parties can
              identify the relevant terms without unnecessary difficulty.
              The precise structure depends on the type and complexity
              of the transaction.
            </p>

            <div className="mt-8 space-y-3">
              {[
                ["01", "Title", "Identifies the nature of the agreement."],
                ["02", "Date and parties", "Records the date and identifies the contracting parties."],
                ["03", "Recitals", "Explains the relevant background and purpose."],
                ["04", "Definitions", "Clarifies terms used throughout the document."],
                ["05", "Operative provisions", "Sets out the actual rights and obligations."],
                ["06", "Risk allocation", "Addresses representations, warranties, indemnities and liability where appropriate."],
                ["07", "Duration and termination", "Explains the term and how the agreement may end."],
                ["08", "General provisions", "Addresses notices, amendments, assignment and other relevant matters."],
                ["09", "Execution", "Provides the appropriate signature and execution arrangements."],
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
          </section>

          <section id="clauses" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              06 · Contractual clauses
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Essential contractual clauses
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A contractual clause addresses a particular aspect of the
              parties' relationship. Not every agreement requires every
              clause. The drafter should select provisions that reflect
              the actual transaction and applicable law.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {clauses.map((item) => (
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
              Example: Scope of services
            </h3>
            <div className="mt-5 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                Illustrative clause
              </p>
              <p className="mt-4 font-serif text-xl leading-8">
                "The Service Provider shall provide website maintenance
                services for the Client, including routine updates, technical
                support and performance monitoring, in accordance with the
                service schedule agreed by the parties."
              </p>
              <p className="mt-4 text-sm leading-7 text-[#172b3a]/55">
                A real agreement should define the services, frequency,
                response times, exclusions, service standards and payment
                arrangements with sufficient precision.
              </p>
            </div>
          </section>

          <section id="language" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              07 · Drafting language
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Contractual language and interpretation
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Contractual language must communicate obligations precisely.
              A small ambiguity can create disagreement about what a party
              was required to do.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Use precise obligations
            </h3>
            <div className="mt-5 space-y-4">
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">
                  Vague wording
                </p>
                <p className="mt-3 font-serif text-xl">
                  The supplier will deliver the goods soon.
                </p>
              </div>
              <div className="border border-[#b69a65]/40 bg-[#fbf9f4] p-6">
                <p className="text-xs uppercase tracking-wider text-[#9b8050]">
                  More precise wording
                </p>
                <p className="mt-3 font-serif text-xl">
                  The supplier shall deliver the goods to the agreed
                  delivery address by 30 June 2027.
                </p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/55">
                  The date and wording are illustrative. Actual terms should
                  reflect the parties' agreement and any applicable conditions.
                </p>
              </div>
            </div>

            <h3 className="mt-8 font-serif text-2xl">
              Distinguish rights, duties and permissions
            </h3>
            <ul className="mt-4 space-y-4 text-sm leading-7 text-[#172b3a]/65">
              <li>
                <strong className="text-[#172b3a]">Shall:</strong> Often used
                to express an obligation in contractual drafting.
              </li>
              <li>
                <strong className="text-[#172b3a]">May:</strong> Often
                indicates permission, discretion or an available option.
              </li>
              <li>
                <strong className="text-[#172b3a]">Must:</strong> Can express
                a requirement directly and clearly.
              </li>
              <li>
                <strong className="text-[#172b3a]">Will:</strong> May describe
                future action, but should not be used carelessly where a
                precise legal obligation is intended.
              </li>
            </ul>

            <p className="mt-6 text-sm leading-7 text-[#172b3a]/55">
              These are drafting tendencies, not universal rules of legal
              interpretation. The meaning of contractual language depends
              on the complete document, applicable law and context.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Avoid unnecessary complexity
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Long sentences, undefined expressions and excessive legal
              jargon can make contractual obligations difficult to
              understand. Prefer direct wording while preserving legal
              accuracy.
            </p>
          </section>

          <section id="performance" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              08 · Contract performance
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Performance and enforcement
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A contract must be considered not only at the point of
              signing but also throughout its performance. The document
              should help the parties understand how obligations are
              fulfilled and what procedures apply if something goes wrong.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Performance of obligations
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              The agreement should specify the relevant performance
              standards, deadlines, deliverables, payment conditions and
              responsibilities.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Breach of contract
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              A breach may arise where a party fails to perform an obligation
              as required by the agreement or applicable law. The legal
              consequences depend on the nature of the breach and the
              relevant legal framework.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Remedies and dispute resolution
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Depending on the circumstances, parties may consider
              contractual remedies, damages, specific relief, negotiation,
              mediation, arbitration or court proceedings. A drafter should
              not assume that every remedy is available in every situation.
            </p>

            <div className="mt-7 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-8">
                A useful contract anticipates foreseeable problems and
                establishes a clear framework for addressing them.
              </p>
            </div>
          </section>

          <section id="review" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              09 · Review and execution
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Reviewing and finalising an agreement
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A contract should be reviewed before execution. The review
              should examine the commercial arrangement, legal requirements,
              internal consistency and practical operation of the provisions.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Substantive review
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Are all parties correctly identified?</li>
              <li>• Do the obligations reflect the actual agreement?</li>
              <li>• Are payment and performance terms clear?</li>
              <li>• Are important risks addressed?</li>
              <li>• Are the termination and dispute provisions appropriate?</li>
              <li>• Are all legal requirements satisfied?</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">
              Technical and consistency review
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Check defined terms and cross-references.</li>
              <li>• Verify dates, amounts and names.</li>
              <li>• Remove conflicting or duplicated provisions.</li>
              <li>• Check numbering, formatting and annexures.</li>
              <li>• Confirm that all schedules and attachments are included.</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">
              Execution formalities
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Depending on the type of agreement and applicable law,
              execution may require signatures, witnesses, stamping,
              registration, notarisation or other formalities. Electronic
              execution may also be subject to specific legal conditions.
              These requirements should be verified before the parties sign.
            </p>
          </section>

          <section id="mistakes" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              10 · Common mistakes
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Common contract drafting mistakes
            </h2>

            <div className="mt-7 space-y-4">
              {[
                [
                  "Using a generic template without adaptation",
                  "Adapt the document to the transaction, parties, risks and applicable law.",
                ],
                [
                  "Leaving obligations unclear",
                  "Specify who must do what, when, where and under which conditions.",
                ],
                [
                  "Using inconsistent terminology",
                  "Define important expressions and use them consistently throughout the agreement.",
                ],
                [
                  "Ignoring foreseeable risks",
                  "Consider delay, non-performance, confidentiality, liability and other relevant risks.",
                ],
                [
                  "Including contradictory clauses",
                  "Review the document as a whole and check that its provisions work together.",
                ],
                [
                  "Overusing legal jargon",
                  "Use precise language that the parties can understand without sacrificing accuracy.",
                ],
                [
                  "Ignoring statutory formalities",
                  "Check applicable requirements relating to stamping, registration and execution.",
                ],
                [
                  "Failing to review annexures",
                  "Verify schedules, specifications, payment tables and other attachments.",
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
              Practical contract drafting exercise
            </h2>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#fbf9f4] p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                Scenario
              </span>
              <h3 className="mt-4 font-serif text-2xl">
                Preparing a website development agreement
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A small business hires a freelance developer to create a
                business website. The parties agree on a fixed fee of
                ₹40,000. The developer will build the website and provide
                the agreed functionality. The business will provide the
                required content and feedback.
              </p>

              <h4 className="mt-7 font-medium">Available information</h4>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
                <li>• Project: Business website development.</li>
                <li>• Agreed fee: ₹40,000.</li>
                <li>• Payment: Two instalments.</li>
                <li>• Initial project period: Eight weeks.</li>
                <li>• Client provides text, images and feedback.</li>
                <li>• Developer provides development and testing services.</li>
              </ul>

              <h4 className="mt-8 font-medium">Your task</h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>Identify the parties and their respective roles.</li>
                <li>Define the scope of development services.</li>
                <li>Specify the payment arrangements.</li>
                <li>Establish project milestones and delivery requirements.</li>
                <li>Consider ownership of the website and intellectual property.</li>
                <li>Address confidentiality, revisions and termination.</li>
                <li>Identify an appropriate dispute resolution framework.</li>
              </ol>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal a suggested contractual outline
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    <strong className="text-[#172b3a]">
                      Parties:
                    </strong>{" "}
                    The business as the client and the freelance developer
                    as the service provider.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">
                      Scope of work:
                    </strong>{" "}
                    Describe the website pages, features, integrations,
                    testing and agreed deliverables.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">
                      Payment:
                    </strong>{" "}
                    Define the two instalments, amounts, due dates and
                    conditions for payment.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">
                      Project period:
                    </strong>{" "}
                    Establish the start date, milestones, expected
                    completion date and procedures for handling delays.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">
                      Intellectual property:
                    </strong>{" "}
                    Clearly address ownership or licensing of the website,
                    code, designs, content and third-party materials.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">
                      Other provisions:
                    </strong>{" "}
                    Consider confidentiality, revisions, acceptance testing,
                    termination, liability and dispute resolution.
                  </p>
                  <p>
                    This is a planning outline, not a complete contract.
                    The parties must clarify the actual commercial terms
                    and review the relevant legal requirements before
                    execution.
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
                    "1. What distinguishes a contract from an ordinary agreement?",
                  options: [
                    "A contract is always handwritten",
                    "A contract is legally enforceable under the applicable law",
                    "A contract never requires consent",
                    "Every agreement is automatically a contract",
                  ],
                  answer:
                    "A contract is legally enforceable under the applicable law.",
                  explanation:
                    "An agreement becomes a contract when the relevant legal requirements for enforceability are satisfied.",
                },
                {
                  question:
                    "2. What is the main purpose of a scope-of-work clause?",
                  options: [
                    "To identify the parties' obligations and deliverables",
                    "To describe the court's jurisdiction only",
                    "To replace payment provisions",
                    "To remove all contractual risks",
                  ],
                  answer:
                    "To identify the parties' obligations and deliverables.",
                  explanation:
                    "The scope of work explains what services or performance are expected under the agreement.",
                },
                {
                  question:
                    "3. Why are definitions included in contracts?",
                  options: [
                    "To make the document longer",
                    "To avoid identifying the parties",
                    "To clarify important terms used in the agreement",
                    "To replace operative clauses",
                  ],
                  answer:
                    "To clarify important terms used in the agreement.",
                  explanation:
                    "Definitions help establish consistent meanings for important expressions throughout the document.",
                },
                {
                  question:
                    "4. What should a drafter consider before finalising an agreement?",
                  options: [
                    "Only the document's appearance",
                    "The legal requirements, obligations and execution formalities",
                    "Only the signature page",
                    "Only the title of the agreement",
                  ],
                  answer:
                    "The legal requirements, obligations and execution formalities.",
                  explanation:
                    "A proper review considers both the substance of the agreement and any applicable formal requirements.",
                },
                {
                  question:
                    "5. Does every contract require the same set of clauses?",
                  options: [
                    "Yes, every contract is identical",
                    "Yes, regardless of the transaction",
                    "No, clauses depend on the transaction and applicable law",
                    "No, contracts never require clauses",
                  ],
                  answer:
                    "No, clauses depend on the transaction and applicable law.",
                  explanation:
                    "A contract should contain provisions appropriate to its purpose, risks, parties and legal context.",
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
                • A contract establishes legally enforceable obligations
                when the applicable legal requirements are satisfied.
              </li>
              <li>
                • Effective drafting begins with understanding the
                transaction and the parties' expectations.
              </li>
              <li>
                • Contractual clauses should address relevant obligations,
                risks, performance and remedies.
              </li>
              <li>
                • Precise and consistent language helps reduce ambiguity.
              </li>
              <li>
                • Agreements must be reviewed for legal compliance,
                consistency and execution requirements.
              </li>
            </ul>
          </section>

          <div className="border-t border-[#172b3a]/10 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Content and review note
            </p>
            <p className="mt-4 text-sm leading-7 text-[#172b3a]/55">
              This is an introductory educational resource. Contract
              requirements vary by jurisdiction, transaction and applicable
              legislation. The examples and clauses are illustrative and
              are not ready-to-use legal documents. Actual agreements
              require verification of the parties' intentions, relevant
              law, statutory formalities, stamping, registration and
              execution requirements. Qualified legal review should be
              obtained where appropriate.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-5 border-t border-[#172b3a]/10 pt-8 sm:flex-row sm:items-center">
            <Link
              href="/professional-legal-drafting/drafting-legal-notices"
              className="text-sm text-[#172b3a]/60 transition hover:text-[#9b8050]"
            >
              ← Previous: Drafting Legal Notices
            </Link>
            <Link
              href="/professional-legal-drafting/affidavits-and-declarations"
              className="inline-flex items-center justify-center bg-[#172b3a] px-6 py-4 text-sm font-medium text-[#f6f3eb] transition hover:bg-[#294456]"
            >
              Next: Drafting Affidavits and Declarations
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
