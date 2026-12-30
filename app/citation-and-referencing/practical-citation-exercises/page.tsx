import Link from "next/link";

export const metadata = {
  title: "Practical Citation Exercises | JurisGuide",
  description:
    "Practise identifying legal sources, applying citation styles, using pinpoint references and avoiding referencing errors.",
};

const exercises = [
  {
    number: "01",
    title: "Identify the source",
    description:
      "Classify each item as a primary or secondary legal source.",
    task: (
      <div className="space-y-3">
        <p>Classify the following sources:</p>
        <ol className="list-decimal space-y-2 pl-5 text-slate-700">
          <li>The Constitution of India.</li>
          <li>A Supreme Court judgment.</li>
          <li>A law journal article analysing a constitutional judgment.</li>
          <li>The Indian Contract Act, 1872.</li>
          <li>A textbook explaining the law of contracts.</li>
        </ol>
      </div>
    ),
    answer: (
      <div className="space-y-2">
        <p>
          <strong>Primary sources:</strong> Items 1, 2 and 4. They contain
          authoritative legal materials, including constitutional provisions,
          judicial decisions and legislation.
        </p>
        <p>
          <strong>Secondary sources:</strong> Items 3 and 5. They discuss,
          explain or analyse legal materials.
        </p>
        <p>
          Remember: a source&apos;s classification depends on what it is and
          how it is being used in your research.
        </p>
      </div>
    ),
  },
  {
    number: "02",
    title: "Recognise an Indian case citation",
    description:
      "Identify the different parts of a reported Indian judicial decision.",
    task: (
      <div className="space-y-3">
        <div className="rounded-xl bg-[#f2eee5] p-4 font-serif text-lg text-[#172b3a]">
          Kesavananda Bharati v State of Kerala (1973) 4 SCC 225
        </div>
        <p>Identify what the following parts represent:</p>
        <ul className="list-disc space-y-2 pl-5 text-slate-700">
          <li>Kesavananda Bharati v State of Kerala</li>
          <li>(1973)</li>
          <li>4</li>
          <li>SCC</li>
          <li>225</li>
        </ul>
      </div>
    ),
    answer: (
      <div className="space-y-2">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Case name:</strong> The names of the parties to the case.
          </li>
          <li>
            <strong>(1973):</strong> The year associated with the report.
          </li>
          <li>
            <strong>4:</strong> The volume number.
          </li>
          <li>
            <strong>SCC:</strong> Supreme Court Cases, the law report series.
          </li>
          <li>
            <strong>225:</strong> The page on which the report begins.
          </li>
        </ul>
        <p>
          This is a reported case citation. A specific paragraph or page
          reference should be added only after checking the actual judgment or
          report.
        </p>
      </div>
    ),
  },
  {
    number: "03",
    title: "Cite legislation and constitutional provisions",
    description:
      "Practise identifying the correct legal reference for statutory materials.",
    task: (
      <div className="space-y-3">
        <p>
          Rewrite each reference in a clear legal-writing format:
        </p>
        <ol className="list-decimal space-y-2 pl-5 text-slate-700">
          <li>Section 10 of the Indian Contract Act, 1872.</li>
          <li>Article 14 of the Constitution of India.</li>
          <li>Section 43 of the Information Technology Act, 2000.</li>
        </ol>
        <p>
          Pay attention to the difference between an article of the
          Constitution and a section of an Act.
        </p>
      </div>
    ),
    answer: (
      <div className="space-y-2">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Indian Contract Act, 1872, s 10.
          </li>
          <li>
            Constitution of India, art 14.
          </li>
          <li>
            Information Technology Act, 2000, s 43.
          </li>
        </ul>
        <p>
          These are illustrative Indian legal references. The punctuation and
          abbreviations used may differ under a particular citation style or
          institutional guide.
        </p>
      </div>
    ),
  },
  {
    number: "04",
    title: "Apply OSCOLA referencing",
    description:
      "Recognise how cases and legislation are referenced in OSCOLA.",
    task: (
      <div className="space-y-3">
        <p>
          Consider the following two legal materials:
        </p>
        <div className="rounded-xl bg-[#f2eee5] p-4 text-[#172b3a]">
          <p className="font-serif">
            Donoghue v Stevenson [1932] AC 562 (HL)
          </p>
          <div className="my-3 border-t border-[#d9d1c2]" />
          <p className="font-serif">
            Human Rights Act 1998, s 6
          </p>
        </div>
        <p>Identify:</p>
        <ol className="list-decimal space-y-2 pl-5 text-slate-700">
          <li>Which reference is a case?</li>
          <li>Which reference is legislation?</li>
          <li>What does the section reference in the second example identify?</li>
        </ol>
      </div>
    ),
    answer: (
      <div className="space-y-2">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>First reference:</strong> A judicial decision, Donoghue v
            Stevenson.
          </li>
          <li>
            <strong>Second reference:</strong> The Human Rights Act 1998, a
            piece of legislation.
          </li>
          <li>
            <strong>s 6:</strong> Section 6 of that Act.
          </li>
        </ul>
        <p>
          OSCOLA has specific rules for case names, report citations,
          legislation and footnotes. Always check the current official guide
          before submitting academic work.
        </p>
      </div>
    ),
  },
  {
    number: "05",
    title: "Apply Bluebook citation",
    description:
      "Identify the components of common United States legal citations.",
    task: (
      <div className="space-y-3">
        <div className="rounded-xl bg-[#f2eee5] p-4 font-serif text-[#172b3a]">
          <p>Brown v. Board of Education, 347 U.S. 483 (1954)</p>
          <div className="my-3 border-t border-[#d9d1c2]" />
          <p>42 U.S.C. § 1983 (2018)</p>
        </div>
        <p>Answer these questions:</p>
        <ol className="list-decimal space-y-2 pl-5 text-slate-700">
          <li>Which reference identifies a judicial decision?</li>
          <li>Which reference identifies a federal statute?</li>
          <li>In the first citation, what does 347 U.S. 483 represent?</li>
        </ol>
      </div>
    ),
    answer: (
      <div className="space-y-2">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>First reference:</strong> Brown v. Board of Education, a
            judicial decision.
          </li>
          <li>
            <strong>Second reference:</strong> A provision of the United States
            Code.
          </li>
          <li>
            <strong>347 U.S. 483:</strong> Volume 347 of the United States
            Reports, beginning at page 483.
          </li>
        </ul>
        <p>
          The year in the statutory example is part of the illustrative
          citation. Check the applicable Bluebook edition and source details
          before using a citation formally.
        </p>
      </div>
    ),
  },
  {
    number: "06",
    title: "Find the correct pinpoint reference",
    description:
      "Understand why a general citation may not be enough when supporting a specific proposition.",
    task: (
      <div className="space-y-3">
        <p>
          Imagine you are referring to a judgment that contains 200
          paragraphs. Your argument relies on a legal principle discussed in
          paragraph 45.
        </p>
        <p>Which approach is more useful?</p>
        <ol className="list-decimal space-y-2 pl-5 text-slate-700">
          <li>Provide only the general case citation.</li>
          <li>Provide the case citation with a verified reference to paragraph 45.</li>
          <li>Invent a paragraph number that looks appropriate.</li>
        </ol>
      </div>
    ),
    answer: (
      <div className="space-y-2">
        <p>
          <strong>Correct approach: Option 2.</strong>
        </p>
        <p>
          A pinpoint reference directs the reader to the precise part of a
          source supporting your statement. It may identify a page, paragraph,
          section or another appropriate location.
        </p>
        <p>
          Never invent a pinpoint. The paragraph number in this exercise is
          hypothetical. In actual work, verify it against the judgment or
          authoritative report.
        </p>
      </div>
    ),
  },
  {
    number: "07",
    title: "Organise a bibliography",
    description:
      "Distinguish between different categories of academic and legal materials.",
    task: (
      <div className="space-y-3">
        <p>
          You have used the following materials in a research paper:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-slate-700">
          <li>A Supreme Court judgment.</li>
          <li>An Act of Parliament.</li>
          <li>A textbook on constitutional law.</li>
          <li>A journal article on fundamental rights.</li>
          <li>An official government report.</li>
        </ul>
        <p>
          Group these materials into sensible categories for a legal
          bibliography.
        </p>
      </div>
    ),
    answer: (
      <div className="space-y-2">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Cases:</strong> The Supreme Court judgment.
          </li>
          <li>
            <strong>Legislation:</strong> The Act of Parliament.
          </li>
          <li>
            <strong>Books:</strong> The constitutional law textbook.
          </li>
          <li>
            <strong>Journal articles:</strong> The article on fundamental
            rights.
          </li>
          <li>
            <strong>Reports:</strong> The official government report.
          </li>
        </ul>
        <p>
          The exact arrangement depends on the citation style and institutional
          instructions. Some styles prescribe separate sections for different
          source types; others use different arrangements.
        </p>
      </div>
    ),
  },
  {
    number: "08",
    title: "Spot the plagiarism problem",
    description:
      "Recognise when a writer has failed to acknowledge the original source.",
    task: (
      <div className="space-y-3">
        <p>
          A student reads a journal article and copies two sentences into a
          research paper. The student changes a few words but does not use
          quotation marks or cite the original author.
        </p>
        <p>Identify the problem:</p>
        <ol className="list-decimal space-y-2 pl-5 text-slate-700">
          <li>The student has properly paraphrased the material.</li>
          <li>The student has used another author&apos;s work without proper attribution.</li>
          <li>No citation is needed because some words were changed.</li>
        </ol>
      </div>
    ),
    answer: (
      <div className="space-y-2">
        <p>
          <strong>Correct approach: Option 2.</strong>
        </p>
        <p>
          Changing a few words does not automatically make copied material an
          acceptable paraphrase. The student must genuinely express the idea
          in their own words and acknowledge the original source.
        </p>
        <p>
          If the original wording is retained, quotation marks or the
          appropriate quotation format and a citation are required.
        </p>
      </div>
    ),
  },
  {
    number: "09",
    title: "Verify before you cite",
    description:
      "Practise checking whether a citation is accurate and reliable.",
    task: (
      <div className="space-y-3">
        <p>
          You find a case citation in a blog post. The post does not link to
          the judgment or identify the report where it was published.
        </p>
        <p>What should you do before relying on it?</p>
        <ol className="list-decimal space-y-2 pl-5 text-slate-700">
          <li>Copy the citation because it appears in a legal blog.</li>
          <li>Check the judgment or a reliable law report and verify the details.</li>
          <li>Use the citation without checking because it looks complete.</li>
        </ol>
      </div>
    ),
    answer: (
      <div className="space-y-2">
        <p>
          <strong>Correct approach: Option 2.</strong>
        </p>
        <p>
          Verify the case name, court, date, report citation and relevant
          pinpoint against a reliable source. Where possible, consult the
          official judgment or authoritative report.
        </p>
        <p>
          A citation that looks convincing is not necessarily accurate.
        </p>
      </div>
    ),
  },
];

export default function PracticalCitationExercisesPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#263746]">
      <header className="border-b border-[#e5dfd3] bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="font-serif text-2xl tracking-wide text-[#f6f3eb]"
          >
            JurisGuide
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-[#d9d5ca] md:flex">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <Link
              href="/academic-writing"
              className="transition hover:text-white"
            >
              Academic Writing
            </Link>
            <Link
              href="/citation-and-referencing"
              className="text-[#d1b77f]"
            >
              Citation &amp; Referencing
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 pb-20 pt-8">
        <div className="mb-10 text-sm text-[#7b817f]">
          <Link href="/" className="hover:text-[#a0844f]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link
            href="/citation-and-referencing"
            className="hover:text-[#a0844f]"
          >
            Citation &amp; Referencing
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#9b804d]">
            Practical Citation Exercises
          </span>
        </div>

        <section className="mb-16 max-w-4xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#a0844f]">
            Topic 09 · Practice and Application
          </p>

          <h1 className="mb-6 font-serif text-4xl leading-tight text-[#172b3a] md:text-6xl">
            Practical Citation Exercises
          </h1>

          <p className="max-w-3xl text-lg leading-8 text-[#64717a]">
            Understanding citation rules is only the beginning. The real skill
            is applying them accurately when working with cases, legislation,
            academic sources and research materials.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              9 Practical Exercises
            </span>
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Indian and International Examples
            </span>
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Solutions Included
            </span>
          </div>
        </section>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
          <article className="min-w-0">
            <section className="mb-12 rounded-2xl border border-[#e5dfd3] bg-[#fbf9f4] p-6 md:p-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                Before you begin
              </p>
              <h2 className="mb-4 font-serif text-2xl text-[#172b3a]">
                How to use these exercises
              </h2>
              <div className="space-y-3 leading-7 text-[#66737b]">
                <p>
                  Attempt each exercise before revealing its solution. Focus
                  on understanding why an answer is correct rather than simply
                  memorising citation formats.
                </p>
                <p>
                  These exercises use illustrative examples. They are designed
                  for learning and are not a substitute for checking the
                  relevant citation manual, official legal source or
                  institutional requirements.
                </p>
              </div>
            </section>

            <div className="mb-10">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                Practice section
              </p>
              <h2 className="font-serif text-3xl text-[#172b3a]">
                Work through the exercises
              </h2>
              <p className="mt-3 leading-7 text-[#66737b]">
                Each exercise tests a different part of citation and
                referencing. Read the task, attempt your answer, and then
                reveal the explanation.
              </p>
            </div>

            <div className="space-y-6">
              {exercises.map((exercise) => (
                <section
                  key={exercise.number}
                  id={`exercise-${exercise.number}`}
                  className="scroll-mt-8 rounded-2xl border border-[#e5dfd3] bg-[#fbf9f4] p-6 md:p-8"
                >
                  <div className="mb-5 flex items-start gap-4">
                    <span className="font-serif text-2xl text-[#b69a65]">
                      {exercise.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl text-[#172b3a] md:text-2xl">
                        {exercise.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[#778187]">
                        {exercise.description}
                      </p>
                    </div>
                  </div>

                  <div className="mb-6 leading-7 text-[#465762]">
                    {exercise.task}
                  </div>

                  <details className="group border-t border-[#e5dfd3] pt-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#947746]">
                      <span>Reveal answer and explanation</span>
                      <span className="text-lg transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <div className="mt-5 rounded-xl bg-[#f2eee5] p-5 text-sm leading-7 text-[#52616a]">
                      {exercise.answer}
                    </div>
                  </details>
                </section>
              ))}
            </div>

            <section
              id="final-checklist"
              className="mt-16 rounded-2xl bg-[#172b3a] p-7 text-[#f6f3eb] md:p-9"
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#d1b77f]">
                Final self-assessment
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Are you ready to cite independently?
              </h2>
              <p className="mb-6 leading-7 text-[#d0d7d9]">
                Before completing this section, check whether you can
                confidently perform the following tasks.
              </p>

              <ul className="space-y-4 text-sm leading-6 text-[#e2e5e3]">
                {[
                  "Distinguish primary and secondary legal sources.",
                  "Identify the components of a case citation.",
                  "Recognise how legislation and constitutional provisions are cited.",
                  "Understand the basic differences between Indian citation practices, OSCOLA and Bluebook.",
                  "Use appropriate pinpoint references.",
                  "Organise bibliographies and reference lists.",
                  "Recognise plagiarism and acknowledge sources correctly.",
                  "Verify citations against reliable original sources.",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-1 text-[#d1b77f]">□</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-7 border-t border-[#40515d] pt-6 text-sm leading-7 text-[#d0d7d9]">
                If you are unsure about any of these tasks, revisit the
                relevant topic and practise again. Accurate referencing is a
                skill developed through repeated application and careful
                verification.
              </p>
            </section>

            <section className="mt-12 border-y border-[#e5dfd3] py-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                Section completed
              </p>
              <h2 className="font-serif text-2xl text-[#172b3a]">
                Continue building your legal research skills
              </h2>
              <p className="mt-3 leading-7 text-[#66737b]">
                You have reached the final topic in Citation and Referencing.
                Return to the main section to revisit any topic or continue to
                the next area of JurisGuide.
              </p>

              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/citation-and-referencing/academic-integrity-and-plagiarism"
                  className="inline-flex items-center rounded-full border border-[#cfc5b3] px-5 py-3 text-sm text-[#53616a] transition hover:border-[#a0844f] hover:text-[#947746]"
                >
                  ← Previous topic
                </Link>
                <Link
                  href="/citation-and-referencing"
                  className="inline-flex items-center rounded-full bg-[#172b3a] px-5 py-3 text-sm text-white transition hover:bg-[#263e50]"
                >
                  Back to Citation &amp; Referencing →
                </Link>
              </div>
            </section>

            <p className="mt-8 text-xs leading-6 text-[#92938c]">
              Editorial note: This is an introductory educational resource.
              Citation examples and legal references must be checked against
              the relevant official materials and current citation manuals.
              The resource requires formal academic and editorial review
              before being treated as publication-ready guidance.
            </p>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-8 rounded-2xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#a0844f]">
                On this page
              </p>
              <nav className="space-y-4 text-sm text-[#66737b]">
                {exercises.map((exercise) => (
                  <a
                    key={exercise.number}
                    href={`#exercise-${exercise.number}`}
                    className="block transition hover:text-[#a0844f]"
                  >
                    <span className="mr-2 text-[#b69a65]">
                      {exercise.number}
                    </span>
                    {exercise.title}
                  </a>
                ))}
                <a
                  href="#final-checklist"
                  className="block border-t border-[#e5dfd3] pt-4 font-medium text-[#947746] hover:text-[#172b3a]"
                >
                  Final self-assessment
                </a>
              </nav>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
