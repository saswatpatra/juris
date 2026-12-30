
import Link from "next/link";

export const metadata = {
  title: "Understanding Citations and Referencing | JurisGuide",
  description:
    "Learn what citations and referencing mean, why they matter and how they support academic legal writing.",
};

const contents = [
  { id: "introduction", title: "What are citations and referencing?" },
  { id: "importance", title: "Why are citations important?" },
  { id: "citation-reference", title: "Citation vs reference" },
  { id: "legal-writing", title: "Citations in legal writing" },
  { id: "elements", title: "Elements of a citation" },
  { id: "systems", title: "Understanding citation systems" },
  { id: "mistakes", title: "Common referencing mistakes" },
  { id: "knowledge-check", title: "Test your understanding" },
];

const questions = [
  {
    question: "What is the primary purpose of a citation?",
    options: [
      "To make a document look more academic",
      "To identify and help locate the source supporting a statement",
      "To increase the length of a paper",
      "To replace the writer's own analysis",
    ],
    answer: 1,
    explanation:
      "A citation identifies the source behind a statement or proposition and helps readers locate and verify it.",
  },
  {
    question: "Which statement best describes the difference between a citation and a reference?",
    options: [
      "They always mean exactly the same thing",
      "A citation acknowledges a source in the text or footnote, while a reference provides source details",
      "A reference is only used for court judgments",
      "A citation is only used in books",
    ],
    answer: 1,
    explanation:
      "A citation points readers to a source. A reference supplies the information needed to identify that source. The precise distinction depends on the referencing system.",
  },
  {
    question: "Why is accurate legal citation particularly important?",
    options: [
      "It allows readers to verify legal authorities and propositions",
      "It removes the need to explain legal reasoning",
      "It guarantees that an argument is correct",
      "It makes every legal paper follow the same format",
    ],
    answer: 0,
    explanation:
      "Legal arguments often depend on specific authorities. Accurate citations allow readers to check the relevant judgment, statute or other source.",
  },
  {
    question: "What should a writer do when using another author's idea?",
    options: [
      "Change a few words and leave out the source",
      "Present it as common knowledge",
      "Acknowledge the original source using the required citation method",
      "Only cite it if the original author is a lawyer",
    ],
    answer: 2,
    explanation:
      "Ideas taken from another source must be properly acknowledged, whether they are quoted directly or paraphrased.",
  },
];

export default function UnderstandingCitationsPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-semibold tracking-tight">
            JurisGuide
          </Link>

          <nav className="flex items-center gap-6 text-sm">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <Link
              href="/citation-and-referencing"
              className="hover:underline"
            >
              Citation and Referencing
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-10 text-sm text-[#64727a]">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link
            href="/citation-and-referencing"
            className="hover:underline"
          >
            Citation and Referencing
          </Link>
          <span className="mx-2">/</span>
          Understanding Citations
        </div>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_270px]">
          <article className="min-w-0">
            <div className="border-b border-[#172b3a]/15 pb-10">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
                Topic 01 · Foundations
              </p>

              <h1 className="font-serif text-4xl leading-tight md:text-5xl">
                Understanding Citations and Referencing
              </h1>

              <p className="mt-6 max-w-3xl text-lg leading-8 text-[#53636d]">
                Every legal argument is built on sources. Learn how citations
                acknowledge those sources, help readers verify legal
                propositions and establish the foundation of credible
                academic writing.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="bg-[#ebe7dc] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    What you will learn
                  </p>
                  <p className="mt-3 leading-7 text-[#53636d]">
                    The purpose of citations, the difference between
                    citations and references, and the basic elements
                    of a legal citation.
                  </p>
                </div>

                <div className="bg-[#ebe7dc] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    Learning outcome
                  </p>
                  <p className="mt-3 leading-7 text-[#53636d]">
                    Understand how to acknowledge sources and why
                    accurate referencing matters in legal research
                    and academic writing.
                  </p>
                </div>
              </div>
            </div>

            <section id="introduction" className="scroll-mt-8 py-10">
              <h2 className="font-serif text-3xl">
                1. What are citations and referencing?
              </h2>

              <p className="mt-5 leading-8 text-[#53636d]">
                Academic legal writing involves examining statutes,
                judicial decisions, books, journal articles and other
                materials. When a writer relies on these sources, the
                reader should be able to identify where the information
                or idea originated.
              </p>

              <p className="mt-4 leading-8 text-[#53636d]">
                A <strong>citation</strong> is an acknowledgement or
                reference to a source within a document. It directs
                readers to the material supporting a statement,
                argument or proposition.
              </p>

              <p className="mt-4 leading-8 text-[#53636d]">
                <strong>Referencing</strong> is the broader practice
                of identifying and documenting the sources used in
                academic work. It involves following a recognised
                citation method consistently.
              </p>

              <div className="mt-6 border-l-4 border-[#b69a65] bg-[#ebe7dc] p-5">
                <p className="font-semibold">Consider this example</p>
                <p className="mt-2 leading-7 text-[#53636d]">
                  Suppose you argue that the right to equality is
                  protected by the Indian Constitution. You should
                  identify the relevant constitutional provision,
                  rather than expecting the reader to take the
                  statement on trust.
                </p>
                <p className="mt-3 text-sm text-[#64727a]">
                  Illustrative reference: Constitution of India,
                  Article 14.
                </p>
              </div>
            </section>

            <section id="importance" className="scroll-mt-8 border-t border-[#172b3a]/10 py-10">
              <h2 className="font-serif text-3xl">
                2. Why are citations important?
              </h2>

              <p className="mt-5 leading-8 text-[#53636d]">
                Citations perform several important functions in legal
                and academic writing.
              </p>

              <div className="mt-6 space-y-6">
                <div>
                  <h3 className="font-semibold text-lg">
                    A. Acknowledging original work
                  </h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    Citations recognise the contribution of authors,
                    researchers, judges and institutions whose work
                    you rely upon.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    B. Supporting legal arguments
                  </h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    A legal proposition becomes more persuasive when
                    it is supported by relevant legislation, judicial
                    authority or reliable academic commentary.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    C. Allowing verification
                  </h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    Readers can locate the original material, examine
                    its context and determine whether it supports
                    the argument being made.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    D. Maintaining academic integrity
                  </h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    Proper attribution helps distinguish your own
                    analysis from information and ideas drawn
                    from other sources.
                  </p>
                </div>
              </div>
            </section>

            <section id="citation-reference" className="scroll-mt-8 border-t border-[#172b3a]/10 py-10">
              <h2 className="font-serif text-3xl">
                3. Citation vs reference
              </h2>

              <p className="mt-5 leading-8 text-[#53636d]">
                The terms are closely related, but they are not always
                interchangeable. Their precise use depends on the
                citation system being followed.
              </p>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#ebe7dc]">
                      <th className="p-4 font-semibold">Citation</th>
                      <th className="p-4 font-semibold">Reference</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[#172b3a]/10">
                      <td className="p-4 leading-7 text-[#53636d]">
                        Acknowledges or points to a source within
                        the document.
                      </td>
                      <td className="p-4 leading-7 text-[#53636d]">
                        Provides information identifying the
                        source.
                      </td>
                    </tr>
                    <tr className="border-b border-[#172b3a]/10">
                      <td className="p-4 leading-7 text-[#53636d]">
                        May appear in a footnote or within the text.
                      </td>
                      <td className="p-4 leading-7 text-[#53636d]">
                        May appear in a footnote, reference list
                        or bibliography.
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4 leading-7 text-[#53636d]">
                        Directs the reader to supporting material.
                      </td>
                      <td className="p-4 leading-7 text-[#53636d]">
                        Helps the reader identify and locate
                        the material.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mt-5 leading-7 text-[#53636d]">
                In some legal citation systems, a complete source
                reference is placed directly in a footnote. Therefore,
                the distinction should not be treated as a universal
                formatting rule.
              </p>
            </section>

            <section id="legal-writing" className="scroll-mt-8 border-t border-[#172b3a]/10 py-10">
              <h2 className="font-serif text-3xl">
                4. Citations in legal writing
              </h2>

              <p className="mt-5 leading-8 text-[#53636d]">
                Legal writing relies on different types of authority.
                The source you cite depends on the proposition you
                are trying to support.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "Legislation",
                    description:
                      "Statutes, constitutional provisions, regulations and other legislative materials.",
                    example: "Example: Constitution of India, Article 14.",
                  },
                  {
                    title: "Judicial decisions",
                    description:
                      "Judgments and decisions delivered by courts and tribunals.",
                    example:
                      "Example: Kesavananda Bharati v State of Kerala (1973).",
                  },
                  {
                    title: "Books and textbooks",
                    description:
                      "Academic books and authoritative legal textbooks.",
                    example:
                      "Example: A legal textbook discussing constitutional interpretation.",
                  },
                  {
                    title: "Journal articles",
                    description:
                      "Academic research and commentary published in legal journals.",
                    example:
                      "Example: A journal article examining judicial review.",
                  },
                  {
                    title: "Online sources",
                    description:
                      "Official websites, institutional publications and online legal databases.",
                    example:
                      "Example: An official government publication or court website.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5"
                  >
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    <p className="mt-2 leading-7 text-[#53636d]">
                      {item.description}
                    </p>
                    <p className="mt-3 text-sm text-[#9b8050]">
                      {item.example}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="elements" className="scroll-mt-8 border-t border-[#172b3a]/10 py-10">
              <h2 className="font-serif text-3xl">
                5. Elements of a citation
              </h2>

              <p className="mt-5 leading-8 text-[#53636d]">
                Different sources require different citation details.
                However, a legal citation may contain several of
                the following elements:
              </p>

              <ul className="mt-5 space-y-3 leading-7 text-[#53636d]">
                <li>
                  <strong>Author or institution:</strong> The person,
                  court or body responsible for the material.
                </li>
                <li>
                  <strong>Title:</strong> The name of the case,
                  legislation, book or article.
                </li>
                <li>
                  <strong>Publication information:</strong> Details
                  such as publisher, journal or report series.
                </li>
                <li>
                  <strong>Date or year:</strong> When the material
                  was decided, enacted or published.
                </li>
                <li>
                  <strong>Location details:</strong> Page numbers,
                  paragraph numbers, article numbers or sections
                  where relevant.
                </li>
              </ul>

              <div className="mt-6 border-l-4 border-[#b69a65] bg-[#ebe7dc] p-5">
                <p className="font-semibold">Important</p>
                <p className="mt-2 leading-7 text-[#53636d]">
                  Not every citation contains all these elements.
                  A case citation, for example, follows a different
                  structure from a book or journal article citation.
                </p>
              </div>
            </section>

            <section id="systems" className="scroll-mt-8 border-t border-[#172b3a]/10 py-10">
              <h2 className="font-serif text-3xl">
                6. Understanding citation systems
              </h2>

              <p className="mt-5 leading-8 text-[#53636d]">
                A citation system provides rules for presenting
                source information consistently. Different
                jurisdictions, universities and publications may
                require different systems.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <h3 className="font-semibold text-lg">OSCOLA</h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    The Oxford University Standard for the Citation
                    of Legal Authorities. It is widely used in UK
                    legal scholarship and other academic settings.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg">Bluebook</h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    A detailed legal citation system widely used
                    in United States legal scholarship.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    Indian legal citation practices
                  </h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    Indian legal writing uses a range of reporting
                    and citation conventions. The appropriate
                    format may depend on the court, institution,
                    journal or assignment requirements.
                  </p>
                </div>
              </div>

              <p className="mt-5 leading-7 text-[#53636d]">
                These systems are not interchangeable. Do not
                combine their rules without a clear reason.
              </p>
            </section>

            <section id="mistakes" className="scroll-mt-8 border-t border-[#172b3a]/10 py-10">
              <h2 className="font-serif text-3xl">
                7. Common referencing mistakes
              </h2>

              <p className="mt-5 leading-8 text-[#53636d]">
                Beginners often make mistakes not because citation
                is complicated, but because they treat it as an
                afterthought.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  "Using a source without acknowledging it.",
                  "Providing incomplete or inaccurate source details.",
                  "Citing a source without checking the original material.",
                  "Mixing different citation systems in one document.",
                  "Failing to include page or paragraph references where required.",
                  "Assuming that a bibliography alone always replaces required footnotes or in-text citations.",
                ].map((mistake, index) => (
                  <div key={mistake} className="flex gap-4">
                    <span className="font-serif text-xl text-[#b69a65]">
                      0{index + 1}
                    </span>
                    <p className="leading-7 text-[#53636d]">{mistake}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="knowledge-check" className="scroll-mt-8 border-t border-[#172b3a]/10 py-10">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#9b8050]">
                Check your understanding
              </p>

              <h2 className="font-serif text-3xl">
                Test what you have learned.
              </h2>

              <p className="mt-4 leading-7 text-[#53636d]">
                Try answering these questions before revealing
                the explanations.
              </p>

              <div className="mt-8 space-y-6">
                {questions.map((item, index) => (
                  <div
                    key={item.question}
                    className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6"
                  >
                    <p className="font-semibold leading-7">
                      {index + 1}. {item.question}
                    </p>

                    <div className="mt-4 space-y-3">
                      {item.options.map((option, optionIndex) => (
                        <div
                          key={option}
                          className="flex gap-3 text-sm leading-6 text-[#53636d]"
                        >
                          <span className="font-semibold text-[#9b8050]">
                            {String.fromCharCode(65 + optionIndex)}.
                          </span>
                          <span>{option}</span>
                        </div>
                      ))}
                    </div>

                    <details className="mt-5 border-t border-[#172b3a]/10 pt-4">
                      <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                        Reveal answer
                      </summary>

                      <div className="mt-4">
                        <p className="font-semibold text-sm">
                          Correct answer:{" "}
                          {String.fromCharCode(65 + item.answer)}
                        </p>
                        <p className="mt-2 text-sm leading-7 text-[#53636d]">
                          {item.explanation}
                        </p>
                      </div>
                    </details>
                  </div>
                ))}
              </div>
            </section>

            <section className="border-t border-[#172b3a]/10 py-10">
              <h2 className="font-serif text-3xl">
                Key takeaways
              </h2>

              <ul className="mt-5 space-y-3 leading-7 text-[#53636d]">
                <li>
                  Citations acknowledge the sources behind your
                  arguments and statements.
                </li>
                <li>
                  Referencing helps readers identify and locate
                  the materials you have used.
                </li>
                <li>
                  Legal writing relies on legislation, judicial
                  decisions and academic sources.
                </li>
                <li>
                  Different citation systems have different rules
                  and should not be mixed carelessly.
                </li>
                <li>
                  Accuracy and consistency are essential to
                  responsible academic writing.
                </li>
              </ul>
            </section>

            <div className="border-t border-[#172b3a]/15 py-8">
              <p className="text-sm leading-7 text-[#64727a]">
                Editorial note: This is an introductory educational
                resource. Citation examples and jurisdiction-specific
                requirements should be checked against the relevant
                official guidance before publication.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#172b3a]/15 pt-8">
              <Link
                href="/citation-and-referencing"
                className="text-sm font-semibold text-[#9b8050] hover:underline"
              >
                ← Back to Citation and Referencing
              </Link>

              <Link
                href="/citation-and-referencing/legal-sources"
                className="bg-[#172b3a] px-5 py-3 text-sm font-medium text-white hover:bg-[#263f50]"
              >
                Next: Understanding Legal Sources →
              </Link>
            </div>
          </article>

          <aside className="h-fit lg:sticky lg:top-8">
            <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
                On this page
              </p>

              <nav className="mt-5 space-y-4">
                {contents.map((item, index) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="flex gap-3 text-sm leading-6 text-[#53636d] transition hover:text-[#9b8050]"
                  >
                    <span className="text-[#b69a65]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      </div>

      <footer className="border-t border-[#172b3a]/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-7 text-sm text-[#64727a]">
          <Link href="/" className="font-semibold text-[#172b3a]">
            JurisGuide
          </Link>
          <span>Citation and Referencing</span>
          <Link href="/" className="hover:underline">
            Back to homepage
          </Link>
        </div>
      </footer>
    </main>
  );
}
