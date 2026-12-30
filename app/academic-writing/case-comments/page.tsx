import Link from "next/link";

export const metadata = {
  title: "Case Comments | JurisGuide",
  description:
    "Learn how to read judicial decisions, identify ratio decidendi and obiter dicta, evaluate judicial reasoning and write effective academic case comments.",
};

const sections = [
  { id: "understanding", title: "Understanding case comments" },
  { id: "judgments", title: "Understanding judicial decisions" },
  { id: "facts", title: "Identifying material facts" },
  { id: "issues", title: "Identifying legal issues" },
  { id: "reasoning", title: "Understanding judicial reasoning" },
  { id: "ratio", title: "Ratio decidendi" },
  { id: "obiter", title: "Obiter dicta" },
  { id: "analysis", title: "Critically analysing a judgment" },
  { id: "structure", title: "Structuring a case comment" },
  { id: "mistakes", title: "Common mistakes" },
  { id: "exercise", title: "Practical exercise" },
  { id: "check", title: "Test your understanding" },
];

export default function CaseCommentsPage() {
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
          <span className="text-[#172b3a]">Case Comments</span>
        </div>

        <section className="mb-16 max-w-4xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#a58a65]">
            Writing Formats · Intermediate
          </p>

          <h1 className="mb-7 font-serif text-5xl leading-tight md:text-6xl">
            Case Comments
          </h1>

          <p className="max-w-3xl text-lg leading-8 text-[#53636d]">
            Learn how to read judicial decisions critically, identify the
            legal principles established by courts, examine judicial
            reasoning and develop a structured academic comment on a case.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 text-sm text-[#53636d]">
            <span className="border border-[#172b3a]/15 px-4 py-2">
              Intermediate level
            </span>
            <span className="border border-[#172b3a]/15 px-4 py-2">
              Read · Interpret · Critique
            </span>
          </div>
        </section>

        <section className="mb-16 grid gap-8 border-y border-[#172b3a]/15 py-9 md:grid-cols-3">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
              01 · Read
            </p>
            <h2 className="mb-2 font-serif text-2xl">
              Understand the judgment
            </h2>
            <p className="text-sm leading-7 text-[#687780]">
              Identify the facts, procedural background, legal issues and
              outcome of the case.
            </p>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
              02 · Interpret
            </p>
            <h2 className="mb-2 font-serif text-2xl">
              Identify legal principles
            </h2>
            <p className="text-sm leading-7 text-[#687780]">
              Understand the court&apos;s reasoning, ratio decidendi and
              relevant obiter dicta.
            </p>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
              03 · Critique
            </p>
            <h2 className="mb-2 font-serif text-2xl">
              Evaluate the decision
            </h2>
            <p className="text-sm leading-7 text-[#687780]">
              Examine the quality, implications and possible limitations of
              the court&apos;s reasoning.
            </p>
          </div>
        </section>

        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_270px]">
          <article className="max-w-3xl space-y-16">
            <section id="understanding" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 01
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Understanding case comments
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                A case comment is an academic examination of a judicial
                decision. It explains the background and legal issues of a
                case, examines the reasoning adopted by the court and
                evaluates the significance of the decision.
              </p>

              <p className="mb-5 leading-8 text-[#53636d]">
                A case comment is not simply a summary of a judgment. Its
                purpose is to demonstrate that the writer understands what
                the court decided, why it decided that way and what the
                decision means for the development or application of law.
              </p>

              <div className="border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="mb-2 font-semibold">The central distinction</p>
                <p className="leading-7 text-[#53636d]">
                  A case summary tells the reader what happened in a case.
                  A case comment examines the decision and develops a
                  reasoned assessment of its legal significance.
                </p>
              </div>

              <h3 className="mb-4 mt-8 font-serif text-xl">
                What does a case comment examine?
              </h3>

              <ul className="list-disc space-y-3 pl-5 leading-7 text-[#53636d]">
                <li>The material facts and procedural history.</li>
                <li>The legal issues considered by the court.</li>
                <li>The arguments and reasoning adopted by the judges.</li>
                <li>The legal principles established or applied.</li>
                <li>The outcome and its legal consequences.</li>
                <li>The strengths, limitations and wider significance of the decision.</li>
              </ul>
            </section>

            <section id="judgments" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 02
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Understanding judicial decisions
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                A judicial judgment is the court&apos;s reasoned decision in
                a legal dispute. It explains the relevant background, legal
                questions, applicable principles, judicial reasoning and
                final outcome.
              </p>

              <p className="mb-5 leading-8 text-[#53636d]">
                Before attempting to analyse a judgment, understand how it
                is organised. The format varies between courts and cases,
                but many decisions contain several recognisable elements.
              </p>

              <div className="space-y-4">
                {[
                  [
                    "Case identification",
                    "The case name, citation, court and date of decision.",
                  ],
                  [
                    "Background and facts",
                    "The events and circumstances that led to the dispute.",
                  ],
                  [
                    "Procedural history",
                    "The earlier proceedings and decisions, where relevant.",
                  ],
                  [
                    "Legal issues",
                    "The questions of law that the court must determine.",
                  ],
                  [
                    "Arguments",
                    "The principal submissions made by the parties.",
                  ],
                  [
                    "Judicial reasoning",
                    "The legal principles and reasoning used to resolve the issues.",
                  ],
                  [
                    "Decision or order",
                    "The formal outcome and relief granted or refused.",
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

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="mb-2 font-semibold">
                  Do not read a judgment as one continuous story
                </p>
                <p className="leading-7 text-[#53636d]">
                  Read with specific questions in mind. Identify the dispute,
                  the legal questions, the reasoning and the final decision.
                  This makes lengthy judgments easier to understand and
                  analyse.
                </p>
              </div>
            </section>

            <section id="facts" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 03
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Identifying material facts
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                Facts are the circumstances relevant to the dispute. A
                judgment may contain a long account of events, but not every
                detail is equally important to the legal decision.
              </p>

              <p className="mb-5 leading-8 text-[#53636d]">
                Material facts are the facts that matter to the legal issues
                and the court&apos;s reasoning. Identifying them helps you
                understand why the dispute arose and why the court reached
                its conclusion.
              </p>

              <h3 className="mb-4 font-serif text-xl">
                Three things to separate
              </h3>

              <div className="space-y-4">
                {[
                  [
                    "Material facts",
                    "Facts that are relevant to the legal issues and outcome.",
                  ],
                  [
                    "Background facts",
                    "Context that helps explain the dispute but may not directly determine the result.",
                  ],
                  [
                    "Procedural facts",
                    "Information about how the matter moved through the legal system.",
                  ],
                ].map(([heading, description]) => (
                  <div
                    key={heading}
                    className="border border-[#172b3a]/15 p-5"
                  >
                    <h3 className="mb-2 font-semibold">{heading}</h3>
                    <p className="text-sm leading-7 text-[#687780]">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <h3 className="mb-3 mt-8 font-serif text-xl">
                A simple example
              </h3>

              <div className="bg-[#eee9dd] p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                  Illustrative dispute
                </p>
                <p className="mb-4 leading-7 text-[#53636d]">
                  A public authority cancels a licence without giving the
                  affected person an opportunity to respond. The person
                  challenges the decision, arguing that the procedure was
                  unfair.
                </p>

                <p className="mb-2 font-semibold">Potential material facts</p>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[#53636d]">
                  <li>The licence was cancelled.</li>
                  <li>No opportunity to respond was provided.</li>
                  <li>The affected person challenged the procedure.</li>
                </ul>

                <p className="mb-2 mt-5 font-semibold">
                  Potentially less relevant details
                </p>
                <p className="text-sm leading-7 text-[#53636d]">
                  Unrelated personal history or background details that do
                  not affect the legal question.
                </p>
              </div>
            </section>

            <section id="issues" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 04
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Identifying legal issues
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                A legal issue is the question of law that the court must
                resolve. It connects the facts of the dispute with the legal
                principles that determine the outcome.
              </p>

              <p className="mb-5 leading-8 text-[#53636d]">
                A judgment may involve several issues. Identify the central
                issue first, then distinguish supporting or secondary
                questions.
              </p>

              <div className="border border-[#172b3a]/15 p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                  Continuing the example
                </p>

                <p className="mb-2 font-semibold">Facts</p>
                <p className="mb-5 text-sm leading-7 text-[#53636d]">
                  A licence was cancelled without an opportunity for the
                  affected person to respond.
                </p>

                <p className="mb-2 font-semibold">Possible legal issue</p>
                <p className="leading-7 text-[#53636d]">
                  Whether the authority&apos;s failure to provide an
                  opportunity to respond violated the applicable principles
                  of procedural fairness.
                </p>
              </div>

              <h3 className="mb-3 mt-8 font-serif text-xl">
                How to identify the issues
              </h3>

              <ol className="list-decimal space-y-3 pl-5 leading-7 text-[#53636d]">
                <li>Identify the dispute between the parties.</li>
                <li>Determine which legal rules are relevant.</li>
                <li>Ask what the court had to decide.</li>
                <li>Separate the main legal question from secondary issues.</li>
                <li>Express each issue as a clear legal question.</li>
              </ol>
            </section>

            <section id="reasoning" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 05
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Understanding judicial reasoning
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                Judicial reasoning explains how the court moves from the
                relevant facts and legal principles to its conclusion. It
                is central to understanding a judgment because it shows
                why the court decided the case in a particular way.
              </p>

              <p className="mb-5 leading-8 text-[#53636d]">
                Do not focus only on the final result. Two courts may reach
                similar outcomes for different legal reasons. A case
                comment should identify the reasoning that actually
                supports the decision.
              </p>

              <h3 className="mb-4 font-serif text-xl">
                A useful way to examine the reasoning
              </h3>

              <div className="space-y-4">
                {[
                  [
                    "Legal rule",
                    "What legal principle or provision did the court apply?",
                  ],
                  [
                    "Interpretation",
                    "How did the court understand the relevant legal rule?",
                  ],
                  [
                    "Application",
                    "How did the court apply that rule to the facts?",
                  ],
                  [
                    "Conclusion",
                    "How did the reasoning lead to the outcome?",
                  ],
                ].map(([heading, description], index) => (
                  <div key={heading} className="flex gap-4">
                    <span className="font-serif text-2xl text-[#b69a65]">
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

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="mb-2 font-semibold">Look beyond the outcome</p>
                <p className="leading-7 text-[#53636d]">
                  Saying that the court allowed or dismissed an appeal
                  describes the result. Explaining how the court interpreted
                  the law and applied it to the facts demonstrates an
                  understanding of judicial reasoning.
                </p>
              </div>
            </section>

            <section id="ratio" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 06
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Ratio decidendi
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                Ratio decidendi refers to the legal principle or reasoning
                necessary to the court&apos;s decision. It is the rule or
                principle that explains the legal basis on which the case
                was decided.
              </p>

              <p className="mb-5 leading-8 text-[#53636d]">
                Identifying the ratio is one of the most important parts of
                case analysis. It helps establish what legal proposition a
                judgment supports and how it may apply to later disputes.
              </p>

              <div className="border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="mb-2 font-semibold">Remember</p>
                <p className="leading-7 text-[#53636d]">
                  The ratio is not simply the final order, the facts of the
                  case or every statement made by the judge. It must be
                  identified through careful examination of the issues,
                  reasoning and basis of the decision.
                </p>
              </div>

              <h3 className="mb-3 mt-8 font-serif text-xl">
                Illustrative example
              </h3>

              <p className="mb-4 leading-8 text-[#53636d]">
                Imagine a court decides that an administrative authority
                cannot cancel a person&apos;s licence without following a
                legally required fair procedure.
              </p>

              <div className="border border-[#172b3a]/15 p-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                  Possible ratio
                </p>
                <p className="leading-7 text-[#53636d]">
                  Where the applicable law requires procedural fairness,
                  an authority must follow that requirement before taking
                  the relevant adverse action.
                </p>
              </div>

              <p className="mt-5 leading-8 text-[#53636d]">
                This is a simplified illustration. The actual ratio of a
                judgment depends on its legal context, the issues decided
                and the reasoning necessary to reach the result.
              </p>
            </section>

            <section id="obiter" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 07
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Obiter dicta
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                Obiter dicta refers to judicial observations or statements
                that are not essential to the decision of the case. They
                may discuss related legal questions, hypothetical situations
                or broader principles that were not necessary to resolve
                the dispute.
              </p>

              <p className="mb-5 leading-8 text-[#53636d]">
                Such observations can be persuasive and may influence later
                legal developments. However, they are generally distinguished
                from the ratio decidendi, which provides the necessary legal
                basis for the decision.
              </p>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="border border-[#b69a65] bg-[#eee9dd] p-5">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                    Ratio decidendi
                  </p>
                  <p className="mb-3 font-semibold">Essential reasoning</p>
                  <p className="text-sm leading-7 text-[#53636d]">
                    The legal principle necessary to resolve the issue and
                    support the decision.
                  </p>
                </div>

                <div className="border border-[#172b3a]/15 p-5">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#89949a]">
                    Obiter dicta
                  </p>
                  <p className="mb-3 font-semibold">Additional observations</p>
                  <p className="text-sm leading-7 text-[#53636d]">
                    Statements that are not essential to the decision, but
                    may still offer persuasive reasoning or guidance.
                  </p>
                </div>
              </div>

              <h3 className="mb-3 mt-8 font-serif text-xl">
                How to distinguish them
              </h3>

              <p className="leading-8 text-[#53636d]">
                Ask whether the court needed the statement to resolve the
                legal issue and reach its conclusion. If the reasoning was
                necessary to the decision, it may form part of the ratio.
                If it was an additional observation rather than a necessary
                basis for the outcome, it may be obiter.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#687780]">
                This distinction can be difficult in complex judgments,
                particularly where multiple judges give separate opinions
                or where the reasoning is expressed in different ways.
              </p>
            </section>

            <section id="analysis" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 08
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Critically analysing a judgment
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                Critical analysis means evaluating the court&apos;s
                reasoning rather than merely agreeing or disagreeing with
                the outcome. A strong case comment considers whether the
                legal reasoning is convincing, consistent and appropriate
                in its context.
              </p>

              <h3 className="mb-4 font-serif text-xl">
                Questions to guide your evaluation
              </h3>

              <div className="space-y-4">
                {[
                  [
                    "Legal consistency",
                    "Does the reasoning align with the applicable constitutional, statutory and precedential framework?",
                  ],
                  [
                    "Quality of reasoning",
                    "Has the court adequately explained how it reached its conclusion?",
                  ],
                  [
                    "Treatment of authorities",
                    "Were relevant earlier decisions and legal principles properly considered?",
                  ],
                  [
                    "Alternative interpretations",
                    "Could the relevant provisions or principles reasonably be interpreted differently?",
                  ],
                  [
                    "Practical consequences",
                    "What effect might the decision have on individuals, institutions or future disputes?",
                  ],
                  [
                    "Wider legal significance",
                    "Does the decision clarify, develop, limit or create uncertainty in the law?",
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

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="mb-2 font-semibold">
                  Critical does not mean negative
                </p>
                <p className="leading-7 text-[#53636d]">
                  A critical comment may recognise that a judgment is
                  persuasive, well-reasoned and legally significant. The
                  important point is that your assessment must be supported
                  by reasoning and evidence rather than personal preference.
                </p>
              </div>
            </section>

            <section id="structure" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 09
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Structuring a case comment
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                A case comment should guide the reader from the background
                of the decision to its legal reasoning and wider
                significance. Its structure should support the central
                analysis rather than simply reproduce the order of the
                judgment.
              </p>

              <div className="space-y-0 border border-[#172b3a]/15">
                {[
                  [
                    "01",
                    "Case identification",
                    "Provide the case name, citation, court and date.",
                  ],
                  [
                    "02",
                    "Introduction",
                    "Introduce the decision and explain its legal significance.",
                  ],
                  [
                    "03",
                    "Facts and procedural history",
                    "Summarise the material facts and relevant earlier proceedings.",
                  ],
                  [
                    "04",
                    "Legal issues",
                    "Identify the main questions considered by the court.",
                  ],
                  [
                    "05",
                    "Decision and reasoning",
                    "Explain the outcome and the reasoning behind it.",
                  ],
                  [
                    "06",
                    "Ratio and obiter",
                    "Identify the essential legal principle and relevant additional observations.",
                  ],
                  [
                    "07",
                    "Critical analysis",
                    "Evaluate the reasoning, authorities, implications and limitations.",
                  ],
                  [
                    "08",
                    "Conclusion",
                    "Summarise the significance of the judgment and your overall assessment.",
                  ],
                ].map(([number, heading, description]) => (
                  <div
                    key={number}
                    className="grid gap-3 border-b border-[#172b3a]/10 p-5 last:border-0 md:grid-cols-[45px_180px_1fr]"
                  >
                    <span className="text-sm font-semibold text-[#b69a65]">
                      {number}
                    </span>
                    <h4 className="font-semibold">{heading}</h4>
                    <p className="text-sm leading-7 text-[#687780]">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-sm leading-7 text-[#687780]">
                This is a general learning structure, not a mandatory
                institutional format. Word limits, citation requirements
                and publication guidelines may require a different
                arrangement.
              </p>
            </section>

            <section id="mistakes" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 10
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Common mistakes in case comments
              </h2>

              <div className="space-y-4">
                {[
                  [
                    "Summarising the entire judgment",
                    "A case comment needs analysis and evaluation, not just a lengthy account of events.",
                  ],
                  [
                    "Confusing facts with legal issues",
                    "Facts describe the circumstances. Issues identify the legal questions that need resolution.",
                  ],
                  [
                    "Misidentifying the ratio",
                    "Not every statement made by a judge is necessary to the decision.",
                  ],
                  [
                    "Treating all judicial observations as binding",
                    "Distinguish the essential reasoning from additional observations and consider the applicable doctrine of precedent.",
                  ],
                  [
                    "Ignoring the court's reasoning",
                    "The result alone does not explain the legal basis of the decision.",
                  ],
                  [
                    "Offering unsupported criticism",
                    "An evaluation should be based on legal authorities, reasoning and relevant academic arguments.",
                  ],
                  [
                    "Ignoring the wider significance",
                    "A comment should explain why the decision matters beyond the immediate dispute.",
                  ],
                  [
                    "Using inaccurate case citations",
                    "Verify the case name, citation, court and judgment before relying on them.",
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
                Section 11
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Practical exercise
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                Use the following hypothetical dispute to practise the
                process of analysing a judicial decision.
              </p>

              <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                  Hypothetical case
                </p>

                <h3 className="mb-5 font-serif text-2xl leading-9">
                  Cancellation of a licence without a hearing
                </h3>

                <p className="mb-5 leading-8 text-[#53636d]">
                  A public authority cancels a person&apos;s licence without
                  giving them an opportunity to respond. The person
                  challenges the decision. The court finds that the
                  applicable law required a fair opportunity to be heard
                  before cancellation.
                </p>

                <p className="mb-4 text-sm font-semibold">
                  Your task:
                </p>

                <ol className="list-decimal space-y-3 pl-5 text-sm leading-7 text-[#53636d]">
                  <li>Identify the material facts.</li>
                  <li>Frame the main legal issue.</li>
                  <li>Identify the possible legal principle supporting the decision.</li>
                  <li>Explain what reasoning would be necessary to reach the outcome.</li>
                  <li>Suggest one possible criticism or limitation of the decision.</li>
                  <li>Write a short concluding assessment.</li>
                </ol>

                <details className="mt-7 border-t border-[#172b3a]/15 pt-5">
                  <summary className="cursor-pointer font-semibold text-[#a58a65]">
                    View a suggested analysis
                  </summary>

                  <div className="mt-5 space-y-4 text-sm leading-7 text-[#53636d]">
                    <p>
                      <strong className="text-[#172b3a]">Material facts:</strong>{" "}
                      The licence was cancelled, no opportunity to respond
                      was provided and the affected person challenged the
                      procedure.
                    </p>

                    <p>
                      <strong className="text-[#172b3a]">Legal issue:</strong>{" "}
                      Whether the authority&apos;s action complied with the
                      applicable legal requirements of procedural fairness.
                    </p>

                    <p>
                      <strong className="text-[#172b3a]">Possible ratio:</strong>{" "}
                      Where the law requires a fair hearing before an adverse
                      administrative decision, failure to provide that
                      opportunity may render the decision legally defective.
                    </p>

                    <p>
                      <strong className="text-[#172b3a]">Possible critical question:</strong>{" "}
                      Whether the applicable legal framework recognises any
                      exceptions to the hearing requirement and whether those
                      exceptions were relevant to the circumstances.
                    </p>

                    <p>
                      <strong className="text-[#172b3a]">Assessment:</strong>{" "}
                      The decision may reinforce procedural fairness, but
                      its application must be examined in light of the
                      governing law and the circumstances of the dispute.
                    </p>

                    <p>
                      <strong className="text-[#172b3a]">Important:</strong>{" "}
                      This is a hypothetical illustration, not a summary of
                      an actual judicial decision.
                    </p>
                  </div>
                </details>
              </div>
            </section>

            <section id="check" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 12
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Test your understanding
              </h2>

              <p className="mb-7 leading-8 text-[#53636d]">
                Select each question to reveal its answer.
              </p>

              <div className="space-y-4">
                {[
                  {
                    question:
                      "1. What is the main purpose of a case comment?",
                    answer:
                      "To explain and critically evaluate a judicial decision, including its reasoning, legal principles and significance.",
                  },
                  {
                    question:
                      "2. What are material facts?",
                    answer:
                      "Facts that are relevant to the legal issues and the court's reasoning or outcome.",
                  },
                  {
                    question:
                      "3. What is ratio decidendi?",
                    answer:
                      "The legal principle or reasoning necessary to support the court's decision.",
                  },
                  {
                    question:
                      "4. What are obiter dicta?",
                    answer:
                      "Judicial observations that are not essential to the decision, although they may have persuasive value.",
                  },
                  {
                    question:
                      "5. Does critical analysis always mean disagreeing with the court?",
                    answer:
                      "No. Critical analysis means evaluating the reasoning through evidence and legal arguments. A well-supported assessment may agree with the court.",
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
                Before writing a case comment
              </h2>

              <ul className="space-y-3 text-[#53636d]">
                <li>Read the judgment carefully and identify its structure.</li>
                <li>Separate material facts from background information.</li>
                <li>Identify the legal issues the court had to resolve.</li>
                <li>Understand the reasoning behind the decision.</li>
                <li>Distinguish ratio decidendi from obiter dicta.</li>
                <li>Evaluate the legal reasoning rather than merely summarising it.</li>
                <li>Explain the wider significance and limitations of the decision.</li>
                <li>Verify the judgment and citation before relying on them.</li>
              </ul>
            </section>

            <div className="border-y border-[#172b3a]/15 py-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Continue learning
              </p>
              <h2 className="mb-3 font-serif text-2xl">
                Explore another writing format
              </h2>
              <p className="mb-6 leading-7 text-[#687780]">
                Continue with literature reviews to learn how to examine,
                compare and synthesise existing academic research.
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
                  Case Comments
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
