
/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";

export const metadata = {
  title: "Legal Drafting Principles and Language | JurisGuide",
  description:
    "Learn the principles of clear, precise and effective legal drafting, including sentence construction, terminology, defined terms and document consistency.",
};

const sections = [
  { id: "principles", title: "Core principles of legal drafting" },
  { id: "plain-language", title: "Plain language and legal terminology" },
  { id: "clarity", title: "Clarity and precision" },
  { id: "sentences", title: "Sentence construction" },
  { id: "ambiguity", title: "Avoiding ambiguity" },
  { id: "defined-terms", title: "Defined terms and consistency" },
  { id: "grammar", title: "Grammar, punctuation and formatting" },
  { id: "tone", title: "Tone and professional expression" },
  { id: "revision", title: "Revising and improving legal language" },
  { id: "mistakes", title: "Common language-related mistakes" },
  { id: "exercise", title: "Practical drafting exercise" },
  { id: "test", title: "Test your understanding" },
];

const principles = [
  {
    number: "01",
    title: "Clarity",
    description:
      "Communicate the intended meaning in language the intended reader can understand.",
  },
  {
    number: "02",
    title: "Precision",
    description:
      "Choose words that express the intended legal meaning without unnecessary uncertainty.",
  },
  {
    number: "03",
    title: "Consistency",
    description:
      "Use defined terms, names, dates, references and formatting consistently.",
  },
  {
    number: "04",
    title: "Completeness",
    description:
      "Address the relevant matters necessary for the document's purpose.",
  },
  {
    number: "05",
    title: "Brevity",
    description:
      "Remove repetition and unnecessary expressions without omitting important meaning.",
  },
  {
    number: "06",
    title: "Accuracy",
    description:
      "Ensure that language, factual statements and legal references are correct.",
  },
];

const revisions = [
  {
    heading: "Remove unnecessary words",
    before: "The parties hereby mutually agree with each other that...",
    after: "The parties agree that...",
    explanation:
      "If the context is clear, words such as 'hereby', 'mutually' and 'with each other' may add no useful meaning.",
  },
  {
    heading: "Use specific expressions",
    before: "The payment shall be made soon.",
    after:
      "The payment must be made within 15 days after receipt of the invoice.",
    explanation:
      "A specific period is easier to understand and apply than an undefined expression such as 'soon'.",
  },
  {
    heading: "Avoid unnecessary repetition",
    before: "The applicant requests and seeks an order...",
    after: "The applicant requests an order...",
    explanation:
      "Use one accurate verb where it communicates the intended action.",
  },
  {
    heading: "Identify the responsible person",
    before: "The report must be submitted within 10 days.",
    after: "The contractor must submit the report within 10 days.",
    explanation:
      "Identify the responsible person where the surrounding context does not already make it clear.",
  },
];

export default function LegalDraftingPrinciplesPage() {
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
            Legal Drafting Principles and Language
          </span>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-14 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8050]">
              <span className="h-px w-9 bg-[#b69a65]" />
              Topic 02 · Professional Legal Drafting
            </div>

            <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-[1.13] tracking-tight sm:text-6xl">
              Legal Drafting Principles and Language
              <span className="text-[#b69a65]">.</span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-[#172b3a]/65">
              Effective legal drafting depends on more than formal vocabulary.
              It requires careful word choice, logical sentence construction
              and consistent expression. Learn how to communicate legal
              meaning clearly without sacrificing accuracy or precision.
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
                <p className="mt-2 text-sm font-medium">02 of 12</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">
                  Focus
                </p>
                <p className="mt-2 text-sm font-medium">
                  Language and Expression
                </p>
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
                "Apply core drafting principles",
                "Use plain and precise language",
                "Construct effective sentences",
                "Avoid ambiguity",
                "Maintain consistency",
                "Revise unclear expressions",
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
          <section id="principles" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              01 · Core principles
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Core principles of legal drafting
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Legal drafting should communicate the intended meaning in a
              way that is accurate, understandable and suitable for its
              purpose. The exact balance between brevity, detail and formality
              depends on the document being prepared.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {principles.map((item) => (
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

            <div className="mt-8 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-8">
                Formal language is not the same as effective legal language.
                A document should be judged by how accurately it communicates
                its intended meaning.
              </p>
            </div>
          </section>

          <section id="plain-language" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              02 · Plain language
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Plain language and legal terminology
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Plain language aims to make information understandable to its
              intended reader. In legal drafting, this means avoiding
              unnecessary complexity while preserving technical terms that
              have a specific legal meaning.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              When legal terminology is necessary
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Expressions such as consideration, indemnity, jurisdiction,
              limitation, injunction and fiduciary duty may carry specific
              legal meanings. Replacing them with casual alternatives can
              sometimes change or weaken the intended meaning.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              When simpler language is better
            </h3>
            <div className="mt-5 space-y-4">
              {[
                ["Prior to", "Before"],
                ["In the event that", "If"],
                ["For the purpose of", "To"],
                ["At this point in time", "Now"],
                ["In accordance with", "Under, where legally appropriate"],
              ].map(([formal, simple]) => (
                <div
                  key={formal}
                  className="grid grid-cols-2 border-b border-[#172b3a]/10 py-3 text-sm"
                >
                  <span className="text-[#172b3a]/50">{formal}</span>
                  <span className="font-medium">{simple}</span>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm leading-7 text-[#172b3a]/55">
              These are general language suggestions, not automatic
              substitutions. The appropriate wording depends on context and
              whether a particular expression has a specific legal function.
            </p>
          </section>

          <section id="clarity" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              03 · Clarity and precision
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Clarity and precision
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Clarity concerns how easily a reader can understand a
              statement. Precision concerns how accurately the statement
              expresses the intended meaning. Both are necessary.
            </p>

            <div className="mt-8 border border-[#172b3a]/10 bg-[#fbf9f4] p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#9b8050]">
                Illustrative comparison
              </p>
              <div className="mt-5">
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">
                  Unclear
                </p>
                <p className="mt-2 font-serif text-xl">
                  The payment should be made shortly.
                </p>
                <p className="mt-2 text-sm leading-7 text-[#172b3a]/55">
                  The word "shortly" does not establish a definite deadline.
                </p>
              </div>
              <div className="my-6 border-t border-[#172b3a]/10" />
              <div>
                <p className="text-xs uppercase tracking-wider text-[#9b8050]">
                  More precise
                </p>
                <p className="mt-2 font-serif text-xl">
                  The payment must be made within 15 calendar days after
                  receipt of the invoice.
                </p>
                <p className="mt-2 text-sm leading-7 text-[#172b3a]/55">
                  The revised wording identifies the obligation and a defined
                  period. The actual deadline should be selected according to
                  the agreement and relevant instructions.
                </p>
              </div>
            </div>

            <h3 className="mt-8 font-serif text-2xl">
              Questions that improve precision
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Who is responsible for the action?</li>
              <li>• What exactly must be done?</li>
              <li>• When must it be done?</li>
              <li>• What conditions apply?</li>
              <li>• How will completion or compliance be determined?</li>
            </ul>
          </section>

          <section id="sentences" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              04 · Sentence construction
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Sentence construction
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Long sentences are not automatically wrong in legal writing.
              However, a sentence containing several unrelated obligations,
              conditions and exceptions can become difficult to interpret.
              Organise each sentence around a clear idea.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Use direct sentence structures
            </h3>
            <div className="mt-5 space-y-5">
              <div className="border-l-2 border-[#b69a65] pl-5">
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">
                  Less direct
                </p>
                <p className="mt-2 leading-7 text-[#172b3a]/70">
                  The documents are required to be submitted by the applicant
                  before the expiry of the prescribed period.
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                  More direct
                </p>
                <p className="mt-2 leading-7">
                  The applicant must submit the documents before the
                  prescribed period expires.
                </p>
              </div>

              <div className="border-l-2 border-[#b69a65] pl-5">
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">
                  Less direct
                </p>
                <p className="mt-2 leading-7 text-[#172b3a]/70">
                  It is necessary for the contractor to ensure that the
                  materials are delivered.
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                  More direct
                </p>
                <p className="mt-2 leading-7">
                  The contractor must ensure delivery of the materials.
                </p>
              </div>
            </div>

            <h3 className="mt-8 font-serif text-2xl">
              Keep related ideas together
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              A sentence should not force the reader to connect several
              distant ideas. Separate distinct obligations or conditions
              where doing so improves understanding, provided that the
              relationship between them remains clear.
            </p>
          </section>

          <section id="ambiguity" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              05 · Ambiguity
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Avoiding ambiguity
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Ambiguity arises when wording permits more than one reasonable
              interpretation. In legal documents, uncertainty can affect how
              an obligation, right or instruction is understood.
            </p>

            <div className="mt-8 space-y-5">
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <h3 className="font-serif text-xl">Unclear reference</h3>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                  "The supplier shall notify the purchaser when it receives
                  the approval."
                </p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/55">
                  The word "it" may be unclear if the surrounding context
                  does not identify who receives the approval.
                </p>
                <p className="mt-4 text-sm leading-7">
                  <strong className="text-[#9b8050]">Improvement:</strong>{" "}
                  Identify the party directly: "The supplier shall notify
                  the purchaser when the supplier receives the approval."
                </p>
              </div>

              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <h3 className="font-serif text-xl">Uncertain time period</h3>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                  "The response must be provided within a reasonable time."
                </p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/55">
                  The expression may be intentionally flexible, but it does
                  not specify a fixed period.
                </p>
                <p className="mt-4 text-sm leading-7">
                  <strong className="text-[#9b8050]">Improvement:</strong>{" "}
                  Where the parties intend a fixed deadline, specify the
                  number of days and how the period is calculated. Where
                  flexibility is intended, define the relevant standard
                  where appropriate.
                </p>
              </div>
            </div>

            <h3 className="mt-8 font-serif text-2xl">
              A practical ambiguity check
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Could a pronoun refer to more than one person or thing?</li>
              <li>• Are deadlines and conditions sufficiently clear?</li>
              <li>• Does a phrase have more than one possible meaning?</li>
              <li>
                • Are exceptions and qualifications attached to the correct
                obligation?
              </li>
              <li>
                • Could a reader reasonably interpret the sentence
                differently from the drafter's intention?
              </li>
            </ul>
          </section>

          <section id="defined-terms" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              06 · Defined terms
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Defined terms and consistency
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Legal documents sometimes define expressions to give them a
              specific meaning within that document. This can make repeated
              references shorter and more consistent.
            </p>

            <div className="mt-8 border border-[#172b3a]/10 bg-[#fbf9f4] p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                Illustrative clause
              </p>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                "ABC Private Limited, referred to in this Agreement as the
                'Company', agrees to provide the services described in
                Schedule A."
              </p>
              <p className="mt-5 text-sm leading-7 text-[#172b3a]/55">
                The expression "Company" is introduced as a defined term.
                Later provisions can use that expression consistently.
              </p>
            </div>

            <h3 className="mt-8 font-serif text-2xl">
              Good practices for defined terms
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Define a term when it has a useful, specific function.</li>
              <li>• Avoid defining ordinary expressions unnecessarily.</li>
              <li>• Use the defined expression consistently.</li>
              <li>
                • Do not use two different terms for the same party without a
                clear reason.
              </li>
              <li>
                • Check that the definition matches how the expression is
                used later.
              </li>
            </ul>

            <p className="mt-6 text-sm leading-7 text-[#172b3a]/55">
              Capitalisation and definition conventions vary by document
              type and drafting style. Follow the relevant instructions or
              established format.
            </p>
          </section>

          <section id="grammar" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              07 · Technical accuracy
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Grammar, punctuation and formatting
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Grammar and punctuation are not merely cosmetic. A misplaced
              comma, inconsistent reference or unclear list can affect how
              a provision is read. Formatting also helps readers locate
              information and understand the document's structure.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Pay attention to these areas
            </h3>
            <div className="mt-6 space-y-4">
              {[
                [
                  "Punctuation",
                  "Use punctuation carefully so that clauses and conditions are easy to follow.",
                ],
                [
                  "Capitalisation",
                  "Apply consistent capitalisation to headings, defined terms and proper names.",
                ],
                [
                  "Numbering",
                  "Use a logical and consistent numbering system for clauses, sections and subparagraphs.",
                ],
                [
                  "Lists",
                  "Make sure items in a list follow a consistent grammatical structure.",
                ],
                [
                  "Dates and numbers",
                  "Use an unambiguous and consistent format for dates, amounts and measurements.",
                ],
                [
                  "Cross-references",
                  "Check that references to other clauses, schedules or attachments point to the correct location.",
                ],
              ].map(([title, description]) => (
                <div
                  key={title}
                  className="flex gap-5 border-b border-[#172b3a]/10 pb-4"
                >
                  <span className="mt-1 text-[#b69a65]">◆</span>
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

          <section id="tone" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              08 · Professional tone
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Tone and professional expression
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Legal documents generally require a professional tone.
              However, professional does not mean aggressive, unnecessarily
              formal or difficult to read. The appropriate tone depends on
              the document's purpose, recipient and context.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <h3 className="font-serif text-xl">Avoid</h3>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/60">
                  Emotional accusations, personal remarks, exaggerated
                  claims and unnecessarily hostile expressions.
                </p>
              </div>
              <div className="border border-[#b69a65]/40 bg-[#fbf9f4] p-6">
                <h3 className="font-serif text-xl">Prefer</h3>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/60">
                  Neutral, factual and appropriately firm language supported
                  by relevant information and legal grounds.
                </p>
              </div>
            </div>

            <div className="mt-7 border-l-2 border-[#b69a65] pl-6">
              <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">
                Illustrative comparison
              </p>
              <p className="mt-3 leading-7 text-[#172b3a]/60">
                "Your completely dishonest conduct is unacceptable."
              </p>
              <p className="mt-3 leading-7">
                "The records indicate that the agreed payment has not been
                received. Please provide an explanation and confirm the
                proposed date of payment."
              </p>
              <p className="mt-3 text-sm leading-7 text-[#172b3a]/55">
                The revised version communicates the issue directly without
                relying on an unsupported personal accusation.
              </p>
            </div>
          </section>

          <section id="revision" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              09 · Revision
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Revising and improving legal language
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A first draft should be treated as a working version.
              Reviewing the document helps identify unnecessary words,
              unclear expressions, inconsistent terminology and missing
              information.
            </p>

            <div className="mt-8 space-y-5">
              {revisions.map((item, index) => (
                <div
                  key={item.heading}
                  className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    Revision {index + 1}
                  </span>
                  <h3 className="mt-3 font-serif text-xl">{item.heading}</h3>
                  <div className="mt-5">
                    <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">
                      Before
                    </p>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">
                      {item.before}
                    </p>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs uppercase tracking-wider text-[#9b8050]">
                      After
                    </p>
                    <p className="mt-2 text-sm leading-7">{item.after}</p>
                  </div>
                  <p className="mt-4 border-t border-[#172b3a]/10 pt-4 text-sm leading-7 text-[#172b3a]/55">
                    {item.explanation}
                  </p>
                </div>
              ))}
            </div>

            <h3 className="mt-9 font-serif text-2xl">
              A useful revision sequence
            </h3>
            <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/65">
              <li>Check whether the document achieves its intended purpose.</li>
              <li>Review the accuracy of facts and legal references.</li>
              <li>Examine structure and logical sequence.</li>
              <li>Improve unclear or unnecessarily complex sentences.</li>
              <li>Check defined terms, punctuation and formatting.</li>
              <li>Read the document again from the intended reader's perspective.</li>
            </ol>
          </section>

          <section id="mistakes" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              10 · Common mistakes
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Common language-related mistakes
            </h2>

            <div className="mt-7 space-y-4">
              {[
                [
                  "Using legal jargon without necessity",
                  "Use technical expressions where they carry a specific meaning, and explain unfamiliar terms when appropriate.",
                ],
                [
                  "Writing unnecessarily long sentences",
                  "Separate different ideas and obligations where doing so improves understanding.",
                ],
                [
                  "Using vague expressions",
                  "Replace uncertain words with specific details where the document requires certainty.",
                ],
                [
                  "Changing terminology throughout",
                  "Use consistent party names, defined terms and expressions.",
                ],
                [
                  "Relying only on spell-checking",
                  "Review meaning, legal terminology, references and factual accuracy manually.",
                ],
                [
                  "Editing without checking legal effect",
                  "Ensure that language changes do not unintentionally alter rights, duties or conditions.",
                ],
              ].map(([mistake, correction]) => (
                <div
                  key={mistake}
                  className="border border-[#172b3a]/10 p-6"
                >
                  <h3 className="font-medium">{mistake}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                    <span className="font-medium text-[#9b8050]">
                      Improvement:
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
                Improve the wording
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A draft agreement contains the following sentence:
              </p>
              <blockquote className="mt-5 border-l-2 border-[#b69a65] pl-5 font-serif text-xl leading-8">
                "The supplier shall deliver the materials soon and the
                purchaser should make payment after the same is completed."
              </blockquote>

              <h4 className="mt-8 font-medium">Your task</h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>Identify the vague expressions.</li>
                <li>Identify the unclear obligation or timing.</li>
                <li>Rewrite the sentence using more precise language.</li>
                <li>
                  Identify what additional information is needed before
                  finalising it.
                </li>
              </ol>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal a suggested revision
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    <strong className="text-[#172b3a]">
                      Illustrative revision:
                    </strong>
                  </p>
                  <p className="font-medium text-[#172b3a]">
                    "The supplier must deliver the materials by 30 June 2027.
                    The purchaser must make payment within 10 calendar days
                    after the materials have been delivered and accepted in
                    accordance with this Agreement."
                  </p>
                  <p>
                    The revised wording identifies a delivery deadline,
                    payment period and acceptance condition. These details
                    are illustrative only and must not be treated as agreed
                    contractual terms.
                  </p>
                  <p>
                    Before finalising the clause, the drafter would need to
                    confirm the actual delivery date, payment period,
                    acceptance procedure, consequences of delay and any
                    relevant contractual conditions.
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
                    "1. What is the main purpose of plain language in legal drafting?",
                  options: [
                    "To remove every legal term",
                    "To make legal meaning understandable without unnecessary complexity",
                    "To make documents informal",
                    "To shorten every document regardless of purpose",
                  ],
                  answer:
                    "To make legal meaning understandable without unnecessary complexity.",
                  explanation:
                    "Plain language improves understanding while retaining necessary legal terminology and meaning.",
                },
                {
                  question: "2. Which expression is generally more precise?",
                  options: [
                    "Payment shall be made soon",
                    "Payment should be made when possible",
                    "Payment must be made within 15 calendar days after receipt of the invoice",
                    "Payment must be made at the appropriate time",
                  ],
                  answer:
                    "Payment must be made within 15 calendar days after receipt of the invoice.",
                  explanation:
                    "It identifies a definite period and the event from which the period begins.",
                },
                {
                  question: "3. Why are defined terms used?",
                  options: [
                    "To make a document longer",
                    "To replace every ordinary word",
                    "To give an expression a specific meaning within the document",
                    "To avoid identifying the parties",
                  ],
                  answer:
                    "To give an expression a specific meaning within the document.",
                  explanation:
                    "Defined terms can make repeated references shorter and more consistent.",
                },
                {
                  question: "4. What is a drafting ambiguity?",
                  options: [
                    "A clear statement",
                    "A phrase that permits more than one reasonable interpretation",
                    "A correctly numbered clause",
                    "A verified legal reference",
                  ],
                  answer:
                    "A phrase that permits more than one reasonable interpretation.",
                  explanation:
                    "Ambiguous wording can create uncertainty about the intended meaning.",
                },
                {
                  question: "5. What should happen during revision?",
                  options: [
                    "Only spelling should be checked",
                    "The document should be made more complicated",
                    "Language, accuracy, structure and consistency should be reviewed",
                    "All legal terminology should be removed",
                  ],
                  answer:
                    "Language, accuracy, structure and consistency should be reviewed.",
                  explanation:
                    "Revision should improve the document without unintentionally changing its legal effect.",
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
                • Effective legal language prioritises clarity, precision
                and accuracy.
              </li>
              <li>
                • Plain language should preserve necessary legal meaning.
              </li>
              <li>
                • Specific wording helps reduce uncertainty and ambiguity.
              </li>
              <li>
                • Defined terms and consistent formatting improve document
                coherence.
              </li>
              <li>
                • Revision must improve expression without unintentionally
                changing legal effect.
              </li>
            </ul>
          </section>

          <div className="border-t border-[#172b3a]/10 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Content and review note
            </p>
            <p className="mt-4 text-sm leading-7 text-[#172b3a]/55">
              This is an introductory educational resource. Drafting
              conventions vary by jurisdiction, document type and
              professional context. The examples are illustrative and
              should not be copied as operative legal clauses without
              checking the relevant facts, applicable law and requirements.
              Formal legal and academic review is required before publication
              as an authoritative resource.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-5 border-t border-[#172b3a]/10 pt-8 sm:flex-row sm:items-center">
            <Link
              href="/professional-legal-drafting/foundations-of-legal-drafting"
              className="text-sm text-[#172b3a]/60 transition hover:text-[#9b8050]"
            >
              ← Previous: Foundations of Legal Drafting
            </Link>
            <Link
              href="/professional-legal-drafting/drafting-legal-notices"
              className="inline-flex items-center justify-center bg-[#172b3a] px-6 py-4 text-sm font-medium text-[#f6f3eb] transition hover:bg-[#294456]"
            >
              Next: Drafting Legal Notices <span className="ml-3">→</span>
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
