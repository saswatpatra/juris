
"use client";

/* eslint-disable react/no-unescaped-entities */
import React from "react";
import Link from "next/link";

const contents = [
  ["01", "What is a moot court memorial?", "what-is-a-memorial"],
  ["02", "Purpose and importance of a memorial", "purpose"],
  ["03", "Understanding the competition rules", "competition-rules"],
  ["04", "Standard components of a memorial", "components"],
  ["05", "Preparing the cover page and contents", "cover-and-contents"],
  ["06", "Statement of jurisdiction", "jurisdiction"],
  ["07", "Statement of facts", "statement-of-facts"],
  ["08", "Issues and summary of arguments", "issues-and-summary"],
  ["09", "Written arguments and authorities", "written-arguments"],
  ["10", "Prayer for relief", "prayer"],
  ["11", "Practical memorial preparation exercise", "practice-exercise"],
  ["12", "Test your understanding", "knowledge-check"],
];

const questions = [
  {
    question: "What is the primary purpose of a moot court memorial?",
    options: [
      "To narrate the entire moot problem without analysis",
      "To present structured legal submissions supported by authorities",
      "To reproduce textbook chapters",
      "To list every case discovered during research",
    ],
    answer: 1,
    explanation:
      "A memorial presents a party's legal position through organised arguments, relevant authorities and application of law to the facts.",
  },
  {
    question: "What should determine the format of a competition memorial?",
    options: [
      "The personal preference of the researcher",
      "The format used by a previous university",
      "The applicable competition rules and prescribed guidelines",
      "The number of pages available",
    ],
    answer: 2,
    explanation:
      "Competition rules may prescribe formatting, page limits, citation styles, anonymity requirements and other mandatory conditions.",
  },
  {
    question: "What should a statement of facts generally contain?",
    options: [
      "A neutral and accurate account of relevant facts",
      "New facts invented to support the party",
      "Only the facts favourable to the writer",
      "The full legal arguments of both parties",
    ],
    answer: 0,
    explanation:
      "The statement of facts should accurately present the material facts in a clear and appropriate manner without inventing or distorting information.",
  },
  {
    question: "What is the role of authorities in written arguments?",
    options: [
      "To increase the length of the memorial",
      "To replace legal reasoning entirely",
      "To support legal propositions and strengthen the analysis",
      "To avoid applying law to facts",
    ],
    answer: 2,
    explanation:
      "Authorities support legal propositions, but the researcher must explain their relevance and apply the principles to the moot problem.",
  },
  {
    question: "What does the prayer for relief communicate?",
    options: [
      "The list of research websites used",
      "The specific relief or orders requested from the court",
      "The personal background of the participants",
      "The history of the moot competition",
    ],
    answer: 1,
    explanation:
      "The prayer identifies the relief sought by the party and should be consistent with the arguments and applicable law.",
  },
];

export default function PreparingMootCourtMemorialsPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <div className="border-b border-[#172b3a]/10">
        <div className="mx-auto max-w-7xl px-6 py-5 md:px-10">
          <Link href="/" className="text-sm text-[#172b3a]/60 hover:text-[#b69a65]">
            JurisGuide
          </Link>
          <span className="mx-3 text-[#b69a65]">/</span>
          <Link href="/moot-court" className="text-sm text-[#172b3a]/60 hover:text-[#b69a65]">
            Moot Court
          </Link>
          <span className="mx-3 text-[#b69a65]">/</span>
          <span className="text-sm">Preparing Moot Court Memorials</span>
        </div>
      </div>

      <section className="bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c9ad78]">
            Moot Court · Topic 05
          </p>
          <h1 className="mt-6 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            Preparing Moot Court Memorials
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-8 text-[#f6f3eb]/75 md:text-lg">
            Learn how to prepare a structured moot court memorial, organise
            its components, present legal arguments, cite authorities and
            communicate a party's position through persuasive written submissions.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 text-xs text-[#f6f3eb]/65">
            <span className="border border-[#f6f3eb]/20 px-4 py-2">12 learning sections</span>
            <span className="border border-[#f6f3eb]/20 px-4 py-2">Practical exercise</span>
            <span className="border border-[#f6f3eb]/20 px-4 py-2">Knowledge check</span>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:grid-cols-[250px_1fr] md:px-10 md:py-20">
        <aside className="h-fit md:sticky md:top-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
            On this page
          </p>
          <nav className="mt-5 space-y-1">
            {contents.map(([number, title, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="flex gap-3 border-l border-[#172b3a]/10 py-2 pl-3 text-sm text-[#172b3a]/65 transition hover:border-[#b69a65] hover:text-[#172b3a]"
              >
                <span className="text-xs text-[#b69a65]">{number}</span>
                {title}
              </a>
            ))}
          </nav>
          <div className="mt-8 border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
            <p className="font-serif text-lg">Writing principle</p>
            <p className="mt-2 text-sm leading-6 text-[#172b3a]/60">
              Every section should contribute to a clear, coherent and
              legally supported submission.
            </p>
          </div>
        </aside>

        <article className="min-w-0 space-y-16">
          <section id="what-is-a-memorial" className="scroll-mt-8">
            <SectionLabel number="01" />
            <h2 className="section-heading">What is a moot court memorial?</h2>
            <p className="body-copy">
              A moot court memorial is a formal written document prepared
              by a participating team to present the legal arguments and
              submissions of a party in a simulated judicial proceeding.
              It is generally prepared separately for the opposing sides,
              commonly referred to as the petitioner and respondent or
              appellant and respondent, depending on the competition.
            </p>
            <p className="body-copy">
              The memorial explains the relevant facts, identifies legal
              issues, presents the party's arguments and supports those
              arguments with legislation, judicial decisions and other
              relevant legal authorities.
            </p>

            <div className="my-7 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-relaxed">
                A memorial is not simply a summary of the moot proposition.
                It is a structured legal submission explaining why the
                court should accept a particular legal position.
              </p>
            </div>

            <h3 className="mt-7 font-serif text-xl">Key characteristics of a good memorial</h3>
            <div className="my-6 grid gap-4 sm:grid-cols-2">
              {[
                ["Structured", "Follows a logical order and the prescribed competition format."],
                ["Legally supported", "Uses relevant legislation, judgments and reliable authorities."],
                ["Analytical", "Explains legal principles and applies them to the proposition."],
                ["Persuasive", "Presents a coherent case for the party represented."],
                ["Accurate", "Maintains factual accuracy and correct legal citations."],
                ["Professional", "Uses clear language, consistent formatting and proper presentation."],
              ].map(([title, description]) => (
                <div key={title} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-serif text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#172b3a]/65">{description}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="purpose" className="scroll-mt-8">
            <SectionLabel number="02" />
            <h2 className="section-heading">Purpose and importance of a memorial</h2>
            <p className="body-copy">
              The memorial is an important part of moot court preparation
              because it requires participants to convert research into
              a coherent legal submission. It demonstrates how well a team
              understands the proposition, the applicable law and the
              arguments available to its side.
            </p>

            <div className="my-7 space-y-5">
              {[
                ["Establishing the legal position", "The memorial identifies the party's position on each issue and explains the legal basis for that position."],
                ["Presenting research findings", "It brings together relevant statutes, cases and secondary material in an organised form."],
                ["Developing legal reasoning", "Participants must move beyond collecting authorities and explain how legal principles apply to the facts."],
                ["Supporting oral advocacy", "A well-prepared memorial provides a foundation for oral submissions and responses to questions from the bench."],
                ["Demonstrating professional skills", "It develops legal writing, research, organisation, citation and critical analysis."],
              ].map(([title, description], index) => (
                <div key={title} className="flex gap-4 border-b border-[#172b3a]/10 pb-5">
                  <span className="font-serif text-2xl text-[#b69a65]">0{index + 1}</span>
                  <div>
                    <h3 className="font-serif text-xl">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#eae5d9] p-6">
              <p className="font-semibold">Memorial and oral submissions</p>
              <p className="mt-2 text-sm leading-7 text-[#172b3a]/70">
                The memorial is the written presentation of the case.
                Oral submissions allow participants to explain, defend
                and develop those arguments before the moot court.
                The two should be consistent, but oral advocacy should
                not simply involve reading the memorial aloud.
              </p>
            </div>
          </section>

          <section id="competition-rules" className="scroll-mt-8">
            <SectionLabel number="03" />
            <h2 className="section-heading">Understanding the competition rules</h2>
            <p className="body-copy">
              Before drafting begins, carefully examine the moot
              competition's official rules and memorial guidelines.
              Different competitions may follow different structures,
              citation styles and submission requirements.
            </p>

            <h3 className="mt-7 font-serif text-xl">Important requirements to verify</h3>
            <div className="my-6 space-y-4">
              {[
                ["Page or word limits", "Check the maximum permitted length and whether particular sections are excluded from the count."],
                ["Formatting rules", "Verify font, font size, spacing, margins, page numbering and paragraph requirements."],
                ["Citation style", "Determine the prescribed citation method and rules for footnotes or references."],
                ["Anonymity", "Check whether names, institution details or identifying information must be excluded."],
                ["Cover page requirements", "Confirm the required team code, party name, competition details and other information."],
                ["Submission procedure", "Check file format, naming convention, submission platform and deadline."],
                ["Evaluation criteria", "Understand the marking criteria for research, analysis, writing and presentation."],
                ["Prohibited conduct", "Review rules relating to plagiarism, collaboration, disclosure and use of external assistance."],
              ].map(([title, description], index) => (
                <div key={title} className="flex gap-4 border-b border-[#172b3a]/10 pb-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#172b3a] text-xs text-[#c9ad78]">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg">{title}</h3>
                    <p className="mt-1 text-sm leading-7 text-[#172b3a]/65">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="my-6 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-semibold">Important</p>
              <p className="mt-2 text-sm leading-7 text-[#172b3a]/70">
                Never assume that the format used in another competition
                applies to your current moot. The official rules of the
                specific competition take priority.
              </p>
            </div>
          </section>

          <section id="components" className="scroll-mt-8">
            <SectionLabel number="04" />
            <h2 className="section-heading">Standard components of a memorial</h2>
            <p className="body-copy">
              A moot memorial commonly contains several organised
              components. The exact order, names and inclusion of these
              components depend on the competition guidelines.
            </p>

            <div className="my-7 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#172b3a] text-[#f6f3eb]">
                    <th className="p-4 font-semibold">Component</th>
                    <th className="p-4 font-semibold">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Cover page", "Identifies the competition, party and required team information."],
                    ["Table of contents", "Provides an organised overview of the memorial."],
                    ["Index of authorities", "Lists the legal sources relied upon."],
                    ["Statement of jurisdiction", "Explains the basis on which the court may hear the matter."],
                    ["Statement of facts", "Presents the relevant facts of the dispute."],
                    ["Issues raised", "Identifies the legal questions for determination."],
                    ["Summary of arguments", "Briefly outlines the party's position on each issue."],
                    ["Arguments advanced", "Presents detailed legal reasoning and application."],
                    ["Prayer for relief", "States the orders or relief requested from the court."],
                  ].map(([component, purpose]) => (
                    <tr key={component} className="border-b border-[#172b3a]/10">
                      <td className="p-4 font-semibold">{component}</td>
                      <td className="p-4 text-[#172b3a]/70">{purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="body-copy">
              Some competitions require additional sections, such as a
              list of abbreviations, statement of applicable law or
              preliminary objections. Others may combine or rename
              particular sections. Follow the prescribed structure.
            </p>
          </section>

          <section id="cover-and-contents" className="scroll-mt-8">
            <SectionLabel number="05" />
            <h2 className="section-heading">Preparing the cover page and contents</h2>

            <h3 className="mt-5 font-serif text-xl">The cover page</h3>
            <p className="body-copy">
              The cover page is the first page of the memorial. It
              identifies the competition and the party represented.
              It should be clean, professional and consistent with
              the prescribed format.
            </p>

            <div className="my-7 border border-[#172b3a]/15 bg-[#fbf9f4] p-6 md:p-8">
              <div className="border border-[#172b3a]/15 p-6 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
                  Illustrative memorial cover
                </p>
                <p className="mt-8 font-serif text-xl">[NAME OF THE MOOT COURT COMPETITION]</p>
                <p className="mt-3 text-xs text-[#172b3a]/60">[EDITION / YEAR]</p>
                <div className="my-8 border-t border-[#172b3a]/10" />
                <p className="text-xs uppercase tracking-[0.15em] text-[#172b3a]/60">
                  Before the Hon'ble [Name of Court]
                </p>
                <p className="mt-5 font-serif text-lg">[CASE TITLE]</p>
                <p className="mt-7 text-xs font-semibold uppercase tracking-[0.15em] text-[#a48750]">
                  Memorial on behalf of the [Petitioner / Respondent]
                </p>
                <div className="mt-8 border-t border-[#172b3a]/10 pt-5 text-xs leading-6 text-[#172b3a]/60">
                  Team Code: [XXXX]
                  <br />
                  Institution: [Only if permitted by the rules]
                </div>
              </div>
              <p className="mt-4 text-xs leading-6 text-[#172b3a]/50">
                Illustrative layout only. Use the actual competition's
                prescribed cover-page requirements.
              </p>
            </div>

            <h3 className="mt-7 font-serif text-xl">Table of contents</h3>
            <p className="body-copy">
              The table of contents lists the sections and their
              corresponding page numbers. It should make the memorial
              easy to navigate and should match the final document.
            </p>

            <h3 className="mt-7 font-serif text-xl">Index of authorities</h3>
            <p className="body-copy">
              The index of authorities identifies the legal materials
              relied upon in the memorial. It may be divided into
              categories such as constitutional provisions, statutes,
              cases, treaties, books and articles, depending on the
              prescribed format.
            </p>
          </section>

          <section id="jurisdiction" className="scroll-mt-8">
            <SectionLabel number="06" />
            <h2 className="section-heading">Statement of jurisdiction</h2>
            <p className="body-copy">
              The statement of jurisdiction explains why the court
              or tribunal has the legal authority to hear and decide
              the matter. It identifies the relevant constitutional,
              statutory or procedural basis for jurisdiction.
            </p>

            <h3 className="mt-7 font-serif text-xl">What should it address?</h3>
            <ul className="my-5 list-disc space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
              <li>The legal provision conferring jurisdiction.</li>
              <li>The nature of the dispute or proceeding.</li>
              <li>The court's authority to entertain the matter.</li>
              <li>Any relevant procedural or maintainability requirements.</li>
            </ul>

            <div className="my-6 border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a48750]">
                Illustrative drafting structure
              </p>
              <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                "The [Petitioner / Appellant] respectfully submits that
                this Hon'ble Court has jurisdiction to entertain the
                present matter under [insert the applicable constitutional
                or statutory provision], subject to the requirements
                applicable to the present proceeding."
              </p>
              <p className="mt-4 text-xs leading-6 text-[#172b3a]/50">
                This is a structural illustration, not a universal
                jurisdiction statement. The provision and wording
                must be adapted to the actual case and competition.
              </p>
            </div>

            <p className="body-copy">
              A jurisdiction statement should not merely cite a provision.
              It should demonstrate why that provision applies to the
              proceeding before the court.
            </p>
          </section>

          <section id="statement-of-facts" className="scroll-mt-8">
            <SectionLabel number="07" />
            <h2 className="section-heading">Statement of facts</h2>
            <p className="body-copy">
              The statement of facts presents the relevant factual
              background of the dispute in a clear and organised
              manner. It provides the context necessary for the
              court to understand the legal issues.
            </p>

            <h3 className="mt-7 font-serif text-xl">Principles of effective fact presentation</h3>
            <div className="my-6 grid gap-4 sm:grid-cols-2">
              {[
                ["Accuracy", "Represent the facts in the proposition faithfully."],
                ["Relevance", "Include facts that matter to the legal issues."],
                ["Clarity", "Use a logical sequence and straightforward language."],
                ["Conciseness", "Avoid unnecessary repetition and irrelevant details."],
                ["Neutrality", "Do not misrepresent or invent facts."],
                ["Consistency", "Maintain consistent dates, names and descriptions."],
              ].map(([title, description]) => (
                <div key={title} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-serif text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#172b3a]/65">{description}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-7 font-serif text-xl">Organising the facts</h3>
            <p className="body-copy">
              A chronological arrangement is often useful when the
              dispute involves a sequence of events. Grouping facts
              by subject may be more appropriate when the proposition
              contains multiple transactions or separate events.
            </p>

            <div className="my-6 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-semibold">Avoid introducing new facts</p>
              <p className="mt-2 text-sm leading-7 text-[#172b3a]/70">
                A memorial must not add facts that are absent from
                the proposition merely because they would strengthen
                the party's case. Where a fact is ambiguous or disputed,
                deal with that uncertainty through legal argument
                rather than inventing an answer.
              </p>
            </div>
          </section>

          <section id="issues-and-summary" className="scroll-mt-8">
            <SectionLabel number="08" />
            <h2 className="section-heading">Issues and summary of arguments</h2>

            <h3 className="mt-5 font-serif text-xl">Issues raised</h3>
            <p className="body-copy">
              The issues raised identify the legal questions that the
              court must determine. Each issue should be framed clearly
              and should correspond to a dispute arising from the
              proposition.
            </p>

            <div className="my-6 bg-[#eae5d9] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a48750]">
                Illustrative issue
              </p>
              <p className="mt-3 font-serif text-xl leading-relaxed">
                "Whether the decision of the public authority violated
                the applicable principles of natural justice?"
              </p>
              <p className="mt-3 text-sm leading-6 text-[#172b3a]/65">
                The question should reflect the actual dispute and
                should not assume the conclusion in advance.
              </p>
            </div>

            <h3 className="mt-7 font-serif text-xl">Framing effective issues</h3>
            <ul className="my-5 list-disc space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
              <li>Identify the central legal dispute.</li>
              <li>Use precise and neutral wording.</li>
              <li>Avoid combining unrelated questions.</li>
              <li>Ensure each issue can be addressed through legal reasoning.</li>
              <li>Check that all material issues in the proposition are covered.</li>
            </ul>

            <h3 className="mt-7 font-serif text-xl">Summary of arguments</h3>
            <p className="body-copy">
              The summary of arguments briefly explains the party's
              position on each issue. It gives the reader a clear
              overview of the reasoning that will be developed
              in the detailed arguments section.
            </p>
            <p className="body-copy">
              A useful summary states the conclusion, identifies the
              principal legal basis and briefly explains how the
              relevant principles apply to the facts.
            </p>
          </section>

          <section id="written-arguments" className="scroll-mt-8">
            <SectionLabel number="09" />
            <h2 className="section-heading">Written arguments and authorities</h2>
            <p className="body-copy">
              The arguments advanced section is generally the central
              analytical part of the memorial. It develops the party's
              legal position by connecting the relevant law with the
              facts of the proposition.
            </p>

            <h3 className="mt-7 font-serif text-xl">A useful argument structure</h3>
            <div className="my-6 space-y-4">
              {[
                ["State the legal proposition", "Identify the legal rule, principle or position you want the court to accept."],
                ["Establish the legal basis", "Support the proposition with the relevant statutory provision or judicial authority."],
                ["Explain the authority", "Analyse the reasoning and legal significance of the source."],
                ["Apply the law to the facts", "Demonstrate how the established principle operates in the circumstances of the moot problem."],
                ["Address the opposing position", "Recognise relevant counterarguments and explain why they should not prevail."],
                ["Draw a conclusion", "State the conclusion that follows from the analysis and connect it to the issue."],
              ].map(([title, description], index) => (
                <div key={title} className="flex gap-4 border-b border-[#172b3a]/10 pb-4">
                  <span className="font-serif text-2xl text-[#b69a65]">0{index + 1}</span>
                  <div>
                    <h3 className="font-serif text-lg">{title}</h3>
                    <p className="mt-1 text-sm leading-7 text-[#172b3a]/65">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="mt-7 font-serif text-xl">Using legal authorities properly</h3>
            <p className="body-copy">
              Every authority should support a specific legal proposition.
              Cite the relevant provision or judgment accurately and
              identify the passage that supports the argument. Avoid
              citing cases merely because their names appear relevant.
            </p>

            <h3 className="mt-7 font-serif text-xl">Citation and footnotes</h3>
            <p className="body-copy">
              Follow the citation style prescribed by the competition.
              Maintain consistency in case names, citations, statutory
              references and pinpoint citations. Footnotes should
              identify the authority clearly without unnecessarily
              interrupting the main argument.
            </p>

            <div className="my-6 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-semibold">Research is not the same as argument</p>
              <p className="mt-2 text-sm leading-7 text-[#172b3a]/70">
                A paragraph containing several case citations is not
                necessarily persuasive. Explain what each authority
                establishes and why that principle supports your
                position in the moot problem.
              </p>
            </div>
          </section>

          <section id="prayer" className="scroll-mt-8">
            <SectionLabel number="10" />
            <h2 className="section-heading">Prayer for relief</h2>
            <p className="body-copy">
              The prayer for relief is the concluding part of the
              memorial in which the party states the specific orders
              or remedies it requests from the court.
            </p>
            <p className="body-copy">
              The relief sought should be legally available, supported
              by the arguments and consistent with the issues raised.
              It should not introduce an unrelated request that has
              not been developed in the memorial.
            </p>

            <h3 className="mt-7 font-serif text-xl">What may be included?</h3>
            <ul className="my-5 list-disc space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
              <li>A request to allow or dismiss the petition or appeal.</li>
              <li>A request for a declaration, where legally available.</li>
              <li>A request to set aside or uphold a challenged decision.</li>
              <li>A request for an appropriate direction or order.</li>
              <li>Any other relief that is legally supported and permitted.</li>
            </ul>

            <div className="my-6 border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a48750]">
                Illustrative prayer structure
              </p>
              <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                "In light of the facts, issues and submissions advanced
                above, the [Petitioner / Respondent] respectfully prays
                that this Hon'ble Court may be pleased to:"
              </p>
              <ol className="mt-4 list-[lower-alpha] space-y-2 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>[Insert the specific relief sought under the first issue.]</li>
                <li>[Insert any additional legally supported relief.]</li>
                <li>Pass any other order that this Hon'ble Court considers appropriate in the circumstances.</li>
              </ol>
              <p className="mt-5 text-xs leading-6 text-[#172b3a]/50">
                The exact wording and permissible relief depend on the
                proceeding, applicable law and competition requirements.
              </p>
            </div>
          </section>

          <section id="practice-exercise" className="scroll-mt-8">
            <SectionLabel number="11" />
            <h2 className="section-heading">Practical memorial preparation exercise</h2>
            <p className="body-copy">
              Use the following fictional problem to practise organising
              a memorial from its basic components to the final relief sought.
            </p>

            <div className="my-7 bg-[#172b3a] p-6 text-[#f6f3eb] md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c9ad78]">
                Practice problem
              </p>
              <h3 className="mt-4 font-serif text-2xl">The Student Disciplinary Matter</h3>
              <p className="mt-4 text-sm leading-7 text-[#f6f3eb]/75">
                A university suspends a student following allegations
                of misconduct. The student claims that the university
                did not disclose the allegations or provide an adequate
                opportunity to respond before imposing the suspension.
                The university argues that its internal regulations
                authorise disciplinary action in such circumstances.
              </p>
              <div className="mt-6 border-t border-[#f6f3eb]/15 pt-6">
                <p className="font-semibold">Your tasks</p>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-[#f6f3eb]/75">
                  <li>Prepare an appropriate memorial cover-page structure.</li>
                  <li>Draft a short statement of jurisdiction or explain its relevance to the assumed forum.</li>
                  <li>Prepare a neutral statement of facts using only the information provided.</li>
                  <li>Frame two legal issues.</li>
                  <li>Write a brief summary of arguments for the student.</li>
                  <li>Identify the primary and secondary authorities you would research.</li>
                  <li>Prepare one argument supported by legal authority.</li>
                  <li>Draft a suitable prayer for relief.</li>
                </ol>

                <details className="mt-6 border border-[#f6f3eb]/20 p-5">
                  <summary className="cursor-pointer text-sm font-semibold text-[#c9ad78]">
                    Reveal suggested memorial outline
                  </summary>
                  <div className="mt-4 space-y-4 text-sm leading-7 text-[#f6f3eb]/75">
                    <div>
                      <p className="font-semibold text-[#c9ad78]">Possible issues</p>
                      <p className="mt-1">
                        Whether the disciplinary action complied with
                        applicable procedural requirements, and whether
                        the university acted within the authority granted
                        by its governing rules.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#c9ad78]">Research material</p>
                      <p className="mt-1">
                        Examine the applicable university regulations,
                        relevant legislation, constitutional or
                        administrative law principles where applicable,
                        and judgments addressing procedural fairness.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#c9ad78]">Possible student argument</p>
                      <p className="mt-1">
                        If the applicable law required notice and a
                        meaningful opportunity to respond, the student
                        may argue that the procedure followed was
                        inadequate.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#c9ad78]">Possible university response</p>
                      <p className="mt-1">
                        The university may argue that its regulations
                        authorised the action and that the procedure
                        followed satisfied the applicable legal
                        requirements.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#c9ad78]">Possible relief</p>
                      <p className="mt-1">
                        Depending on the applicable law and forum,
                        the student may seek appropriate relief
                        concerning the challenged disciplinary decision.
                      </p>
                    </div>
                    <p className="text-[#c9ad78]">
                      This outline is illustrative. The final memorial
                      must be based on the actual proposition, applicable
                      rules and verified legal authorities.
                    </p>
                  </div>
                </details>
              </div>
            </div>
          </section>

          <section id="knowledge-check" className="scroll-mt-8">
            <SectionLabel number="12" />
            <h2 className="section-heading">Test your understanding</h2>
            <p className="body-copy">
              Answer all five questions to assess your understanding
              of moot court memorial preparation.
            </p>
            <KnowledgeCheck />
          </section>

          <div className="border-t border-[#172b3a]/15 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
              Topic 05 complete
            </p>
            <h3 className="mt-3 font-serif text-2xl">
              Ready to structure your written submissions?
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#172b3a]/65">
              The next topic focuses on structuring written submissions,
              developing a clear argument hierarchy and presenting
              legal reasoning effectively.
            </p>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/moot-court/legal-research-for-moot-court"
                className="text-sm text-[#172b3a]/65 hover:text-[#b69a65]"
              >
                ← Previous: Legal Research for Moot Court
              </Link>
              <Link
                href="/moot-court/structuring-written-submissions"
                className="inline-flex items-center justify-center bg-[#172b3a] px-6 py-3 text-sm font-semibold text-[#f6f3eb] transition hover:bg-[#29465a]"
              >
                Next: Structuring Written Submissions
                <span className="ml-3">→</span>
              </Link>
            </div>
          </div>
        </article>
      </div>

      <footer className="bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <p className="font-serif text-xl">JurisGuide</p>
            <p className="mt-1 text-xs text-[#f6f3eb]/50">
              Structured learning for legal writing, research and advocacy.
            </p>
          </div>
          <p className="text-xs text-[#f6f3eb]/50">
            Educational resource · Follow the applicable competition rules.
          </p>
        </div>
      </footer>
    </main>
  );
}

function SectionLabel({ number }: { number: string }) {
  return (
    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
      Section {number}
    </p>
  );
}

function KnowledgeCheck() {
  const [answers, setAnswers] = React.useState<number[]>([]);
  const [submitted, setSubmitted] = React.useState(false);

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  return (
    <div className="mt-8 space-y-7">
      {questions.map((question, index) => (
        <div key={index} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#b69a65]">
            Question {index + 1} of {questions.length}
          </p>
          <h3 className="mt-3 font-serif text-lg leading-relaxed">
            {question.question}
          </h3>

          <div className="mt-5 space-y-3">
            {question.options.map((option, optionIndex) => {
              const selected = answers[index] === optionIndex;
              const correct = question.answer === optionIndex;

              let style = "border-[#172b3a]/10 hover:border-[#b69a65]/60";

              if (selected) {
                style = "border-[#b69a65] bg-[#eae5d9]";
              }

              if (submitted && correct) {
                style = "border-[#52765d] bg-[#e8efe7]";
              } else if (submitted && selected && !correct) {
                style = "border-[#a45e53] bg-[#f3e8e5]";
              }

              return (
                <button
                  key={optionIndex}
                  type="button"
                  disabled={submitted}
                  onClick={() => {
                    setAnswers((previous) => {
                      const updated = [...previous];
                      updated[index] = optionIndex;
                      return updated;
                    });
                  }}
                  className={`flex w-full items-start gap-3 border p-4 text-left text-sm leading-6 transition ${style} ${
                    submitted ? "cursor-default" : "cursor-pointer"
                  }`}
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-current text-xs">
                    {String.fromCharCode(65 + optionIndex)}
                  </span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          {submitted && (
            <div className="mt-4 border-t border-[#172b3a]/10 pt-4">
              <p className="text-sm font-semibold text-[#52765d]">
                {answers[index] === question.answer
                  ? "Correct answer"
                  : "Review this answer"}
              </p>
              <p className="mt-2 text-sm leading-6 text-[#172b3a]/65">
                {question.explanation}
              </p>
            </div>
          )}
        </div>
      ))}

      {submitted ? (
        <div className="border border-[#172b3a]/10 bg-[#eae5d9] p-6">
          <p className="font-serif text-2xl">
            Your score: {score} / {questions.length}
          </p>
          <p className="mt-2 text-sm text-[#172b3a]/70">
            {score === questions.length
              ? "Excellent. You have understood the key concepts."
              : score >= 3
                ? "Good progress. Review the explanations for the questions you missed."
                : "Review the topic and try the questions again."}
          </p>
          <button
            type="button"
            onClick={() => {
              setAnswers([]);
              setSubmitted(false);
            }}
            className="mt-5 border border-[#172b3a] px-5 py-2.5 text-sm font-semibold transition hover:bg-[#172b3a] hover:text-[#f6f3eb]"
          >
            Try again
          </button>
        </div>
      ) : (
        <div>
          <button
            type="button"
            disabled={
              answers.length !== questions.length ||
              answers.some((answer) => answer === undefined)
            }
            onClick={() => setSubmitted(true)}
            className="bg-[#172b3a] px-7 py-3 text-sm font-semibold text-[#f6f3eb] transition hover:bg-[#29465a] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Submit answers
          </button>
          <p className="mt-3 text-xs text-[#172b3a]/50">
            Answer all five questions before submitting.
          </p>
        </div>
      )}
    </div>
  );
}
