
/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";

export const metadata = {
  title: "Drafting Affidavits and Declarations | JurisGuide",
  description:
    "Learn how to draft affidavits and declarations, organise factual statements, understand verification, identify supporting documents and review formal requirements.",
};

const sections = [
  { id: "understanding", title: "Understanding affidavits and declarations" },
  { id: "purpose", title: "Purpose and importance" },
  { id: "types", title: "Common types of affidavits" },
  { id: "preparation", title: "Before drafting an affidavit" },
  { id: "structure", title: "Structure of an affidavit" },
  { id: "contents", title: "Essential contents" },
  { id: "verification", title: "Verification and oath" },
  { id: "exhibits", title: "Documents and exhibits" },
  { id: "review", title: "Reviewing and finalising an affidavit" },
  { id: "mistakes", title: "Common drafting mistakes" },
  { id: "exercise", title: "Practical drafting exercise" },
  { id: "test", title: "Test your understanding" },
];

const elements = [
  {
    number: "01",
    title: "Title and identification",
    description:
      "Identifies the document and, where relevant, the proceeding or matter in which it is being submitted.",
  },
  {
    number: "02",
    title: "Deponent's details",
    description:
      "Identifies the person making the statement and includes relevant particulars required by the applicable format.",
  },
  {
    number: "03",
    title: "Personal knowledge and capacity",
    description:
      "Explains the deponent's relationship to the matter and the basis on which the statements are made.",
  },
  {
    number: "04",
    title: "Numbered paragraphs",
    description:
      "Organises the relevant facts into clear, separate and logically ordered statements.",
  },
  {
    number: "05",
    title: "Supporting documents",
    description:
      "Identifies relevant annexures or exhibits and connects them to the statements they support.",
  },
  {
    number: "06",
    title: "Verification",
    description:
      "States the basis on which the deponent confirms the contents, in the manner required by applicable rules.",
  },
  {
    number: "07",
    title: "Signature",
    description:
      "Provides the deponent's signature or other permitted authentication.",
  },
  {
    number: "08",
    title: "Attestation or administration of oath",
    description:
      "Records the required oath, affirmation or attestation by an authorised person, where applicable.",
  },
];

export default function AffidavitsAndDeclarationsPage() {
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
            Affidavits and Declarations
          </span>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-14 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8050]">
              <span className="h-px w-9 bg-[#b69a65]" />
              Topic 05 · Professional Legal Drafting
            </div>

            <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-[1.13] tracking-tight sm:text-6xl">
              Drafting Affidavits and Declarations
              <span className="text-[#b69a65]">.</span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-[#172b3a]/65">
              Affidavits and declarations record formal statements of fact
              for legal, administrative and other official purposes. Learn
              how to organise factual statements, distinguish personal
              knowledge from information received, identify supporting
              documents and understand verification requirements.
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
                <p className="mt-2 text-sm font-medium">05 of 12</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">
                  Focus
                </p>
                <p className="mt-2 text-sm font-medium">Formal Statements</p>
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
                "Understand affidavits and declarations",
                "Identify their common uses",
                "Organise factual statements",
                "Draft clear numbered paragraphs",
                "Understand verification and attestation",
                "Review supporting documents",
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
              Understanding affidavits and declarations
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              An affidavit is a written statement of facts that a person
              formally swears or affirms to be true before a person
              authorised to administer an oath or affirmation. It may be
              used in court proceedings, administrative processes and
              other matters where a formal statement is required or
              permitted.
            </p>

            <p className="mt-5 leading-8 text-[#172b3a]/70">
              A declaration is a formal statement made by a person.
              Depending on the applicable law or procedure, it may be
              sworn, affirmed, signed without an oath or made in another
              prescribed form. The legal significance of a declaration
              depends on the context in which it is used.
            </p>

            <div className="mt-8 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-8">
                The central responsibility in affidavit drafting is
                accuracy. Every statement must have a clear factual basis
                and must not misrepresent what the deponent knows.
              </p>
            </div>

            <h3 className="mt-8 font-serif text-2xl">
              Affidavit and declaration
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#b69a65]/40 bg-[#fbf9f4] p-6">
                <h4 className="font-serif text-xl">Affidavit</h4>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                  A formal written statement made under oath or affirmation,
                  subject to the applicable procedure and legal requirements.
                </p>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <h4 className="font-serif text-xl">Declaration</h4>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                  A formal statement whose required form and legal effect
                  depend on the law, institution or process for which it
                  is made.
                </p>
              </div>
            </div>

            <h3 className="mt-8 font-serif text-2xl">
              Who is a deponent?
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              The person who makes an affidavit is known as the deponent.
              The deponent is responsible for the truthfulness and accuracy
              of the statements made in the document.
            </p>
          </section>

          <section id="purpose" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              02 · Purpose
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Purpose and importance
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Affidavits and declarations provide a formal record of
              information or facts. They may be required by courts,
              government authorities, institutions or other bodies
              depending on the applicable process.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  title: "Presenting facts in legal proceedings",
                  description:
                    "An affidavit may place factual information before a court or tribunal in accordance with the applicable procedural rules.",
                },
                {
                  title: "Supporting applications",
                  description:
                    "It may accompany an application or petition by providing relevant factual information.",
                },
                {
                  title: "Confirming identity or status",
                  description:
                    "A prescribed affidavit or declaration may be used in certain administrative or institutional processes.",
                },
                {
                  title: "Recording specific events",
                  description:
                    "It may record a person's account of an event, transaction or circumstance.",
                },
                {
                  title: "Supporting documentary records",
                  description:
                    "It may identify and accompany documents that are relevant to the statements being made.",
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
              An affidavit is not automatically accepted as proof of every
              statement it contains. Its admissibility, evidentiary value
              and use depend on the applicable law and procedural rules.
            </p>
          </section>

          <section id="types" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              03 · Types of affidavits
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Common types of affidavits
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Affidavits are used in different legal and administrative
              settings. Their purpose and format depend on the specific
              requirement.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Affidavit in support of an application",
                  description:
                    "Provides factual information relevant to an application or request before a court or authority.",
                },
                {
                  title: "Affidavit of evidence",
                  description:
                    "Contains statements intended to serve as evidence where the applicable procedural rules permit.",
                },
                {
                  title: "Affidavit of residence",
                  description:
                    "May be used to confirm residence or address for a specified legal or administrative purpose.",
                },
                {
                  title: "Affidavit of identity",
                  description:
                    "May record identity-related facts where an authorised process requires such a statement.",
                },
                {
                  title: "Affidavit concerning documents",
                  description:
                    "May explain the origin, possession, loss or other relevant circumstances concerning documents.",
                },
                {
                  title: "Affidavit of service",
                  description:
                    "May record how and when a document was served, subject to the relevant procedural requirements.",
                },
                {
                  title: "Affidavit of relationship",
                  description:
                    "May state facts concerning a family or other relationship for a particular process.",
                },
                {
                  title: "Declaration of truth",
                  description:
                    "A formal declaration confirming the truth or accuracy of specified information where the prescribed process permits it.",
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
                <strong className="text-[#172b3a]">Important:</strong>{" "}
                These are descriptive categories, not a universal list of
                legally recognised affidavit formats. Some institutions
                prescribe their own forms and terminology.
              </p>
            </div>
          </section>

          <section id="preparation" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              04 · Preparation
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Before drafting an affidavit
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              The drafter must first understand why the affidavit is
              required, who will make it and which facts need to be
              established. A generic format should never be treated as
              a substitute for these checks.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Step 1: Identify the purpose
            </h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Determine whether the affidavit is intended for a court,
              tribunal, government department, institution or another
              recipient. Identify the particular issue it must address.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Step 2: Identify the deponent
            </h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Establish who will make the statement, their relationship
              to the matter and whether they have personal knowledge
              of the relevant facts.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Step 3: Collect relevant information
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Relevant dates and events.</li>
              <li>• Names and identities of persons involved.</li>
              <li>• Contracts, receipts and official records.</li>
              <li>• Letters, emails and other communications.</li>
              <li>• Copies of documents that may need to be attached.</li>
              <li>• Any prescribed form or instructions from the recipient.</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">
              Step 4: Establish the basis of each statement
            </h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Determine whether each statement is based on the deponent's
              personal knowledge, information received from another source
              or a document. The distinction should be clear.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Step 5: Check the applicable requirements
            </h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Verify the required format, verification wording, oath or
              affirmation procedure, authorised attesting person and
              any applicable filing or submission rules.
            </p>

            <div className="mt-8 border border-[#b69a65]/30 bg-[#fbf9f4] p-7">
              <h3 className="font-serif text-xl">Pre-drafting checklist</h3>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#172b3a]/65">
                {[
                  "The purpose and recipient are identified.",
                  "The deponent's identity and capacity are verified.",
                  "Relevant facts have been collected.",
                  "The basis of each factual statement is understood.",
                  "Supporting documents have been reviewed.",
                  "The prescribed format has been checked.",
                  "Verification and attestation requirements are confirmed.",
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
              Structure of an affidavit
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A typical affidavit is organised into an identification
              section, factual paragraphs, verification and attestation.
              The actual format depends on the relevant court, authority
              or procedure.
            </p>

            <div className="mt-8 space-y-3">
              {[
                ["01", "Heading", "Identifies the document and the relevant proceeding or matter, where applicable."],
                ["02", "Deponent's particulars", "Provides the identity and required details of the person making the statement."],
                ["03", "Introductory statement", "Explains the deponent's identity and connection to the matter."],
                ["04", "Factual statements", "Sets out the relevant facts in separate, numbered paragraphs."],
                ["05", "Supporting documents", "Identifies attached documents or exhibits where relevant."],
                ["06", "Verification", "States which facts are based on personal knowledge and which are based on information or records."],
                ["07", "Signature", "Provides the deponent's signature or permitted authentication."],
                ["08", "Jurat or attestation", "Records the oath, affirmation or attestation in the prescribed manner, where required."],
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

          <section id="contents" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              06 · Essential contents
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Essential contents of an affidavit
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              The content should be limited to relevant facts that the
              deponent can properly state. Each paragraph should have
              a clear purpose.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Identify the deponent correctly
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Include the particulars required by the relevant format.
              Avoid unnecessary personal information that is not
              required for the purpose of the affidavit.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Use numbered factual paragraphs
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Organise facts in a logical sequence. Each paragraph should
              normally deal with one main point, making the statement
              easier to read, verify and refer to.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#b69a65]/40 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                  Better approach
                </p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                  "I am the owner of the premises situated at [address].
                  I purchased the premises under a registered sale deed
                  dated [date]."
                </p>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#172b3a]/40">
                  Less effective approach
                </p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                  "I own the property and there are many things that
                  happened, which are all connected to my ownership."
                </p>
              </div>
            </div>

            <h3 className="mt-8 font-serif text-2xl">
              Distinguish fact from opinion
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              An affidavit should not be filled with speculation,
              unsupported conclusions or irrelevant personal opinions.
              Where an opinion or inference is relevant and permitted,
              its factual basis should be made clear.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Explain information received from others
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              If a statement is not based on personal knowledge, the
              source and basis of the information may need to be
              identified. Applicable rules may restrict the use of
              hearsay or prescribe particular wording.
            </p>

            <div className="mt-7 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-8">
                Never convert an assumption into a statement of personal
                knowledge. The basis of each statement matters.
              </p>
            </div>
          </section>

          <section id="verification" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              07 · Verification
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Verification and oath
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Verification is the process through which the deponent
              confirms the truth or basis of the statements made in
              the affidavit. It is an important part of the document
              because it identifies the deponent's responsibility for
              its contents.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Personal knowledge and information
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Statements may be based on different sources. A verification
              clause should accurately identify the relevant basis in the
              manner required by the applicable rules.
            </p>

            <div className="mt-6 space-y-4">
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <h4 className="font-serif text-xl">Personal knowledge</h4>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                  Facts directly known or experienced by the deponent,
                  such as personally making a payment or attending an event.
                </p>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <h4 className="font-serif text-xl">Information received</h4>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                  Information obtained from another person or source,
                  which should be identified where required and legally
                  permissible.
                </p>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <h4 className="font-serif text-xl">Documentary records</h4>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                  Facts supported by records such as contracts, receipts,
                  official documents or correspondence.
                </p>
              </div>
            </div>

            <h3 className="mt-8 font-serif text-2xl">
              Oath and affirmation
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              An oath or affirmation is a formal process through which
              a person confirms the truthfulness of a statement. The
              appropriate procedure and authorised person depend on
              the applicable law and forum.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Attestation and jurat
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              The jurat or attestation records the administration of
              the oath or affirmation and related particulars. It should
              be completed by the authorised person in accordance with
              the applicable procedure.
            </p>

            <div className="mt-7 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="text-sm leading-7 text-[#172b3a]/65">
                <strong className="text-[#172b3a]">Important:</strong>{" "}
                Signing an affidavit and properly administering an oath
                or affirmation are not necessarily the same act. Do not
                assume that a document is validly attested merely because
                it contains a signature.
              </p>
            </div>
          </section>

          <section id="exhibits" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              08 · Supporting documents
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Documents and exhibits
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              An affidavit may refer to documents that support or explain
              its factual statements. Such documents may be attached as
              annexures or exhibits in the manner prescribed by the
              relevant authority or procedure.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Common supporting documents
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Agreements and contracts.</li>
              <li>• Invoices and payment receipts.</li>
              <li>• Government-issued records.</li>
              <li>• Correspondence and communication records.</li>
              <li>• Photographs and relevant reports.</li>
              <li>• Other documents directly related to the facts stated.</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">
              Refer to documents accurately
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              If a paragraph refers to an attached document, identify
              that document clearly. Ensure that the document attached
              is the same document described in the statement.
            </p>

            <div className="mt-6 border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                Illustrative example
              </p>
              <p className="mt-4 font-serif text-xl leading-8">
                "A copy of the agreement dated 5 April 2027 is annexed
                hereto and marked as Annexure A."
              </p>
              <p className="mt-3 text-sm leading-7 text-[#172b3a]/55">
                The date, description and annexure label must correspond
                to the actual document and the applicable filing
                requirements.
              </p>
            </div>

            <h3 className="mt-8 font-serif text-2xl">
              Maintain document consistency
            </h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Check that all annexures are complete, legible, correctly
              labelled and referenced in the affidavit. Do not attach
              unrelated or unnecessary material.
            </p>
          </section>

          <section id="review" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              09 · Review and finalisation
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Reviewing and finalising an affidavit
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Before an affidavit is signed or submitted, the drafter
              should verify the factual statements, supporting records
              and applicable procedural requirements.
            </p>

            <h3 className="mt-8 font-serif text-2xl">
              Factual review
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Are all dates and names accurate?</li>
              <li>• Does the deponent know the facts stated?</li>
              <li>• Are information-based statements properly identified?</li>
              <li>• Are the paragraphs relevant to the matter?</li>
              <li>• Are any assumptions presented as facts?</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">
              Document review
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Are all annexures included and correctly labelled?</li>
              <li>• Do the references match the attached documents?</li>
              <li>• Are the pages complete and legible?</li>
              <li>• Is the prescribed format being followed?</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">
              Formal review
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Is the verification wording correct?</li>
              <li>• Is the required oath or affirmation procedure followed?</li>
              <li>• Is the attesting person authorised?</li>
              <li>• Are signing and filing requirements satisfied?</li>
            </ul>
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
                  "Including facts outside the deponent's knowledge",
                  "Identify the actual source of information and follow the applicable rules for statements not based on personal knowledge.",
                ],
                [
                  "Mixing several facts into one paragraph",
                  "Separate different factual points into numbered paragraphs.",
                ],
                [
                  "Using vague or exaggerated statements",
                  "Use precise factual language and avoid unsupported conclusions.",
                ],
                [
                  "Ignoring the basis of verification",
                  "Clearly distinguish personal knowledge, information received and documentary records.",
                ],
                [
                  "Attaching unrelated documents",
                  "Include only relevant supporting material and identify each document accurately.",
                ],
                [
                  "Using an incorrect verification clause",
                  "Check the required verification wording and applicable procedural rules.",
                ],
                [
                  "Signing without following the required procedure",
                  "Confirm the oath, affirmation and attestation requirements before execution.",
                ],
                [
                  "Treating a generic template as universally valid",
                  "Adapt the format to the specific purpose, recipient and applicable legal requirements.",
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
              Practical affidavit drafting exercise
            </h2>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#fbf9f4] p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                Scenario
              </span>
              <h3 className="mt-4 font-serif text-2xl">
                Preparing an affidavit about a payment
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A person states that they transferred ₹20,000 to another
                person on 12 March 2027 through a bank transfer. The
                payment was made in connection with a transaction.
                The person has a bank transaction record and related
                correspondence.
              </p>

              <h4 className="mt-7 font-medium">Available information</h4>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
                <li>• Transfer amount: ₹20,000.</li>
                <li>• Transfer date: 12 March 2027.</li>
                <li>• Mode: Bank transfer.</li>
                <li>• A transaction record is available.</li>
                <li>• Relevant messages are available.</li>
              </ul>

              <h4 className="mt-8 font-medium">Your task</h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>Identify the proposed deponent.</li>
                <li>Determine which facts are within personal knowledge.</li>
                <li>Prepare a chronological statement of relevant events.</li>
                <li>Identify the documents that may support the statements.</li>
                <li>Organise the facts into numbered paragraphs.</li>
                <li>Determine the applicable verification and attestation requirements.</li>
              </ol>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal a suggested drafting outline
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    <strong className="text-[#172b3a]">
                      Paragraph 1:
                    </strong>{" "}
                    Identify the deponent and explain their relationship
                    to the transaction.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">
                      Paragraph 2:
                    </strong>{" "}
                    State the relevant transaction and explain the purpose
                    of the payment, based on the deponent's knowledge.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">
                      Paragraph 3:
                    </strong>{" "}
                    State that ₹20,000 was transferred on 12 March 2027
                    through the relevant bank account, if supported by
                    the deponent's knowledge and records.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">
                      Paragraph 4:
                    </strong>{" "}
                    Identify the bank transaction record and relevant
                    correspondence as supporting documents, where
                    appropriate.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">
                      Verification:
                    </strong>{" "}
                    Confirm the basis of each statement in the form
                    required by the relevant procedure.
                  </p>
                  <p>
                    The outline is illustrative. The exact contents,
                    verification, annexures and attestation must be
                    determined from the actual facts and applicable rules.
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
                    "1. What is the person making an affidavit called?",
                  options: [
                    "Respondent",
                    "Deponent",
                    "Plaintiff",
                    "Witness only",
                  ],
                  answer: "Deponent.",
                  explanation:
                    "The person who makes the affidavit and confirms its contents is called the deponent.",
                },
                {
                  question:
                    "2. What is the main purpose of verification?",
                  options: [
                    "To make the document longer",
                    "To confirm the basis and truth of the statements",
                    "To replace supporting documents",
                    "To identify the opposing party",
                  ],
                  answer:
                    "To confirm the basis and truth of the statements.",
                  explanation:
                    "Verification identifies the basis on which the deponent confirms the statements in the affidavit.",
                },
                {
                  question:
                    "3. How should factual statements generally be organised?",
                  options: [
                    "As one continuous paragraph",
                    "In random order",
                    "In clear and logically arranged numbered paragraphs",
                    "Only as bullet points",
                  ],
                  answer:
                    "In clear and logically arranged numbered paragraphs.",
                  explanation:
                    "Numbered paragraphs make the affidavit easier to read, verify and refer to.",
                },
                {
                  question:
                    "4. What should a drafter do when a fact is not based on personal knowledge?",
                  options: [
                    "Present it as personally observed",
                    "Remove all references to its source",
                    "Identify the basis and source as required by applicable rules",
                    "Assume it is automatically admissible",
                  ],
                  answer:
                    "Identify the basis and source as required by applicable rules.",
                  explanation:
                    "The distinction between personal knowledge and information received is important. The applicable procedural rules determine how such statements may be used.",
                },
                {
                  question:
                    "5. Does signing an affidavit automatically satisfy every attestation requirement?",
                  options: [
                    "Yes, in every situation",
                    "No, the required oath or affirmation procedure must also be followed where applicable",
                    "Yes, if the document is printed",
                    "No, affidavits never require signatures",
                  ],
                  answer:
                    "No, the required oath or affirmation procedure must also be followed where applicable.",
                  explanation:
                    "Signature, verification and attestation are distinct steps where the applicable procedure requires them.",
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
                • An affidavit is a formal written statement made under
                oath or affirmation according to applicable requirements.
              </li>
              <li>
                • The person making the affidavit is responsible for
                the accuracy of its contents.
              </li>
              <li>
                • Factual statements should be relevant, clear and
                organised into numbered paragraphs.
              </li>
              <li>
                • Personal knowledge, information received and
                documentary records should be distinguished.
              </li>
              <li>
                • Verification, attestation and supporting documents
                must follow the relevant procedure.
              </li>
            </ul>
          </section>

          <div className="border-t border-[#172b3a]/10 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Content and review note
            </p>
            <p className="mt-4 text-sm leading-7 text-[#172b3a]/55">
              This is an introductory educational resource. Affidavit
              formats, verification clauses, oath and affirmation
              procedures, attestation requirements and filing rules vary
              by jurisdiction, court, authority and purpose. The examples
              are illustrative and are not ready-to-use affidavits.
              Actual documents must be checked against current applicable
              legislation, procedural rules and prescribed forms.
              Qualified legal review should be obtained where appropriate.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-5 border-t border-[#172b3a]/10 pt-8 sm:flex-row sm:items-center">
            <Link
              href="/professional-legal-drafting/contracts-and-agreements"
              className="text-sm text-[#172b3a]/60 transition hover:text-[#9b8050]"
            >
              ← Previous: Contracts and Agreements
            </Link>
            <Link
              href="/professional-legal-drafting/petitions-and-applications"
              className="inline-flex items-center justify-center bg-[#172b3a] px-6 py-4 text-sm font-medium text-[#f6f3eb] transition hover:bg-[#294456]"
            >
              Next: Petitions and Applications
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
