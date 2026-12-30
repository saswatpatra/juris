
import Link from "next/link";

export const metadata = {
  title: "Structuring Your Legal Academic Work | JurisGuide",
  description:
    "Learn how to organise a legal essay or research paper, develop coherent paragraphs, build arguments and write effective introductions and conclusions.",
};

const contents = [
  { id: "why-structure", title: "Why structure matters" },
  { id: "overall-structure", title: "The overall structure" },
  { id: "introduction", title: "Writing the introduction" },
  { id: "main-body", title: "Developing the main body" },
  { id: "paragraphs", title: "Building effective paragraphs" },
  { id: "conclusion", title: "Writing the conclusion" },
  { id: "flow", title: "Logical flow and transitions" },
  { id: "mistakes", title: "Common structural mistakes" },
  { id: "exercise", title: "Test your understanding" },
];

export default function StructuringYourWorkPage() {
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
          <span>Structuring Your Work</span>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_270px]">
          <article className="min-w-0">
            <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
              <span>Module 02</span>
              <span>•</span>
              <span>Foundations</span>
              <span>•</span>
              <span>Beginner</span>
            </div>

            <h1 className="max-w-4xl font-serif text-4xl leading-tight md:text-5xl">
              Structuring Your Legal Academic Work
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#53636d]">
              A strong legal paper is not simply a collection of good ideas.
              Those ideas need to be arranged in a logical order, connected
              through clear reasoning and presented in a way that guides the
              reader from the research question to the final conclusion.
            </p>

            <div className="mt-8 border-y border-[#172b3a]/15 py-5">
              <p className="text-sm font-semibold">What you will learn</p>
              <ul className="mt-3 grid gap-2 text-sm leading-6 text-[#53636d] sm:grid-cols-2">
                <li>• Why structure matters in legal writing</li>
                <li>• The usual structure of an academic paper</li>
                <li>• How to write an effective introduction</li>
                <li>• How to organise the main body</li>
                <li>• How to build focused paragraphs</li>
                <li>• How to write a meaningful conclusion</li>
                <li>• How to connect ideas and arguments</li>
                <li>• How to identify structural weaknesses</li>
              </ul>
            </div>

            <section id="why-structure" className="scroll-mt-8 pt-12">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
                01 · The importance of structure
              </p>
              <h2 className="font-serif text-3xl">
                Why does structure matter?
              </h2>
              <p className="mt-5 leading-8 text-[#465963]">
                Imagine reading a legal essay that begins by discussing a
                court judgment, suddenly moves to a constitutional provision,
                introduces an unrelated historical event and ends without
                answering the question. Even if the information is accurate,
                the reader may struggle to understand the argument.
              </p>
              <p className="mt-4 leading-8 text-[#465963]">
                Structure solves this problem. It gives each part of the
                paper a purpose and establishes a clear relationship between
                the ideas being discussed.
              </p>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div className="border-t border-[#b69a65] pt-4">
                  <h3 className="font-serif text-xl">Guides the reader</h3>
                  <p className="mt-2 text-sm leading-7 text-[#53636d]">
                    Helps the reader understand where the discussion is
                    going and how each section contributes to the answer.
                  </p>
                </div>
                <div className="border-t border-[#b69a65] pt-4">
                  <h3 className="font-serif text-xl">Organises arguments</h3>
                  <p className="mt-2 text-sm leading-7 text-[#53636d]">
                    Prevents important points from becoming scattered,
                    repetitive or disconnected.
                  </p>
                </div>
                <div className="border-t border-[#b69a65] pt-4">
                  <h3 className="font-serif text-xl">Strengthens reasoning</h3>
                  <p className="mt-2 text-sm leading-7 text-[#53636d]">
                    Makes it easier to move from legal rules and evidence
                    towards analysis and conclusions.
                  </p>
                </div>
                <div className="border-t border-[#b69a65] pt-4">
                  <h3 className="font-serif text-xl">Improves clarity</h3>
                  <p className="mt-2 text-sm leading-7 text-[#53636d]">
                    Makes complex legal discussions easier to follow without
                    unnecessarily simplifying the subject.
                  </p>
                </div>
              </div>

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#ebe7dc] p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#9b8050]">
                  Remember
                </p>
                <p className="mt-2 font-serif text-xl leading-8">
                  Structure is not decoration. It is the framework that
                  allows your legal reasoning to be understood.
                </p>
              </div>
            </section>

            <section id="overall-structure" className="scroll-mt-8 pt-14">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
                02 · The overall framework
              </p>
              <h2 className="font-serif text-3xl">
                What is the usual structure of a legal academic paper?
              </h2>
              <p className="mt-5 leading-8 text-[#465963]">
                Many legal essays and research papers follow a broad
                introduction, main body and conclusion structure. Longer
                research projects may also contain an abstract, literature
                review, methodology, separate chapters and other sections.
              </p>
              <p className="mt-4 leading-8 text-[#465963]">
                The exact arrangement depends on the type of document, the
                research question and the requirements of the university,
                journal or institution. The following is a general framework,
                not a compulsory format for every legal assignment.
              </p>

              <div className="mt-8 space-y-3">
                <div className="border border-[#b69a65]/60 bg-[#ebe7dc] p-5">
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-2xl text-[#9b8050]">01</span>
                    <div>
                      <h3 className="font-serif text-xl">Introduction</h3>
                      <p className="mt-1 text-sm leading-6 text-[#53636d]">
                        Introduces the topic, research question, scope and
                        central argument or approach.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-2xl text-[#9b8050]">02</span>
                    <div>
                      <h3 className="font-serif text-xl">Main body</h3>
                      <p className="mt-1 text-sm leading-6 text-[#53636d]">
                        Develops the discussion through organised sections,
                        legal authorities, evidence and critical analysis.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-2xl text-[#9b8050]">03</span>
                    <div>
                      <h3 className="font-serif text-xl">Conclusion</h3>
                      <p className="mt-1 text-sm leading-6 text-[#53636d]">
                        Brings the discussion together and answers the
                        research question based on the analysis.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-2xl text-[#9b8050]">04</span>
                    <div>
                      <h3 className="font-serif text-xl">References and supporting material</h3>
                      <p className="mt-1 text-sm leading-6 text-[#53636d]">
                        Provides the sources and other required material,
                        organised according to the applicable citation rules.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#64727a]">
                Some assignments require a separate bibliography, footnotes,
                table of cases, table of legislation or appendices. Check
                the relevant instructions rather than assuming every paper
                uses the same arrangement.
              </p>
            </section>

            <section id="introduction" className="scroll-mt-8 pt-14">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
                03 · Starting your paper
              </p>
              <h2 className="font-serif text-3xl">
                How do you write an effective introduction?
              </h2>
              <p className="mt-5 leading-8 text-[#465963]">
                The introduction is the reader&apos;s first guide to your
                paper. It should establish what the paper is about, identify
                the issue being examined and explain the direction of the
                discussion.
              </p>
              <p className="mt-4 leading-8 text-[#465963]">
                A useful introduction generally addresses several questions:
              </p>

              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "What is the subject?",
                    description:
                      "Introduce the legal topic and provide enough context for the reader to understand it.",
                  },
                  {
                    title: "What is the problem or question?",
                    description:
                      "Identify the specific legal issue, debate or research question that the paper will address.",
                  },
                  {
                    title: "What is the scope?",
                    description:
                      "Clarify the boundaries of the discussion, such as the jurisdiction, period or particular legal issues being examined.",
                  },
                  {
                    title: "What is your central argument or approach?",
                    description:
                      "Where appropriate, state the position or approach that will guide the paper.",
                  },
                  {
                    title: "How is the paper organised?",
                    description:
                      "Briefly indicate how the discussion will progress, particularly in longer or more complex papers.",
                  },
                ].map((item, index) => (
                  <div key={item.title} className="flex gap-4 border-b border-[#172b3a]/10 pb-4">
                    <span className="pt-1 text-sm text-[#9b8050]">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg">{item.title}</h3>
                      <p className="mt-2 leading-7 text-[#53636d]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                  Illustrative example
                </p>
                <h3 className="mt-3 font-serif text-xl">
                  Topic: The right to privacy in India
                </h3>
                <p className="mt-3 leading-8 text-[#53636d]">
                  The recognition of privacy as a fundamental right has
                  significantly influenced constitutional discussions in
                  India. The relationship between individual privacy and
                  the interests of the State continues to raise important
                  questions about the limits of governmental power. This
                  paper examines the constitutional basis of the right to
                  privacy, considers its judicial development and evaluates
                  the challenges involved in balancing privacy with
                  competing public interests.
                </p>
                <p className="mt-4 text-sm leading-6 text-[#64727a]">
                  This is a simplified teaching example, not a complete
                  introduction or a substitute for a properly researched
                  legal argument.
                </p>
              </div>

              <div className="mt-7 border-l-2 border-[#b69a65] pl-5">
                <p className="font-semibold">Avoid this common approach</p>
                <p className="mt-2 leading-7 text-[#53636d]">
                  Do not begin with several pages of general background
                  before revealing what your paper actually examines.
                  Context is useful only when it helps establish the issue.
                </p>
              </div>
            </section>

            <section id="main-body" className="scroll-mt-8 pt-14">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
                04 · Developing the discussion
              </p>
              <h2 className="font-serif text-3xl">
                How should you organise the main body?
              </h2>
              <p className="mt-5 leading-8 text-[#465963]">
                The main body is where you develop your argument. It usually
                contains multiple paragraphs and may be divided into
                sections or subsections using meaningful headings.
              </p>
              <p className="mt-4 leading-8 text-[#465963]">
                Each section should address a particular aspect of the
                research question. Together, the sections should build
                towards a complete answer rather than operate as unrelated
                discussions.
              </p>

              <h3 className="mt-7 font-serif text-2xl">
                Example of organising a discussion
              </h3>
              <p className="mt-3 leading-7 text-[#53636d]">
                Suppose you are writing about the right to privacy in India.
                Instead of discussing every judgment and legal provision
                in random order, you could organise the discussion around
                the following themes:
              </p>

              <div className="mt-6 space-y-3">
                {[
                  ["01", "Constitutional foundation", "Examine the constitutional principles and legal basis of the right."],
                  ["02", "Judicial development", "Discuss important judicial decisions and how the interpretation developed."],
                  ["03", "Limitations and competing interests", "Examine circumstances in which privacy may be restricted and the legal standards involved."],
                  ["04", "Critical evaluation", "Assess the reasoning, implications and unresolved concerns arising from the legal position."],
                ].map(([number, title, description]) => (
                  <div key={number} className="flex gap-4 border-b border-[#172b3a]/10 pb-4">
                    <span className="text-sm text-[#9b8050]">{number}</span>
                    <div>
                      <h3 className="font-serif text-lg">{title}</h3>
                      <p className="mt-2 leading-7 text-[#53636d]">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-5 leading-7 text-[#53636d]">
                This is one possible arrangement. A different research
                question may require a different order. The structure should
                follow the logic of the argument, not a fixed formula.
              </p>

              <div className="mt-7 bg-[#ebe7dc] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                  A practical rule
                </p>
                <p className="mt-2 font-serif text-xl leading-8">
                  Every section should have a reason to exist. If removing
                  a section does not affect the argument, consider whether
                  that section is necessary.
                </p>
              </div>
            </section>

            <section id="paragraphs" className="scroll-mt-8 pt-14">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
                05 · Working at paragraph level
              </p>
              <h2 className="font-serif text-3xl">
                How do you build an effective paragraph?
              </h2>
              <p className="mt-5 leading-8 text-[#465963]">
                A well-structured paper depends on well-structured
                paragraphs. Each paragraph should normally develop one
                main point and connect it to the larger discussion.
              </p>
              <p className="mt-4 leading-8 text-[#465963]">
                A useful learning framework is PEEL. It can help beginners
                organise their paragraphs, although it is not a compulsory
                legal writing rule and should not be followed mechanically.
              </p>

              <div className="mt-7 space-y-3">
                {[
                  {
                    letter: "P",
                    title: "Point",
                    description:
                      "Introduce the main idea or argument that the paragraph will develop.",
                    example:
                      "The constitutional recognition of privacy strengthened the protection of individual autonomy.",
                  },
                  {
                    letter: "E",
                    title: "Evidence",
                    description:
                      "Support the point with relevant legal authority, evidence or academic sources.",
                    example:
                      "Refer to the relevant constitutional provisions and judicial decisions that establish the legal position.",
                  },
                  {
                    letter: "E",
                    title: "Explanation",
                    description:
                      "Explain what the evidence demonstrates and why it matters to your discussion.",
                    example:
                      "Explain how the judicial reasoning connects privacy with individual liberty and dignity.",
                  },
                  {
                    letter: "L",
                    title: "Link",
                    description:
                      "Connect the paragraph to your central argument or prepare the reader for the next point.",
                    example:
                      "This understanding provides the basis for examining how privacy may be balanced against competing interests.",
                  },
                ].map((item) => (
                  <div key={item.letter} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center bg-[#ebe7dc] font-serif text-xl text-[#9b8050]">
                        {item.letter}
                      </span>
                      <h3 className="font-serif text-xl">{item.title}</h3>
                    </div>
                    <p className="mt-3 leading-7 text-[#53636d]">
                      {item.description}
                    </p>
                    <p className="mt-3 border-l-2 border-[#b69a65] pl-4 text-sm leading-7 text-[#64727a]">
                      {item.example}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#ebe7dc] p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#9b8050]">
                  Important distinction
                </p>
                <p className="mt-2 leading-7 text-[#465963]">
                  PEEL is a guide, not a rigid checklist. Some legal
                  paragraphs need more explanation, some need detailed
                  analysis, and others may combine several stages naturally.
                  The objective is coherent reasoning, not forcing every
                  paragraph into four identical sentences.
                </p>
              </div>
            </section>

            <section id="conclusion" className="scroll-mt-8 pt-14">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
                06 · Bringing the discussion together
              </p>
              <h2 className="font-serif text-3xl">
                How do you write a strong conclusion?
              </h2>
              <p className="mt-5 leading-8 text-[#465963]">
                The conclusion is where you bring the argument together.
                It should answer the question raised in the introduction
                and reflect the reasoning developed throughout the paper.
              </p>

              <div className="mt-6 space-y-4">
                <div className="border-t border-[#b69a65] pt-4">
                  <h3 className="font-serif text-xl">Return to the research question</h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    Make sure the conclusion directly addresses the question
                    or issue that the paper set out to examine.
                  </p>
                </div>
                <div className="border-t border-[#b69a65] pt-4">
                  <h3 className="font-serif text-xl">Bring together the main findings</h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    Summarise the important points of the analysis without
                    repeating entire sections.
                  </p>
                </div>
                <div className="border-t border-[#b69a65] pt-4">
                  <h3 className="font-serif text-xl">State the final position</h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    Explain what the discussion establishes and what
                    conclusion can reasonably be drawn from the evidence.
                  </p>
                </div>
                <div className="border-t border-[#b69a65] pt-4">
                  <h3 className="font-serif text-xl">Avoid introducing major new arguments</h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    A conclusion is generally not the place to introduce
                    an entirely new issue that has not been examined in
                    the main body.
                  </p>
                </div>
              </div>

              <div className="mt-7 grid gap-5 md:grid-cols-2">
                <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    Weak conclusion
                  </p>
                  <p className="mt-3 leading-7 text-[#53636d]">
                    &quot;In conclusion, privacy is important and should be
                    protected. There are many issues that need to be
                    considered in the future.&quot;
                  </p>
                  <p className="mt-3 text-sm text-[#64727a]">
                    It is too general and does not communicate what the
                    discussion actually established.
                  </p>
                </div>
                <div className="border border-[#b69a65]/60 bg-[#ebe7dc] p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    More effective conclusion
                  </p>
                  <p className="mt-3 leading-7 text-[#53636d]">
                    &quot;The constitutional recognition of privacy provides
                    an important safeguard for individual autonomy.
                    However, its practical protection depends on how
                    restrictions are justified and reviewed. A meaningful
                    balance therefore requires both recognition of
                    individual rights and careful scrutiny of State
                    action.&quot;
                  </p>
                  <p className="mt-3 text-sm text-[#64727a]">
                    This draws together a position and reflects the issues
                    examined in the discussion.
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#64727a]">
                These examples are illustrative teaching material. The
                appropriate conclusion in an actual paper must follow
                from its research and analysis.
              </p>
            </section>

            <section id="flow" className="scroll-mt-8 pt-14">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
                07 · Connecting your ideas
              </p>
              <h2 className="font-serif text-3xl">
                How do you maintain logical flow?
              </h2>
              <p className="mt-5 leading-8 text-[#465963]">
                A paper can have an introduction, main body and conclusion
                and still feel disconnected. This often happens when
                paragraphs do not relate clearly to one another or when
                the discussion jumps between ideas without explanation.
              </p>
              <p className="mt-4 leading-8 text-[#465963]">
                Logical flow means that each point follows naturally from
                the previous discussion and contributes to the overall
                argument.
              </p>

              <h3 className="mt-7 font-serif text-2xl">
                Useful transition expressions
              </h3>
              <div className="mt-5 overflow-hidden border border-[#172b3a]/10">
                {[
                  ["Adding an idea", "Furthermore · In addition · Similarly"],
                  ["Showing contrast", "However · Conversely · On the other hand"],
                  ["Explaining a result", "Therefore · Consequently · As a result"],
                  ["Giving an example", "For instance · For example · To illustrate"],
                  ["Qualifying a point", "Nevertheless · Although · To some extent"],
                  ["Drawing a conclusion", "Accordingly · In light of this · Taken together"],
                ].map(([purpose, expressions]) => (
                  <div key={purpose} className="grid gap-2 border-b border-[#172b3a]/10 bg-[#fbf9f4] p-4 last:border-b-0 sm:grid-cols-[180px_1fr]">
                    <p className="font-semibold text-sm">{purpose}</p>
                    <p className="text-sm leading-6 text-[#53636d]">
                      {expressions}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 leading-7 text-[#53636d]">
                Transition expressions should reflect the actual
                relationship between ideas. For example, using
                &quot;therefore&quot; without establishing a logical result
                creates a misleading connection.
              </p>

              <div className="mt-7 border-l-2 border-[#b69a65] pl-5">
                <p className="font-semibold">Read your work as a reader</p>
                <p className="mt-2 leading-7 text-[#53636d]">
                  After finishing a section, ask yourself: Does the next
                  paragraph follow naturally? Have I explained why this
                  point matters? Can the reader see how it supports my
                  overall argument?
                </p>
              </div>
            </section>

            <section id="mistakes" className="scroll-mt-8 pt-14">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
                08 · What to avoid
              </p>
              <h2 className="font-serif text-3xl">
                Common structural mistakes.
              </h2>

              <div className="mt-7 space-y-5">
                {[
                  [
                    "Writing without an outline",
                    "Starting immediately without identifying the main sections can lead to repetition and an unfocused discussion.",
                  ],
                  [
                    "Putting too many ideas in one paragraph",
                    "A paragraph that moves between several unrelated arguments becomes difficult to follow.",
                  ],
                  [
                    "Using headings without a clear purpose",
                    "Headings should organise the discussion. They should not simply divide the paper into arbitrary sections.",
                  ],
                  [
                    "Repeating the introduction in the conclusion",
                    "The conclusion should reflect the findings of the discussion, not merely restate the opening paragraph.",
                  ],
                  [
                    "Including irrelevant background",
                    "Background information should help explain the legal issue. Material that does not contribute to the research question should be reconsidered.",
                  ],
                  [
                    "Treating a writing formula as compulsory",
                    "Frameworks such as PEEL can help organise ideas, but they should not replace independent reasoning or the specific requirements of an assignment.",
                  ],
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
                09 · Apply what you learned
              </p>
              <h2 className="font-serif text-3xl">
                Test your understanding.
              </h2>
              <p className="mt-5 leading-7 text-[#53636d]">
                You are preparing a legal essay on the constitutional
                protection of privacy in India. Which of the following
                approaches would provide the strongest overall structure?
              </p>

              <div className="mt-5 space-y-3">
                <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-5">
                  <p className="font-semibold text-sm">Option A</p>
                  <p className="mt-2 text-sm leading-7 text-[#53636d]">
                    Begin with a conclusion, discuss unrelated judgments,
                    introduce the research question at the end and finish
                    with general background.
                  </p>
                </div>
                <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-5">
                  <p className="font-semibold text-sm">Option B</p>
                  <p className="mt-2 text-sm leading-7 text-[#53636d]">
                    Introduce the issue and scope, develop the constitutional
                    and judicial framework, critically examine the relevant
                    issues and conclude by answering the research question.
                  </p>
                </div>
                <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-5">
                  <p className="font-semibold text-sm">Option C</p>
                  <p className="mt-2 text-sm leading-7 text-[#53636d]">
                    Include every judgment you can find in chronological
                    order, without organising them around a central question.
                  </p>
                </div>
              </div>

              <details className="mt-5 border border-[#b69a65]/60 bg-[#ebe7dc] p-5">
                <summary className="cursor-pointer font-semibold">
                  Reveal the answer and explanation
                </summary>
                <p className="mt-4 font-semibold">Correct answer: Option B.</p>
                <p className="mt-2 leading-7 text-[#53636d]">
                  Option B gives the paper a clear direction. It introduces
                  the issue, develops the legal framework, examines the
                  relevant arguments and reaches a conclusion based on the
                  discussion. The sections work together to answer the
                  research question.
                </p>
                <p className="mt-3 leading-7 text-[#53636d]">
                  Option C may contain useful information, but a chronological
                  list of judgments is not necessarily a coherent argument.
                  The writer must explain the significance of the authorities
                  and connect them to the question.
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
                <li>• A clear structure helps readers follow and understand your argument.</li>
                <li>• The introduction establishes the topic, issue, scope and direction.</li>
                <li>• The main body develops the argument through organised sections and paragraphs.</li>
                <li>• PEEL is a useful paragraph-planning framework, not a compulsory formula.</li>
                <li>• The conclusion answers the research question based on the discussion.</li>
                <li>• Transitions should reflect genuine logical relationships between ideas.</li>
                <li>• Always follow the specific instructions for your assignment or publication.</li>
              </ul>
            </section>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
              <Link
                href="/academic-writing/understanding-legal-writing"
                className="text-sm font-semibold text-[#53636d] hover:text-[#9b8050]"
              >
                ← Previous: Understanding Legal Writing
              </Link>
              <span className="text-sm text-[#64727a]">
                Next: Legal Reasoning and Analysis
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
          <span>Academic Legal Writing · Module 02</span>
          <Link href="/academic-writing" className="hover:underline">
            Back to learning area
          </Link>
        </div>
      </footer>
    </main>
  );
}
