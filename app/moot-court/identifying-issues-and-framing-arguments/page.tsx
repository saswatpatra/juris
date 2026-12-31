
"use client";

/* eslint-disable react/no-unescaped-entities */
import React from "react";
import Link from "next/link";

const contents = [
  ["01", "What are legal issues?", "what-are-legal-issues"],
  ["02", "Why issue identification matters", "why-it-matters"],
  ["03", "From facts to legal issues", "facts-to-issues"],
  ["04", "Identifying the legal questions", "identifying-questions"],
  ["05", "Breaking complex issues into sub-issues", "breaking-down-issues"],
  ["06", "Framing clear and precise issues", "framing-issues"],
  ["07", "Understanding the parties' arguments", "parties-arguments"],
  ["08", "Developing arguments using legal reasoning", "developing-arguments"],
  ["09", "Anticipating counterarguments", "counterarguments"],
  ["10", "Practical example", "practical-example"],
  ["11", "Practice exercise", "practice-exercise"],
  ["12", "Test your understanding", "knowledge-check"],
];

const questions = [
  {
    question: "What is a legal issue in a moot problem?",
    options: [
      "A summary of the facts",
      "A question of law arising from the facts and circumstances",
      "A personal opinion about the parties",
      "The final conclusion of the court",
    ],
    answer: 1,
    explanation:
      "A legal issue identifies a question that requires legal analysis. It connects the facts of the dispute with the applicable legal principles.",
  },
  {
    question: "Which is the strongest way to frame a legal issue?",
    options: [
      "The authority acted unfairly and must lose.",
      "The applicant is obviously entitled to relief.",
      "Whether the authority's decision complied with the applicable legal requirements.",
      "Why did the authority make such a bad decision?",
    ],
    answer: 2,
    explanation:
      "A well-framed issue is neutral, precise and legally focused. It does not assume the conclusion.",
  },
  {
    question: "Why should a complex legal issue be divided into sub-issues?",
    options: [
      "To make the memorial longer",
      "To avoid researching the main issue",
      "To organise different legal questions into manageable parts",
      "To introduce unrelated arguments",
    ],
    answer: 2,
    explanation:
      "Breaking down complex issues helps identify the individual legal questions and build a logical argument for each.",
  },
  {
    question: "What is a counterargument?",
    options: [
      "An argument supporting your own position",
      "A possible opposing argument that challenges your position",
      "An unrelated factual statement",
      "A summary of the moot proposition",
    ],
    answer: 1,
    explanation:
      "A counterargument represents a plausible opposing position. Anticipating it helps you prepare a stronger and more balanced response.",
  },
  {
    question: "What should a strong legal argument generally contain?",
    options: [
      "Only a conclusion",
      "Facts, applicable legal principles, reasoning and a supported conclusion",
      "Personal beliefs and emotional language",
      "As many legal quotations as possible",
    ],
    answer: 1,
    explanation:
      "A persuasive legal argument connects the relevant facts with legal authority through clear reasoning and reaches a supported conclusion.",
  },
];

export default function IdentifyingIssuesPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <div className="border-b border-[#172b3a]/10">
        <div className="mx-auto max-w-7xl px-6 py-5 md:px-10">
          <Link href="/" className="text-sm text-[#172b3a]/60 hover:text-[#b69a65]">
            JurisGuide
          </Link>
          <span className="mx-3 text-[#b69a65]">/</span>
          <Link href="/moot-court" className="text-sm text-[#172b3a]/60 hover:text-[#b69a65]">
            Moot Court
          </Link>
          <span className="mx-3 text-[#b69a65]">/</span>
          <span className="text-sm">Identifying Issues and Framing Arguments</span>
        </div>
      </div>

      <section className="bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c9ad78]">
            Moot Court · Topic 03
          </p>
          <h1 className="mt-6 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            Identifying Issues and Framing Arguments
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-8 text-[#f6f3eb]/75 md:text-lg">
            Learn how to identify legal questions from a moot proposition,
            frame precise issues and develop structured arguments for the
            parties you represent.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 text-xs text-[#f6f3eb]/65">
            <span className="border border-[#f6f3eb]/20 px-4 py-2">12 learning sections</span>
            <span className="border border-[#f6f3eb]/20 px-4 py-2">Practical example</span>
            <span className="border border-[#f6f3eb]/20 px-4 py-2">Knowledge check</span>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:grid-cols-[250px_1fr] md:px-10 md:py-20">
        <aside className="h-fit md:sticky md:top-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
            On this page
          </p>
          <nav className="mt-5 space-y-1">
            {contents.map(([number, title, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="flex gap-3 border-l border-[#172b3a]/10 py-2 pl-3 text-sm text-[#172b3a]/65 transition hover:border-[#b69a65] hover:text-[#172b3a]"
              >
                <span className="text-xs text-[#b69a65]">{number}</span>
                {title}
              </a>
            ))}
          </nav>
          <div className="mt-8 border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
            <p className="font-serif text-lg">Learning approach</p>
            <p className="mt-2 text-sm leading-6 text-[#172b3a]/60">
              Identify the dispute, frame the legal question, research the
              applicable law and construct a reasoned argument.
            </p>
          </div>
        </aside>

        <article className="min-w-0 space-y-16">
          <section id="what-are-legal-issues" className="scroll-mt-8">
            <SectionLabel number="01" />
            <h2 className="section-heading">What are legal issues?</h2>
            <p className="body-copy">
              A legal issue is a question of law that arises from the facts
              and circumstances of a dispute. It identifies the legal question
              that a court, tribunal or other decision-making body may need
              to resolve.
            </p>
            <p className="body-copy">
              In moot court, identifying legal issues means moving beyond
              simply describing what happened. You must determine what legal
              questions the facts raise and what rules or principles may
              resolve those questions.
            </p>

            <div className="my-7 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-relaxed">
                Facts describe the dispute. Legal issues identify the
                questions that must be answered through legal analysis.
              </p>
            </div>

            <h3 className="mt-7 font-serif text-xl">An illustrative example</h3>
            <div className="my-6 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a48750]">
                  Factual statement
                </p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                  A public authority rejects an application without providing
                  the applicant an opportunity to respond.
                </p>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a48750]">
                  Possible legal issue
                </p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                  Whether the authority was legally required to provide the
                  applicant an opportunity to be heard before rejecting
                  the application.
                </p>
              </div>
            </div>

            <p className="body-copy">
              The factual statement tells us what happened. The legal issue
              asks whether the action complied with the applicable law.
              The answer requires research and analysis, not assumption.
            </p>
          </section>

          <section id="why-it-matters" className="scroll-mt-8">
            <SectionLabel number="02" />
            <h2 className="section-heading">Why issue identification matters</h2>
            <p className="body-copy">
              Issue identification determines the direction of your moot
              preparation. If you misunderstand the central legal questions,
              even extensive research may become irrelevant.
            </p>

            <div className="my-7 grid gap-4 sm:grid-cols-2">
              {[
                ["Focuses legal research", "You know which statutes, cases and principles are relevant to investigate."],
                ["Organises the memorial", "Your written submissions can follow a logical structure based on the issues."],
                ["Strengthens oral advocacy", "You can explain the legal questions clearly instead of narrating the entire proposition."],
                ["Improves rebuttals", "You can identify the precise points on which the opposing side's arguments may be challenged."],
              ].map(([title, description]) => (
                <div key={title} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-serif text-xl">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">{description}</p>
                </div>
              ))}
            </div>

            <p className="body-copy">
              A well-prepared team does not research every possible legal
              topic connected to the proposition. It identifies the issues
              that matter, prioritises them and builds its preparation around
              those questions.
            </p>
          </section>

          <section id="facts-to-issues" className="scroll-mt-8">
            <SectionLabel number="03" />
            <h2 className="section-heading">From facts to legal issues</h2>
            <p className="body-copy">
              The transition from facts to legal issues requires careful
              reasoning. Start with the relevant factual events, identify
              the legal relationship involved and ask which legal rules
              may govern the situation.
            </p>

            <div className="my-7 space-y-4">
              {[
                ["Identify the relevant event", "What action, decision, omission or conduct created the dispute?"],
                ["Identify the legal relationship", "Who is affected, and what legal relationship exists between the parties?"],
                ["Identify the possible legal principle", "Which legal rights, duties, powers or procedural requirements may apply?"],
                ["Frame the question", "What must be determined to resolve the legal dispute?"],
              ].map(([title, description], index) => (
                <div key={title} className="grid grid-cols-[42px_1fr] gap-4">
                  <div className="flex h-10 w-10 items-center justify-center bg-[#172b3a] font-serif text-sm text-[#c9ad78]">
                    0{index + 1}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#eae5d9] p-6">
              <p className="font-semibold">Avoid premature conclusions</p>
              <p className="mt-2 text-sm leading-7 text-[#172b3a]/70">
                Do not frame an issue as though one party has already won.
                The purpose of an issue is to identify the question for
                analysis, not to announce the result.
              </p>
            </div>
          </section>

          <section id="identifying-questions" className="scroll-mt-8">
            <SectionLabel number="04" />
            <h2 className="section-heading">Identifying the legal questions</h2>
            <p className="body-copy">
              A moot proposition may raise several legal questions. Some
              are expressly stated by the organisers, while others must
              be identified through careful examination of the facts.
            </p>
            <p className="body-copy">
              Start by examining the nature of the dispute. Ask whether
              it concerns legal authority, interpretation of a provision,
              violation of a right, procedural fairness, liability,
              jurisdiction or availability of a remedy.
            </p>

            <h3 className="mt-7 font-serif text-xl">Questions to ask</h3>
            <ul className="my-5 space-y-3">
              {[
                "What action or decision is being challenged?",
                "Which legal right, duty or power is involved?",
                "What legal provision or principle governs the situation?",
                "Is there a procedural or jurisdictional question?",
                "What does each party seek from the court?",
                "What legal outcome could resolve the dispute?",
              ].map((item) => (
                <li key={item} className="flex gap-3 border-b border-[#172b3a]/10 pb-3">
                  <span className="text-[#b69a65]">◆</span>
                  <span className="text-sm leading-6 text-[#172b3a]/70">{item}</span>
                </li>
              ))}
            </ul>

            <p className="body-copy">
              Also read the competition rules carefully. If the organisers
              prescribe specific issues, teams must follow those instructions
              rather than replacing the questions with an entirely different
              dispute.
            </p>
          </section>

          <section id="breaking-down-issues" className="scroll-mt-8">
            <SectionLabel number="05" />
            <h2 className="section-heading">Breaking complex issues into sub-issues</h2>
            <p className="body-copy">
              Some legal questions involve several connected elements.
              Breaking a broad issue into smaller sub-issues makes the
              analysis easier to research, explain and argue.
            </p>

            <div className="my-7 border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
                Main issue
              </p>
              <h3 className="mt-3 font-serif text-xl leading-relaxed">
                Whether the public authority's decision was legally valid.
              </h3>
              <div className="ml-3 mt-6 space-y-4 border-l border-[#b69a65] pl-5">
                {[
                  "Did the authority have legal power to make the decision?",
                  "Did it apply the correct legal standard?",
                  "Did it follow the required procedure?",
                  "Was the decision affected by an error of law or other recognised legal defect?",
                  "What remedy, if any, is available?",
                ].map((item, index) => (
                  <div key={item}>
                    <p className="text-xs text-[#a48750]">Sub-issue 0{index + 1}</p>
                    <p className="mt-1 text-sm leading-6 text-[#172b3a]/75">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="body-copy">
              Sub-issues should remain connected to the main issue. Creating
              too many unnecessary sub-issues can make a memorial repetitive
              and weaken the overall structure.
            </p>
          </section>

          <section id="framing-issues" className="scroll-mt-8">
            <SectionLabel number="06" />
            <h2 className="section-heading">Framing clear and precise issues</h2>
            <p className="body-copy">
              Issue framing is the process of expressing a legal question
              in a concise and structured form. A good issue should make
              clear what legal question is being examined without turning
              into a long argument.
            </p>

            <h3 className="mt-7 font-serif text-xl">Characteristics of a strong issue</h3>
            <div className="my-6 grid gap-4 sm:grid-cols-2">
              {[
                ["Clear", "The reader can understand the question without unnecessary complexity."],
                ["Focused", "It addresses a specific legal question rather than the entire dispute."],
                ["Neutral", "It does not assume that one party is legally correct."],
                ["Relevant", "It arises from the facts and falls within the scope of the moot."],
                ["Legally grounded", "It points towards a question that can be answered through legal rules and principles."],
                ["Manageable", "It can be researched and developed into a structured argument."],
              ].map(([title, description]) => (
                <div key={title} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-serif text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#172b3a]/65">{description}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-7 font-serif text-xl">Weak and improved formulations</h3>
            <div className="my-6 space-y-4">
              <div className="border border-[#a45e53]/25 bg-[#fbf9f4] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a45e53]">
                  Weak formulation
                </p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                  Whether the university acted badly and unfairly against
                  the student.
                </p>
                <p className="mt-3 text-xs text-[#172b3a]/50">
                  Problem: Vague language and an assumed conclusion.
                </p>
              </div>
              <div className="border border-[#52765d]/25 bg-[#fbf9f4] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#52765d]">
                  Improved formulation
                </p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                  Whether the university's rejection of the student's
                  application complied with the applicable scholarship
                  regulations and legal requirements.
                </p>
                <p className="mt-3 text-xs text-[#172b3a]/50">
                  Improvement: Identifies the decision and the legal question.
                </p>
              </div>
            </div>

            <div className="border-l-2 border-[#b69a65] bg-[#eae5d9] p-6">
              <p className="font-semibold">A useful drafting structure</p>
              <p className="mt-3 font-serif text-xl leading-relaxed">
                Whether [specific action or decision] is consistent with
                [applicable legal provision or principle] in light of
                [relevant facts].
              </p>
              <p className="mt-3 text-xs leading-6 text-[#172b3a]/60">
                Adapt this structure to the actual legal question. It is
                not a compulsory formula.
              </p>
            </div>
          </section>

          <section id="parties-arguments" className="scroll-mt-8">
            <SectionLabel number="07" />
            <h2 className="section-heading">Understanding the parties' arguments</h2>
            <p className="body-copy">
              In a moot competition, participants are usually assigned
              to represent one side of a dispute. They must understand
              that party's legal position and construct arguments that
              support the relief being sought.
            </p>
            <p className="body-copy">
              However, understanding your opponent's position is equally
              important. A strong team studies the legal and factual basis
              of both sides instead of assuming that its assigned side
              has an easy answer.
            </p>

            <div className="my-7 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a48750]">
                  Applicant / appellant
                </p>
                <h3 className="mt-3 font-serif text-xl">Challenge the decision</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[#172b3a]/65">
                  <li>Identify the legal defect alleged.</li>
                  <li>Explain how the law protects the applicant's position.</li>
                  <li>Connect the relevant facts to the legal rule.</li>
                  <li>Establish the basis for the relief requested.</li>
                </ul>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a48750]">
                  Respondent
                </p>
                <h3 className="mt-3 font-serif text-xl">Defend the decision</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[#172b3a]/65">
                  <li>Identify the legal authority supporting the decision.</li>
                  <li>Explain why the applicable rule was followed.</li>
                  <li>Challenge the applicant's interpretation where justified.</li>
                  <li>Explain why the requested relief may not be available.</li>
                </ul>
              </div>
            </div>

            <p className="body-copy">
              These are general advocacy approaches, not fixed rules.
              The actual arguments depend on the proposition, applicable
              law and the issues prescribed by the competition.
            </p>
          </section>

          <section id="developing-arguments" className="scroll-mt-8">
            <SectionLabel number="08" />
            <h2 className="section-heading">Developing arguments using legal reasoning</h2>
            <p className="body-copy">
              A legal argument explains why a particular legal conclusion
              should follow from the facts and applicable law. It should
              be more than a statement of what your side wants the court
              to decide.
            </p>

            <h3 className="mt-7 font-serif text-xl">A structured argument</h3>
            <div className="my-7 space-y-4">
              {[
                ["Proposition", "State the legal position you want to establish."],
                ["Rule or authority", "Identify the relevant statutory provision, case law or legal principle."],
                ["Explanation", "Explain what the legal rule means and how it should be interpreted."],
                ["Application", "Connect the rule to the facts of the moot problem."],
                ["Conclusion", "Explain why the analysis supports your party's position."],
              ].map(([title, description], index) => (
                <div key={title} className="flex gap-4 border-b border-[#172b3a]/10 pb-4">
                  <span className="font-serif text-2xl text-[#b69a65]">0{index + 1}</span>
                  <div>
                    <h3 className="font-serif text-lg">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#172b3a]/65">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="mt-7 font-serif text-xl">Using the IRAC method</h3>
            <p className="body-copy">
              IRAC is a common framework for organising legal analysis.
              It stands for Issue, Rule, Application and Conclusion.
            </p>

            <div className="my-6 grid gap-3 sm:grid-cols-2">
              {[
                ["I · Issue", "Identify the legal question."],
                ["R · Rule", "State the applicable legal rule."],
                ["A · Application", "Apply the rule to the relevant facts."],
                ["C · Conclusion", "Reach a reasoned answer to the issue."],
              ].map(([title, description]) => (
                <div key={title} className="bg-[#172b3a] p-5 text-[#f6f3eb]">
                  <h3 className="font-serif text-xl text-[#c9ad78]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#f6f3eb]/70">{description}</p>
                </div>
              ))}
            </div>

            <p className="body-copy">
              IRAC is a useful analytical framework, but it should not be
              applied mechanically. Complex arguments may require additional
              discussion of competing interpretations, precedent, exceptions
              and policy considerations.
            </p>
          </section>

          <section id="counterarguments" className="scroll-mt-8">
            <SectionLabel number="09" />
            <h2 className="section-heading">Anticipating counterarguments</h2>
            <p className="body-copy">
              A counterargument is a plausible argument that challenges
              your position. Anticipating counterarguments helps you
              identify weaknesses in your own reasoning and prepare
              meaningful responses.
            </p>

            <div className="my-7 border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a48750]">
                Example
              </p>
              <h3 className="mt-3 font-serif text-xl">
                Dispute over a delayed application
              </h3>
              <div className="mt-5 space-y-5">
                <div>
                  <p className="text-sm font-semibold">Applicant's argument</p>
                  <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                    The application was delayed because the online portal
                    was unavailable, and the applicant should not be
                    disadvantaged by a technical failure.
                  </p>
                </div>
                <div className="border-t border-[#172b3a]/10 pt-5">
                  <p className="text-sm font-semibold">Respondent's counterargument</p>
                  <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                    The deadline was clearly published, and the applicant
                    was responsible for complying with the submission
                    requirements.
                  </p>
                </div>
                <div className="border-t border-[#172b3a]/10 pt-5">
                  <p className="text-sm font-semibold">Possible response</p>
                  <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                    The applicant may argue that compliance was prevented
                    by circumstances outside their control, subject to
                    evidence and the applicable rules.
                  </p>
                </div>
              </div>
            </div>

            <h3 className="mt-7 font-serif text-xl">How to prepare for counterarguments</h3>
            <ol className="my-5 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
              <li>Identify the strongest argument the opposing side could make.</li>
              <li>Check whether that argument is supported by the facts and law.</li>
              <li>Identify weaknesses or limitations in its legal reasoning.</li>
              <li>Prepare a response supported by legal authority.</li>
              <li>Be prepared to acknowledge a valid point rather than making an indefensible claim.</li>
            </ol>
          </section>

          <section id="practical-example" className="scroll-mt-8">
            <SectionLabel number="10" />
            <h2 className="section-heading">Practical example: framing legal issues</h2>
            <p className="body-copy">
              Consider a fictional dispute involving a public university
              and a student whose scholarship application has been rejected.
            </p>

            <div className="my-7 border border-[#172b3a]/10 bg-[#fbf9f4] p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
                Factual background
              </p>
              <h3 className="mt-4 font-serif text-2xl">The Scholarship Dispute</h3>
              <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                A university publishes scholarship rules requiring all
                applicants to submit supporting documents by a specified
                date. A student submits the documents after the deadline
                and claims that the online portal was inaccessible on
                the final day.
              </p>
              <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                The university rejects the application under its published
                rules. The student challenges the decision, arguing that
                the rejection was unfair.
              </p>
            </div>

            <h3 className="font-serif text-xl">Step 1: Identify the central dispute</h3>
            <p className="body-copy">
              The central dispute concerns the legality of the university's
              rejection and the significance of the alleged technical
              difficulty.
            </p>

            <h3 className="mt-7 font-serif text-xl">Step 2: Frame the issues</h3>
            <div className="my-5 space-y-4">
              {[
                ["Issue 1", "Whether the university's rejection of the scholarship application was consistent with the applicable scholarship rules."],
                ["Issue 2", "Whether the alleged unavailability of the online portal has legal significance in assessing the student's late submission."],
                ["Issue 3", "Whether the student is entitled to any remedy under the applicable law and regulations."],
              ].map(([label, issue]) => (
                <div key={label} className="border-l-2 border-[#b69a65] bg-[#fbf9f4] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a48750]">{label}</p>
                  <p className="mt-2 text-sm leading-7 text-[#172b3a]/75">{issue}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-7 font-serif text-xl">Step 3: Develop both sides</h3>
            <div className="my-6 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                <p className="font-semibold">Student's possible position</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#172b3a]/65">
                  <li>The technical problem prevented timely submission.</li>
                  <li>The university should consider the circumstances.</li>
                  <li>The rejection may require examination under applicable fairness principles.</li>
                </ul>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                <p className="font-semibold">University's possible position</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#172b3a]/65">
                  <li>The deadline was published in advance.</li>
                  <li>The rules applied equally to applicants.</li>
                  <li>The university acted within its authority and followed the applicable procedure.</li>
                </ul>
              </div>
            </div>

            <h3 className="mt-7 font-serif text-xl">Step 4: Identify the research required</h3>
            <ul className="my-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[#172b3a]/70">
              <li>The scholarship rules and university regulations.</li>
              <li>Applicable principles governing administrative decisions.</li>
              <li>Relevant authorities on procedural fairness, where applicable.</li>
              <li>The legal standards governing the requested remedy.</li>
            </ul>

            <div className="mt-7 bg-[#eae5d9] p-6">
              <p className="font-semibold">Key learning point</p>
              <p className="mt-2 text-sm leading-7 text-[#172b3a]/70">
                The purpose of framing issues is not to decide the case
                immediately. It is to identify the legal questions that
                both sides must address through research and reasoned
                submissions.
              </p>
            </div>
          </section>

          <section id="practice-exercise" className="scroll-mt-8">
            <SectionLabel number="11" />
            <h2 className="section-heading">Practice exercise</h2>
            <p className="body-copy">
              Use the following fictional problem to practise identifying
              legal issues and developing arguments.
            </p>

            <div className="my-7 bg-[#172b3a] p-6 text-[#f6f3eb] md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c9ad78]">
                Practice problem
              </p>
              <h3 className="mt-4 font-serif text-2xl">The Municipal Permission Dispute</h3>
              <p className="mt-4 text-sm leading-7 text-[#f6f3eb]/75">
                A municipal authority grants permission to a business to
                operate a commercial establishment in a particular area.
                After receiving complaints from local residents, the
                authority suspends the permission without first giving
                the business an opportunity to respond.
              </p>
              <p className="mt-3 text-sm leading-7 text-[#f6f3eb]/75">
                The business challenges the suspension, arguing that the
                authority acted without following the required procedure.
                The authority argues that the suspension was necessary
                to protect public interest.
              </p>

              <div className="mt-6 border-t border-[#f6f3eb]/15 pt-6">
                <p className="font-semibold">Your tasks</p>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-[#f6f3eb]/75">
                  <li>Identify the main legal dispute.</li>
                  <li>Frame at least two legal issues.</li>
                  <li>Identify one possible sub-issue.</li>
                  <li>Develop one argument for the business.</li>
                  <li>Develop one counterargument for the authority.</li>
                  <li>Identify the legal materials you would research.</li>
                </ol>

                <details className="mt-6 border border-[#f6f3eb]/20 p-5">
                  <summary className="cursor-pointer text-sm font-semibold text-[#c9ad78]">
                    Reveal suggested analysis
                  </summary>
                  <div className="mt-4 space-y-4 text-sm leading-7 text-[#f6f3eb]/75">
                    <div>
                      <p className="font-semibold text-[#c9ad78]">Possible Issue 1</p>
                      <p className="mt-1">
                        Whether the municipal authority had legal power to
                        suspend the permission in the circumstances.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#c9ad78]">Possible Issue 2</p>
                      <p className="mt-1">
                        Whether the authority was required to provide the
                        business an opportunity to respond before suspending
                        the permission.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#c9ad78]">Possible sub-issue</p>
                      <p className="mt-1">
                        Whether any recognised exception permitted immediate
                        action without a prior hearing.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#c9ad78]">Business's argument</p>
                      <p className="mt-1">
                        The authority may have failed to follow a legally
                        required procedure before taking an adverse decision.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#c9ad78]">Authority's counterargument</p>
                      <p className="mt-1">
                        The authority may argue that the governing law
                        authorised urgent action in the circumstances.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#c9ad78]">Research materials</p>
                      <p className="mt-1">
                        Applicable municipal legislation, licensing rules,
                        procedural requirements and relevant judicial
                        decisions.
                      </p>
                    </div>
                    <p className="text-[#c9ad78]">
                      These are possible starting points. The final arguments
                      depend on the actual legislation and complete facts.
                    </p>
                  </div>
                </details>
              </div>
            </div>
          </section>

          <section id="knowledge-check" className="scroll-mt-8">
            <SectionLabel number="12" />
            <h2 className="section-heading">Test your understanding</h2>
            <p className="body-copy">
              Answer all five questions to assess your understanding of
              legal issue identification and argument framing.
            </p>
            <KnowledgeCheck />
          </section>

          <div className="border-t border-[#172b3a]/15 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
              Topic 03 complete
            </p>
            <h3 className="mt-3 font-serif text-2xl">
              Ready to research your moot problem?
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#172b3a]/65">
              The next topic explains how to conduct focused legal research
              for moot court, locate authoritative sources and use legal
              authorities to support written and oral submissions.
            </p>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/moot-court/understanding-moot-problems-and-facts"
                className="text-sm text-[#172b3a]/65 hover:text-[#b69a65]"
              >
                ← Previous: Understanding Moot Problems
              </Link>
              <Link
                href="/moot-court/legal-research-for-moot-court"
                className="inline-flex items-center justify-center bg-[#172b3a] px-6 py-3 text-sm font-semibold text-[#f6f3eb] transition hover:bg-[#29465a]"
              >
                Next: Legal Research for Moot Court
                <span className="ml-3">→</span>
              </Link>
            </div>
          </div>
        </article>
      </div>

      <footer className="bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <p className="font-serif text-xl">JurisGuide</p>
            <p className="mt-1 text-xs text-[#f6f3eb]/50">
              Structured learning for legal writing, research and advocacy.
            </p>
          </div>
          <p className="text-xs text-[#f6f3eb]/50">
            Educational resource · Verify applicable laws and competition rules.
          </p>
        </div>
      </footer>
    </main>
  );
}

function SectionLabel({ number }: { number: string }) {
  return (
    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
      Section {number}
    </p>
  );
}

function KnowledgeCheck() {
  const [answers, setAnswers] = React.useState<number[]>([]);
  const [submitted, setSubmitted] = React.useState(false);

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  return (
    <div className="mt-8 space-y-7">
      {questions.map((question, index) => (
        <div key={index} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#b69a65]">
            Question {index + 1} of {questions.length}
          </p>
          <h3 className="mt-3 font-serif text-lg leading-relaxed">
            {question.question}
          </h3>

          <div className="mt-5 space-y-3">
            {question.options.map((option, optionIndex) => {
              const selected = answers[index] === optionIndex;
              const correct = question.answer === optionIndex;

              let style = "border-[#172b3a]/10 hover:border-[#b69a65]/60";

              if (selected) {
                style = "border-[#b69a65] bg-[#eae5d9]";
              }

              if (submitted && correct) {
                style = "border-[#52765d] bg-[#e8efe7]";
              } else if (submitted && selected && !correct) {
                style = "border-[#a45e53] bg-[#f3e8e5]";
              }

              return (
                <button
                  key={optionIndex}
                  type="button"
                  disabled={submitted}
                  onClick={() => {
                    setAnswers((previous) => {
                      const updated = [...previous];
                      updated[index] = optionIndex;
                      return updated;
                    });
                  }}
                  className={`flex w-full items-start gap-3 border p-4 text-left text-sm leading-6 transition ${style} ${
                    submitted ? "cursor-default" : "cursor-pointer"
                  }`}
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-current text-xs">
                    {String.fromCharCode(65 + optionIndex)}
                  </span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          {submitted && (
            <div className="mt-4 border-t border-[#172b3a]/10 pt-4">
              <p className="text-sm font-semibold text-[#52765d]">
                {answers[index] === question.answer
                  ? "Correct answer"
                  : "Review this answer"}
              </p>
              <p className="mt-2 text-sm leading-6 text-[#172b3a]/65">
                {question.explanation}
              </p>
            </div>
          )}
        </div>
      ))}

      {submitted ? (
        <div className="border border-[#172b3a]/10 bg-[#eae5d9] p-6">
          <p className="font-serif text-2xl">
            Your score: {score} / {questions.length}
          </p>
          <p className="mt-2 text-sm text-[#172b3a]/70">
            {score === questions.length
              ? "Excellent. You have understood the key concepts."
              : score >= 3
                ? "Good progress. Review the explanations for the questions you missed."
                : "Review the topic and try the questions again."}
          </p>
          <button
            type="button"
            onClick={() => {
              setAnswers([]);
              setSubmitted(false);
            }}
            className="mt-5 border border-[#172b3a] px-5 py-2.5 text-sm font-semibold transition hover:bg-[#172b3a] hover:text-[#f6f3eb]"
          >
            Try again
          </button>
        </div>
      ) : (
        <div>
          <button
            type="button"
            disabled={answers.length !== questions.length || answers.some((answer) => answer === undefined)}
            onClick={() => setSubmitted(true)}
            className="bg-[#172b3a] px-7 py-3 text-sm font-semibold text-[#f6f3eb] transition hover:bg-[#29465a] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Submit answers
          </button>
          <p className="mt-3 text-xs text-[#172b3a]/50">
            Answer all five questions before submitting.
          </p>
        </div>
      )}
    </div>
  );
}
