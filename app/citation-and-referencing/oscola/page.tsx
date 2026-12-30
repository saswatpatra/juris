
import Link from "next/link";

export const metadata = {
  title: "OSCOLA Referencing | JurisGuide",
  description:
    "Learn the Oxford University Standard for the Citation of Legal Authorities, including footnotes, cases, legislation and bibliographies.",
};

const sections = [
  { id: "introduction", title: "1. Understanding OSCOLA" },
  { id: "principles", title: "2. Core principles" },
  { id: "footnotes", title: "3. Footnotes" },
  { id: "cases", title: "4. Citing cases" },
  { id: "legislation", title: "5. Citing legislation" },
  { id: "books", title: "6. Books and chapters" },
  { id: "articles", title: "7. Journal articles" },
  { id: "pinpoints", title: "8. Pinpoint references" },
  { id: "bibliography", title: "9. Bibliographies" },
  { id: "mistakes", title: "10. Common mistakes" },
  { id: "assessment", title: "11. Test your understanding" },
];

const questions = [
  {
    question: "What does OSCOLA stand for?",
    answer:
      "OSCOLA stands for the Oxford University Standard for the Citation of Legal Authorities. It is a legal citation style developed at the University of Oxford.",
  },
  {
    question: "Where are citations generally placed in OSCOLA?",
    answer:
      "OSCOLA generally uses footnotes. A superscript number in the main text directs the reader to the corresponding reference at the bottom of the page.",
  },
  {
    question: "What is the purpose of a pinpoint reference?",
    answer:
      "It identifies the exact page or paragraph supporting a statement, rather than directing the reader only to the source as a whole.",
  },
  {
    question: "Are cases and legislation normally included in an OSCOLA bibliography?",
    answer:
      "No. OSCOLA generally separates tables of cases and legislation from the bibliography, which lists secondary sources. Follow the relevant edition and institutional requirements.",
  },
];

export default function OSCOLAPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-serif text-2xl font-semibold tracking-tight">
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-[#172b3a]/70 md:flex">
            <Link href="/academic-writing" className="hover:text-[#b69a65]">
              Academic Writing
            </Link>
            <Link href="/citation-and-referencing" className="text-[#172b3a]">
              Citation & Referencing
            </Link>
            <Link href="/" className="hover:text-[#b69a65]">
              Home
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8 text-sm text-[#172b3a]/55">
          <Link href="/" className="hover:text-[#b69a65]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/citation-and-referencing" className="hover:text-[#b69a65]">
            Citation & Referencing
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#172b3a]">OSCOLA Referencing</span>
        </div>

        <section className="max-w-4xl border-b border-[#172b3a]/15 pb-12">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#a18450]">
            Citation and Referencing · Topic 04
          </p>
          <h1 className="font-serif text-4xl leading-tight tracking-tight md:text-6xl">
            OSCOLA Referencing
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#172b3a]/70">
            Learn how to cite legal authorities using OSCOLA, one of the
            most widely recognised legal citation systems. Understand its
            footnote-based approach and how to reference cases, legislation
            and academic sources accurately.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 text-xs text-[#172b3a]/65">
            <span className="border border-[#172b3a]/15 px-3 py-2">Understand</span>
            <span className="border border-[#172b3a]/15 px-3 py-2">Citation rules</span>
            <span className="border border-[#172b3a]/15 px-3 py-2">Practical examples</span>
          </div>
        </section>

        <div className="grid gap-12 py-12 lg:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="h-fit lg:sticky lg:top-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">
              In this topic
            </p>
            <nav className="space-y-3">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block text-sm leading-5 text-[#172b3a]/65 transition hover:text-[#a18450]"
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          <article className="max-w-3xl space-y-14">
            <section id="introduction" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">
                01 · Introduction
              </p>
              <h2 className="font-serif text-3xl">Understanding OSCOLA</h2>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                OSCOLA stands for the Oxford University Standard for the
                Citation of Legal Authorities. It was developed by the
                University of Oxford to provide a consistent method of
                referencing legal materials.
              </p>
              <p className="mt-4 leading-8 text-[#172b3a]/75">
                It is commonly used in legal academic writing in the United
                Kingdom and is also encountered in international legal
                research. It is not automatically the required citation
                style for every Indian university, court or publication.
              </p>
              <div className="mt-6 border-l-2 border-[#b69a65] bg-[#eee9dd] p-5">
                <p className="font-semibold">The basic idea</p>
                <p className="mt-2 text-sm leading-7 text-[#172b3a]/70">
                  OSCOLA uses footnotes to identify sources and generally
                  places tables of cases and legislation separately from
                  the bibliography.
                </p>
              </div>
            </section>

            <section id="principles" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">
                02 · Core principles
              </p>
              <h2 className="font-serif text-3xl">Core principles of OSCOLA</h2>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                OSCOLA is designed to make legal references clear and easy
                to trace. Its main principles include:
              </p>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#172b3a]/75">
                <li><strong>Accuracy:</strong> Every source should be identified correctly.</li>
                <li><strong>Consistency:</strong> Apply the same citation rules throughout your work.</li>
                <li><strong>Footnote referencing:</strong> Use footnotes for source references.</li>
                <li><strong>Pinpointing:</strong> Direct readers to the specific page or paragraph relied upon.</li>
                <li><strong>Source separation:</strong> Distinguish primary legal authorities from secondary literature in the final reference lists.</li>
              </ul>
            </section>

            <section id="footnotes" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">
                03 · Footnotes
              </p>
              <h2 className="font-serif text-3xl">Understanding footnotes</h2>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                In OSCOLA, a footnote marker is placed in the main text,
                usually after the relevant punctuation. The corresponding
                citation appears at the bottom of the page.
              </p>
              <div className="mt-6 border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#a18450]">
                  Illustrative example
                </p>
                <p className="mt-3 font-serif text-lg leading-8">
                  The rule of law is a fundamental principle of the
                  constitutional order.<sup>1</sup>
                </p>
                <div className="mt-5 border-t border-[#172b3a]/10 pt-4">
                  <p className="text-xs text-[#172b3a]/50">Footnote</p>
                  <p className="mt-2 text-sm leading-7 text-[#172b3a]/70">
                    1. Tom Bingham, <em>The Rule of Law</em> (Allen Lane 2010).
                  </p>
                </div>
              </div>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                Footnotes can also contain brief explanatory comments,
                although they should not become a substitute for the main
                argument. Keep them relevant and concise.
              </p>
            </section>

            <section id="cases" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">
                04 · Cases
              </p>
              <h2 className="font-serif text-3xl">Citing cases</h2>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                Case citations identify judicial decisions. In OSCOLA,
                the format depends on the court, the type of report and
                whether the case has a neutral citation.
              </p>
              <div className="mt-6 border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#a18450]">
                  Example: UK case
                </p>
                <p className="mt-3 font-serif text-lg">Donoghue v Stevenson</p>
                <p className="mt-2 text-sm text-[#172b3a]/70">[1932] AC 562 (HL)</p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                  This example identifies the case name, year, report series,
                  starting page and court.
                </p>
              </div>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                A case with a neutral citation is generally cited using
                the case name, neutral citation and report citation where
                available. The relevant OSCOLA edition explains the exact
                order and punctuation.
              </p>
            </section>

            <section id="legislation" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">
                05 · Legislation
              </p>
              <h2 className="font-serif text-3xl">Citing legislation</h2>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                Legislation is generally cited by its short title and year.
                A specific section or subsection is added when referring
                to a particular provision.
              </p>
              <div className="mt-6 border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#a18450]">
                  Examples
                </p>
                <ul className="mt-4 space-y-4 text-sm leading-7 text-[#172b3a]/75">
                  <li><strong>Human Rights Act 1998</strong></li>
                  <li><strong>Equality Act 2010, s 13</strong></li>
                  <li><strong>Companies Act 2006, s 172(1)</strong></li>
                </ul>
              </div>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                In OSCOLA, abbreviations such as s for section and ss for
                sections are used in relevant contexts. Do not assume that
                the same abbreviation rules apply to every jurisdiction&apos;s
                legislation.
              </p>
            </section>

            <section id="books" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">
                06 · Books
              </p>
              <h2 className="font-serif text-3xl">Citing books and chapters</h2>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                A book citation generally includes the author&apos;s name,
                italicised title, edition where relevant, publisher and year.
              </p>
              <div className="mt-6 border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#a18450]">
                  Example
                </p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/75">
                  HLA Hart, <em>The Concept of Law</em> (3rd edn,
                  Oxford University Press 2012).
                </p>
              </div>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                For a chapter in an edited collection, identify the chapter
                author and title, followed by the editor, book title,
                publication details and relevant page.
              </p>
            </section>

            <section id="articles" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">
                07 · Journal articles
              </p>
              <h2 className="font-serif text-3xl">Citing journal articles</h2>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                Journal article citations generally include the author&apos;s
                name, article title in single quotation marks, year,
                volume or issue information, journal title and first page.
              </p>
              <div className="mt-6 border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#a18450]">
                  Illustrative format
                </p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/75">
                  Author Name, &apos;Title of the Article&apos; (Year) Volume
                  Journal Name First Page.
                </p>
                <p className="mt-4 text-xs leading-6 text-[#172b3a]/55">
                  This is a structural illustration, not a reference to
                  an actual article.
                </p>
              </div>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                Online-first articles and journals with article numbers
                may require a different format. Check the source details
                and the relevant OSCOLA guidance.
              </p>
            </section>

            <section id="pinpoints" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">
                08 · Pinpoint references
              </p>
              <h2 className="font-serif text-3xl">Pinpoint references</h2>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                A pinpoint reference directs the reader to the precise
                page or paragraph supporting your statement. It is added
                after the main citation.
              </p>
              <div className="mt-6 border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#a18450]">
                  Examples
                </p>
                <ul className="mt-4 space-y-4 text-sm leading-7 text-[#172b3a]/75">
                  <li>
                    <strong>Book:</strong> Tom Bingham, <em>The Rule of Law</em> (Allen Lane 2010) 45.
                  </li>
                  <li>
                    <strong>Case:</strong> Donoghue v Stevenson [1932] AC 562 (HL) 580.
                  </li>
                  <li>
                    <strong>Paragraph:</strong> A case citation followed by a pinpoint such as [25], where the judgment uses numbered paragraphs.
                  </li>
                </ul>
              </div>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                Use the page or paragraph number that actually supports
                the proposition. Never guess a pinpoint reference.
              </p>
            </section>

            <section id="bibliography" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">
                09 · Bibliographies
              </p>
              <h2 className="font-serif text-3xl">Bibliographies and tables of authorities</h2>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                OSCOLA distinguishes between primary legal authorities
                and secondary sources in the final reference material.
                Depending on the assignment, the document may include:
              </p>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#172b3a]/75">
                <li><strong>Table of Cases:</strong> Judicial decisions cited in the work.</li>
                <li><strong>Table of Legislation:</strong> Statutes and other legislative materials cited.</li>
                <li><strong>Bibliography:</strong> Books, journal articles and other secondary sources.</li>
              </ul>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                The bibliography is generally arranged alphabetically by
                author surname. OSCOLA has specific rules for ordering
                and formatting entries, so consult the applicable guide
                rather than treating every source type identically.
              </p>
            </section>

            <section id="mistakes" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">
                10 · Common mistakes
              </p>
              <h2 className="font-serif text-3xl">Common OSCOLA mistakes</h2>
              <div className="mt-6 space-y-4">
                {[
                  ["Using in-text author-date citations", "OSCOLA generally uses footnotes rather than an author-date system."],
                  ["Incorrect punctuation", "Small differences in punctuation can make references inconsistent with OSCOLA rules."],
                  ["Missing pinpoint references", "A source citation without a pinpoint may make it difficult to verify a specific proposition."],
                  ["Mixing citation systems", "Do not combine OSCOLA conventions with another style without a clear reason."],
                  ["Putting everything in one bibliography", "Cases and legislation are generally separated into tables of authorities."],
                  ["Citing sources that were not checked", "Verify the original source instead of relying on another author's citation."],
                ].map(([title, description]) => (
                  <div key={title} className="border-b border-[#172b3a]/10 pb-4">
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="assessment" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">
                11 · Check your understanding
              </p>
              <h2 className="font-serif text-3xl">Test your understanding</h2>
              <p className="mt-4 leading-7 text-[#172b3a]/70">
                Try answering each question before revealing the explanation.
              </p>
              <div className="mt-7 space-y-4">
                {questions.map((item, index) => (
                  <details key={index} className="group border border-[#172b3a]/15 bg-[#fbf9f4] p-5">
                    <summary className="cursor-pointer list-none pr-6 font-medium leading-7 marker:hidden">
                      <span className="mr-3 text-sm text-[#a18450]">0{index + 1}</span>
                      {item.question}
                      <span className="float-right text-[#a18450] transition group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-4 border-t border-[#172b3a]/10 pt-4 text-sm leading-7 text-[#172b3a]/70">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <section className="border-y border-[#172b3a]/15 py-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">
                Official guidance
              </p>
              <h2 className="mt-3 font-serif text-2xl">Consult the OSCOLA guide</h2>
              <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                The official OSCOLA guide should be your primary reference
                when checking detailed citation rules. Use the edition
                required by your university, journal or publisher.
              </p>
              <a
                href="https://www.law.ox.ac.uk/oscola"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block text-sm font-semibold text-[#8b7042] underline underline-offset-4 hover:text-[#172b3a]"
              >
                Visit the University of Oxford OSCOLA page →
              </a>
            </section>

            <section className="border border-[#b69a65]/40 bg-[#eee9dd] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">
                Editorial note
              </p>
              <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                This is an introductory educational resource. OSCOLA rules
                can be edition-specific and should be checked against the
                official guide before academic submission. Formal
                citation and editorial review is required before this
                material is treated as an authoritative reference.
              </p>
            </section>

            <div className="flex flex-col justify-between gap-5 border-t border-[#172b3a]/15 pt-8 sm:flex-row">
              <Link
                href="/citation-and-referencing/indian-citation-practices"
                className="text-sm text-[#172b3a]/65 hover:text-[#a18450]"
              >
                ← Previous: Indian Legal Citation Practices
              </Link>
              <Link
                href="/citation-and-referencing/bluebook"
                className="text-sm font-semibold text-[#8b7042] hover:text-[#172b3a]"
              >
                Next: Bluebook Citation →
              </Link>
            </div>
          </article>
        </div>
      </div>

      <footer className="border-t border-[#172b3a]/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-sm text-[#172b3a]/50 sm:flex-row">
          <p>© 2026 JurisGuide. A resource for legal learning and research.</p>
          <p>Learn with clarity. Write with confidence.</p>
        </div>
      </footer>
    </main>
  );
}
