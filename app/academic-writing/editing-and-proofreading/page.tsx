
import Link from "next/link";

export const metadata = {
  title: "Editing and Proofreading | JurisGuide",
  description:
    "Learn how to revise, edit and proofread academic legal writing for clarity, accuracy and consistency.",
};

const sections = [
  { id: "difference", title: "Editing and proofreading" },
  { id: "revision", title: "Revising your work" },
  { id: "structure", title: "Checking structure and arguments" },
  { id: "clarity", title: "Clarity and precision" },
  { id: "sentences", title: "Sentence and paragraph editing" },
  { id: "grammar", title: "Grammar and punctuation" },
  { id: "tone", title: "Academic tone and consistency" },
  { id: "proofreading", title: "Proofreading techniques" },
  { id: "mistakes", title: "Common editing mistakes" },
  { id: "exercise", title: "Practical editing exercise" },
  { id: "knowledge-check", title: "Test your understanding" },
];

export default function EditingAndProofreading() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10 bg-[#fbf9f4]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-serif text-2xl font-semibold">
            JurisGuide
          </Link>

          <nav className="flex items-center gap-6 text-sm text-[#52616a]">
            <Link href="/" className="transition hover:text-[#b69a65]">
              Home
            </Link>
            <Link
              href="/academic-writing"
              className="transition hover:text-[#b69a65]"
            >
              Academic Legal Writing
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-10 flex flex-wrap items-center gap-2 text-sm text-[#77838a]">
          <Link href="/" className="hover:text-[#b69a65]">Home</Link>
          <span>/</span>
          <Link href="/academic-writing" className="hover:text-[#b69a65]">
            Academic Legal Writing
          </Link>
          <span>/</span>
          <span className="text-[#172b3a]">Editing and Proofreading</span>
        </div>

        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_280px]">
          <article className="min-w-0">
            <div className="mb-12 border-b border-[#172b3a]/15 pb-10">
              <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8150]">
                <span>Module 05</span>
                <span className="h-1 w-1 rounded-full bg-[#b69a65]" />
                <span>Foundations</span>
                <span className="h-1 w-1 rounded-full bg-[#b69a65]" />
                <span>Beginner to Intermediate</span>
              </div>

              <h1 className="max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
                Editing and Proofreading
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#64727a]">
                Good writing rarely happens in a single attempt. The ability
                to review, revise and refine your work is what turns an
                initial draft into a clear and convincing academic paper.
              </p>

              <div className="mt-8 grid gap-5 border-t border-[#172b3a]/10 pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                    What you will learn
                  </p>
                  <p className="mt-2 leading-7 text-[#52616a]">
                    How to improve the structure, language, accuracy and
                    presentation of your legal writing.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                    Estimated learning time
                  </p>
                  <p className="mt-2 leading-7 text-[#52616a]">
                    25–35 minutes
                  </p>
                </div>
              </div>
            </div>

            <section className="mb-12">
              <h2 className="font-serif text-2xl">Learning outcomes</h2>
              <p className="mt-3 leading-7 text-[#64727a]">
                By the end of this module, you should be able to:
              </p>
              <ul className="mt-5 space-y-3">
                {[
                  "Distinguish between editing and proofreading.",
                  "Revise a draft for structure, logic and argument quality.",
                  "Improve clarity, precision and sentence construction.",
                  "Identify common grammatical and punctuation errors.",
                  "Maintain an appropriate academic tone.",
                  "Check consistency in terminology, formatting and citations.",
                  "Apply a systematic proofreading process.",
                ].map((item) => (
                  <li key={item} className="flex gap-3 leading-7 text-[#52616a]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b69a65]" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section id="difference" className="mb-14 scroll-mt-8">
              <h2 className="font-serif text-2xl">
                1. Editing and proofreading: what is the difference?
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                Editing and proofreading are related but distinct stages
                of improving a written document. Both are important, but
                they focus on different levels of the writing.
              </p>

              <div className="mt-7 grid gap-5 md:grid-cols-2">
                <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                    Editing
                  </p>
                  <h3 className="mt-3 font-serif text-xl">
                    Improving the writing
                  </h3>
                  <p className="mt-3 leading-7 text-[#64727a]">
                    Editing examines how well the document communicates
                    its ideas. It may involve rewriting sentences,
                    reorganising paragraphs, removing repetition and
                    strengthening arguments.
                  </p>
                </div>
                <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                    Proofreading
                  </p>
                  <h3 className="mt-3 font-serif text-xl">
                    Correcting the final details
                  </h3>
                  <p className="mt-3 leading-7 text-[#64727a]">
                    Proofreading focuses on identifying surface-level
                    errors such as spelling mistakes, punctuation,
                    typographical errors and inconsistent formatting.
                  </p>
                </div>
              </div>

              <div className="mt-6 bg-[#eee9dd] p-6">
                <p className="font-serif text-lg">A simple example</p>
                <p className="mt-3 leading-7 text-[#52616a]">
                  Original: &quot;The judgement was important and it had
                  many important effects on the law.&quot;
                </p>
                <p className="mt-3 leading-7 text-[#52616a]">
                  Editing: &quot;The judgment significantly influenced the
                  development of the law.&quot;
                </p>
                <p className="mt-3 text-sm leading-6 text-[#64727a]">
                  The revision removes repetition and communicates the
                  point more precisely. Proofreading would separately
                  check spelling, punctuation and formatting.
                </p>
              </div>
            </section>

            <section id="revision" className="mb-14 scroll-mt-8">
              <h2 className="font-serif text-2xl">
                2. Revising your work
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                Revision is the process of reconsidering and improving
                your draft. It is not limited to correcting mistakes.
                Sometimes the best revision involves removing an entire
                paragraph, changing the order of sections or reconsidering
                an argument.
              </p>

              <h3 className="mt-7 font-serif text-xl">
                Ask these questions while revising
              </h3>
              <ul className="mt-5 space-y-3">
                {[
                  "Does the document answer the assigned question?",
                  "Is the central argument clear?",
                  "Does each section contribute to the main discussion?",
                  "Are the legal principles explained accurately?",
                  "Is the evidence sufficient to support the claims?",
                  "Are alternative viewpoints or counterarguments considered where relevant?",
                  "Does the conclusion follow from the discussion?",
                ].map((item) => (
                  <li key={item} className="flex gap-3 leading-7 text-[#52616a]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b69a65]" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="font-serif text-lg">Do not edit too early</p>
                <p className="mt-3 leading-7 text-[#52616a]">
                  If you are still developing your argument, repeatedly
                  correcting individual sentences can waste time. Complete
                  a workable draft first, then review its overall structure
                  before concentrating on language and presentation.
                </p>
              </div>
            </section>

            <section id="structure" className="mb-14 scroll-mt-8">
              <h2 className="font-serif text-2xl">
                3. Checking structure and arguments
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                A document can contain accurate information and still be
                difficult to follow. Editing should examine whether the
                reader can understand how one point leads to the next.
              </p>

              <h3 className="mt-7 font-serif text-xl">
                Review the document at three levels
              </h3>

              <div className="mt-5 space-y-4">
                {[
                  {
                    number: "01",
                    title: "Document level",
                    description:
                      "Check the overall sequence of the introduction, main discussion and conclusion. Make sure the sections serve the purpose of the paper.",
                  },
                  {
                    number: "02",
                    title: "Section level",
                    description:
                      "Check whether each section develops a distinct part of the argument and whether the order is logical.",
                  },
                  {
                    number: "03",
                    title: "Paragraph level",
                    description:
                      "Check whether each paragraph has a clear central point, relevant support and a meaningful connection to the discussion.",
                  },
                ].map((item) => (
                  <div
                    key={item.number}
                    className="grid gap-3 border-b border-[#172b3a]/10 py-4 sm:grid-cols-[42px_1fr]"
                  >
                    <span className="text-sm font-semibold text-[#b69a65]">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="mt-2 leading-7 text-[#64727a]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <h3 className="mt-8 font-serif text-xl">
                Look for unsupported arguments
              </h3>
              <p className="mt-3 leading-8 text-[#52616a]">
                An argument should not depend entirely on confident
                wording. Check whether its factual and legal claims are
                supported by appropriate authorities, evidence or
                reasoning. If a claim cannot be supported, qualify it,
                investigate it further or remove it.
              </p>
            </section>

            <section id="clarity" className="mb-14 scroll-mt-8">
              <h2 className="font-serif text-2xl">
                4. Clarity and precision
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                Academic writing should communicate complex ideas without
                making them unnecessarily difficult to understand. Clear
                writing is not simplistic writing. It is writing in which
                every sentence has a purpose.
              </p>

              <div className="mt-6 space-y-4">
                <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                    Less precise
                  </p>
                  <p className="mt-3 leading-7 text-[#64727a]">
                    There are many different kinds of factors that may
                    possibly have an impact on the decision.
                  </p>
                </div>
                <div className="border border-[#b69a65]/50 bg-[#eee9dd] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                    More precise
                  </p>
                  <p className="mt-3 leading-7 text-[#52616a]">
                    Several factors may influence the decision.
                  </p>
                </div>
              </div>

              <h3 className="mt-8 font-serif text-xl">
                Practical ways to improve clarity
              </h3>
              <ul className="mt-4 space-y-3">
                {[
                  "Remove unnecessary words and repeated ideas.",
                  "Replace vague expressions with specific language.",
                  "Use technical terms only when they add precision.",
                  "Avoid sentences containing too many separate ideas.",
                  "Make sure pronouns clearly refer to the correct subject.",
                  "Explain unfamiliar legal concepts when your audience may not know them.",
                ].map((item) => (
                  <li key={item} className="flex gap-3 leading-7 text-[#52616a]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b69a65]" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section id="sentences" className="mb-14 scroll-mt-8">
              <h2 className="font-serif text-2xl">
                5. Sentence and paragraph editing
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                Sentences should express ideas in a controlled and readable
                way. Paragraphs should develop those ideas in a logical
                sequence.
              </p>

              <h3 className="mt-7 font-serif text-xl">
                Watch for common sentence problems
              </h3>
              <div className="mt-5 space-y-5">
                {[
                  {
                    title: "Overly long sentences",
                    description:
                      "A sentence containing several unrelated points may confuse the reader. Divide it where necessary without breaking the logical connection.",
                  },
                  {
                    title: "Sentence fragments",
                    description:
                      "A fragment may lack a complete independent clause. Check that each sentence expresses a complete thought unless the fragment is intentionally used in a suitable context.",
                  },
                  {
                    title: "Run-on sentences",
                    description:
                      "Two independent clauses should not be joined incorrectly. Use appropriate punctuation or a suitable connecting word.",
                  },
                  {
                    title: "Repetition",
                    description:
                      "Avoid repeating the same idea in slightly different words without adding anything to the discussion.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="border-b border-[#172b3a]/10 pb-5"
                  >
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-2 leading-7 text-[#64727a]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <h3 className="mt-8 font-serif text-xl">
                Check paragraph development
              </h3>
              <p className="mt-3 leading-8 text-[#52616a]">
                A paragraph should normally focus on one central idea.
                Supporting material should explain or develop that idea,
                rather than introduce unrelated points.
              </p>
              <p className="mt-4 leading-8 text-[#52616a]">
                If a paragraph contains several distinct arguments, consider
                separating them. If two short paragraphs develop the same
                point, consider whether they should be combined.
              </p>
            </section>

            <section id="grammar" className="mb-14 scroll-mt-8">
              <h2 className="font-serif text-2xl">
                6. Grammar and punctuation
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                Grammar and punctuation affect how readers understand
                relationships between ideas. Errors can make a legal
                argument unclear or unintentionally change its meaning.
              </p>

              <div className="mt-6 space-y-5">
                {[
                  {
                    title: "Subject–verb agreement",
                    description:
                      "Make sure the verb agrees with its subject. For example: &quot;The judgment establishes the principle,&quot; not &quot;The judgment establish the principle.&quot;",
                  },
                  {
                    title: "Tense consistency",
                    description:
                      "Use tense consistently. Legal writing often uses the present tense to describe what a judgment holds, while the past tense may describe historical events.",
                  },
                  {
                    title: "Punctuation",
                    description:
                      "Use commas, semicolons, colons and full stops to make sentence relationships clear. Do not join independent clauses with a comma alone.",
                  },
                  {
                    title: "Apostrophes",
                    description:
                      "Distinguish possession from plural forms. For example, &quot;the court&apos;s reasoning&quot; indicates possession, while &quot;courts&quot; is plural.",
                  },
                  {
                    title: "Spelling",
                    description:
                      "Check spelling carefully, particularly legal terminology, names of parties, legislation and case titles.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="border-b border-[#172b3a]/10 pb-5"
                  >
                    <h3 className="font-semibold">{item.title}</h3>
                    <p
                      className="mt-2 leading-7 text-[#64727a]"
                      dangerouslySetInnerHTML={{ __html: item.description }}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-6 border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="font-serif text-lg">Do not rely only on spellcheck</p>
                <p className="mt-3 leading-7 text-[#52616a]">
                  Spellcheck can identify many typing errors, but it may
                  not detect an incorrect case name, a wrong statutory
                  provision or a grammatically valid word used in the
                  wrong context. Legal accuracy requires manual checking.
                </p>
              </div>
            </section>

            <section id="tone" className="mb-14 scroll-mt-8">
              <h2 className="font-serif text-2xl">
                7. Academic tone and consistency
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                Academic legal writing should be measured, precise and
                supported by reasoning. It should not depend on exaggerated
                claims, casual language or emotional expressions.
              </p>

              <div className="mt-6 space-y-4">
                <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                    Informal or exaggerated
                  </p>
                  <p className="mt-3 leading-7 text-[#64727a]">
                    This decision is absolutely terrible and completely
                    destroys the legal position.
                  </p>
                </div>
                <div className="border border-[#b69a65]/50 bg-[#eee9dd] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                    More academic
                  </p>
                  <p className="mt-3 leading-7 text-[#52616a]">
                    The decision may be criticised for its interpretation
                    of the relevant legal principle and its implications
                    for subsequent cases.
                  </p>
                </div>
              </div>

              <h3 className="mt-8 font-serif text-xl">
                Check consistency throughout the document
              </h3>
              <ul className="mt-4 space-y-3">
                {[
                  "Use the same spelling convention throughout.",
                  "Maintain consistent headings and subheadings.",
                  "Use legal terminology consistently.",
                  "Follow one citation style as required by the assignment.",
                  "Keep formatting, spacing and numbering consistent.",
                  "Use the same form of case names and abbreviations throughout.",
                ].map((item) => (
                  <li key={item} className="flex gap-3 leading-7 text-[#52616a]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b69a65]" />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-5 leading-8 text-[#52616a]">
                There is no single formatting convention that applies to
                every academic assignment. Follow the specific instructions
                of your university, journal or publication.
              </p>
            </section>

            <section id="proofreading" className="mb-14 scroll-mt-8">
              <h2 className="font-serif text-2xl">
                8. Proofreading techniques
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                Proofreading is most effective when approached systematically.
                Reading the same document repeatedly without a clear method
                can cause you to overlook familiar errors.
              </p>

              <h3 className="mt-7 font-serif text-xl">
                A practical proofreading sequence
              </h3>

              <div className="mt-5 space-y-4">
                {[
                  {
                    number: "01",
                    title: "Take a short break",
                    description:
                      "Step away from the document before reviewing it. A fresh perspective can make errors easier to notice.",
                  },
                  {
                    number: "02",
                    title: "Read slowly",
                    description:
                      "Read each sentence carefully instead of skimming familiar paragraphs.",
                  },
                  {
                    number: "03",
                    title: "Check one issue at a time",
                    description:
                      "Review spelling, punctuation, grammar, names, citations and formatting in separate passes.",
                  },
                  {
                    number: "04",
                    title: "Check the references",
                    description:
                      "Compare citations in the text with the reference list or footnotes. Confirm that the details are complete and accurate.",
                  },
                  {
                    number: "05",
                    title: "Review the document visually",
                    description:
                      "Look for inconsistent spacing, broken headings, unusual page breaks and formatting problems.",
                  },
                  {
                    number: "06",
                    title: "Check the final version",
                    description:
                      "Open the exact file you intend to submit and confirm that the saved version contains your latest changes.",
                  },
                ].map((item) => (
                  <div
                    key={item.number}
                    className="grid gap-3 border-b border-[#172b3a]/10 py-4 sm:grid-cols-[42px_1fr]"
                  >
                    <span className="text-sm font-semibold text-[#b69a65]">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="mt-2 leading-7 text-[#64727a]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="mistakes" className="mb-14 scroll-mt-8">
              <h2 className="font-serif text-2xl">
                9. Common editing mistakes
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                Editing can become counterproductive when writers focus
                on minor details while overlooking the substance of the
                document.
              </p>

              <div className="mt-6 space-y-5">
                {[
                  {
                    mistake: "Only correcting spelling",
                    correction:
                      "Review the quality of the argument, organisation and evidence before concentrating on minor language errors.",
                  },
                  {
                    mistake: "Changing sentences without checking meaning",
                    correction:
                      "Make sure revisions preserve the intended legal meaning and do not introduce inaccurate claims.",
                  },
                  {
                    mistake: "Using unnecessarily complicated vocabulary",
                    correction:
                      "Choose precise words that communicate the point clearly rather than using complex language for appearance.",
                  },
                  {
                    mistake: "Editing without checking legal accuracy",
                    correction:
                      "Verify case names, statutory provisions, quotations and legal propositions against reliable sources.",
                  },
                  {
                    mistake: "Making endless revisions",
                    correction:
                      "Use a defined editing process and stop when the document meets the assignment requirements.",
                  },
                  {
                    mistake: "Proofreading only on screen",
                    correction:
                      "Consider changing the display, font size or reading format to notice errors that have become familiar.",
                  },
                ].map((item) => (
                  <div
                    key={item.mistake}
                    className="grid gap-3 border-b border-[#172b3a]/10 pb-5 md:grid-cols-2"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                        Mistake
                      </p>
                      <p className="mt-2 font-medium">{item.mistake}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                        Better approach
                      </p>
                      <p className="mt-2 leading-7 text-[#64727a]">
                        {item.correction}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="exercise" className="mb-14 scroll-mt-8">
              <div className="border-t border-[#172b3a]/15 pt-10">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8150]">
                  Practical exercise
                </p>
                <h2 className="mt-3 font-serif text-3xl">
                  Improve this paragraph
                </h2>
                <p className="mt-4 leading-7 text-[#64727a]">
                  Read the following paragraph. Identify the problems
                  before revealing the suggested revision.
                </p>

                <div className="mt-6 border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                    Original paragraph
                  </p>
                  <p className="mt-4 leading-8 text-[#52616a]">
                    The court gave a very important judgment. It was very
                    significant and it had a lot of effects on the law.
                    The judgment was about fundamental rights and it
                    showed that the court can interpret the constitution.
                  </p>
                </div>

                <details className="mt-5 border border-[#b69a65]/40 bg-[#eee9dd] p-6">
                  <summary className="cursor-pointer font-semibold text-[#9b8150]">
                    Reveal suggested revision and explanation
                  </summary>
                  <div className="mt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                      Suggested revision
                    </p>
                    <p className="mt-3 leading-8 text-[#52616a]">
                      The judgment is significant for its treatment of
                      fundamental rights and its approach to constitutional
                      interpretation. Its reasoning may provide a basis
                      for examining how courts interpret constitutional
                      protections and apply them to specific legal issues.
                    </p>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                      What improved?
                    </p>
                    <ul className="mt-3 space-y-2 leading-7 text-[#52616a]">
                      <li>• Repeated expressions were removed.</li>
                      <li>• Vague phrases were replaced with more precise language.</li>
                      <li>• The paragraph now identifies what makes the judgment relevant.</li>
                      <li>• The revised wording avoids claiming specific effects without evidence.</li>
                    </ul>
                    <p className="mt-4 text-sm leading-6 text-[#64727a]">
                      This is a general editing example. A real legal
                      discussion must identify the judgment and support
                      the statements with appropriate authority.
                    </p>
                  </div>
                </details>
              </div>
            </section>

            <section
              id="knowledge-check"
              className="mb-14 scroll-mt-8 border-t border-[#172b3a]/15 pt-10"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8150]">
                Knowledge check
              </p>
              <h2 className="mt-3 font-serif text-3xl">
                Test your understanding
              </h2>
              <p className="mt-4 leading-7 text-[#64727a]">
                Try answering each question before revealing the explanation.
              </p>

              <div className="mt-8 space-y-6">
                <div className="border-b border-[#172b3a]/10 pb-6">
                  <h3 className="font-semibold">
                    1. What is the main difference between editing and
                    proofreading?
                  </h3>
                  <div className="mt-4 space-y-2 text-[#64727a]">
                    <p>A. They are exactly the same process.</p>
                    <p>B. Editing improves the writing; proofreading checks final errors.</p>
                    <p>C. Editing only checks spelling.</p>
                    <p>D. Proofreading changes the entire argument.</p>
                  </div>
                  <details className="mt-4">
                    <summary className="cursor-pointer text-sm font-semibold text-[#9b8150]">
                      Reveal answer
                    </summary>
                    <p className="mt-3 leading-7 text-[#52616a]">
                      Correct answer: B. Editing improves the substance,
                      organisation and expression of the writing.
                      Proofreading focuses mainly on surface-level errors.
                    </p>
                  </details>
                </div>

                <div className="border-b border-[#172b3a]/10 pb-6">
                  <h3 className="font-semibold">
                    2. What should generally be reviewed before correcting
                    minor spelling errors?
                  </h3>
                  <div className="mt-4 space-y-2 text-[#64727a]">
                    <p>A. The font colour</p>
                    <p>B. The document&apos;s overall argument and structure</p>
                    <p>C. The footer design</p>
                    <p>D. The page number style</p>
                  </div>
                  <details className="mt-4">
                    <summary className="cursor-pointer text-sm font-semibold text-[#9b8150]">
                      Reveal answer
                    </summary>
                    <p className="mt-3 leading-7 text-[#52616a]">
                      Correct answer: B. Substantive issues should be
                      addressed before spending time on minor presentation
                      details.
                    </p>
                  </details>
                </div>

                <div className="border-b border-[#172b3a]/10 pb-6">
                  <h3 className="font-semibold">
                    3. Why should legal citations be checked manually?
                  </h3>
                  <div className="mt-4 space-y-2 text-[#64727a]">
                    <p>A. Citation details are never important.</p>
                    <p>B. Software always creates incorrect citations.</p>
                    <p>C. Automated tools may not identify incorrect legal authorities or citation details.</p>
                    <p>D. Citations should not be used in academic writing.</p>
                  </div>
                  <details className="mt-4">
                    <summary className="cursor-pointer text-sm font-semibold text-[#9b8150]">
                      Reveal answer
                    </summary>
                    <p className="mt-3 leading-7 text-[#52616a]">
                      Correct answer: C. Automated tools can assist with
                      formatting, but the writer remains responsible for
                      verifying the accuracy of legal references.
                    </p>
                  </details>
                </div>

                <div className="pb-2">
                  <h3 className="font-semibold">
                    4. Which approach is most useful during final proofreading?
                  </h3>
                  <div className="mt-4 space-y-2 text-[#64727a]">
                    <p>A. Reading quickly without checking details</p>
                    <p>B. Changing the argument without reviewing the evidence</p>
                    <p>C. Checking only the first page</p>
                    <p>D. Reviewing the document systematically in separate passes</p>
                  </div>
                  <details className="mt-4">
                    <summary className="cursor-pointer text-sm font-semibold text-[#9b8150]">
                      Reveal answer
                    </summary>
                    <p className="mt-3 leading-7 text-[#52616a]">
                      Correct answer: D. A systematic review makes it easier
                      to identify different types of errors.
                    </p>
                  </details>
                </div>
              </div>
            </section>

            <section className="mb-12 border-y border-[#172b3a]/15 py-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8150]">
                Module summary
              </p>
              <h2 className="mt-3 font-serif text-2xl">
                Strong writing is built through revision.
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                Editing helps you strengthen the structure, reasoning and
                expression of your work. Proofreading helps you identify
                the remaining errors before submission.
              </p>
              <p className="mt-4 leading-8 text-[#52616a]">
                A final review should examine not only language and
                presentation but also the accuracy of legal claims,
                authorities and citations.
              </p>
            </section>

            <div className="flex flex-col gap-4 border-t border-[#172b3a]/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/academic-writing/research-and-source-integration"
                className="text-sm font-semibold text-[#9b8150] transition hover:text-[#172b3a]"
              >
                ← Previous: Research and Source Integration
              </Link>

              <Link
                href="/academic-writing"
                className="text-sm font-semibold text-[#9b8150] transition hover:text-[#172b3a]"
              >
                Back to Academic Legal Writing →
              </Link>
            </div>

            <div className="mt-10 bg-[#eee9dd] p-5 text-sm leading-7 text-[#64727a]">
              <strong className="text-[#172b3a]">Editorial note:</strong>{" "}
              This is an introductory educational draft. Specific citation
              rules, institutional requirements and legal examples must be
              verified and added during editorial review before publication
              as a reviewed resource.
            </div>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8150]">
                In this module
              </p>
              <nav className="mt-5 space-y-1">
                {sections.map((section, index) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block border-l border-[#172b3a]/10 py-2 pl-4 text-sm leading-5 text-[#64727a] transition hover:border-[#b69a65] hover:text-[#172b3a]"
                  >
                    <span className="mr-2 text-xs text-[#b69a65]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.title}
                  </a>
                ))}
              </nav>

              <div className="mt-10 border-t border-[#172b3a]/10 pt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                  Your learning journey
                </p>
                <p className="mt-3 font-serif text-lg">05 / 05</p>
                <p className="mt-2 text-sm leading-6 text-[#64727a]">
                  Completing the foundations of academic legal writing.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <footer className="mt-16 border-t border-[#172b3a]/10 bg-[#172b3a] px-6 py-10 text-center text-sm text-[#d0d7d9]">
        <p className="font-serif text-xl text-[#f6f3eb]">JurisGuide</p>
        <p className="mt-2">
          Building confidence in legal writing and research.
        </p>
        <p className="mt-5 text-xs text-[#aebbc0]">
          Educational resource. Verify applicable legal requirements and
          institutional guidelines independently.
        </p>
      </footer>
    </main>
  );
}
