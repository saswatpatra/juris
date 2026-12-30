
import Link from "next/link";

export const metadata = {
  title: "Legal Reasoning and Analysis | JurisGuide",
  description:
    "Learn how to identify legal issues, apply legal principles, develop arguments and critically analyse legal problems.",
};

const contents = [
  { id: "meaning", title: "1. What is legal reasoning?" },
  { id: "issues", title: "2. Identifying legal issues" },
  { id: "rules", title: "3. Understanding legal rules" },
  { id: "application", title: "4. Applying law to facts" },
  { id: "arguments", title: "5. Developing legal arguments" },
  { id: "evaluation", title: "6. Critical evaluation" },
  { id: "description", title: "7. Description vs analysis" },
  { id: "mistakes", title: "8. Common reasoning mistakes" },
  { id: "practice", title: "9. Test your understanding" },
];

export default function LegalReasoningPage() {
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
            <Link href="/academic-writing" className="hover:underline">
              Academic Legal Writing
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 pt-8">
        <div className="text-sm text-[#64727a]">
          <Link href="/" className="hover:underline">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/academic-writing" className="hover:underline">
            Academic Legal Writing
          </Link>
          <span className="mx-2">/</span>
          Legal Reasoning and Analysis
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-12 pt-10">
        <div className="max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
            Academic Legal Writing · Module 03
          </p>
          <h1 className="font-serif text-5xl leading-tight md:text-6xl">
            Legal Reasoning and Analysis
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#53636d]">
            Legal writing is not simply about stating what the law says. It
            requires you to identify legal questions, understand relevant
            principles, apply them to facts and explain why your conclusions
            follow. This module develops the reasoning behind persuasive
            academic legal writing.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 text-xs uppercase tracking-wider text-[#64727a]">
            <span className="border border-[#172b3a]/20 px-3 py-2">Foundations</span>
            <span className="border border-[#172b3a]/20 px-3 py-2">Beginner to intermediate</span>
            <span className="border border-[#172b3a]/20 px-3 py-2">9 sections</span>
          </div>
        </div>
      </section>

      <div className="border-y border-[#172b3a]/10 bg-[#ebe7dc]">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <h2 className="font-serif text-2xl">What you will learn</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              "Recognise legal issues within a set of facts.",
              "Identify and understand relevant legal rules.",
              "Apply legal principles to specific circumstances.",
              "Develop arguments supported by authority and reasoning.",
              "Evaluate legal positions and competing interpretations.",
              "Distinguish legal analysis from mere description.",
            ].map((item, index) => (
              <div key={index} className="border-l-2 border-[#b69a65] pl-4">
                <p className="leading-7 text-[#53636d]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 lg:grid-cols-[minmax(0,1fr)_260px]">
        <article className="min-w-0">
          <section id="meaning" className="scroll-mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
              Section 01
            </p>
            <h2 className="font-serif text-3xl">What is legal reasoning?</h2>
            <p className="mt-5 leading-8 text-[#53636d]">
              Legal reasoning is the process of reaching a conclusion by
              examining facts, identifying applicable legal principles and
              explaining how those principles relate to the circumstances.
              It is the intellectual process that connects legal rules with
              legal conclusions.
            </p>
            <p className="mt-4 leading-8 text-[#53636d]">
              In academic writing, reasoning helps demonstrate that your
              conclusion is not merely an opinion. It shows the reader the
              steps through which you arrived at that conclusion.
            </p>

            <div className="mt-6 border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#9b8050]">
                A simple example
              </p>
              <p className="mt-3 leading-7 text-[#53636d]">
                Suppose a legal rule requires a person to exercise reasonable
                care to avoid foreseeable harm. A person ignores an obvious
                hazard and another person is injured. Legal reasoning involves
                examining the rule, the circumstances, the foreseeability of
                harm and whether the conduct may amount to a breach of duty.
              </p>
              <p className="mt-3 text-sm text-[#64727a]">
                This is a simplified illustration, not a conclusion about a
                particular case or jurisdiction.
              </p>
            </div>
          </section>

          <section id="issues" className="mt-14 scroll-mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
              Section 02
            </p>
            <h2 className="font-serif text-3xl">Identifying legal issues</h2>
            <p className="mt-5 leading-8 text-[#53636d]">
              A legal issue is the specific question of law that needs to be
              examined. Before applying a legal rule, you must understand
              precisely what question the facts raise.
            </p>
            <p className="mt-4 leading-8 text-[#53636d]">
              A long problem question may contain several events and details.
              Not every detail creates a legal issue. Your task is to identify
              the facts that matter legally and connect them to the question
              being asked.
            </p>

            <h3 className="mt-7 font-serif text-xl">A practical approach</h3>
            <ol className="mt-4 space-y-3 text-[#53636d]">
              <li>1. Read the facts carefully and identify the people involved.</li>
              <li>2. Identify the conduct, event or dispute that creates the problem.</li>
              <li>3. Look for legal rights, duties, obligations or possible violations.</li>
              <li>4. Convert the problem into a precise legal question.</li>
            </ol>

            <div className="mt-6 border-l-2 border-[#b69a65] bg-[#ebe7dc] p-5">
              <p className="text-sm font-semibold text-[#9b8050]">Illustration</p>
              <p className="mt-2 leading-7 text-[#53636d]">
                Facts: A shop displays a product at a particular price. A
                customer attempts to purchase it, but the shop refuses to
                complete the transaction.
              </p>
              <p className="mt-3 leading-7 text-[#53636d]">
                Possible issue: Does the display amount to an offer capable of
                acceptance, or is it an invitation to treat?
              </p>
              <p className="mt-3 text-sm leading-6 text-[#64727a]">
                The answer depends on the applicable law and circumstances.
                The illustration is intended to show how facts can generate
                a legal question.
              </p>
            </div>
          </section>

          <section id="rules" className="mt-14 scroll-mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
              Section 03
            </p>
            <h2 className="font-serif text-3xl">Understanding legal rules</h2>
            <p className="mt-5 leading-8 text-[#53636d]">
              Once you identify an issue, determine which legal principles
              govern it. Legal rules may come from legislation, judicial
              decisions, constitutional provisions, regulations or other
              recognised legal sources.
            </p>
            <p className="mt-4 leading-8 text-[#53636d]">
              Understanding a rule means more than copying a sentence from a
              statute or judgment. You need to understand its meaning, scope,
              conditions, limitations and the circumstances in which it
              applies.
            </p>

            <h3 className="mt-7 font-serif text-xl">Questions to ask when reading a rule</h3>
            <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-[#53636d]">
              <li>What does the rule require or prohibit?</li>
              <li>Who does the rule apply to?</li>
              <li>What conditions must be satisfied?</li>
              <li>Are there exceptions or limitations?</li>
              <li>How have courts interpreted or applied it?</li>
            </ul>

            <div className="mt-6 border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
              <h3 className="font-serif text-xl">Do not treat every source equally</h3>
              <p className="mt-3 leading-7 text-[#53636d]">
                A constitutional provision, statute, binding judicial
                precedent, persuasive judgment and academic commentary do not
                necessarily carry the same legal authority. Their status
                depends on the jurisdiction, court hierarchy and issue being
                examined.
              </p>
              <p className="mt-3 leading-7 text-[#53636d]">
                Always establish the authority and relevance of a source
                before relying on it.
              </p>
            </div>
          </section>

          <section id="application" className="mt-14 scroll-mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
              Section 04
            </p>
            <h2 className="font-serif text-3xl">Applying law to facts</h2>
            <p className="mt-5 leading-8 text-[#53636d]">
              Application is where legal analysis becomes meaningful. You
              connect the legal rule to the specific facts and explain whether
              the requirements of that rule are satisfied.
            </p>
            <p className="mt-4 leading-8 text-[#53636d]">
              Simply stating a rule and then announcing a conclusion leaves
              an important gap. The reader needs to understand why the facts
              support your conclusion.
            </p>

            <div className="mt-7 border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#9b8050]">
                Worked illustration
              </p>
              <div className="mt-5 space-y-5">
                <div>
                  <h3 className="font-semibold">Rule</h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    A person may be required to exercise reasonable care where
                    the applicable law recognises a duty of care.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold">Facts</h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    A building manager knows that a staircase is damaged but
                    takes no steps to warn visitors or arrange repairs.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold">Application</h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    The manager&apos;s knowledge of the damaged staircase may
                    be relevant to whether the risk was foreseeable and
                    whether reasonable precautions were taken. The nature of
                    the premises, the manager&apos;s responsibilities and
                    the applicable legal standard would also need examination.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold">Possible conclusion</h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    The facts may support an argument that reasonable care was
                    not exercised. However, the final conclusion depends on
                    the governing law and all relevant circumstances.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-5 leading-8 text-[#53636d]">
              Notice that the application does not simply repeat the rule.
              It explains why particular facts matter and acknowledges what
              else may need to be established.
            </p>
          </section>

          <section id="arguments" className="mt-14 scroll-mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
              Section 05
            </p>
            <h2 className="font-serif text-3xl">Developing legal arguments</h2>
            <p className="mt-5 leading-8 text-[#53636d]">
              A legal argument is a reasoned position supported by relevant
              authority, facts and explanation. It is not simply a personal
              belief expressed in formal language.
            </p>
            <p className="mt-4 leading-8 text-[#53636d]">
              A strong argument makes its position clear, supports that
              position with appropriate legal material and explains how the
              supporting material leads to the conclusion.
            </p>

            <h3 className="mt-7 font-serif text-xl">A useful argument structure</h3>
            <div className="mt-5 space-y-3">
              {[
                ["Position", "State the point or proposition you are advancing."],
                ["Authority", "Identify the relevant statute, judgment or academic source."],
                ["Explanation", "Explain what the authority establishes and why it matters."],
                ["Application", "Connect the principle to the facts or question."],
                ["Conclusion", "State the result that follows from your reasoning."],
              ].map(([title, description], index) => (
                <div key={title} className="flex gap-4 border-b border-[#172b3a]/10 py-4">
                  <span className="font-serif text-2xl text-[#b69a65]">
                    0{index + 1}
                  </span>
                  <div>
                    <h4 className="font-semibold">{title}</h4>
                    <p className="mt-1 leading-7 text-[#53636d]">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 leading-8 text-[#53636d]">
              This is a flexible reasoning structure, not a compulsory
              paragraph formula. The order and emphasis will depend on the
              type of legal writing and the complexity of the argument.
            </p>
          </section>

          <section id="evaluation" className="mt-14 scroll-mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
              Section 06
            </p>
            <h2 className="font-serif text-3xl">Critical evaluation</h2>
            <p className="mt-5 leading-8 text-[#53636d]">
              Critical evaluation means examining the strengths, weaknesses,
              assumptions and implications of a legal position. It requires
              you to assess legal material rather than accept every statement
              at face value.
            </p>
            <p className="mt-4 leading-8 text-[#53636d]">
              Evaluation does not mean disagreeing with every rule or judgment.
              A well-reasoned evaluation may support a legal position, qualify
              it or identify circumstances in which it may not be persuasive.
            </p>

            <h3 className="mt-7 font-serif text-xl">Questions that encourage critical thinking</h3>
            <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-[#53636d]">
              <li>Is the legal reasoning consistent with established principles?</li>
              <li>Has the court considered the relevant facts and arguments?</li>
              <li>Are there competing interpretations of the provision?</li>
              <li>Does the legal position produce practical or policy concerns?</li>
              <li>Have later decisions or legislative changes affected the position?</li>
            </ul>

            <div className="mt-6 bg-[#ebe7dc] p-6">
              <p className="font-serif text-xl">An important distinction</p>
              <p className="mt-3 leading-7 text-[#53636d]">
                Saying that a judgment is incorrect is an assertion. Explaining
                which part of its reasoning is unconvincing, identifying the
                relevant authority and showing why an alternative
                interpretation is stronger is critical evaluation.
              </p>
            </div>
          </section>

          <section id="description" className="mt-14 scroll-mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
              Section 07
            </p>
            <h2 className="font-serif text-3xl">Description vs analysis</h2>
            <p className="mt-5 leading-8 text-[#53636d]">
              One of the most common weaknesses in academic legal writing is
              spending too much time describing legal material and too little
              time analysing it.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#9b8050]">
                  Description
                </p>
                <p className="mt-4 leading-7 text-[#53636d]">
                  The court held that the defendant owed a duty of care and
                  examined whether that duty had been breached.
                </p>
                <p className="mt-4 text-sm text-[#64727a]">
                  This reports what the court considered.
                </p>
              </div>

              <div className="border border-[#b69a65] bg-[#fbf9f4] p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#9b8050]">
                  Analysis
                </p>
                <p className="mt-4 leading-7 text-[#53636d]">
                  The court&apos;s approach suggests that foreseeability played
                  an important role in assessing the duty. However, the
                  reasoning also raises a question about how the standard
                  should apply where the risk was known but precautions were
                  limited.
                </p>
                <p className="mt-4 text-sm text-[#64727a]">
                  This examines the significance and implications of the reasoning.
                </p>
              </div>
            </div>

            <p className="mt-6 leading-8 text-[#53636d]">
              Description is still necessary. Readers need to know the legal
              rule and relevant judicial reasoning. The problem arises when
              description becomes the entire discussion instead of providing
              the foundation for analysis.
            </p>
          </section>

          <section id="mistakes" className="mt-14 scroll-mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
              Section 08
            </p>
            <h2 className="font-serif text-3xl">Common reasoning mistakes</h2>
            <p className="mt-5 leading-8 text-[#53636d]">
              Even a well-researched paper can be weak if its reasoning is
              incomplete. Watch out for these common problems.
            </p>

            <div className="mt-6 divide-y divide-[#172b3a]/10 border-y border-[#172b3a]/10">
              {[
                ["Jumping to conclusions", "Reaching a result without explaining the steps that support it."],
                ["Ignoring relevant facts", "Using only facts that support your preferred position while overlooking contrary details."],
                ["Misreading legal authority", "Taking a statement out of context or overlooking its limitations."],
                ["Making unsupported claims", "Presenting an opinion as a legal conclusion without evidence or authority."],
                ["Confusing correlation with causation", "Assuming that because two events are connected, one necessarily caused the other."],
                ["Ignoring counterarguments", "Failing to consider reasonable alternative interpretations or opposing positions."],
                ["Overgeneralising", "Treating a rule or judgment as applicable to every situation without examining its scope."],
              ].map(([title, description]) => (
                <div key={title} className="py-5">
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 leading-7 text-[#53636d]">{description}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="practice" className="mt-14 scroll-mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
              Section 09
            </p>
            <h2 className="font-serif text-3xl">Test your understanding</h2>
            <p className="mt-5 leading-8 text-[#53636d]">
              Read each question and think about your answer before revealing
              the explanation.
            </p>

            <div className="mt-8 space-y-6">
              <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="text-sm font-semibold text-[#9b8050]">QUESTION 01</p>
                <h3 className="mt-3 font-serif text-xl">
                  What is the primary purpose of legal reasoning?
                </h3>
                <div className="mt-4 space-y-3 text-[#53636d]">
                  <p>A. To make legal writing sound more complicated.</p>
                  <p>B. To connect facts and legal principles through logical explanation.</p>
                  <p>C. To repeat statutory provisions without interpretation.</p>
                  <p>D. To avoid reaching a conclusion.</p>
                </div>
                <details className="mt-5 border-t border-[#172b3a]/10 pt-4">
                  <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                    Reveal answer and explanation
                  </summary>
                  <p className="mt-4 leading-7 text-[#53636d]">
                    <strong>Correct answer: B.</strong> Legal reasoning
                    explains how relevant legal principles apply to facts and
                    how a conclusion follows from that analysis.
                  </p>
                </details>
              </div>

              <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="text-sm font-semibold text-[#9b8050]">QUESTION 02</p>
                <h3 className="mt-3 font-serif text-xl">
                  What does application of law involve?
                </h3>
                <div className="mt-4 space-y-3 text-[#53636d]">
                  <p>A. Listing every statute related to the topic.</p>
                  <p>B. Repeating the facts without explanation.</p>
                  <p>C. Connecting the relevant legal rule to the specific facts.</p>
                  <p>D. Writing a conclusion before examining the issue.</p>
                </div>
                <details className="mt-5 border-t border-[#172b3a]/10 pt-4">
                  <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                    Reveal answer and explanation
                  </summary>
                  <p className="mt-4 leading-7 text-[#53636d]">
                    <strong>Correct answer: C.</strong> Application explains
                    how the elements or requirements of a legal rule relate
                    to the circumstances being examined.
                  </p>
                </details>
              </div>

              <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="text-sm font-semibold text-[#9b8050]">QUESTION 03</p>
                <h3 className="mt-3 font-serif text-xl">
                  Which statement demonstrates critical evaluation?
                </h3>
                <div className="mt-4 space-y-3 text-[#53636d]">
                  <p>A. The court delivered its judgment in 2020.</p>
                  <p>B. The statute contains several sections.</p>
                  <p>C. The judgment is important because it is old.</p>
                  <p>D. The court&apos;s interpretation may be too narrow because it does not adequately address the statutory purpose.</p>
                </div>
                <details className="mt-5 border-t border-[#172b3a]/10 pt-4">
                  <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                    Reveal answer and explanation
                  </summary>
                  <p className="mt-4 leading-7 text-[#53636d]">
                    <strong>Correct answer: D.</strong> It identifies a
                    weakness in the reasoning and gives a reason for that
                    assessment. A complete academic argument would also
                    support the claim with relevant legal authority.
                  </p>
                </details>
              </div>

              <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="text-sm font-semibold text-[#9b8050]">QUESTION 04</p>
                <h3 className="mt-3 font-serif text-xl">
                  Why should a legal writer consider counterarguments?
                </h3>
                <div className="mt-4 space-y-3 text-[#53636d]">
                  <p>A. To make the paper longer.</p>
                  <p>B. To demonstrate awareness of competing positions and strengthen the reasoning.</p>
                  <p>C. To avoid supporting their own position.</p>
                  <p>D. To replace legal authorities with personal opinions.</p>
                </div>
                <details className="mt-5 border-t border-[#172b3a]/10 pt-4">
                  <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                    Reveal answer and explanation
                  </summary>
                  <p className="mt-4 leading-7 text-[#53636d]">
                    <strong>Correct answer: B.</strong> Addressing reasonable
                    opposing positions shows that an argument has been
                    examined carefully rather than presented one-sidedly.
                  </p>
                </details>
              </div>
            </div>
          </section>

          <section className="mt-14 border-y border-[#172b3a]/15 py-9">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#9b8050]">
              Module summary
            </p>
            <h2 className="mt-3 font-serif text-3xl">
              Reasoning gives legal writing its strength.
            </h2>
            <p className="mt-5 leading-8 text-[#53636d]">
              Effective legal analysis involves identifying the issue,
              understanding the applicable law, applying it to relevant facts,
              developing a supported argument and evaluating competing
              positions. The goal is not merely to state a conclusion, but to
              demonstrate why that conclusion is justified.
            </p>
          </section>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/academic-writing/structuring-your-work"
              className="text-sm font-semibold text-[#64727a] hover:text-[#9b8050]"
            >
              ← Previous: Structuring Your Work
            </Link>
            <Link
              href="/academic-writing"
              className="bg-[#172b3a] px-5 py-3 text-sm font-medium text-white hover:bg-[#263f50]"
            >
              Back to Academic Legal Writing
            </Link>
          </div>

          <p className="mt-8 text-xs leading-6 text-[#64727a]">
            Educational note: This module is an introductory learning
            resource. The illustrations are simplified and do not establish
            legal outcomes in any particular jurisdiction. Relevant
            legislation, judicial authorities and academic references should
            be verified and added as part of the platform&apos;s editorial
            review before publication.
          </p>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-8 border-l border-[#172b3a]/15 pl-5">
            <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
              In this module
            </p>
            <nav className="space-y-4">
              {contents.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block text-sm leading-5 text-[#64727a] hover:text-[#9b8050]"
                >
                  {item.title}
                </a>
              ))}
            </nav>
          </div>
        </aside>
      </div>

      <footer className="border-t border-[#172b3a]/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-7 text-sm text-[#64727a]">
          <Link href="/" className="font-semibold text-[#172b3a]">
            JurisGuide
          </Link>
          <span>Academic Legal Writing · Module 03</span>
          <Link href="/academic-writing" className="hover:underline">
            All learning modules
          </Link>
        </div>
      </footer>
    </main>
  );
}
