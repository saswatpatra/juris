
import Link from "next/link";

export const metadata = {
  title: "Indian Legal Citation Practices | JurisGuide",
  description:
    "Learn how to cite Indian cases, legislation, constitutional provisions and other legal materials.",
};

const sections = [
  { id: "introduction", title: "1. Understanding Indian legal citation" },
  { id: "case-citations", title: "2. Citing judicial decisions" },
  { id: "reporters", title: "3. Law reports and citation formats" },
  { id: "legislation", title: "4. Citing legislation" },
  { id: "constitution", title: "5. Citing constitutional provisions" },
  { id: "pinpoints", title: "6. Pinpoint references" },
  { id: "unreported", title: "7. Unreported and online judgments" },
  { id: "consistency", title: "8. Consistency and verification" },
  { id: "mistakes", title: "9. Common citation mistakes" },
  { id: "assessment", title: "10. Test your understanding" },
];

const questions = [
  {
    question: "What is the purpose of a law report citation?",
    answer:
      "It helps readers identify and locate a reported judicial decision. It usually includes the case name, year, report series and page or other identifying number.",
  },
  {
    question: "What does a pinpoint reference identify?",
    answer:
      "A pinpoint reference directs the reader to the specific page or paragraph containing the proposition being relied upon.",
  },
  {
    question: "Should an online judgment always be cited using its website URL alone?",
    answer:
      "No. Use an official or recognised case identifier where available, along with the court and decision date where appropriate. A URL may be added when it helps the reader locate the judgment.",
  },
  {
    question: "Is there one citation format that every Indian institution follows?",
    answer:
      "No. Citation requirements can differ between courts, universities, journals and publishers. Follow the specific style guide or submission rules that apply to your work.",
  },
];

export default function IndianCitationPracticesPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10 bg-[#f6f3eb]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-serif text-2xl font-semibold tracking-tight">
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-[#172b3a]/70 md:flex">
            <Link href="/academic-writing" className="hover:text-[#b69a65]">Academic Writing</Link>
            <Link href="/citation-and-referencing" className="text-[#172b3a]">Citation & Referencing</Link>
            <Link href="/" className="hover:text-[#b69a65]">Home</Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8 text-sm text-[#172b3a]/55">
          <Link href="/" className="hover:text-[#b69a65]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/citation-and-referencing" className="hover:text-[#b69a65]">Citation & Referencing</Link>
          <span className="mx-2">/</span>
          <span className="text-[#172b3a]">Indian Legal Citation Practices</span>
        </div>

        <section className="max-w-4xl border-b border-[#172b3a]/15 pb-12">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#a18450]">
            Citation and Referencing · Topic 03
          </p>
          <h1 className="font-serif text-4xl leading-tight tracking-tight md:text-6xl">
            Indian Legal Citation Practices
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#172b3a]/70">
            Legal research depends on the ability to identify and verify
            authorities. Learn how Indian judicial decisions, legislation and
            constitutional materials are cited, and how to make references
            accurate and consistent.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 text-xs text-[#172b3a]/65">
            <span className="border border-[#172b3a]/15 px-3 py-2">Understand</span>
            <span className="border border-[#172b3a]/15 px-3 py-2">Indian legal materials</span>
            <span className="border border-[#172b3a]/15 px-3 py-2">Citation practice</span>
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
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">01 · Introduction</p>
              <h2 className="font-serif text-3xl">Understanding Indian legal citation</h2>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                A legal citation is a structured reference that allows readers
                to identify and locate a legal authority. In India, citations
                are used for judicial decisions, statutes, constitutional
                provisions, rules, regulations and other legal materials.
              </p>
              <p className="mt-4 leading-8 text-[#172b3a]/75">
                Unlike a system governed by one universal citation manual,
                Indian legal writing uses several recognised report series
                and institutional conventions. Courts, universities, journals
                and publishers may prescribe different formats.
              </p>
              <div className="mt-6 border-l-2 border-[#b69a65] bg-[#eee9dd] p-5">
                <p className="font-semibold">The central principle</p>
                <p className="mt-2 text-sm leading-7 text-[#172b3a]/70">
                  A citation should be accurate, traceable and consistent.
                  A reader must be able to locate the authority without
                  unnecessary difficulty.
                </p>
              </div>
            </section>

            <section id="case-citations" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">02 · Judicial decisions</p>
              <h2 className="font-serif text-3xl">Citing judicial decisions</h2>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                Judicial decisions are commonly cited using the case name and
                a recognised law report reference. Depending on the source,
                the citation may also identify the court, year, volume,
                report series and page number.
              </p>
              <div className="mt-6 border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#a18450]">Illustrative citation</p>
                <p className="mt-3 font-serif text-xl">Kesavananda Bharati v. State of Kerala</p>
                <p className="mt-2 text-sm text-[#172b3a]/65">
                  (1973) 4 SCC 225
                </p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                  This example identifies the case name, year, volume,
                  Supreme Court Cases report series and starting page.
                  Verify the report reference against the published report
                  before relying on it in submitted work.
                </p>
              </div>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                The case name identifies the parties. The report citation
                helps locate the published decision. When a judgment has
                multiple available citations, use the version required by
                the relevant institution or publication.
              </p>
            </section>

            <section id="reporters" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">03 · Report series</p>
              <h2 className="font-serif text-3xl">Law reports and citation formats</h2>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                Indian judgments may appear in different law report series.
                Some commonly encountered examples include:
              </p>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#172b3a]/75">
                <li><strong>SCC:</strong> Supreme Court Cases.</li>
                <li><strong>AIR:</strong> All India Reporter.</li>
                <li><strong>SCC OnLine:</strong> An electronic legal reporting service.</li>
                <li><strong>SCR:</strong> Supreme Court Reports, the official report series of the Supreme Court of India.</li>
              </ul>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                These references are not interchangeable merely because
                they concern the same judgment. Check the actual report,
                citation details and any applicable submission rules.
              </p>
            </section>

            <section id="legislation" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">04 · Legislation</p>
              <h2 className="font-serif text-3xl">Citing legislation</h2>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                Legislation includes Acts of Parliament, State legislation,
                ordinances, rules, regulations and other statutory
                instruments. A useful reference normally identifies the
                title of the legislation and its year.
              </p>
              <div className="mt-6 border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#a18450]">Illustrative examples</p>
                <ul className="mt-4 space-y-4 text-sm leading-7 text-[#172b3a]/75">
                  <li>
                    <strong>The Indian Contract Act, 1872</strong>
                    <p className="text-[#172b3a]/60">An example of citing the title and year of an Act.</p>
                  </li>
                  <li>
                    <strong>The Information Technology Act, 2000, section 43</strong>
                    <p className="text-[#172b3a]/60">An example of identifying a particular statutory provision.</p>
                  </li>
                </ul>
              </div>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                When referring to a specific provision, identify the relevant
                section, subsection, clause or schedule as applicable.
                Check amendments and the version of the legislation in force
                for the period being discussed.
              </p>
            </section>

            <section id="constitution" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">05 · Constitutional provisions</p>
              <h2 className="font-serif text-3xl">Citing constitutional provisions</h2>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                Constitutional references should identify the Constitution
                and the relevant Article. Where necessary, include the
                applicable clause or sub-clause.
              </p>
              <div className="mt-6 border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#a18450]">Examples</p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/75">
                  Article 14 of the Constitution of India
                </p>
                <p className="mt-2 text-sm leading-7 text-[#172b3a]/75">
                  Article 19(1)(a) of the Constitution of India
                </p>
                <p className="mt-2 text-sm leading-7 text-[#172b3a]/75">
                  Article 21 of the Constitution of India
                </p>
              </div>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                Avoid referring to an Article without checking that the
                provision actually supports the proposition being discussed.
              </p>
            </section>

            <section id="pinpoints" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">06 · Pinpoint references</p>
              <h2 className="font-serif text-3xl">Pinpoint references</h2>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                A pinpoint reference directs the reader to the exact page
                or paragraph where the relevant statement appears. It is
                especially useful when a judgment or report is lengthy.
              </p>
              <div className="mt-6 border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#a18450]">Illustrative format</p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/75">
                  (1973) 4 SCC 225, para 150
                </p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/65">
                  The paragraph number is illustrative. Always check the
                  actual judgment and use the pinpoint that supports your
                  statement.
                </p>
              </div>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                Some report versions use page numbers, while electronic
                judgments may use numbered paragraphs. Follow the format
                available in the source and required by your citation guide.
              </p>
            </section>

            <section id="unreported" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">07 · Online judgments</p>
              <h2 className="font-serif text-3xl">Unreported and online judgments</h2>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                Not every judgment is available in a printed law report.
                Some decisions are accessed through official court websites
                or recognised legal databases.
              </p>
              <p className="mt-4 leading-8 text-[#172b3a]/75">
                When a reported citation is unavailable, identify the case
                name, court, decision date and case or neutral citation
                number where available. Include a stable source or URL if
                the applicable style guide requires it or it helps locate
                the decision.
              </p>
              <div className="mt-6 border-l-2 border-[#b69a65] bg-[#eee9dd] p-5">
                <p className="font-semibold">Do not invent a citation.</p>
                <p className="mt-2 text-sm leading-7 text-[#172b3a]/70">
                  If a judgment does not have a verified report citation,
                  do not create one by guessing the volume, page or case
                  number.
                </p>
              </div>
            </section>

            <section id="consistency" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">08 · Good practice</p>
              <h2 className="font-serif text-3xl">Consistency and verification</h2>
              <p className="mt-5 leading-8 text-[#172b3a]/75">
                A good citation is not simply a correctly arranged string
                of details. The underlying authority must also be genuine,
                relevant and accurately represented.
              </p>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#172b3a]/75">
                <li>Verify case names, report references and court details.</li>
                <li>Check statutory amendments and the applicable version of the law.</li>
                <li>Use pinpoint references for specific propositions.</li>
                <li>Follow the citation guide prescribed by your institution or publisher.</li>
                <li>Use one consistent format throughout the document.</li>
                <li>Ensure that every citation refers to a source actually consulted.</li>
              </ul>
            </section>

            <section id="mistakes" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">09 · Common mistakes</p>
              <h2 className="font-serif text-3xl">Common citation mistakes</h2>
              <div className="mt-6 space-y-4">
                {[
                  ["Using an incorrect report reference", "A small error in the year, volume or page can make a judgment difficult to locate."],
                  ["Ignoring amendments", "Citing an outdated version of legislation can misrepresent the law applicable to the issue."],
                  ["Omitting pinpoint references", "A general case citation may not show where the particular proposition appears."],
                  ["Mixing citation styles", "Changing formats without reason makes a document inconsistent."],
                  ["Relying only on search snippets", "Search results are not a substitute for checking the original judgment or statutory text."],
                ].map(([title, description]) => (
                  <div key={title} className="border-b border-[#172b3a]/10 pb-4">
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">{description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="assessment" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">10 · Check your understanding</p>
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
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">Further reference</p>
              <h2 className="mt-3 font-serif text-2xl">Where to verify Indian legal materials</h2>
              <ul className="mt-5 space-y-3 text-sm leading-7">
                <li>
                  <a className="text-[#8b7042] underline underline-offset-4" href="https://www.sci.gov.in/" target="_blank" rel="noreferrer">
                    Supreme Court of India
                  </a>
                  <span className="text-[#172b3a]/65"> — official court information and judgments.</span>
                </li>
                <li>
                  <a className="text-[#8b7042] underline underline-offset-4" href="https://www.indiacode.nic.in/" target="_blank" rel="noreferrer">
                    India Code
                  </a>
                  <span className="text-[#172b3a]/65"> — central legislation and statutory materials.</span>
                </li>
                <li>
                  <a className="text-[#8b7042] underline underline-offset-4" href="https://www.sci.gov.in/supreme-court-reports/" target="_blank" rel="noreferrer">
                    Supreme Court Reports
                  </a>
                  <span className="text-[#172b3a]/65"> — official report series information, where available.</span>
                </li>
                <li>
                  <a className="text-[#8b7042] underline underline-offset-4" href="https://indiankanoon.org/" target="_blank" rel="noreferrer">
                    Indian Kanoon
                  </a>
                  <span className="text-[#172b3a]/65"> — searchable legal judgments and materials; verify important references against authoritative sources.</span>
                </li>
              </ul>
            </section>

            <section className="border border-[#b69a65]/40 bg-[#eee9dd] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a18450]">Editorial note</p>
              <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                This is an introductory educational resource, not a
                comprehensive citation manual. Citation formats vary by
                institution and publication. Examples should be checked
                against the relevant law reports and official materials.
                Formal legal and editorial review is required before
                publication as an authoritative guide.
              </p>
            </section>

            <div className="flex flex-col justify-between gap-5 border-t border-[#172b3a]/15 pt-8 sm:flex-row">
              <Link href="/citation-and-referencing/legal-sources" className="text-sm text-[#172b3a]/65 hover:text-[#a18450]">
                ← Previous: Understanding Legal Sources
              </Link>
              <Link href="/citation-and-referencing/oscola" className="text-sm font-semibold text-[#8b7042] hover:text-[#172b3a]">
                Next: OSCOLA Referencing →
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
