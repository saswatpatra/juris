import Link from "next/link";

export const metadata = {
  title: "Legal Essays | JurisGuide",
  description:
    "Learn how to understand essay questions, plan legal essays, develop arguments and write effective academic legal essays.",
};

const sections = [
  { id: "understanding", title: "Understanding legal essays" },
  { id: "questions", title: "Understanding the essay question" },
  { id: "research", title: "Researching for an essay" },
  { id: "planning", title: "Planning your essay" },
  { id: "introduction", title: "Writing the introduction" },
  { id: "body", title: "Developing the main body" },
  { id: "arguments", title: "Building strong legal arguments" },
  { id: "conclusion", title: "Writing the conclusion" },
  { id: "mistakes", title: "Common mistakes" },
  { id: "exercise", title: "Practical exercise" },
  { id: "check", title: "Test your understanding" },
];

export default function LegalEssaysPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10 bg-[#fbf9f4]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-serif text-2xl font-semibold">
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>

          <nav className="flex items-center gap-6 text-sm">
            <Link href="/" className="transition hover:text-[#a58a58]">
              Home
            </Link>
            <Link
              href="/academic-writing"
              className="transition hover:text-[#a58a58]"
            >
              Academic Writing
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-10 text-sm text-[#687780]">
          <Link href="/" className="hover:text-[#b69a65]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link
            href="/academic-writing"
            className="hover:text-[#b69a65]"
          >
            Academic Legal Writing
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#172b3a]">Legal Essays</span>
        </div>

        <section className="mb-16 max-w-4xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#a58a58]">
            Writing Formats · Beginner
          </p>

          <h1 className="mb-7 font-serif text-5xl leading-tight md:text-6xl">
            Legal Essays
          </h1>

          <p className="max-w-3xl text-lg leading-8 text-[#53636d]">
            Learn how to understand legal essay questions, organise your
            research, develop convincing arguments and present your analysis
            in a clear academic structure.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 text-sm text-[#53636d]">
            <span className="border border-[#172b3a]/15 px-4 py-2">
              Beginner level
            </span>
            <span className="border border-[#172b3a]/15 px-4 py-2">
              Understand · Plan · Write
            </span>
          </div>
        </section>

        <section className="mb-16 grid gap-8 border-y border-[#172b3a]/15 py-9 md:grid-cols-3">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a58]">
              01 · Understand
            </p>
            <h2 className="mb-2 font-serif text-2xl">
              Read the question carefully
            </h2>
            <p className="text-sm leading-7 text-[#687780]">
              Identify what the question expects you to explain, analyse,
              evaluate or discuss.
            </p>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a58]">
              02 · Plan
            </p>
            <h2 className="mb-2 font-serif text-2xl">
              Organise your thinking
            </h2>
            <p className="text-sm leading-7 text-[#687780]">
              Develop a central argument, organise your research and create
              a logical structure.
            </p>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a58]">
              03 · Write
            </p>
            <h2 className="mb-2 font-serif text-2xl">
              Build your argument
            </h2>
            <p className="text-sm leading-7 text-[#687780]">
              Present legal principles, supporting authorities, analysis and
              conclusions in a connected way.
            </p>
          </div>
        </section>

        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_270px]">
          <article className="max-w-3xl space-y-16">
            <section id="understanding" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a58]">
                Section 01
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Understanding legal essays
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                A legal essay is an organised piece of academic writing that
                examines a legal question, principle, institution or issue.
                It requires more than describing what the law says. A strong
                essay explains the law, examines its application and develops
                a reasoned position.
              </p>

              <p className="mb-5 leading-8 text-[#53636d]">
                For example, an essay about freedom of speech should not
                simply list constitutional provisions. It should examine the
                scope of the right, the restrictions placed upon it, the
                reasoning behind those restrictions and whether the existing
                legal framework is justified.
              </p>

              <div className="border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="mb-2 font-semibold">The central distinction</p>
                <p className="leading-7 text-[#53636d]">
                  Descriptive writing tells the reader what the law says.
                  Analytical writing examines what the law means, how it
                  operates and whether it is effective or justified.
                </p>
              </div>
            </section>

            <section id="questions" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 02
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Understanding the essay question
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                Before researching or writing, understand exactly what the
                question asks. A common beginner mistake is to recognise a
                familiar legal topic and immediately start writing everything
                known about it.
              </p>

              <p className="mb-5 leading-8 text-[#53636d]">
                Instead, identify the instruction word, the subject of the
                question and any limits placed on the discussion.
              </p>

              <div className="overflow-hidden border border-[#172b3a]/15">
                <div className="grid grid-cols-[110px_1fr] border-b border-[#172b3a]/10 bg-[#eee9dd] px-5 py-3 text-sm font-semibold">
                  <span>Instruction</span>
                  <span>What it expects</span>
                </div>

                {[
                  ["Explain", "Make an idea or legal principle clear."],
                  ["Discuss", "Examine different aspects or viewpoints."],
                  ["Analyse", "Break down an issue and examine its components."],
                  ["Evaluate", "Assess strengths, weaknesses and effectiveness."],
                  ["Critically examine", "Investigate the issue and form a reasoned assessment."],
                  ["Compare", "Identify similarities and differences."],
                ].map(([word, meaning]) => (
                  <div
                    key={word}
                    className="grid grid-cols-[110px_1fr] gap-3 border-b border-[#172b3a]/10 px-5 py-4 text-sm last:border-0"
                  >
                    <span className="font-semibold">{word}</span>
                    <span className="leading-6 text-[#687780]">
                      {meaning}
                    </span>
                  </div>
                ))}
              </div>

              <h3 className="mb-3 mt-8 font-serif text-xl">
                Example: Breaking down a question
              </h3>

              <div className="bg-[#eee9dd] p-6">
                <p className="mb-4 font-serif text-lg leading-8">
                  &quot;Critically examine the role of judicial review in
                  protecting fundamental rights in India.&quot;
                </p>

                <ul className="space-y-3 text-sm leading-7 text-[#53636d]">
                  <li>
                    <strong className="text-[#172b3a]">Instruction:</strong>{" "}
                    Critically examine. You must assess, not merely describe.
                  </li>
                  <li>
                    <strong className="text-[#172b3a]">Subject:</strong>{" "}
                    Judicial review and its relationship with fundamental
                    rights.
                  </li>
                  <li>
                    <strong className="text-[#172b3a]">Jurisdiction:</strong>{" "}
                    India.
                  </li>
                  <li>
                    <strong className="text-[#172b3a]">Expected discussion:</strong>{" "}
                    Constitutional foundations, judicial decisions,
                    effectiveness, limitations and a reasoned conclusion.
                  </li>
                </ul>
              </div>
            </section>

            <section id="research" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 03
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Researching for an essay
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                Legal essays need reliable support. Your research should help
                you understand the issue, identify relevant legal authorities
                and discover different academic positions.
              </p>

              <h3 className="mb-4 font-serif text-xl">
                Start with these source categories
              </h3>

              <div className="space-y-4">
                {[
                  {
                    title: "Constitutional and statutory materials",
                    description:
                      "Constitutions, legislation, rules and regulations relevant to the question.",
                  },
                  {
                    title: "Judicial decisions",
                    description:
                      "Court judgments that interpret legal provisions or establish relevant principles.",
                  },
                  {
                    title: "Academic literature",
                    description:
                      "Books, journal articles and scholarly commentary that explain or critically examine the issue.",
                  },
                  {
                    title: "Official reports",
                    description:
                      "Government publications, law commission reports and institutional materials where relevant.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="border-b border-[#172b3a]/15 pb-4"
                  >
                    <h3 className="mb-2 font-semibold">{item.title}</h3>
                    <p className="text-sm leading-7 text-[#687780]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="mb-2 font-semibold">Research with a purpose</p>
                <p className="leading-7 text-[#53636d]">
                  Do not collect sources simply to increase the number of
                  references. Every source should help answer the question,
                  support an argument or provide a useful counterargument.
                </p>
              </div>
            </section>

            <section id="planning" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 04
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Planning your essay
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                Planning prevents an essay from becoming a collection of
                disconnected paragraphs. Before drafting, decide what your
                central argument will be and how each section will contribute
                to answering the question.
              </p>

              <h3 className="mb-4 font-serif text-xl">
                A practical planning sequence
              </h3>

              <ol className="space-y-5">
                {[
                  [
                    "Understand the question",
                    "Identify its instruction, subject, scope and jurisdiction.",
                  ],
                  [
                    "Define your central position",
                    "Decide what your essay will argue or demonstrate.",
                  ],
                  [
                    "Gather relevant research",
                    "Collect legal authorities and academic materials that directly support the discussion.",
                  ],
                  [
                    "Group related ideas",
                    "Arrange your findings into meaningful themes or arguments.",
                  ],
                  [
                    "Create an outline",
                    "Decide the order of your introduction, main sections and conclusion.",
                  ],
                ].map(([heading, description], index) => (
                  <li key={heading} className="flex gap-4">
                    <span className="font-serif text-2xl text-[#b69a65]">
                      0{index + 1}
                    </span>
                    <div>
                      <h4 className="mb-1 font-semibold">{heading}</h4>
                      <p className="text-sm leading-7 text-[#687780]">
                        {description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8 border border-[#172b3a]/15 p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                  Illustrative essay outline
                </p>
                <h3 className="mb-4 font-serif text-xl">
                  Judicial review and fundamental rights in India
                </h3>

                <ol className="list-decimal space-y-3 pl-5 text-sm leading-7 text-[#53636d]">
                  <li>Introduction and central argument</li>
                  <li>Constitutional basis of judicial review</li>
                  <li>Judicial review as a mechanism for rights protection</li>
                  <li>Important judicial interpretations</li>
                  <li>Limitations and institutional concerns</li>
                  <li>Critical assessment</li>
                  <li>Conclusion</li>
                </ol>
              </div>
            </section>

            <section id="introduction" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 05
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Writing the introduction
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                The introduction establishes the subject of your essay and
                prepares the reader for the argument that follows. It should
                be focused rather than unnecessarily broad.
              </p>

              <h3 className="mb-3 font-serif text-xl">
                An effective introduction usually includes
              </h3>

              <ul className="list-disc space-y-3 pl-5 leading-7 text-[#53636d]">
                <li>A brief introduction to the legal issue.</li>
                <li>The context necessary to understand the discussion.</li>
                <li>The scope and boundaries of the essay.</li>
                <li>Your central argument or position.</li>
                <li>A brief indication of how the discussion is organised, where useful.</li>
              </ul>

              <div className="mt-7 bg-[#eee9dd] p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                  Illustrative opening
                </p>
                <p className="leading-8 text-[#53636d]">
                  Judicial review plays an important role in the Indian
                  constitutional framework by allowing courts to examine the
                  constitutional validity of legislative and executive
                  actions. Its relationship with fundamental rights is
                  particularly significant because it provides a mechanism
                  through which constitutional guarantees may be protected.
                  However, the effectiveness of judicial review also raises
                  questions about institutional limits, judicial
                  interpretation and the balance between different branches
                  of government.
                </p>
                <p className="mt-4 text-xs leading-6 text-[#687780]">
                  This is an illustrative opening, not a fully referenced
                  introduction.
                </p>
              </div>
            </section>

            <section id="body" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 06
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Developing the main body
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                The main body contains the substance of your essay. Each
                section should develop a particular part of your argument,
                with paragraphs arranged in a logical sequence.
              </p>

              <h3 className="mb-3 font-serif text-xl">
                Building an effective paragraph
              </h3>

              <p className="mb-5 leading-8 text-[#53636d]">
                One useful learning framework is PEEL. It can help beginners
                organise paragraphs, although it is not a compulsory format
                for every legal essay.
              </p>

              <div className="space-y-3">
                {[
                  ["P", "Point", "State the main idea of the paragraph."],
                  ["E", "Evidence", "Support the point with relevant legal or academic material."],
                  ["E", "Explanation", "Explain how the evidence supports your point."],
                  ["L", "Link", "Connect the discussion to the essay question or wider argument."],
                ].map(([letter, heading, description]) => (
                  <div
                    key={letter}
                    className="flex gap-4 border-b border-[#172b3a]/15 pb-4"
                  >
                    <span className="font-serif text-3xl text-[#b69a65]">
                      {letter}
                    </span>
                    <div>
                      <h4 className="mb-1 font-semibold">{heading}</h4>
                      <p className="text-sm leading-7 text-[#687780]">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="mb-2 font-semibold">
                  Remember the purpose of each paragraph
                </p>
                <p className="leading-7 text-[#53636d]">
                  A paragraph should contribute something to your answer.
                  If it does not support, develop, qualify or challenge your
                  central argument, reconsider whether it belongs in the
                  essay.
                </p>
              </div>
            </section>

            <section id="arguments" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 07
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Building strong legal arguments
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                A legal argument is a reasoned position supported by relevant
                legal principles, authorities and analysis. It is not simply
                a personal opinion or a collection of quotations.
              </p>

              <h3 className="mb-4 font-serif text-xl">
                Four elements of a strong argument
              </h3>

              <div className="space-y-4">
                {[
                  ["A clear claim", "State the position you want to establish."],
                  ["Relevant legal support", "Use applicable provisions, judgments or scholarly sources."],
                  ["Reasoned analysis", "Explain why the supporting material matters."],
                  ["Critical engagement", "Consider limitations, alternative interpretations or opposing arguments."],
                ].map(([heading, description], index) => (
                  <div key={heading} className="flex gap-4">
                    <span className="text-sm font-semibold text-[#b69a65]">
                      0{index + 1}
                    </span>
                    <div>
                      <h4 className="mb-1 font-semibold">{heading}</h4>
                      <p className="text-sm leading-7 text-[#687780]">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid gap-5 md:grid-cols-2">
                <div className="border border-[#172b3a]/15 p-5">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#687780]">
                    Weak approach
                  </p>
                  <p className="leading-7 text-[#53636d]">
                    Judicial review is important because it protects
                    fundamental rights. Courts have the power to examine
                    government actions.
                  </p>
                  <p className="mt-4 text-sm text-[#687780]">
                    The statement is largely descriptive and does not
                    establish a developed argument.
                  </p>
                </div>

                <div className="border border-[#b69a65] bg-[#eee9dd] p-5">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                    Stronger approach
                  </p>
                  <p className="leading-7 text-[#53636d]">
                    Judicial review can strengthen the protection of
                    fundamental rights by providing a constitutional check
                    on state action. However, its effectiveness depends on
                    the accessibility of judicial remedies and the manner
                    in which courts interpret constitutional guarantees.
                  </p>
                  <p className="mt-4 text-sm text-[#687780]">
                    The argument introduces a position and recognises a
                    limitation that can be examined.
                  </p>
                </div>
              </div>
            </section>

            <section id="conclusion" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 08
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Writing the conclusion
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                The conclusion brings the discussion together and gives a
                direct answer to the essay question. It should reflect the
                reasoning developed in the main body rather than introduce
                an entirely new argument.
              </p>

              <h3 className="mb-3 font-serif text-xl">
                A useful conclusion should
              </h3>

              <ul className="list-disc space-y-3 pl-5 leading-7 text-[#53636d]">
                <li>Return to the central question.</li>
                <li>Summarise the most important findings.</li>
                <li>Show how the discussion supports your position.</li>
                <li>Provide a clear and reasoned final assessment.</li>
              </ul>

              <p className="mt-6 leading-8 text-[#53636d]">
                Avoid simply repeating the introduction. Your conclusion
                should demonstrate what the analysis has established.
              </p>
            </section>

            <section id="mistakes" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 09
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Common mistakes in legal essays
              </h2>

              <div className="space-y-4">
                {[
                  [
                    "Writing without analysing the question",
                    "A familiar topic is not necessarily the answer to the question.",
                  ],
                  [
                    "Describing instead of analysing",
                    "Explaining legal provisions is useful, but the essay must also examine their significance.",
                  ],
                  [
                    "Using unsupported opinions",
                    "Arguments should be supported by relevant legal or academic material.",
                  ],
                  [
                    "Including irrelevant information",
                    "More content does not automatically make an essay stronger.",
                  ],
                  [
                    "Ignoring opposing arguments",
                    "A convincing analysis should engage with relevant alternative positions.",
                  ],
                  [
                    "Leaving references until the end",
                    "Record source details while researching to reduce citation errors.",
                  ],
                  [
                    "Introducing new arguments in the conclusion",
                    "The conclusion should draw together the analysis already developed.",
                  ],
                ].map(([heading, description]) => (
                  <div
                    key={heading}
                    className="border-b border-[#172b3a]/15 pb-4"
                  >
                    <h3 className="mb-2 font-semibold">{heading}</h3>
                    <p className="text-sm leading-7 text-[#687780]">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="exercise" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 10
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Practical exercise
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                Apply what you have learned to the following essay question.
              </p>

              <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                  Essay question
                </p>

                <h3 className="mb-5 font-serif text-2xl leading-9">
                  &quot;Discuss whether the right to freedom of speech should
                  be subject to reasonable restrictions.&quot;
                </h3>

                <p className="mb-4 text-sm font-semibold">
                  Your task:
                </p>

                <ol className="list-decimal space-y-3 pl-5 text-sm leading-7 text-[#53636d]">
                  <li>Identify the instruction word.</li>
                  <li>Identify the central legal issue.</li>
                  <li>List two relevant areas of law or legal materials you would research.</li>
                  <li>Write one possible argument supporting reasonable restrictions.</li>
                  <li>Write one possible argument questioning excessive restrictions.</li>
                  <li>Prepare a short outline for your essay.</li>
                </ol>

                <details className="mt-7 border-t border-[#172b3a]/15 pt-5">
                  <summary className="cursor-pointer font-semibold text-[#a58a65]">
                    View a suggested approach
                  </summary>

                  <div className="mt-5 space-y-4 text-sm leading-7 text-[#53636d]">
                    <p>
                      <strong className="text-[#172b3a]">Instruction:</strong>{" "}
                      Discuss. Examine the issue from relevant perspectives
                      rather than presenting only one side.
                    </p>
                    <p>
                      <strong className="text-[#172b3a]">Central issue:</strong>{" "}
                      The relationship between freedom of speech and the
                      justification and limits of restrictions on that right.
                    </p>
                    <p>
                      <strong className="text-[#172b3a]">Supporting direction:</strong>{" "}
                      Consider the need to protect public order, individual
                      rights and other constitutionally recognised interests.
                    </p>
                    <p>
                      <strong className="text-[#172b3a]">Critical direction:</strong>{" "}
                      Consider the possibility that excessive restrictions
                      may undermine democratic debate and individual liberty.
                    </p>
                    <p>
                      <strong className="text-[#172b3a]">Important:</strong>{" "}
                      This is a suggested starting point, not a complete
                      legal answer. A developed essay would require verified
                      constitutional provisions, judgments and academic sources.
                    </p>
                  </div>
                </details>
              </div>
            </section>

            <section id="check" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 11
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Test your understanding
              </h2>

              <p className="mb-7 leading-8 text-[#53636d]">
                Check whether you understand the basic principles of legal
                essay writing. Select each question to reveal its answer.
              </p>

              <div className="space-y-4">
                {[
                  {
                    question:
                      "1. What is the main purpose of analysing an essay question?",
                    answer:
                      "To identify exactly what the question requires, including its instruction, subject and scope.",
                  },
                  {
                    question:
                      "2. Which approach is stronger in academic legal writing?",
                    answer:
                      "A reasoned argument supported by relevant legal authorities and analysis, rather than unsupported personal opinion.",
                  },
                  {
                    question:
                      "3. What is the role of the conclusion?",
                    answer:
                      "To bring together the main findings and provide a direct, reasoned answer to the essay question.",
                  },
                  {
                    question:
                      "4. Is PEEL a compulsory structure for every legal paragraph?",
                    answer:
                      "No. PEEL is a useful learning framework, but paragraphs should be structured according to the purpose and complexity of the argument.",
                  },
                ].map((item) => (
                  <details
                    key={item.question}
                    className="border-b border-[#172b3a]/15 pb-4"
                  >
                    <summary className="cursor-pointer py-2 font-semibold leading-7">
                      {item.question}
                    </summary>
                    <p className="mt-3 pl-4 text-sm leading-7 text-[#687780]">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <section className="border-t border-[#172b3a]/15 pt-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Key takeaways
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Before you start writing
              </h2>

              <ul className="space-y-3 text-[#53636d]">
                <li>Understand the question before researching.</li>
                <li>Develop a central argument rather than collecting unrelated facts.</li>
                <li>Use reliable legal and academic sources.</li>
                <li>Organise your essay into a logical structure.</li>
                <li>Support every major argument with relevant reasoning and evidence.</li>
                <li>Review your work for relevance, clarity and consistency.</li>
              </ul>
            </section>

            <div className="border-y border-[#172b3a]/15 py-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Continue learning
              </p>
              <h2 className="mb-3 font-serif text-2xl">
                Ready to explore another writing format?
              </h2>
              <p className="mb-6 leading-7 text-[#687780]">
                Once you understand essay writing, you can move on to
                research papers, case comments and literature reviews.
              </p>
              <Link
                href="/academic-writing"
                className="inline-flex items-center border border-[#172b3a] px-5 py-3 text-sm transition hover:bg-[#172b3a] hover:text-[#fbf9f4]"
              >
                Back to Academic Legal Writing →
              </Link>
            </div>

            <p className="text-xs leading-6 text-[#89949a]">
              Editorial note: This is an introductory educational resource.
              Legal authorities, jurisdiction-specific requirements,
              institutional guidelines and academic references must be
              verified and added during the editorial review process before
              publication as a reviewed resource.
            </p>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-8 border-l border-[#172b3a]/15 pl-6">
              <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                On this page
              </p>

              <nav className="space-y-3">
                {sections.map((section, index) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block text-sm leading-6 text-[#687780] transition hover:text-[#a58a65]"
                  >
                    <span className="mr-2 text-xs text-[#b69a65]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.title}
                  </a>
                ))}
              </nav>

              <div className="mt-10 border-t border-[#172b3a]/15 pt-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                  Learning path
                </p>
                <p className="text-sm leading-6 text-[#687780]">
                  Academic Legal Writing
                </p>
                <p className="mt-2 text-sm font-semibold">
                  Legal Essays
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <footer className="mt-20 border-t border-[#172b3a]/15 bg-[#172b3a] px-6 py-10 text-center text-sm text-[#d0d7d9]">
        <p className="font-serif text-xl text-[#fbf9f4]">
          JurisGuide<span className="text-[#b69a65]">.</span>
        </p>
        <p className="mt-3">
          A learning resource for legal writing and research.
        </p>
      </footer>
    </main>
  );
}
