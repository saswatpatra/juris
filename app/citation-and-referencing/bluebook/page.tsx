
import Link from "next/link";

export const metadata = {
  title: "Bluebook Citation | JurisGuide",
  description:
    "Learn the fundamentals of Bluebook legal citation, including cases, legislation, books, journal articles and short-form references.",
};

const sections = [
  { id: "introduction", title: "1. Understanding the Bluebook" },
  { id: "structure", title: "2. Basic citation structure" },
  { id: "cases", title: "3. Citing judicial decisions" },
  { id: "statutes", title: "4. Citing statutes" },
  { id: "constitutions", title: "5. Citing constitutions" },
  { id: "books", title: "6. Citing books" },
  { id: "journals", title: "7. Citing journal articles" },
  { id: "short-form", title: "8. Short-form citations" },
  { id: "signals", title: "9. Citation signals and parentheticals" },
  { id: "mistakes", title: "10. Common citation mistakes" },
  { id: "knowledge-check", title: "11. Test your understanding" },
];

const questions = [
  {
    question: "1. What is the primary purpose of the Bluebook?",
    options: [
      "To explain substantive US constitutional law",
      "To provide a standard system for legal citation",
      "To replace legal research databases",
      "To establish rules of court procedure",
    ],
    answer:
      "The Bluebook provides a system of rules for citing legal authorities and other sources in legal writing. It is a citation manual, not a source of substantive law.",
  },
  {
    question: "2. Which information is commonly included in a case citation?",
    options: [
      "Case name, reporter volume, reporter abbreviation and page",
      "Only the name of the judge",
      "Only the date of the decision",
      "The name of the law firm representing a party",
    ],
    answer:
      "A traditional case citation commonly includes the case name, reporter volume, reporter abbreviation and starting page. Court and year information may also be required.",
  },
  {
    question: "3. What does Id. generally refer to?",
    options: [
      "A new source not cited before",
      "The immediately preceding cited authority",
      "A source listed in a bibliography",
      "A statute that has been repealed",
    ],
    answer:
      "Id. generally refers to the authority cited in the immediately preceding citation. It should only be used when the reference is clear and the applicable Bluebook rules permit it.",
  },
  {
    question: "4. Is Bluebook automatically required for legal writing in India?",
    options: [
      "Yes, for all Indian legal writing",
      "Yes, for every Indian court",
      "No, requirements depend on the institution, publication or assignment",
      "No, because it cannot cite legal authorities",
    ],
    answer:
      "Bluebook is primarily associated with US legal citation. Indian universities, journals, courts and publishers may follow different citation requirements. Always check the relevant instructions.",
  },
];

export default function BluebookPage() {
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
          <span className="text-[#172b3a]/80">Bluebook Citation</span>
        </div>

        <section className="mb-16 border-b border-[#172b3a]/10 pb-14">
          <div className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a28754]">
            <span>Topic 05</span>
            <span className="h-px w-8 bg-[#b69a65]" />
            <span>Citation Systems</span>
          </div>

          <h1 className="max-w-4xl font-serif text-5xl leading-[1.12] tracking-tight md:text-7xl">
            Bluebook
            <br />
            <span className="text-[#a28754]">Citation</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#172b3a]/70">
            Learn how legal authorities are cited under the Bluebook system.
            Understand its structure, examine common citation formats and
            practise using references in legal writing.
          </p>

          <div className="mt-9 flex flex-wrap gap-3 text-xs font-medium uppercase tracking-[0.12em] text-[#172b3a]/60">
            <span className="border border-[#172b3a]/15 px-4 py-2">
              US Legal Citation
            </span>
            <span className="border border-[#172b3a]/15 px-4 py-2">
              Cases &amp; Legislation
            </span>
            <span className="border border-[#172b3a]/15 px-4 py-2">
              Practical Examples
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
                href="/citation-and-referencing/oscola"
                className="mt-4 block text-sm text-[#172b3a]/70 hover:text-[#a28754]"
              >
                OSCOLA Referencing →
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
                The Bluebook is primarily used in US legal writing. It is not
                automatically required for Indian legal assignments or
                publications. Follow the citation rules specified by your
                university, journal, court or intended publisher.
              </p>
            </div>

            <section id="introduction" className="scroll-mt-8">
              <SectionHeading number="01" title="Understanding the Bluebook" />

              <p>
                The Bluebook is a legal citation manual that provides rules
                for referencing legal authorities and other materials. Its
                full title is <em>The Bluebook: A Uniform System of Citation</em>.
              </p>

              <p>
                It is widely associated with US legal education, academic
                legal publications and legal writing. It provides conventions
                for citing judicial decisions, statutes, constitutional
                provisions, books, journal articles and other sources.
              </p>

              <p>
                The Bluebook is published by the Harvard Law Review
                Association, the Columbia Law Review Association, the
                University of Pennsylvania Law Review and The Yale Law
                Journal. Different editions may contain updated rules, so
                writers should consult the edition required by their
                institution or publication.
              </p>

              <div className="my-7 rounded-sm border border-[#172b3a]/10 bg-white/60 p-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                  Important distinction
                </p>
                <p className="text-sm leading-7 text-[#172b3a]/75">
                  Bluebook, OSCOLA and Indian citation practices are not
                  interchangeable. Each has its own conventions, abbreviations
                  and citation structures. Do not mix systems unless the
                  relevant instructions expressly allow it.
                </p>
              </div>

              <p>
                You can consult the official Bluebook website for information
                about the manual and its available editions.
              </p>

              <a
                href="https://www.legalbluebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#987b47] underline decoration-[#b69a65]/50 underline-offset-4 hover:text-[#172b3a]"
              >
                Visit the official Bluebook website ↗
              </a>
            </section>

            <ContentDivider />

            <section id="structure" className="scroll-mt-8">
              <SectionHeading number="02" title="Basic citation structure" />

              <p>
                A legal citation directs the reader to the authority supporting
                a statement or argument. Its components depend on the type of
                source being cited.
              </p>

              <p>
                A traditional US case citation commonly contains the following
                elements:
              </p>

              <div className="my-7 overflow-x-auto rounded-sm border border-[#172b3a]/10 bg-white/70 p-6">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                  Illustrative case citation
                </p>
                <p className="font-serif text-xl leading-relaxed text-[#172b3a]">
                  Brown v. Board of Education, 347 U.S. 483 (1954).
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {[
                    ["Brown v. Board of Education", "Case name"],
                    ["347", "Volume number"],
                    ["U.S.", "Reporter abbreviation"],
                    ["483", "First page of the decision"],
                    ["1954", "Year of decision"],
                  ].map(([term, meaning]) => (
                    <div key={term} className="border-t border-[#172b3a]/10 pt-3">
                      <p className="text-sm font-semibold">{term}</p>
                      <p className="mt-1 text-xs text-[#172b3a]/55">{meaning}</p>
                    </div>
                  ))}
                </div>
              </div>

              <p>
                The citation above is a standard reporter citation to a US
                Supreme Court decision. It demonstrates how the case name,
                reporter information and year work together to identify a
                judicial decision.
              </p>

              <p>
                A citation may also contain a pinpoint reference, which
                directs the reader to a particular page or other location
                within the authority.
              </p>
            </section>

            <ContentDivider />

            <section id="cases" className="scroll-mt-8">
              <SectionHeading number="03" title="Citing judicial decisions" />

              <p>
                Judicial decisions are important legal authorities. The
                Bluebook provides rules for citing cases from different US
                courts and reporters.
              </p>

              <p>A basic case citation generally follows this pattern:</p>

              <div className="my-6 rounded-sm bg-[#172b3a] p-6 text-[#f6f3eb]">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#c5ad7f]">
                  General format
                </p>
                <p className="mt-4 font-serif text-lg leading-8">
                  Case Name, Volume Reporter First Page (Court Year).
                </p>
              </div>

              <p>
                Consider the following example:
              </p>

              <div className="my-6 border border-[#172b3a]/10 bg-white/60 p-6">
                <p className="font-serif text-lg">
                  Brown v. Board of Education, 347 U.S. 483 (1954).
                </p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/65">
                  This citation identifies a decision of the US Supreme Court
                  reported in volume 347 of the United States Reports, beginning
                  at page 483, decided in 1954.
                </p>
              </div>

              <p>
                When citing a specific passage, a pinpoint page may be added
                after the first page number. For example, a citation might
                direct the reader to page 495 of the same decision.
              </p>

              <p>
                The exact treatment of court identifiers, parallel citations,
                unpublished decisions and electronic sources depends on the
                applicable Bluebook rules.
              </p>
            </section>

            <ContentDivider />

            <section id="statutes" className="scroll-mt-8">
              <SectionHeading number="04" title="Citing statutes" />

              <p>
                Statutes are laws enacted by legislative bodies. A statutory
                citation generally identifies the title or code, the relevant
                section and, where required, the edition or year.
              </p>

              <p>
                A simplified US federal statutory citation may look like this:
              </p>

              <div className="my-6 rounded-sm border border-[#172b3a]/10 bg-white/70 p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                  Illustrative example
                </p>
                <p className="font-serif text-lg">
                  42 U.S.C. § 1983 (2018).
                </p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/65">
                  This refers to section 1983 of Title 42 of the United States
                  Code, using the indicated code edition.
                </p>
              </div>

              <p>
                The symbol § identifies a section. Where multiple sections
                are cited, the plural symbol §§ may be used.
              </p>

              <p>
                Statutory citations should be checked against the relevant
                code and edition. Do not assume that a citation format used
                for a federal statute will apply unchanged to every state
                statute or other legislative material.
              </p>
            </section>

            <ContentDivider />

            <section id="constitutions" className="scroll-mt-8">
              <SectionHeading number="05" title="Citing constitutions" />

              <p>
                Constitutional provisions are cited by identifying the
                constitution and the relevant article, section, clause or
                amendment.
              </p>

              <div className="my-6 rounded-sm border border-[#172b3a]/10 bg-white/70 p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                  Illustrative examples
                </p>
                <div className="space-y-4">
                  <div>
                    <p className="font-serif text-lg">
                      U.S. Const. art. I, § 8.
                    </p>
                    <p className="mt-1 text-sm text-[#172b3a]/60">
                      Article I, Section 8 of the US Constitution.
                    </p>
                  </div>
                  <div className="border-t border-[#172b3a]/10 pt-4">
                    <p className="font-serif text-lg">
                      U.S. Const. amend. I.
                    </p>
                    <p className="mt-1 text-sm text-[#172b3a]/60">
                      The First Amendment to the US Constitution.
                    </p>
                  </div>
                </div>
              </div>

              <p>
                The citation should identify the specific constitutional
                provision being discussed. Check the relevant rules for
                abbreviations, subdivisions and pinpoint references.
              </p>
            </section>

            <ContentDivider />

            <section id="books" className="scroll-mt-8">
              <SectionHeading number="06" title="Citing books" />

              <p>
                Books are secondary sources that may provide commentary,
                analysis, historical context or scholarly interpretation.
                A book citation generally identifies the author, title,
                edition where relevant, publisher and year.
              </p>

              <div className="my-6 rounded-sm bg-[#172b3a] p-6 text-[#f6f3eb]">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#c5ad7f]">
                  General format
                </p>
                <p className="mt-4 font-serif text-lg leading-8">
                  Author, Title page (edition if applicable, year).
                </p>
              </div>

              <p>For example, a book reference may identify:</p>

              <ul className="my-5 list-disc space-y-2 pl-6 text-[#172b3a]/75">
                <li>The author or authors.</li>
                <li>The title of the work.</li>
                <li>The specific page being referenced, where applicable.</li>
                <li>The edition, if relevant.</li>
                <li>The year of publication.</li>
              </ul>

              <p>
                The citation format for a whole book may differ from the
                format for a chapter, contribution or edited collection.
                Follow the relevant rule rather than treating every book
                reference in the same way.
              </p>
            </section>

            <ContentDivider />

            <section id="journals" className="scroll-mt-8">
              <SectionHeading number="07" title="Citing journal articles" />

              <p>
                Academic journal articles are commonly used in legal research
                to support analysis, engage with scholarly debates and
                evaluate legal developments.
              </p>

              <p>A journal article citation commonly identifies:</p>

              <ul className="my-5 list-disc space-y-2 pl-6 text-[#172b3a]/75">
                <li>The author.</li>
                <li>The article title.</li>
                <li>The volume number.</li>
                <li>The journal abbreviation.</li>
                <li>The first page of the article.</li>
                <li>The publication year.</li>
              </ul>

              <div className="my-6 rounded-sm border border-[#172b3a]/10 bg-white/70 p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                  Illustrative structure
                </p>
                <p className="font-serif text-lg leading-8">
                  Author, Article Title, Volume Journal Abbreviation First
                  Page (Year).
                </p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/60">
                  This is a structural illustration, not a citation to an
                  actual published article. The exact format depends on the
                  type of journal and the applicable rule.
                </p>
              </div>

              <p>
                Journal abbreviations should be verified using the relevant
                Bluebook tables. Do not create abbreviations based only on
                personal preference.
              </p>
            </section>

            <ContentDivider />

            <section id="short-form" className="scroll-mt-8">
              <SectionHeading number="08" title="Short-form citations" />

              <p>
                Repeating a complete citation every time the same authority
                is used can make legal writing unnecessarily long. The
                Bluebook therefore provides short-form methods, subject to
                specific conditions.
              </p>

              <h3 className="mb-3 mt-7 font-serif text-xl">Using Id.</h3>

              <p>
                Id. is generally used to refer to the authority in the
                immediately preceding citation. It may be used when the
                reference is unambiguous and the applicable rules permit it.
              </p>

              <div className="my-5 rounded-sm border border-[#172b3a]/10 bg-white/70 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                  Simplified illustration
                </p>
                <p className="mt-3 font-serif text-base leading-7">
                  Brown v. Board of Education, 347 U.S. 483 (1954).
                </p>
                <p className="mt-2 font-serif text-base italic">
                  Id. at 495.
                </p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                  The second citation refers to the same authority, but directs
                  the reader to a different page.
                </p>
              </div>

              <h3 className="mb-3 mt-7 font-serif text-xl">Using supra</h3>

              <p>
                Supra is used in certain circumstances to refer back to a
                previously cited source, particularly some secondary
                authorities. Its use is restricted and it is not a universal
                substitute for a full citation.
              </p>

              <p>
                Do not use supra as a general replacement for Id. or as an
                automatic short form for every case or statute. The applicable
                rules determine which short form is appropriate.
              </p>

              <div className="my-6 border-l-2 border-[#b69a65] bg-[#eee9dd] px-5 py-4">
                <p className="text-sm leading-7 text-[#172b3a]/75">
                  <strong className="text-[#172b3a]">Remember:</strong> Short
                  forms are useful only when the reader can identify the
                  authority being referenced without confusion.
                </p>
              </div>
            </section>

            <ContentDivider />

            <section id="signals" className="scroll-mt-8">
              <SectionHeading
                number="09"
                title="Citation signals and explanatory parentheticals"
              />

              <p>
                Citation signals communicate how a cited authority relates
                to the proposition in the text. They help readers understand
                whether a source directly supports an argument, offers
                additional support or provides a comparison.
              </p>

              <div className="my-6 overflow-hidden border border-[#172b3a]/10 bg-white/70">
                {[
                  [
                    "See",
                    "Indicates that the authority supports the proposition, although the support may require some reasoning.",
                  ],
                  [
                    "See also",
                    "Introduces additional authority supporting the proposition.",
                  ],
                  [
                    "Cf.",
                    "Introduces authority that supports the proposition by analogy or comparison.",
                  ],
                  [
                    "But see",
                    "Introduces authority that contradicts or qualifies the proposition.",
                  ],
                  [
                    "See generally",
                    "Introduces a source that provides useful general background or discussion.",
                  ],
                ].map(([signal, description]) => (
                  <div
                    key={signal}
                    className="grid gap-2 border-b border-[#172b3a]/10 p-5 last:border-b-0 sm:grid-cols-[120px_1fr]"
                  >
                    <p className="font-semibold text-[#987b47]">{signal}</p>
                    <p className="text-sm leading-7 text-[#172b3a]/70">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <h3 className="mb-3 mt-7 font-serif text-xl">
                Explanatory parentheticals
              </h3>

              <p>
                A parenthetical is a short explanation placed after a
                citation to clarify the relevance of the authority. It may
                describe what a court held, explained or considered.
              </p>

              <p>
                Parentheticals should add useful information rather than
                merely repeat the proposition already stated in the text.
                Their wording and use should follow the applicable Bluebook
                rules.
              </p>
            </section>

            <ContentDivider />

            <section id="mistakes" className="scroll-mt-8">
              <SectionHeading number="10" title="Common citation mistakes" />

              <p>
                Incorrect citations make it harder for readers to locate and
                verify legal authorities. Some common mistakes include:
              </p>

              <div className="my-6 space-y-4">
                {[
                  [
                    "Mixing citation systems",
                    "Using Bluebook abbreviations or structures in a document that requires OSCOLA or another system.",
                  ],
                  [
                    "Incorrect reporter information",
                    "Using the wrong reporter abbreviation, volume number or starting page.",
                  ],
                  [
                    "Missing pinpoint references",
                    "Citing an entire decision when a specific passage is needed to support the argument.",
                  ],
                  [
                    "Misusing short forms",
                    "Using Id. when the immediately preceding authority is unclear or using supra where it is not permitted.",
                  ],
                  [
                    "Unverified abbreviations",
                    "Inventing journal or case abbreviations instead of checking the relevant tables.",
                  ],
                  [
                    "Outdated editions",
                    "Following an old rule when the institution or publication requires a newer edition.",
                  ],
                  [
                    "Incomplete source details",
                    "Leaving out information needed to identify or locate the cited material.",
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
                A reliable citation should be accurate, consistent and
                traceable to the original authority. Always verify the source
                itself rather than relying only on another writer&apos;s
                citation.
              </p>
            </section>

            <ContentDivider />

            <section id="knowledge-check" className="scroll-mt-8">
              <SectionHeading number="11" title="Test your understanding" />

              <p className="mb-7">
                Check what you have learned. Select a question to reveal its
                answer and explanation.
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
                Further reference
              </p>
              <p className="text-sm leading-7 text-[#172b3a]/70">
                The official Bluebook manual is the primary reference for its
                citation rules. This learning page provides an introduction
                and does not replace the manual or the specific citation
                requirements of an institution or publication.
              </p>
              <a
                href="https://www.legalbluebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-semibold text-[#987b47] underline decoration-[#b69a65]/50 underline-offset-4 hover:text-[#172b3a]"
              >
                Official Bluebook website ↗
              </a>
            </div>

            <div className="mt-10 border border-[#172b3a]/10 bg-[#eee9dd] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                Editorial note
              </p>
              <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                This is an introductory educational resource. Citation
                examples and explanations must be checked against the relevant
                Bluebook edition before publication or academic use. The
                material requires formal source verification and editorial
                review.
              </p>
            </div>

            <div className="mt-12 flex flex-col justify-between gap-6 border-t border-[#172b3a]/10 pt-8 sm:flex-row">
              <Link
                href="/citation-and-referencing/oscola"
                className="group"
              >
                <span className="block text-xs uppercase tracking-[0.15em] text-[#a28754]">
                  Previous topic
                </span>
                <span className="mt-2 block font-serif text-lg transition group-hover:text-[#a28754]">
                  ← OSCOLA Referencing
                </span>
              </Link>

              <Link
                href="/citation-and-referencing/footnotes-and-pinpoint-references"
                className="group sm:text-right"
              >
                <span className="block text-xs uppercase tracking-[0.15em] text-[#a28754]">
                  Next topic
                </span>
                <span className="mt-2 block font-serif text-lg transition group-hover:text-[#a28754]">
                  Footnotes &amp; Pinpoint References →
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
