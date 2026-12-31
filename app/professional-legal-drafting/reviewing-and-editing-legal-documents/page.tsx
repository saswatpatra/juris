
/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";

export const metadata = {
  title: "Reviewing and Editing Legal Documents | JurisGuide",
  description:
    "Learn how to review, edit and proofread legal documents for accuracy, clarity, consistency, structure and professional quality.",
};

const sections = [
  { id: "understanding", title: "Understanding legal document review" },
  { id: "objectives", title: "Objectives of reviewing legal documents" },
  { id: "review-types", title: "Types of legal document review" },
  { id: "substantive", title: "Substantive and legal review" },
  { id: "structure", title: "Reviewing document structure" },
  { id: "language", title: "Editing legal language" },
  { id: "accuracy", title: "Checking accuracy and consistency" },
  { id: "citations", title: "Reviewing citations and authorities" },
  { id: "proofreading", title: "Proofreading and finalisation" },
  { id: "mistakes", title: "Common reviewing mistakes" },
  { id: "exercise", title: "Practical document review exercise" },
  { id: "test", title: "Test your understanding" },
];

export default function ReviewingAndEditingLegalDocumentsPage() {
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
          <span className="text-[#172b3a]/80">Reviewing and Editing Legal Documents</span>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-14 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8050]">
              <span className="h-px w-9 bg-[#b69a65]" />
              Topic 10 · Professional Legal Drafting
            </div>

            <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-[1.13] tracking-tight sm:text-6xl">
              Reviewing and Editing Legal Documents
              <span className="text-[#b69a65]">.</span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-[#172b3a]/65">
              A well-drafted legal document is not complete simply
              because the first draft has been written. Review and
              editing help identify legal weaknesses, unclear
              expressions, factual errors, inconsistent terminology
              and structural problems before a document is finalised.
            </p>

            <div className="mt-10 flex flex-wrap gap-8 border-y border-[#172b3a]/10 py-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Section</p>
                <p className="mt-2 text-sm font-medium">Professional Skills</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Module</p>
                <p className="mt-2 text-sm font-medium">10 of 12</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Focus</p>
                <p className="mt-2 text-sm font-medium">Review and Quality Control</p>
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
                "Understand the review process",
                "Identify substantive legal weaknesses",
                "Improve document structure",
                "Edit unclear legal language",
                "Verify facts and legal authorities",
                "Proofread and finalise documents",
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
              Understanding legal document review
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Legal document review is the systematic examination
              of a document to determine whether it is accurate,
              complete, clear, internally consistent and suitable
              for its intended purpose.
            </p>

            <p className="mt-5 leading-8 text-[#172b3a]/70">
              Editing improves the document by correcting weaknesses
              in its language, organisation, presentation and
              expression. Proofreading is a narrower activity
              focused mainly on identifying surface-level errors
              such as spelling, punctuation and formatting problems.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ["Review", "Examine the document's substance, accuracy and suitability."],
                ["Editing", "Improve structure, language, clarity and consistency."],
                ["Proofreading", "Identify typographical, grammatical and formatting errors."],
              ].map(([title, description]) => (
                <div key={title} className="border border-[#b69a65]/30 bg-[#fbf9f4] p-5">
                  <h3 className="font-serif text-xl">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">{description}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-8 font-serif text-2xl">Why review matters</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              A drafting error can change the meaning of a contractual
              obligation, weaken an argument, create uncertainty
              about a legal position or cause practical difficulties
              during implementation. Review helps detect these
              problems before the document is relied upon.
            </p>

            <div className="mt-8 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-8">
                Good legal writing is not only about what is included.
                It is also about what has been checked, corrected
                and clarified before the document is used.
              </p>
            </div>
          </section>

          <section id="objectives" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">02 · Purpose</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Objectives of reviewing legal documents
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Review should be guided by the purpose and intended
              use of the document. A contract, legal notice,
              research memorandum and court pleading require
              different kinds of examination.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  title: "Legal accuracy",
                  description:
                    "Check whether legal propositions, statutory references, procedural requirements and authorities are correctly stated.",
                },
                {
                  title: "Factual accuracy",
                  description:
                    "Verify names, dates, amounts, events, descriptions and other factual information against reliable records.",
                },
                {
                  title: "Completeness",
                  description:
                    "Identify missing provisions, arguments, documents, definitions or information necessary for the document's purpose.",
                },
                {
                  title: "Clarity",
                  description:
                    "Ensure that the intended reader can understand the meaning, scope and effect of the document.",
                },
                {
                  title: "Consistency",
                  description:
                    "Check terminology, numbering, dates, defined expressions and references throughout the document.",
                },
                {
                  title: "Professional suitability",
                  description:
                    "Confirm that the document uses an appropriate tone, structure and level of detail for its audience and purpose.",
                },
                {
                  title: "Risk identification",
                  description:
                    "Identify ambiguity, conflicting provisions, unsupported assertions and potential legal or practical risks.",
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

          <section id="review-types" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">03 · Review methods</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Types of legal document review
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A complete review may involve several different
              approaches. They can be conducted separately or
              combined depending on the document and its importance.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  title: "Substantive review",
                  description:
                    "Examines the document's actual content, reasoning, legal effect and whether it achieves its intended purpose.",
                },
                {
                  title: "Legal review",
                  description:
                    "Checks legal propositions, applicable legislation, authorities, jurisdictional requirements and procedural compliance.",
                },
                {
                  title: "Structural review",
                  description:
                    "Examines the sequence of sections, organisation of information, headings and overall document flow.",
                },
                {
                  title: "Language editing",
                  description:
                    "Improves grammar, sentence construction, clarity, tone and readability without changing the intended legal meaning.",
                },
                {
                  title: "Factual verification",
                  description:
                    "Checks factual statements against source documents, instructions, records and other reliable evidence.",
                },
                {
                  title: "Technical review",
                  description:
                    "Examines numbering, cross-references, tables, formatting, annexures and document presentation.",
                },
                {
                  title: "Proofreading",
                  description:
                    "Identifies typographical errors, spelling mistakes, punctuation problems and other final presentation defects.",
                },
              ].map((item, index) => (
                <div key={item.title} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                  <span className="text-xs font-semibold text-[#b69a65]">0{index + 1}</span>
                  <h3 className="mt-3 font-serif text-xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="substantive" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">04 · Legal substance</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Substantive and legal review
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Substantive review asks whether the document is
              legally and logically sound. It goes beyond grammar
              and presentation to examine what the document
              actually communicates.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Check the legal foundation</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Identify the legal rules, statutory provisions,
              judicial decisions and other authorities relied upon.
              Confirm that they are relevant, accurately interpreted
              and applicable to the matter being discussed.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Test the reasoning</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Examine whether the conclusion follows from the facts,
              evidence and legal principles. Identify assumptions,
              gaps in reasoning, unsupported claims and alternative
              interpretations.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Check the intended legal effect</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              In a contract, examine whether obligations, rights,
              conditions and remedies are clearly expressed. In a
              pleading, examine whether the relevant facts,
              grounds and requested relief are properly presented.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Look for missing information</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              A document may contain no obvious grammatical errors
              yet still be incomplete. Check whether essential facts,
              supporting documents, relevant qualifications or
              necessary explanations have been omitted.
            </p>

            <div className="mt-8 border border-[#b69a65]/30 bg-[#fbf9f4] p-7">
              <h3 className="font-serif text-xl">Example: Contract review</h3>
              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A service agreement states that a supplier must
                complete a project but does not identify the
                delivery date, acceptance criteria or procedure
                for handling incomplete work.
              </p>
              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A substantive reviewer should identify these
                omissions because they may create uncertainty
                about performance and the parties' responsibilities.
              </p>
            </div>
          </section>

          <section id="structure" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">05 · Organisation</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Reviewing document structure
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Structure determines how information is organised
              and how easily the reader can follow it. A document
              should present information in a logical sequence
              appropriate to its purpose.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Check the overall organisation</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Does the document begin with the information the reader needs?</li>
              <li>• Are sections arranged in a logical order?</li>
              <li>• Are headings informative and relevant?</li>
              <li>• Are related ideas grouped together?</li>
              <li>• Are repetitive passages removed?</li>
              <li>• Does the conclusion follow from the discussion?</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">Check paragraph organisation</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Each paragraph should contribute to the document's
              purpose. Avoid combining unrelated points in one
              paragraph or dividing a single argument into
              unnecessarily fragmented statements.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Check headings and numbering</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Ensure that headings accurately describe the content
              that follows. Numbering should be consistent, sequential
              and aligned with the document's structure.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Check supporting material</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Verify that annexures, schedules, tables, exhibits
              and appendices are identified correctly and referred
              to in the main text where necessary.
            </p>
          </section>

          <section id="language" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">06 · Language editing</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Editing legal language
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Legal editing should improve readability without
              unintentionally changing the legal meaning.
              Simpler language is generally preferable when it
              communicates the same legal effect accurately.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Remove unnecessary words</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#172b3a]/40">Before editing</p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                  "At this point in time, the parties are required
                  to make payment of the amount due."
                </p>
              </div>
              <div className="border border-[#b69a65]/40 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">After editing</p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                  "The parties must pay the amount due at this time."
                </p>
              </div>
            </div>

            <h3 className="mt-8 font-serif text-2xl">Improve sentence construction</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Break unnecessarily long sentences into manageable
              units. Keep related ideas together and place
              qualifications close to the statements they modify.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Maintain appropriate tone</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Legal documents should use language appropriate
              to their purpose. Avoid emotional, aggressive or
              exaggerated expressions where a precise professional
              statement is more suitable.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Avoid changing legal meaning</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Editing is not simply replacing words with shorter
              alternatives. Words such as "may", "shall", "must"
              and "subject to" can have important consequences
              depending on context. Review their intended legal
              effect before making changes.
            </p>

            <div className="mt-8 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="text-sm leading-7 text-[#172b3a]/70">
                <strong className="text-[#172b3a]">Important:</strong>{" "}
                Never make a language edit that changes a party's
                obligation, the scope of a legal right or the
                meaning of a provision without checking and
                approving the substantive change.
              </p>
            </div>
          </section>

          <section id="accuracy" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">07 · Verification</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Checking accuracy and consistency
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A legal document can appear professionally written
              and still contain incorrect information. Verification
              is essential because factual and technical errors
              may affect the document's reliability.
            </p>

            <div className="mt-8 space-y-4">
              {[
                ["Names and identities", "Verify the correct names, designations, addresses and identities of parties."],
                ["Dates and timelines", "Check dates of events, agreements, notices, deadlines and relevant periods."],
                ["Financial information", "Verify amounts, calculations, payment terms, percentages and totals."],
                ["Defined terms", "Ensure defined expressions are used consistently and retain their intended meaning."],
                ["Internal references", "Check that references to clauses, sections, paragraphs and annexures are correct."],
                ["External references", "Confirm that referenced statutes, regulations, cases and documents exist and are relevant."],
                ["Version control", "Ensure that the reviewed draft is the correct and most recent version."],
              ].map((item, index) => (
                <div key={item[0]} className="flex gap-5 border-b border-[#172b3a]/10 pb-5">
                  <span className="font-serif text-2xl text-[#b69a65]">0{index + 1}</span>
                  <div>
                    <h3 className="font-serif text-xl">{item[0]}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">{item[1]}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="mt-8 font-serif text-2xl">Consistency across the document</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              If a person is described as the "Client" in one section,
              avoid referring to the same person as the "Customer"
              elsewhere unless the distinction is intentional and
              clearly explained.
            </p>
          </section>

          <section id="citations" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">08 · Legal authorities</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Reviewing citations and authorities
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Legal documents often rely on statutes, judicial
              decisions, regulations, official publications
              and other authorities. Their references must be
              checked carefully.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Verify statutory references</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Confirm the correct name and year of the legislation.</li>
              <li>• Check section, subsection and clause numbers.</li>
              <li>• Verify whether the provision has been amended or repealed.</li>
              <li>• Check whether the provision was in force at the relevant time.</li>
              <li>• Examine relevant rules, notifications and delegated legislation.</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">Verify judicial decisions</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Check the case name and citation.</li>
              <li>• Confirm the court and relevant decision date.</li>
              <li>• Read the relevant judgment rather than relying only on a summary.</li>
              <li>• Confirm that the proposition attributed to the court is accurate.</li>
              <li>• Consider subsequent decisions and the current legal position.</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">Use reliable legal sources</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Prefer official legislation, court websites,
              gazettes and authoritative publications when
              verifying legal material. Secondary databases
              can assist research, but important propositions
              should be checked against reliable primary sources.
            </p>

            <div className="mt-7 space-y-3 border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
              <h3 className="font-serif text-xl">Useful Indian legal research sources</h3>
              <a
                href="https://www.indiacode.nic.in/"
                target="_blank"
                rel="noreferrer"
                className="block text-sm text-[#9b8050] hover:underline"
              >
                India Code · Central and state legislation →
              </a>
              <a
                href="https://www.sci.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="block text-sm text-[#9b8050] hover:underline"
              >
                Supreme Court of India →
              </a>
              <a
                href="https://egazette.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="block text-sm text-[#9b8050] hover:underline"
              >
                e-Gazette of India →
              </a>
              <a
                href="https://www.indiankanoon.org/"
                target="_blank"
                rel="noreferrer"
                className="block text-sm text-[#9b8050] hover:underline"
              >
                Indian Kanoon · Secondary research database →
              </a>
              <p className="pt-2 text-xs leading-6 text-[#172b3a]/50">
                Indian Kanoon is a research database, not an official
                government publication. Verify important legal
                material against authoritative sources.
              </p>
            </div>
          </section>

          <section id="proofreading" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">09 · Finalisation</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Proofreading and finalisation
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Proofreading is the final examination of a document
              for errors in spelling, punctuation, grammar,
              formatting and presentation. It should generally
              follow substantive review and editing.
            </p>

            <h3 className="mt-8 font-serif text-2xl">A practical review sequence</h3>

            <div className="mt-7 space-y-3">
              {[
                ["First pass", "Read the document as a whole and check whether it achieves its intended purpose."],
                ["Second pass", "Examine legal substance, factual accuracy and supporting authorities."],
                ["Third pass", "Review structure, paragraph organisation, headings and flow."],
                ["Fourth pass", "Edit sentence construction, language, terminology and consistency."],
                ["Fifth pass", "Verify citations, cross-references, dates, names and supporting documents."],
                ["Final pass", "Proofread spelling, punctuation, formatting and presentation."],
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

            <h3 className="mt-8 font-serif text-2xl">Maintain version control</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Keep track of changes made during review. Use clear
              file names, dates and version numbers. Where several
              people are involved, record who reviewed the document
              and whether outstanding comments have been resolved.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Confirm final approval</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Before a document is issued, signed, filed or published,
              confirm that the appropriate person has reviewed
              and authorised the final version. The required
              approval process depends on the document and
              professional or institutional setting.
            </p>

            <div className="mt-8 border border-[#b69a65]/30 bg-[#fbf9f4] p-7">
              <h3 className="font-serif text-xl">Final document checklist</h3>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#172b3a]/65">
                {[
                  "The document serves its intended purpose.",
                  "Facts and supporting records have been verified.",
                  "Legal authorities and citations have been checked.",
                  "The structure and sequence are logical.",
                  "Language is clear and appropriate.",
                  "Terminology and defined terms are consistent.",
                  "Cross-references and annexures are correct.",
                  "Spelling, grammar and formatting have been checked.",
                  "The correct version has been approved.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-[#b69a65]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="mistakes" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">10 · Common mistakes</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Common reviewing mistakes
            </h2>

            <div className="mt-7 space-y-4">
              {[
                [
                  "Focusing only on grammar",
                  "Review legal substance, facts, reasoning and completeness before concentrating on surface-level language.",
                ],
                [
                  "Changing legal meaning while editing",
                  "Check the legal effect of a proposed change before replacing defined or operative language.",
                ],
                [
                  "Assuming citations are correct",
                  "Verify every important legal reference against a reliable source.",
                ],
                [
                  "Ignoring document instructions",
                  "Check the purpose, audience, requested format and applicable requirements before making revisions.",
                ],
                [
                  "Overediting clear language",
                  "Avoid unnecessary changes that make a document longer or alter its intended meaning.",
                ],
                [
                  "Missing inconsistencies",
                  "Check names, amounts, dates, defined terms, numbering and references throughout the document.",
                ],
                [
                  "Proofreading only once",
                  "Use separate review passes to examine substance, structure, language and final presentation.",
                ],
                [
                  "Failing to check the final version",
                  "Confirm that all approved changes are included and no outdated draft is circulated.",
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
              Practical legal document review exercise
            </h2>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#fbf9f4] p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Scenario</span>
              <h3 className="mt-4 font-serif text-2xl">
                Reviewing a service agreement
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A small business has prepared an agreement with
                a website development service provider. The draft
                contains the following clauses:
              </p>

              <div className="mt-6 space-y-4">
                <div className="border border-[#172b3a]/10 bg-[#f6f3eb] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#172b3a]/40">Clause 1</p>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                    "The developer will complete the website
                    as soon as possible."
                  </p>
                </div>
                <div className="border border-[#172b3a]/10 bg-[#f6f3eb] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#172b3a]/40">Clause 2</p>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                    "The client shall pay ₹40,000 for the project.
                    The amount payable under this agreement shall
                    be ₹45,000."
                  </p>
                </div>
                <div className="border border-[#172b3a]/10 bg-[#f6f3eb] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#172b3a]/40">Clause 3</p>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                    "The Client shall provide the required materials.
                    The customer shall approve the final website."
                  </p>
                </div>
                <div className="border border-[#172b3a]/10 bg-[#f6f3eb] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#172b3a]/40">Clause 4</p>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                    "The developer shall provide the website.
                    The details of the work shall be decided later."
                  </p>
                </div>
              </div>

              <h4 className="mt-8 font-medium">Your task</h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>Identify the ambiguity in Clause 1.</li>
                <li>Identify the inconsistent payment amounts in Clause 2.</li>
                <li>Identify the inconsistent terminology in Clause 3.</li>
                <li>Identify the missing information in Clause 4.</li>
                <li>Suggest the additional information required before finalising the agreement.</li>
                <li>Prepare a review note identifying the issues and recommended corrections.</li>
              </ol>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal the suggested review findings
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    <strong className="text-[#172b3a]">Clause 1:</strong>{" "}
                    "As soon as possible" does not establish a definite
                    delivery date or measurable timeline. The parties
                    should agree on a clear completion date or
                    milestone schedule.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Clause 2:</strong>{" "}
                    The agreement refers to two different payment
                    amounts. The correct agreed amount and payment
                    schedule must be confirmed before execution.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Clause 3:</strong>{" "}
                    The terms "Client" and "customer" appear to refer
                    to the same party. Defined terminology should
                    be used consistently.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Clause 4:</strong>{" "}
                    The scope of work is incomplete. The agreement
                    should identify deliverables, technical
                    requirements, acceptance criteria and relevant
                    responsibilities.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Overall finding:</strong>{" "}
                    The document requires substantive revision,
                    confirmation of commercial terms and further
                    review before it is ready for execution.
                  </p>
                  <p>
                    These are illustrative review findings.
                    The final terms must reflect the parties'
                    actual agreement and applicable law.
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
                  question: "1. What is the main purpose of reviewing a legal document?",
                  options: [
                    "To increase its length",
                    "To check accuracy, completeness, clarity and suitability",
                    "To remove every technical legal term",
                    "To change the original objective",
                  ],
                  answer: "To check accuracy, completeness, clarity and suitability.",
                  explanation:
                    "Review examines whether a document is reliable and fit for its intended purpose.",
                },
                {
                  question: "2. Which activity primarily focuses on spelling and punctuation?",
                  options: [
                    "Substantive review",
                    "Legal research",
                    "Proofreading",
                    "Policy analysis",
                  ],
                  answer: "Proofreading.",
                  explanation:
                    "Proofreading focuses on surface-level errors in language and presentation.",
                },
                {
                  question: "3. What should a reviewer do when a statutory citation appears incorrect?",
                  options: [
                    "Ignore it if the paragraph reads well",
                    "Replace it with a guessed citation",
                    "Verify it against a reliable legal source",
                    "Remove every statutory reference",
                  ],
                  answer: "Verify it against a reliable legal source.",
                  explanation:
                    "Legal references should be checked against authoritative material rather than assumed to be correct.",
                },
                {
                  question: "4. Why is consistency in defined terms important?",
                  options: [
                    "It makes the document longer",
                    "It helps avoid uncertainty about who or what a term refers to",
                    "It eliminates the need for definitions",
                    "It makes every clause identical",
                  ],
                  answer: "It helps avoid uncertainty about who or what a term refers to.",
                  explanation:
                    "Consistent terminology makes the document easier to understand and interpret.",
                },
                {
                  question: "5. What should happen before a final document is issued?",
                  options: [
                    "Only the first draft should be saved",
                    "All review comments should be ignored",
                    "The correct version should be checked and appropriately approved",
                    "The document should be shortened regardless of purpose",
                  ],
                  answer: "The correct version should be checked and appropriately approved.",
                  explanation:
                    "Version control and appropriate approval help prevent errors and unauthorised changes in the final document.",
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
              <li>• Review examines the substance, accuracy and suitability of a legal document.</li>
              <li>• Editing improves structure, clarity, language and consistency.</li>
              <li>• Proofreading identifies final errors in spelling, grammar and presentation.</li>
              <li>• Legal authorities, facts and supporting documents must be verified.</li>
              <li>• Editing should not unintentionally change legal meaning.</li>
              <li>• Version control and appropriate approval are important before finalisation.</li>
            </ul>
          </section>

          <div className="border-t border-[#172b3a]/10 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Content and review note
            </p>
            <p className="mt-4 text-sm leading-7 text-[#172b3a]/55">
              This is an introductory educational resource, not
              legal advice or a substitute for professional review.
              Actual legal documents must be checked against the
              applicable law, jurisdiction, facts, procedural
              requirements and professional standards. Legal
              interpretation and approval should be undertaken
              by appropriately qualified persons where required.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-5 border-t border-[#172b3a]/10 pt-8 sm:flex-row sm:items-center">
            <Link
              href="/professional-legal-drafting/legislative-and-policy-drafting"
              className="text-sm text-[#172b3a]/60 transition hover:text-[#9b8050]"
            >
              ← Previous: Legislative and Policy Drafting
            </Link>
            <Link
              href="/professional-legal-drafting/practical-legal-drafting-exercises"
              className="inline-flex items-center justify-center bg-[#172b3a] px-6 py-4 text-sm font-medium text-[#f6f3eb] transition hover:bg-[#294456]"
            >
              Next: Practical Legal Drafting Exercises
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
