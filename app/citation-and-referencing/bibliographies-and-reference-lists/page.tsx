
import Link from "next/link";

export const metadata = {
  title: "Bibliographies and Reference Lists | JurisGuide",
  description:
    "Learn how to prepare bibliographies and reference lists for academic legal writing, organise sources and maintain accurate references.",
};

const sections = [
  { id: "introduction", title: "1. Understanding bibliographies" },
  { id: "purpose", title: "2. Why they matter" },
  { id: "distinction", title: "3. Bibliography vs reference list" },
  { id: "sources", title: "4. Types of sources" },
  { id: "organisation", title: "5. Organising your sources" },
  { id: "formatting", title: "6. Formatting and consistency" },
  { id: "annotated", title: "7. Annotated bibliographies" },
  { id: "legal-writing", title: "8. Bibliographies in legal writing" },
  { id: "verification", title: "9. Verifying references" },
  { id: "mistakes", title: "10. Common mistakes" },
  { id: "exercise", title: "11. Practical exercise" },
  { id: "knowledge-check", title: "12. Test your understanding" },
];

const questions = [
  {
    question: "1. What is a bibliography?",
    options: [
      "A list of arguments in a legal essay",
      "A list of sources consulted or used during research",
      "A summary of the conclusion",
      "A list of legal questions",
    ],
    answer:
      "A bibliography is a structured list of sources consulted or used during research. Its precise scope depends on the citation style and assignment instructions.",
  },
  {
    question: "2. What is the usual distinction between a bibliography and a reference list?",
    options: [
      "They always contain exactly the same sources",
      "A bibliography may include consulted sources beyond those directly cited, while a reference list generally includes cited sources",
      "A reference list contains only books",
      "A bibliography contains only websites",
    ],
    answer:
      "In many academic conventions, a bibliography can include sources consulted during research, while a reference list generally records sources actually cited. However, terminology varies by style and institution.",
  },
  {
    question: "3. What is an annotated bibliography?",
    options: [
      "A list of sources with short explanatory or evaluative notes",
      "A list of cases without citations",
      "A bibliography arranged only by publication date",
      "A list containing only footnotes",
    ],
    answer:
      "An annotated bibliography includes a brief note alongside each source. The note may describe the source, assess its reliability or explain its relevance to the research.",
  },
  {
    question: "4. Why should references be verified?",
    options: [
      "To make the bibliography longer",
      "To avoid reading the original sources",
      "To ensure that source details are accurate and the material can be located",
      "To remove the need for footnotes",
    ],
    answer:
      "Verification helps ensure that the source exists, its details are correct and readers can locate the material being referenced.",
  },
];

export default function BibliographiesPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10 bg-[#f6f3eb]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="font-serif text-2xl font-semibold tracking-tight">
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-[#172b3a]/70 md:flex">
            <Link href="/" className="transition hover:text-[#b69a65]">
              Home
            </Link>
            <Link
              href="/academic-writing"
              className="transition hover:text-[#b69a65]"
            >
              Academic Writing
            </Link>
            <Link
              href="/citation-and-referencing"
              className="text-[#172b3a] transition hover:text-[#b69a65]"
            >
              Citation &amp; Referencing
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
        <div className="mb-10 flex flex-wrap items-center gap-2 text-sm text-[#172b3a]/50">
          <Link href="/" className="hover:text-[#b69a65]">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/citation-and-referencing"
            className="hover:text-[#b69a65]"
          >
            Citation &amp; Referencing
          </Link>
          <span>/</span>
          <span className="text-[#172b3a]/80">
            Bibliographies and Reference Lists
          </span>
        </div>

        <section className="mb-16 border-b border-[#172b3a]/10 pb-14">
          <div className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a28754]">
            <span>Topic 07</span>
            <span className="h-px w-8 bg-[#b69a65]" />
            <span>Research Documentation</span>
          </div>

          <h1 className="max-w-4xl font-serif text-5xl leading-[1.12] tracking-tight md:text-7xl">
            Bibliographies
            <br />
            <span className="text-[#a28754]">&amp; Reference Lists</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#172b3a]/70">
            Learn how to document your research, organise different types of
            legal sources and prepare accurate bibliographies and reference
            lists for academic work.
          </p>

          <div className="mt-9 flex flex-wrap gap-3 text-xs font-medium uppercase tracking-[0.12em] text-[#172b3a]/60">
            <span className="border border-[#172b3a]/15 px-4 py-2">
              Research Organisation
            </span>
            <span className="border border-[#172b3a]/15 px-4 py-2">
              Source Documentation
            </span>
            <span className="border border-[#172b3a]/15 px-4 py-2">
              Academic Integrity
            </span>
          </div>
        </section>

        <div className="grid gap-14 lg:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="h-fit lg:sticky lg:top-8">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#a28754]">
              In this topic
            </p>

            <nav className="space-y-3 border-l border-[#172b3a]/15 pl-4">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block text-sm leading-6 text-[#172b3a]/65 transition hover:text-[#a28754]"
                >
                  {section.title}
                </a>
              ))}
            </nav>

            <div className="mt-10 border-t border-[#172b3a]/10 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                Related topics
              </p>
              <Link
                href="/citation-and-referencing/footnotes-and-pinpoint-references"
                className="mt-4 block text-sm text-[#172b3a]/70 hover:text-[#a28754]"
              >
                Footnotes and Pinpoint References →
              </Link>
              <Link
                href="/citation-and-referencing/academic-integrity-and-plagiarism"
                className="mt-3 block text-sm text-[#172b3a]/70 hover:text-[#a28754]"
              >
                Academic Integrity and Plagiarism →
              </Link>
            </div>
          </aside>

          <article className="min-w-0">
            <div className="mb-12 border-l-2 border-[#b69a65] bg-[#eee9dd] px-6 py-5">
              <p className="text-sm leading-7 text-[#172b3a]/75">
                <strong className="font-semibold text-[#172b3a]">
                  Before you begin:
                </strong>{" "}
                Bibliography and reference-list requirements differ across
                citation systems, universities and publications. The
                terminology and examples in this topic are introductory.
                Follow the specific instructions applicable to your work.
              </p>
            </div>

            <section id="introduction" className="scroll-mt-8">
              <SectionHeading number="01" title="Understanding bibliographies" />

              <p>
                A bibliography is an organised list of sources consulted or
                used during the preparation of a research project, essay,
                dissertation or other academic work.
              </p>

              <p>
                In legal research, these sources may include legislation,
                judicial decisions, books, journal articles, research reports,
                official documents and reliable online materials.
              </p>

              <p>
                A bibliography helps readers understand the materials behind
                a piece of research and provides a starting point for further
                reading.
              </p>

              <div className="my-7 rounded-sm border border-[#172b3a]/10 bg-white/70 p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                  A simple illustration
                </p>
                <p className="font-serif text-xl">Research topic</p>
                <p className="mt-2 text-sm leading-7 text-[#172b3a]/70">
                  The relationship between fundamental rights and
                  constitutional governance.
                </p>
                <div className="mt-5 border-t border-[#172b3a]/10 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#a28754]">
                    Possible research materials
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-[#172b3a]/70">
                    <li>Constitutional provisions and legislation.</li>
                    <li>Relevant judicial decisions.</li>
                    <li>Academic books and journal articles.</li>
                    <li>Official reports and institutional publications.</li>
                  </ul>
                </div>
              </div>

              <p>
                The bibliography should reflect the actual research materials
                consulted. Sources should never be added simply to make the
                list appear more substantial.
              </p>
            </section>

            <ContentDivider />

            <section id="purpose" className="scroll-mt-8">
              <SectionHeading number="02" title="Why bibliographies matter" />

              <p>
                A bibliography is more than a list placed at the end of a
                document. It contributes to the transparency, credibility
                and traceability of academic research.
              </p>

              <div className="my-7 grid gap-4 sm:grid-cols-2">
                {[
                  [
                    "Research transparency",
                    "Shows the materials consulted while developing the research.",
                  ],
                  [
                    "Source verification",
                    "Helps readers locate and examine the original materials.",
                  ],
                  [
                    "Academic integrity",
                    "Acknowledges the contribution of other researchers and authors.",
                  ],
                  [
                    "Further reading",
                    "Helps readers discover additional relevant sources.",
                  ],
                ].map(([title, description]) => (
                  <div
                    key={title}
                    className="border border-[#172b3a]/10 bg-white/60 p-5"
                  >
                    <h3 className="font-serif text-xl">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <p>
                A carefully prepared bibliography also makes it easier to
                review a research project and identify gaps in the range of
                sources used.
              </p>
            </section>

            <ContentDivider />

            <section id="distinction" className="scroll-mt-8">
              <SectionHeading
                number="03"
                title="Bibliography vs reference list"
              />

              <p>
                The terms bibliography and reference list are sometimes used
                interchangeably, but many academic systems distinguish
                between them.
              </p>

              <div className="my-7 overflow-hidden border border-[#172b3a]/10 bg-white/70">
                <div className="grid sm:grid-cols-2">
                  <div className="p-6">
                    <p className="font-serif text-2xl">Bibliography</p>
                    <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                      May include sources cited in the work as well as other
                      relevant materials consulted during research.
                    </p>
                  </div>
                  <div className="border-t border-[#172b3a]/10 p-6 sm:border-l sm:border-t-0">
                    <p className="font-serif text-2xl">Reference list</p>
                    <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                      Generally identifies the sources directly cited or
                      referred to in the document.
                    </p>
                  </div>
                </div>
              </div>

              <p>
                This distinction is common in many academic conventions, but
                it is not universal. Some legal citation systems and
                institutions use the terms differently or prescribe their
                own arrangements.
              </p>

              <p>
                Always check whether your assignment requires a bibliography,
                a reference list or both.
              </p>
            </section>

            <ContentDivider />

            <section id="sources" className="scroll-mt-8">
              <SectionHeading number="04" title="Types of sources" />

              <p>
                Legal research draws on different categories of material.
                Organising them properly helps make the bibliography easier
                to navigate.
              </p>

              <div className="my-7 space-y-5">
                {[
                  [
                    "Legislation",
                    "Acts, regulations, rules, constitutional provisions and other legislative materials.",
                  ],
                  [
                    "Judicial decisions",
                    "Reported judgments, unreported decisions and other relevant court materials.",
                  ],
                  [
                    "Books and chapters",
                    "Academic monographs, edited collections and individual chapters.",
                  ],
                  [
                    "Journal articles",
                    "Peer-reviewed and other scholarly articles relevant to the research.",
                  ],
                  [
                    "Official publications",
                    "Government reports, committee reports, policy documents and institutional publications.",
                  ],
                  [
                    "Online sources",
                    "Reliable databases, official websites and digital publications.",
                  ],
                ].map(([title, description], index) => (
                  <div
                    key={title}
                    className="flex gap-5 border-b border-[#172b3a]/10 pb-5"
                  >
                    <span className="font-serif text-2xl text-[#b69a65]">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold">{title}</h3>
                      <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p>
                Some citation systems require different categories to be
                separated into distinct sections. Others use a single
                consolidated list. The relevant rules determine the final
                arrangement.
              </p>
            </section>

            <ContentDivider />

            <section id="organisation" className="scroll-mt-8">
              <SectionHeading number="05" title="Organising your sources" />

              <p>
                A bibliography should be organised in a way that allows
                readers to identify and locate sources efficiently.
              </p>

              <h3 className="mb-3 mt-7 font-serif text-xl">
                Alphabetical organisation
              </h3>

              <p>
                Some referencing systems organise sources alphabetically
                according to the author&apos;s surname or the relevant
                institutional or source name.
              </p>

              <h3 className="mb-3 mt-7 font-serif text-xl">
                Source categories
              </h3>

              <p>
                Legal citation systems may organise material into categories
                such as cases, legislation, books, journal articles and
                other sources.
              </p>

              <h3 className="mb-3 mt-7 font-serif text-xl">
                Chronological organisation
              </h3>

              <p>
                In some research contexts, arranging material by date can
                help demonstrate the development of a legal issue or
                scholarly debate. This should only be used where appropriate
                to the required format.
              </p>

              <div className="my-6 border-l-2 border-[#b69a65] bg-[#eee9dd] px-5 py-4">
                <p className="text-sm leading-7 text-[#172b3a]/75">
                  <strong className="text-[#172b3a]">Important:</strong>{" "}
                  Do not impose your own organisation method when a prescribed
                  citation style specifies how sources must be arranged.
                </p>
              </div>
            </section>

            <ContentDivider />

            <section id="formatting" className="scroll-mt-8">
              <SectionHeading
                number="06"
                title="Formatting and consistency"
              />

              <p>
                A bibliography should follow a consistent presentation style.
                Its formatting should make individual sources easy to
                distinguish and identify.
              </p>

              <p>Pay attention to the following elements:</p>

              <ul className="my-5 list-disc space-y-3 pl-6 text-sm leading-7 text-[#172b3a]/75">
                <li>Author names and institutional authors.</li>
                <li>Titles of books, articles and other publications.</li>
                <li>Publication years and edition information.</li>
                <li>Journal names, volume numbers and page ranges.</li>
                <li>Reporter details for judicial decisions.</li>
                <li>Consistent punctuation and abbreviations.</li>
                <li>Alphabetical or category-based ordering, where required.</li>
                <li>Indentation, spacing and typography.</li>
              </ul>

              <p>
                Some styles use a hanging indent, where the first line begins
                at the margin and subsequent lines are indented. Whether this
                is required depends on the relevant style.
              </p>

              <p>
                Do not combine formatting conventions from different systems
                without a clear instruction to do so.
              </p>
            </section>

            <ContentDivider />

            <section id="annotated" className="scroll-mt-8">
              <SectionHeading
                number="07"
                title="Annotated bibliographies"
              />

              <p>
                An annotated bibliography is a list of sources accompanied
                by short notes about each source. These notes are called
                annotations.
              </p>

              <p>
                An annotation may describe the source, evaluate its
                reliability, identify its central argument or explain its
                relevance to a research project.
              </p>

              <div className="my-7 rounded-sm border border-[#172b3a]/10 bg-white/70 p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                  Illustrative annotated entry
                </p>
                <p className="font-serif text-lg">
                  Author Name, <em>Title of the Book</em> (Publisher, Year).
                </p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                  <strong>Annotation:</strong> This hypothetical book examines
                  constitutional interpretation and the relationship between
                  judicial institutions and fundamental rights. It may be
                  relevant to research exploring the theoretical foundations
                  of constitutional adjudication. The actual source and its
                  relevance should be verified before inclusion.
                </p>
              </div>

              <p>
                A useful annotation usually addresses three questions:
              </p>

              <ol className="my-5 list-decimal space-y-2 pl-6 text-sm leading-7 text-[#172b3a]/75">
                <li>What is the source about?</li>
                <li>How reliable or useful is it?</li>
                <li>How does it relate to the research question?</li>
              </ol>

              <p>
                The required length and structure of annotations depend on
                the assignment. An annotated bibliography should not be
                confused with a literature review, which involves a broader
                synthesis and critical discussion of existing scholarship.
              </p>
            </section>

            <ContentDivider />

            <section id="legal-writing" className="scroll-mt-8">
              <SectionHeading
                number="08"
                title="Bibliographies in legal writing"
              />

              <p>
                Legal academic work may require different arrangements for
                sources depending on the citation system and the type of
                document.
              </p>

              <p>
                For example, an academic paper may use footnotes throughout
                the main text and include a bibliography at the end. Another
                publication may require a reference list or separate tables
                of cases and legislation.
              </p>

              <div className="my-7 space-y-4">
                {[
                  [
                    "Legal essays",
                    "Follow the prescribed citation style and include the required source list.",
                  ],
                  [
                    "Research papers",
                    "Maintain an accurate record of primary and secondary sources used in the study.",
                  ],
                  [
                    "Dissertations",
                    "Follow institutional requirements for bibliographies, reference lists and separate source categories.",
                  ],
                  [
                    "Journal submissions",
                    "Follow the journal's author guidelines, which may prescribe a particular citation system.",
                  ],
                ].map(([title, description]) => (
                  <div
                    key={title}
                    className="border-b border-[#172b3a]/10 pb-4"
                  >
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <p>
                A bibliography is not a replacement for footnotes or
                in-text citations. It serves a related but distinct
                documentation function.
              </p>
            </section>

            <ContentDivider />

            <section id="verification" className="scroll-mt-8">
              <SectionHeading
                number="09"
                title="Verifying references"
              />

              <p>
                A reference should be checked against the original source
                wherever possible. A bibliography containing inaccurate or
                incomplete details weakens the reliability of the research.
              </p>

              <p>Before finalising a source entry, verify:</p>

              <div className="my-6 space-y-3">
                {[
                  "The author or issuing institution.",
                  "The correct title of the source.",
                  "The publication year and edition.",
                  "The publisher or journal details, where relevant.",
                  "The reporter, volume and page details for cases.",
                  "The accuracy of the URL for online sources.",
                  "That the source actually supports the relevant discussion.",
                  "That the source appears in the required citation format.",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#b69a65]" />
                    <p className="text-sm leading-7 text-[#172b3a]/70">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <p>
                Reference managers and citation generators can help organise
                research, but they do not guarantee accuracy. Generated
                citations should always be checked against the applicable
                citation manual and the source itself.
              </p>
            </section>

            <ContentDivider />

            <section id="mistakes" className="scroll-mt-8">
              <SectionHeading number="10" title="Common mistakes" />

              <div className="my-6 space-y-4">
                {[
                  [
                    "Including sources never consulted",
                    "Adding books or articles merely because they appear relevant without actually examining them.",
                  ],
                  [
                    "Missing cited sources",
                    "Leaving a source out of the required reference list or bibliography.",
                  ],
                  [
                    "Incorrect publication details",
                    "Using the wrong author, edition, publisher, year or journal information.",
                  ],
                  [
                    "Mixing citation systems",
                    "Combining OSCOLA, Bluebook and other formatting conventions without justification.",
                  ],
                  [
                    "Inconsistent ordering",
                    "Changing between alphabetical and category-based arrangements without following the required style.",
                  ],
                  [
                    "Treating a bibliography as a substitute for citations",
                    "Listing sources at the end without properly attributing the relevant material in the main text or footnotes.",
                  ],
                  [
                    "Ignoring institutional requirements",
                    "Using a generic bibliography format when the university or journal has provided specific instructions.",
                  ],
                ].map(([title, description]) => (
                  <div
                    key={title}
                    className="border-b border-[#172b3a]/10 pb-4"
                  >
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <ContentDivider />

            <section id="exercise" className="scroll-mt-8">
              <SectionHeading number="11" title="Practical exercise" />

              <p>
                Imagine that you are preparing a research paper on
                constitutional rights. During your research, you consult
                the following materials:
              </p>

              <div className="my-6 rounded-sm border border-[#172b3a]/10 bg-white/70 p-6">
                <ul className="space-y-4 text-sm leading-7 text-[#172b3a]/75">
                  <li>
                    <strong>Source A:</strong> A constitutional provision
                    relevant to the research question.
                  </li>
                  <li>
                    <strong>Source B:</strong> A Supreme Court judgment
                    discussing the provision.
                  </li>
                  <li>
                    <strong>Source C:</strong> A scholarly book examining
                    constitutional interpretation.
                  </li>
                  <li>
                    <strong>Source D:</strong> A journal article analysing
                    judicial approaches to fundamental rights.
                  </li>
                  <li>
                    <strong>Source E:</strong> An official committee report
                    relevant to the subject.
                  </li>
                </ul>
              </div>

              <p className="font-semibold">Your task:</p>

              <ol className="my-5 list-decimal space-y-3 pl-6 text-sm leading-7 text-[#172b3a]/75">
                <li>Identify the type of each source.</li>
                <li>Record its complete publication or legal details.</li>
                <li>Identify which sources are directly cited in your paper.</li>
                <li>Arrange the sources according to the required citation style.</li>
                <li>Check that all entries are accurate and traceable.</li>
              </ol>

              <details className="group border border-[#172b3a]/10 bg-white/60">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5">
                  <span className="text-sm font-semibold">
                    Reveal the approach
                  </span>
                  <span className="text-xl text-[#a28754] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="border-t border-[#172b3a]/10 px-5 py-5">
                  <p className="text-sm leading-7 text-[#172b3a]/70">
                    The first step is to classify the materials as
                    constitutional or legislative sources, judicial decisions,
                    books, journal articles and official reports. Next, record
                    their details from the original materials. Finally, apply
                    the organisation and formatting rules required by the
                    assignment. The exercise tests research organisation,
                    not the memorisation of a single citation format.
                  </p>
                </div>
              </details>
            </section>

            <ContentDivider />

            <section id="knowledge-check" className="scroll-mt-8">
              <SectionHeading number="12" title="Test your understanding" />

              <p className="mb-7">
                Open each question to reveal the answer and explanation.
              </p>

              <div className="space-y-4">
                {questions.map((item, index) => (
                  <details
                    key={index}
                    className="group border border-[#172b3a]/10 bg-white/60"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5">
                      <span className="text-sm font-semibold leading-6">
                        {item.question}
                      </span>
                      <span className="text-xl text-[#a28754] transition group-open:rotate-45">
                        +
                      </span>
                    </summary>

                    <div className="border-t border-[#172b3a]/10 px-5 py-5">
                      <ul className="space-y-3">
                        {item.options.map((option, optionIndex) => (
                          <li
                            key={optionIndex}
                            className="text-sm leading-6 text-[#172b3a]/70"
                          >
                            <span className="mr-2 font-semibold text-[#a28754]">
                              {String.fromCharCode(65 + optionIndex)}.
                            </span>
                            {option}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 border-l-2 border-[#b69a65] bg-[#eee9dd] p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#987b47]">
                          Explanation
                        </p>
                        <p className="mt-2 text-sm leading-7 text-[#172b3a]/75">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            </section>

            <div className="mt-16 border-y border-[#172b3a]/10 py-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#a28754]">
                Editorial note
              </p>
              <p className="text-sm leading-7 text-[#172b3a]/70">
                This is an introductory educational resource. Bibliography
                formats and source requirements must be checked against the
                relevant citation manual and institutional instructions
                before publication or academic use. Formal source verification
                and editorial review are required.
              </p>
            </div>

            <div className="mt-12 flex flex-col justify-between gap-6 border-t border-[#172b3a]/10 pt-8 sm:flex-row">
              <Link
                href="/citation-and-referencing/footnotes-and-pinpoint-references"
                className="group"
              >
                <span className="block text-xs uppercase tracking-[0.15em] text-[#a28754]">
                  Previous topic
                </span>
                <span className="mt-2 block font-serif text-lg transition group-hover:text-[#a28754]">
                  ← Footnotes and Pinpoint References
                </span>
              </Link>

              <Link
                href="/citation-and-referencing/academic-integrity-and-plagiarism"
                className="group sm:text-right"
              >
                <span className="block text-xs uppercase tracking-[0.15em] text-[#a28754]">
                  Next topic
                </span>
                <span className="mt-2 block font-serif text-lg transition group-hover:text-[#a28754]">
                  Academic Integrity and Plagiarism →
                </span>
              </Link>
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/citation-and-referencing"
                className="text-sm font-semibold text-[#987b47] underline decoration-[#b69a65]/50 underline-offset-4 hover:text-[#172b3a]"
              >
                Back to Citation &amp; Referencing
              </Link>
            </div>
          </article>
        </div>
      </div>

      <footer className="mt-20 border-t border-[#172b3a]/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-8 text-sm text-[#172b3a]/50 md:flex-row lg:px-10">
          <p>
            <span className="font-serif text-lg font-semibold text-[#172b3a]">
              JurisGuide<span className="text-[#b69a65]">.</span>
            </span>
            <span className="ml-3">A guide to legal learning and writing.</span>
          </p>
          <p>Learn. Research. Write.</p>
        </div>
      </footer>
    </main>
  );
}

function SectionHeading({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  return (
    <div className="mb-6">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a28754]">
        {number}
      </p>
      <h2 className="font-serif text-3xl leading-tight tracking-tight md:text-4xl">
        {title}
      </h2>
    </div>
  );
}

function ContentDivider() {
  return <div className="my-12 h-px bg-[#172b3a]/10" />;
}
