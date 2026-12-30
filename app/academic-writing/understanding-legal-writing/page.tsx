
import Link from "next/link";

export const metadata = {
  title: "Understanding Academic Legal Writing | JurisGuide",
  description:
    "Learn the purpose, principles and characteristics of academic legal writing, with examples and a practical exercise.",
};

const contents = [
  { id: "meaning", title: "What is academic legal writing?" },
  { id: "purpose", title: "Why does it matter?" },
  { id: "characteristics", title: "What makes it effective?" },
  { id: "description-analysis", title: "Description vs. analysis" },
  { id: "objectivity", title: "Objectivity and argument" },
  { id: "mistakes", title: "Common beginner mistakes" },
  { id: "exercise", title: "Test your understanding" },
];

export default function UnderstandingLegalWritingPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-semibold tracking-tight">
            JurisGuide
          </Link>
          <nav className="flex items-center gap-5 text-sm">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <Link href="/academic-writing" className="hover:underline">
              Academic Legal Writing
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="text-sm text-[#64727a]">
          <Link href="/" className="hover:underline">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/academic-writing" className="hover:underline">
            Academic Legal Writing
          </Link>
          <span className="mx-2">/</span>
          <span>Understanding Legal Writing</span>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_270px]">
          <article className="min-w-0">
            <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
              <span>Module 01</span>
              <span>•</span>
              <span>Foundations</span>
              <span>•</span>
              <span>Beginner</span>
            </div>

            <h1 className="max-w-4xl font-serif text-4xl leading-tight md:text-5xl">
              Understanding Academic Legal Writing
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#53636d]">
              Legal academic writing is not simply about explaining what the
              law says. It is about examining legal ideas, evaluating
              arguments and communicating reasoned conclusions using
              appropriate sources.
            </p>

            <div className="mt-8 border-y border-[#172b3a]/15 py-5">
              <p className="text-sm font-semibold">What you will learn</p>
              <ul className="mt-3 grid gap-2 text-sm leading-6 text-[#53636d] sm:grid-cols-2">
                <li>• The meaning and purpose of legal academic writing</li>
                <li>• The characteristics of effective legal writing</li>
                <li>• The difference between description and analysis</li>
                <li>• How to develop an objective argument</li>
                <li>• Common mistakes made by beginners</li>
                <li>• How to apply these principles in practice</li>
              </ul>
            </div>

            <section id="meaning" className="scroll-mt-8 pt-12">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
                01 · The foundation
              </p>
              <h2 className="font-serif text-3xl">
                What is academic legal writing?
              </h2>
              <p className="mt-5 leading-8 text-[#465963]">
                Academic legal writing is a structured form of writing used
                to examine, explain, interpret and critically evaluate legal
                issues. It is commonly used in legal essays, research papers,
                dissertations, case comments and other scholarly work.
              </p>
              <p className="mt-4 leading-8 text-[#465963]">
                It involves more than collecting information about a legal
                topic. A writer must identify a question or issue, examine
                relevant legal materials, consider different viewpoints and
                develop a clear, reasoned response.
              </p>
              <p className="mt-4 leading-8 text-[#465963]">
                For example, writing about the right to privacy is not
                necessarily an academic analysis. Simply listing constitutional
                provisions and describing important judgments gives the
                reader information. Examining how courts have interpreted
                the right, evaluating competing interests and considering
                whether the existing approach is convincing takes the work
                towards legal analysis.
              </p>

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#ebe7dc] p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#9b8050]">
                  Remember
                </p>
                <p className="mt-2 font-serif text-xl leading-8">
                  Good legal academic writing does not merely tell the reader
                  what the law is. It explains what the law means, how it
                  operates and why a particular interpretation or argument
                  may be justified.
                </p>
              </div>
            </section>

            <section id="purpose" className="scroll-mt-8 pt-14">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
                02 · The purpose
              </p>
              <h2 className="font-serif text-3xl">
                Why does academic legal writing matter?
              </h2>
              <p className="mt-5 leading-8 text-[#465963]">
                Law is not limited to memorising statutes, provisions or
                judicial decisions. Legal study also involves understanding
                how rules are interpreted, how principles interact and how
                legal systems respond to changing circumstances.
              </p>

              <div className="mt-7 grid gap-6 sm:grid-cols-2">
                <div className="border-t border-[#b69a65] pt-4">
                  <h3 className="font-serif text-xl">Develops legal reasoning</h3>
                  <p className="mt-2 text-sm leading-7 text-[#53636d]">
                    Helps you connect legal rules with facts, principles and
                    competing interpretations.
                  </p>
                </div>
                <div className="border-t border-[#b69a65] pt-4">
                  <h3 className="font-serif text-xl">Builds critical thinking</h3>
                  <p className="mt-2 text-sm leading-7 text-[#53636d]">
                    Encourages you to question assumptions and assess whether
                    an argument is supported.
                  </p>
                </div>
                <div className="border-t border-[#b69a65] pt-4">
                  <h3 className="font-serif text-xl">Improves communication</h3>
                  <p className="mt-2 text-sm leading-7 text-[#53636d]">
                    Teaches you to present complicated legal ideas clearly
                    and in a logical order.
                  </p>
                </div>
                <div className="border-t border-[#b69a65] pt-4">
                  <h3 className="font-serif text-xl">Supports legal research</h3>
                  <p className="mt-2 text-sm leading-7 text-[#53636d]">
                    Helps you identify useful authorities, evaluate sources
                    and contribute to academic discussions.
                  </p>
                </div>
              </div>
            </section>

            <section id="characteristics" className="scroll-mt-8 pt-14">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
                03 · The essentials
              </p>
              <h2 className="font-serif text-3xl">
                What makes legal academic writing effective?
              </h2>
              <p className="mt-5 leading-8 text-[#465963]">
                There is no single writing style that applies identically to
                every university, journal or assignment. However, effective
                legal academic work generally demonstrates several important
                qualities.
              </p>

              <div className="mt-7 space-y-6">
                {[
                  {
                    title: "Clarity",
                    description:
                      "Ideas should be expressed in language the intended reader can understand. Complicated sentences and unnecessary legal jargon do not automatically make writing more scholarly.",
                  },
                  {
                    title: "Logical structure",
                    description:
                      "The discussion should follow a clear sequence. Each paragraph should contribute to the larger argument rather than introduce unrelated information.",
                  },
                  {
                    title: "Accuracy",
                    description:
                      "Legal provisions, judgments, quotations and academic sources must be represented correctly. A small error in a legal reference can undermine an otherwise strong argument.",
                  },
                  {
                    title: "Evidence and authority",
                    description:
                      "Important legal and factual claims should be supported by relevant and reliable sources. The authority used should be appropriate to the claim being made.",
                  },
                  {
                    title: "Critical engagement",
                    description:
                      "A writer should do more than repeat what an author or court has said. The writer should examine the reasoning, consider alternatives and explain their own evaluation.",
                  },
                  {
                    title: "Consistency",
                    description:
                      "Terminology, citation style, headings and formatting should be consistent throughout the document, following the applicable instructions.",
                  },
                ].map((item, index) => (
                  <div key={item.title} className="flex gap-5 border-b border-[#172b3a]/10 pb-5">
                    <span className="pt-1 text-sm text-[#9b8050]">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl">{item.title}</h3>
                      <p className="mt-2 leading-7 text-[#53636d]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="description-analysis" className="scroll-mt-8 pt-14">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
                04 · An essential distinction
              </p>
              <h2 className="font-serif text-3xl">
                Description vs. analysis
              </h2>
              <p className="mt-5 leading-8 text-[#465963]">
                One of the most common weaknesses in beginner legal writing
                is relying too heavily on description. Description tells the
                reader what a source says. Analysis examines the significance,
                reasoning or implications of that information.
              </p>

              <div className="mt-7 grid gap-5 md:grid-cols-2">
                <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    Descriptive writing
                  </p>
                  <p className="mt-4 font-serif text-xl leading-8">
                    &quot;The judgment discussed the importance of protecting
                    individual privacy.&quot;
                  </p>
                  <p className="mt-4 text-sm leading-7 text-[#53636d]">
                    This tells the reader what the judgment discussed, but
                    does not explain the reasoning or its significance.
                  </p>
                </div>

                <div className="border border-[#b69a65]/60 bg-[#ebe7dc] p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    Analytical writing
                  </p>
                  <p className="mt-4 font-serif text-xl leading-8">
                    &quot;The judgment treats privacy as a substantive legal
                    interest, raising questions about how that interest
                    should be balanced against competing public concerns.&quot;
                  </p>
                  <p className="mt-4 text-sm leading-7 text-[#53636d]">
                    This goes further by identifying a legal implication
                    and a question that can be examined.
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#64727a]">
                These are illustrative examples, not quotations from actual
                judgments. In a real paper, the analysis would need to be
                supported by the relevant judgment and other appropriate
                sources.
              </p>

              <div className="mt-7 border-l-2 border-[#b69a65] pl-5">
                <p className="font-semibold">A useful way to think about it</p>
                <p className="mt-2 leading-7 text-[#53636d]">
                  Description asks: &quot;What does this source say?&quot; Analysis
                  asks: &quot;What does it mean, why does it matter, and how
                  convincing is it?&quot;
                </p>
              </div>
            </section>

            <section id="objectivity" className="scroll-mt-8 pt-14">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
                05 · Building an argument
              </p>
              <h2 className="font-serif text-3xl">
                Objectivity does not mean avoiding an argument.
              </h2>
              <p className="mt-5 leading-8 text-[#465963]">
                Academic writing should be reasoned and evidence-based. This
                does not mean that a writer must avoid taking a position.
                In fact, many legal essays and research papers require a
                clear argument or central position.
              </p>
              <p className="mt-4 leading-8 text-[#465963]">
                The important distinction is between a conclusion supported
                by reasoning and evidence, and a personal opinion expressed
                without sufficient support.
              </p>

              <div className="mt-7 space-y-4">
                <div className="bg-[#fbf9f4] p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    Unsupported opinion
                  </p>
                  <p className="mt-3 leading-7">
                    &quot;I think this law is unfair and should be changed.&quot;
                  </p>
                </div>
                <div className="bg-[#ebe7dc] p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    Reasoned academic position
                  </p>
                  <p className="mt-3 leading-7">
                    &quot;The current approach may produce unequal outcomes in
                    certain circumstances. This concern can be examined by
                    considering the statutory framework, its judicial
                    interpretation and the practical effects of its
                    application.&quot;
                  </p>
                </div>
              </div>

              <p className="mt-5 leading-7 text-[#53636d]">
                The second example identifies a position that can be
                investigated. It still needs evidence and a properly
                developed argument before it can support a final conclusion.
              </p>
            </section>

            <section id="mistakes" className="scroll-mt-8 pt-14">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
                06 · Watch out for these
              </p>
              <h2 className="font-serif text-3xl">
                Common mistakes beginners make.
              </h2>
              <div className="mt-7 space-y-5">
                {[
                  ["Writing everything you know", "A legal paper should answer its particular question. Relevant, well-selected material is more useful than an unfocused collection of information."],
                  ["Summarising without evaluating", "Explaining a judgment or article is only part of the task. You must also consider its reasoning and relevance to your argument."],
                  ["Using unsupported claims", "Statements about law, facts or academic debates need appropriate evidence. Do not treat assumptions as established facts."],
                  ["Using complicated language unnecessarily", "Clarity is more important than trying to sound sophisticated. Prefer precise language over unnecessarily long sentences."],
                  ["Ignoring the assignment instructions", "Word limits, citation rules, formatting and assessment criteria may differ. Always check the actual instructions before writing."],
                  ["Leaving references until the end", "Record source details as you research. Reconstructing missing references later can be difficult and can lead to citation errors."],
                ].map(([title, description], index) => (
                  <div key={title} className="flex gap-4">
                    <span className="text-sm text-[#9b8050]">0{index + 1}</span>
                    <div>
                      <h3 className="font-semibold">{title}</h3>
                      <p className="mt-2 leading-7 text-[#53636d]">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="exercise" className="scroll-mt-8 pt-14">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
                07 · Apply what you learned
              </p>
              <h2 className="font-serif text-3xl">
                Test your understanding.
              </h2>
              <p className="mt-5 leading-7 text-[#53636d]">
                Consider the following statement:
              </p>

              <blockquote className="mt-5 border-l-2 border-[#b69a65] bg-[#ebe7dc] p-6 font-serif text-xl leading-8">
                &quot;The court recognised the importance of freedom of speech
                and discussed the restrictions that may apply to it.&quot;
              </blockquote>

              <p className="mt-5 leading-7 text-[#53636d]">
                What would make this statement more analytical?
              </p>

              <div className="mt-5 space-y-3">
                <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-5">
                  <p className="font-semibold text-sm">Option A</p>
                  <p className="mt-2 text-sm leading-7 text-[#53636d]">
                    Add more sentences repeating the court&apos;s discussion.
                  </p>
                </div>
                <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-5">
                  <p className="font-semibold text-sm">Option B</p>
                  <p className="mt-2 text-sm leading-7 text-[#53636d]">
                    Examine the reasoning behind the restrictions, their
                    legal basis and their implications.
                  </p>
                </div>
                <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-5">
                  <p className="font-semibold text-sm">Option C</p>
                  <p className="mt-2 text-sm leading-7 text-[#53636d]">
                    Replace the statement with a personal opinion about
                    freedom of speech.
                  </p>
                </div>
              </div>

              <details className="mt-5 border border-[#b69a65]/60 bg-[#ebe7dc] p-5">
                <summary className="cursor-pointer font-semibold">
                  Reveal the answer and explanation
                </summary>
                <p className="mt-4 font-semibold">Correct answer: Option B.</p>
                <p className="mt-2 leading-7 text-[#53636d]">
                  Option B goes beyond reporting what the court discussed.
                  It asks the writer to examine the reasoning, legal basis
                  and consequences of the restrictions. This is the
                  foundation of critical legal analysis.
                </p>
              </details>
            </section>

            <section className="mt-14 border-y border-[#172b3a]/15 py-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
                Module summary
              </p>
              <h2 className="mt-3 font-serif text-2xl">
                What should you take away?
              </h2>
              <ul className="mt-5 space-y-3 leading-7 text-[#53636d]">
                <li>• Legal academic writing involves examining and evaluating legal issues.</li>
                <li>• Strong writing is clear, structured, accurate and supported by appropriate sources.</li>
                <li>• Description explains what a source says; analysis examines its meaning and significance.</li>
                <li>• Academic objectivity is compatible with taking a reasoned position.</li>
                <li>• Always follow the relevant assignment, institution or publication requirements.</li>
              </ul>
            </section>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
              <Link
                href="/academic-writing"
                className="text-sm font-semibold text-[#53636d] hover:text-[#9b8050]"
              >
                ← Back to Academic Legal Writing
              </Link>
              <span className="text-sm text-[#64727a]">
                Next module: Structuring your work
              </span>
            </div>
          </article>

          <aside className="h-fit border border-[#172b3a]/15 bg-[#fbf9f4] p-6 lg:sticky lg:top-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
              In this module
            </p>
            <nav className="mt-5 space-y-4">
              {contents.map((item, index) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="flex gap-3 text-sm leading-5 text-[#53636d] hover:text-[#9b8050]"
                >
                  <span className="text-xs text-[#9b8050]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.title}
                </a>
              ))}
            </nav>
            <div className="mt-7 border-t border-[#172b3a]/10 pt-5">
              <Link
                href="/academic-writing"
                className="text-sm font-semibold hover:text-[#9b8050]"
              >
                View all learning topics →
              </Link>
            </div>
          </aside>
        </div>
      </div>

      <footer className="mt-12 border-t border-[#172b3a]/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-7 text-sm text-[#64727a]">
          <Link href="/" className="font-semibold text-[#172b3a]">
            JurisGuide
          </Link>
          <span>Academic Legal Writing · Module 01</span>
          <Link href="/academic-writing" className="hover:underline">
            Back to learning area
          </Link>
        </div>
      </footer>
    </main>
  );
}
