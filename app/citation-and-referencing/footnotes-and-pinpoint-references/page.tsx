
import Link from "next/link";

export const metadata = {
  title: "Footnotes and Pinpoint References | JurisGuide",
  description:
    "Learn how to use legal footnotes, pinpoint references, cross-references and source notes in academic legal writing.",
};

const sections = [
  { id: "footnotes", title: "1. Understanding footnotes" },
  { id: "purpose", title: "2. Why footnotes matter" },
  { id: "footnotes-endnotes", title: "3. Footnotes and endnotes" },
  { id: "structure", title: "4. Structure of a footnote" },
  { id: "pinpoints", title: "5. Understanding pinpoint references" },
  { id: "cases", title: "6. Pinpointing judicial decisions" },
  { id: "legislation", title: "7. Pinpointing legislation" },
  { id: "books", title: "8. Pinpointing books and articles" },
  { id: "cross-references", title: "9. Cross-references and repeated sources" },
  { id: "mistakes", title: "10. Common mistakes" },
  { id: "exercise", title: "11. Practical exercise" },
  { id: "knowledge-check", title: "12. Test your understanding" },
];

const questions = [
  {
    question: "1. What is the primary purpose of a footnote?",
    options: [
      "To replace the main discussion",
      "To identify sources or provide relevant additional information",
      "To increase the length of an assignment",
      "To introduce a new chapter",
    ],
    answer:
      "Footnotes primarily identify sources and can also provide relevant explanatory information without interrupting the main text.",
  },
  {
    question: "2. What is a pinpoint reference?",
    options: [
      "A reference to an entire book",
      "A reference to the publisher",
      "A reference to a specific page, paragraph or provision",
      "A reference to the author biography",
    ],
    answer:
      "A pinpoint reference directs the reader to the precise part of a source that supports a particular statement or argument.",
  },
  {
    question: "3. What is the difference between a footnote and an endnote?",
    options: [
      "Footnotes appear at the bottom of the page; endnotes appear together elsewhere in the document",
      "Footnotes are only for books; endnotes are only for cases",
      "They are always identical in placement",
      "Endnotes cannot contain citations",
    ],
    answer:
      "Footnotes generally appear at the bottom of the relevant page. Endnotes are collected together, usually at the end of a chapter or document.",
  },
  {
    question: "4. Why should a writer use a pinpoint reference?",
    options: [
      "To avoid naming the source",
      "To make the citation look more complicated",
      "To help readers locate the exact supporting passage",
      "To replace the bibliography",
    ],
    answer:
      "A pinpoint reference makes verification easier by showing exactly where the relevant information appears in the cited source.",
  },
];

export default function FootnotesPage() {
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
            Footnotes and Pinpoint References
          </span>
        </div>

        <section className="mb-16 border-b border-[#172b3a]/10 pb-14">
          <div className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a28754]">
            <span>Topic 06</span>
            <span className="h-px w-8 bg-[#b69a65]" />
            <span>Citation Techniques</span>
          </div>

          <h1 className="max-w-4xl font-serif text-5xl leading-[1.12] tracking-tight md:text-7xl">
            Footnotes &amp;
            <br />
            <span className="text-[#a28754]">Pinpoint References</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#172b3a]/70">
            Learn how to reference legal authorities accurately, use footnotes
            effectively and direct readers to the exact pages or passages
            supporting your arguments.
          </p>

          <div className="mt-9 flex flex-wrap gap-3 text-xs font-medium uppercase tracking-[0.12em] text-[#172b3a]/60">
            <span className="border border-[#172b3a]/15 px-4 py-2">
              Citation Techniques
            </span>
            <span className="border border-[#172b3a]/15 px-4 py-2">
              Source Accuracy
            </span>
            <span className="border border-[#172b3a]/15 px-4 py-2">
              Practical Application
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
                href="/citation-and-referencing/understanding-citations"
                className="mt-4 block text-sm text-[#172b3a]/70 hover:text-[#a28754]"
              >
                Understanding Citations →
              </Link>
              <Link
                href="/citation-and-referencing/indian-citation-practices"
                className="mt-3 block text-sm text-[#172b3a]/70 hover:text-[#a28754]"
              >
                Indian Citation Practices →
              </Link>
            </div>
          </aside>

          <article className="min-w-0">
            <div className="mb-12 border-l-2 border-[#b69a65] bg-[#eee9dd] px-6 py-5">
              <p className="text-sm leading-7 text-[#172b3a]/75">
                <strong className="font-semibold text-[#172b3a]">
                  Before you begin:
                </strong>{" "}
                Footnotes and pinpoint references are techniques used across
                legal citation systems, but their exact formatting differs.
                Always follow the citation style and submission requirements
                applicable to your work.
              </p>
            </div>

            <section id="footnotes" className="scroll-mt-8">
              <SectionHeading number="01" title="Understanding footnotes" />

              <p>
                A footnote is a note placed at the bottom of a page that
                provides information connected to a particular part of the
                main text. In academic legal writing, footnotes are commonly
                used to identify the authorities supporting a statement,
                argument or legal proposition.
              </p>

              <p>
                A small superscript number in the main text points the reader
                to the corresponding note at the bottom of the page. The
                numbering system generally follows the order in which notes
                appear in the document, although specific formatting rules
                depend on the institution or publication.
              </p>

              <div className="my-7 rounded-sm border border-[#172b3a]/10 bg-white/70 p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                  Simple illustration
                </p>
                <p className="text-base leading-8">
                  Judicial decisions play an important role in the development
                  of constitutional principles.<sup>1</sup>
                </p>
                <div className="mt-5 border-t border-[#172b3a]/15 pt-4">
                  <p className="text-xs text-[#172b3a]/45">Footnote</p>
                  <p className="mt-2 text-sm leading-6 text-[#172b3a]/70">
                    1. Insert the complete citation of the authority supporting
                    this statement, using the required citation style.
                  </p>
                </div>
              </div>

              <p>
                A footnote is not merely an optional decoration. It provides
                readers with a way to verify the material used in the main
                discussion.
              </p>
            </section>

            <ContentDivider />

            <section id="purpose" className="scroll-mt-8">
              <SectionHeading number="02" title="Why footnotes matter" />

              <p>
                Legal writing often relies on legislation, judicial decisions,
                academic commentary and other sources. Footnotes help connect
                the writer&apos;s statements to those underlying materials.
              </p>

              <div className="my-7 grid gap-4 sm:grid-cols-2">
                {[
                  [
                    "Source attribution",
                    "Identify the material used to support a proposition or argument.",
                  ],
                  [
                    "Verification",
                    "Allow readers to locate and examine the original authority.",
                  ],
                  [
                    "Academic integrity",
                    "Acknowledge the contributions and ideas of other writers.",
                  ],
                  [
                    "Additional explanation",
                    "Provide relevant context without interrupting the main discussion.",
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
                However, more footnotes do not automatically mean better
                research. Every note should serve a purpose. Irrelevant
                references, excessive commentary and unnecessary repetition
                can make a document harder to read.
              </p>
            </section>

            <ContentDivider />

            <section id="footnotes-endnotes" className="scroll-mt-8">
              <SectionHeading number="03" title="Footnotes and endnotes" />

              <p>
                Footnotes and endnotes perform similar functions, but they
                differ in where the notes appear.
              </p>

              <div className="my-7 overflow-hidden border border-[#172b3a]/10 bg-white/70">
                <div className="grid sm:grid-cols-2">
                  <div className="p-6">
                    <p className="font-serif text-2xl">Footnotes</p>
                    <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                      Appear at the bottom of the page containing the
                      corresponding superscript reference.
                    </p>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#a28754]">
                      Page-level placement
                    </p>
                  </div>
                  <div className="border-t border-[#172b3a]/10 p-6 sm:border-l sm:border-t-0">
                    <p className="font-serif text-2xl">Endnotes</p>
                    <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                      Are collected together, usually at the end of a chapter,
                      section or complete document.
                    </p>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#a28754]">
                      Document-level collection
                    </p>
                  </div>
                </div>
              </div>

              <p>
                The choice between footnotes and endnotes may depend on the
                assignment, publication or citation style. Some legal
                publications require footnotes, while other academic works
                may permit endnotes.
              </p>

              <p>
                Do not change the required note format simply because another
                format looks more convenient. Follow the submission
                instructions.
              </p>
            </section>

            <ContentDivider />

            <section id="structure" className="scroll-mt-8">
              <SectionHeading number="04" title="Structure of a footnote" />

              <p>
                A footnote should contain enough information for a reader to
                identify and locate the cited source. The required elements
                vary depending on whether the source is a case, statute, book,
                journal article or online material.
              </p>

              <p>
                Consider the information commonly needed for different
                source types:
              </p>

              <div className="my-7 space-y-4">
                {[
                  [
                    "Judicial decision",
                    "Case name, reporter or source details, year and relevant pinpoint.",
                  ],
                  [
                    "Legislation",
                    "Name of the legislation, year, relevant section or provision and required publication details.",
                  ],
                  [
                    "Book",
                    "Author, title, edition where applicable, publication details and pinpoint page.",
                  ],
                  [
                    "Journal article",
                    "Author, article title, journal information, publication year and relevant page.",
                  ],
                  [
                    "Online source",
                    "Author or organisation, title, publication details, URL and access date where the applicable rules require them.",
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
                The order, punctuation, abbreviations and formatting of these
                elements must be checked against the citation style being
                followed.
              </p>
            </section>

            <ContentDivider />

            <section id="pinpoints" className="scroll-mt-8">
              <SectionHeading
                number="05"
                title="Understanding pinpoint references"
              />

              <p>
                A pinpoint reference directs the reader to the exact part of
                a source that supports a particular statement. It may refer
                to a page, paragraph, section, article, clause or another
                identifiable subdivision.
              </p>

              <p>
                Compare these two approaches:
              </p>

              <div className="my-7 space-y-4">
                <div className="border border-[#172b3a]/10 bg-white/60 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                    General reference
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/75">
                    A reference to an entire book or judgment without
                    identifying the relevant passage.
                  </p>
                </div>
                <div className="border border-[#172b3a]/10 bg-white/60 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                    Pinpoint reference
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/75">
                    A reference directing the reader to the specific page,
                    paragraph or provision containing the relevant material.
                  </p>
                </div>
              </div>

              <p>
                A pinpoint is especially important when a source is lengthy
                or when the argument depends on a particular passage rather
                than the source as a whole.
              </p>

              <div className="my-6 border-l-2 border-[#b69a65] bg-[#eee9dd] px-5 py-4">
                <p className="text-sm leading-7 text-[#172b3a]/75">
                  <strong className="text-[#172b3a]">Key principle:</strong>{" "}
                  A pinpoint reference should take the reader as close as
                  possible to the material supporting your statement.
                </p>
              </div>
            </section>

            <ContentDivider />

            <section id="cases" className="scroll-mt-8">
              <SectionHeading
                number="06"
                title="Pinpointing judicial decisions"
              />

              <p>
                Judicial decisions can contain multiple issues, arguments,
                legal principles and observations. A pinpoint reference helps
                identify the specific part of the judgment relevant to the
                writer&apos;s discussion.
              </p>

              <p>
                Depending on the court, reporter and citation system, a
                pinpoint may identify:
              </p>

              <ul className="my-5 list-disc space-y-2 pl-6 text-[#172b3a]/75">
                <li>A specific page in a law report.</li>
                <li>A numbered paragraph in a judgment.</li>
                <li>A page in an official or authorised publication.</li>
                <li>A particular section or part of a reported decision.</li>
              </ul>

              <div className="my-6 rounded-sm border border-[#172b3a]/10 bg-white/70 p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                  Illustrative Indian citation
                </p>
                <p className="font-serif text-lg leading-8">
                  Kesavananda Bharati v State of Kerala (1973) 4 SCC 225.
                </p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/65">
                  A specific page or paragraph should be added only after
                  checking the relevant report or judgment. Do not invent a
                  pinpoint merely to make a citation look complete.
                </p>
              </div>

              <p>
                In Indian legal writing, paragraph numbering may be useful
                when citing a judgment available in an official electronic
                version. The precise format should follow the applicable
                citation instructions.
              </p>

              <p>
                Where paragraph numbering differs between versions, identify
                the version being used and verify that the reference leads to
                the intended passage.
              </p>
            </section>

            <ContentDivider />

            <section id="legislation" className="scroll-mt-8">
              <SectionHeading
                number="07"
                title="Pinpointing legislation"
              />

              <p>
                Legislative materials are usually divided into identifiable
                units such as sections, subsections, clauses, articles and
                schedules. A pinpoint reference should identify the specific
                provision relevant to the argument.
              </p>

              <div className="my-7 rounded-sm border border-[#172b3a]/10 bg-white/70 p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                  Illustrative Indian references
                </p>
                <div className="space-y-4">
                  <div>
                    <p className="font-serif text-lg">
                      Indian Contract Act, 1872, s 10.
                    </p>
                    <p className="mt-1 text-sm text-[#172b3a]/60">
                      Identifies section 10 of the legislation.
                    </p>
                  </div>
                  <div className="border-t border-[#172b3a]/10 pt-4">
                    <p className="font-serif text-lg">
                      Constitution of India, art 14.
                    </p>
                    <p className="mt-1 text-sm text-[#172b3a]/60">
                      Identifies Article 14 of the Constitution.
                    </p>
                  </div>
                </div>
              </div>

              <p>
                Where a specific subsection or clause is relevant, identify
                that subdivision as well. The required punctuation and
                abbreviations may differ between citation styles.
              </p>

              <p>
                Always verify that the cited provision is in force and that
                the version of the legislation matches the legal point being
                discussed.
              </p>
            </section>

            <ContentDivider />

            <section id="books" className="scroll-mt-8">
              <SectionHeading
                number="08"
                title="Pinpointing books and articles"
              />

              <p>
                Books and academic articles often contain extensive
                discussions. Referring to the exact page helps readers
                identify the argument, explanation or evidence being used.
              </p>

              <h3 className="mb-3 mt-7 font-serif text-xl">
                Books
              </h3>

              <p>
                A book citation may include a page number or page range to
                identify the relevant discussion. If a chapter or section
                is used, that location may also need to be identified under
                the applicable citation rules.
              </p>

              <h3 className="mb-3 mt-7 font-serif text-xl">
                Journal articles
              </h3>

              <p>
                Journal articles generally have a starting page and may
                require a pinpoint to a later page. The pinpoint should
                identify the page where the relevant proposition or analysis
                appears.
              </p>

              <div className="my-6 rounded-sm border border-[#172b3a]/10 bg-white/70 p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                  Practical illustration
                </p>
                <p className="text-sm leading-7 text-[#172b3a]/70">
                  Suppose a researcher uses a book that discusses judicial
                  independence across several chapters. Referring only to the
                  title may be insufficient when a particular proposition
                  comes from page 125. A pinpoint helps the reader locate
                  that exact discussion.
                </p>
              </div>

              <p>
                Page numbers should always be checked against the edition
                actually consulted. Different editions and digital versions
                may use different pagination.
              </p>
            </section>

            <ContentDivider />

            <section id="cross-references" className="scroll-mt-8">
              <SectionHeading
                number="09"
                title="Cross-references and repeated sources"
              />

              <p>
                A writer may refer to the same authority multiple times in
                a document. Citation systems provide methods for handling
                repeated references without unnecessarily reproducing the
                complete citation each time.
              </p>

              <p>
                Depending on the citation style, these methods may include:
              </p>

              <ul className="my-5 list-disc space-y-2 pl-6 text-[#172b3a]/75">
                <li>Short-form citations.</li>
                <li>Cross-references to an earlier footnote.</li>
                <li>Style-specific expressions such as Id. or supra.</li>
                <li>Abbreviated references to previously identified sources.</li>
              </ul>

              <p>
                These methods are not interchangeable. Their use depends on
                the source type, the location of the earlier citation and the
                rules of the selected citation system.
              </p>

              <div className="my-6 border-l-2 border-[#b69a65] bg-[#eee9dd] px-5 py-4">
                <p className="text-sm leading-7 text-[#172b3a]/75">
                  <strong className="text-[#172b3a]">Avoid ambiguity:</strong>{" "}
                  A short-form or cross-reference should make it clear which
                  earlier source the reader is expected to locate.
                </p>
              </div>
            </section>

            <ContentDivider />

            <section id="mistakes" className="scroll-mt-8">
              <SectionHeading number="10" title="Common mistakes" />

              <p>
                Even a well-researched paper can become difficult to verify
                when its footnotes are incomplete or inaccurate.
              </p>

              <div className="my-6 space-y-4">
                {[
                  [
                    "Missing footnotes",
                    "Using another writer's ideas or information without providing the required source attribution.",
                  ],
                  [
                    "Vague references",
                    "Citing an entire source when a particular page or paragraph supports the argument.",
                  ],
                  [
                    "Incorrect pinpoint",
                    "Providing a page or paragraph number that does not contain the relevant material.",
                  ],
                  [
                    "Inconsistent formatting",
                    "Changing punctuation, abbreviations or citation conventions throughout the document.",
                  ],
                  [
                    "Overloaded footnotes",
                    "Adding long explanations that distract from the main discussion.",
                  ],
                  [
                    "Unverified sources",
                    "Copying references from another document without checking the original material.",
                  ],
                  [
                    "Misusing cross-references",
                    "Using a short form that does not clearly identify the source being referenced.",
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
                The best approach is to verify each footnote against the
                original source and check every pinpoint before submitting
                the document.
              </p>
            </section>

            <ContentDivider />

            <section id="exercise" className="scroll-mt-8">
              <SectionHeading
                number="11"
                title="Practical exercise"
              />

              <p>
                Consider the following short passage from a hypothetical
                academic paper:
              </p>

              <div className="my-6 rounded-sm border border-[#172b3a]/10 bg-white/70 p-6">
                <p className="text-sm leading-8 text-[#172b3a]/80">
                  The principle of equality is an important feature of
                  constitutional governance. Courts have examined the scope
                  and application of this principle in different legal
                  contexts. A researcher discussing a particular judicial
                  interpretation should identify the judgment and the exact
                  passage supporting the proposition.
                </p>
              </div>

              <p className="font-semibold">
                Your task:
              </p>

              <ol className="my-5 list-decimal space-y-3 pl-6 text-sm leading-7 text-[#172b3a]/75">
                <li>Identify the statement that requires legal authority.</li>
                <li>Find a relevant judicial decision.</li>
                <li>Read the original judgment or an appropriate report.</li>
                <li>Identify the exact page or paragraph supporting the statement.</li>
                <li>Insert the citation using the required citation style.</li>
                <li>Check that the pinpoint actually supports the proposition.</li>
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
                    A strong answer does not simply attach a case name to the
                    paragraph. It identifies the specific proposition, locates
                    a relevant authority, verifies the supporting passage and
                    cites the precise location. The final citation should
                    follow the style required for the assignment.
                  </p>
                </div>
              </details>
            </section>

            <ContentDivider />

            <section id="knowledge-check" className="scroll-mt-8">
              <SectionHeading
                number="12"
                title="Test your understanding"
              />

              <p className="mb-7">
                Check what you have learned. Open each question to reveal
                the answer and explanation.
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
                This is an introductory educational resource. Citation
                examples and explanations must be checked against the
                applicable citation manuals and institutional requirements
                before publication or academic use. Formal source verification
                and editorial review are required.
              </p>
            </div>

            <div className="mt-12 flex flex-col justify-between gap-6 border-t border-[#172b3a]/10 pt-8 sm:flex-row">
              <Link
                href="/citation-and-referencing/bluebook"
                className="group"
              >
                <span className="block text-xs uppercase tracking-[0.15em] text-[#a28754]">
                  Previous topic
                </span>
                <span className="mt-2 block font-serif text-lg transition group-hover:text-[#a28754]">
                  ← Bluebook Citation
                </span>
              </Link>

              <Link
                href="/citation-and-referencing/bibliographies-and-reference-lists"
                className="group sm:text-right"
              >
                <span className="block text-xs uppercase tracking-[0.15em] text-[#a28754]">
                  Next topic
                </span>
                <span className="mt-2 block font-serif text-lg transition group-hover:text-[#a28754]">
                  Bibliographies &amp; Reference Lists →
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
