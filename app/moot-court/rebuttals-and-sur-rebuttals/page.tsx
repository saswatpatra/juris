"use client";

/* eslint-disable react/no-unescaped-entities */

import React, { useState } from "react";
import Link from "next/link";

const contents = [
  ["01", "Understanding rebuttals and sur-rebuttals"],
  ["02", "Purpose and importance"],
  ["03", "Understanding the opposing arguments"],
  ["04", "Identifying weaknesses and inconsistencies"],
  ["05", "Preparing an effective rebuttal"],
  ["06", "Structuring a rebuttal"],
  ["07", "Using legal authorities and evidence"],
  ["08", "Understanding sur-rebuttals"],
  ["09", "Responding to new arguments"],
  ["10", "Professional conduct and courtroom etiquette"],
  ["11", "Common mistakes and how to avoid them"],
  ["12", "Practice and preparation"],
];

const questions = [
  {
    question: "What is the primary purpose of a rebuttal in moot court?",
    options: [
      "To repeat the entire original submission.",
      "To respond to and challenge relevant arguments made by the opposing side.",
      "To introduce unrelated legal issues.",
      "To criticise the opposing speaker personally.",
    ],
    answer: 1,
    explanation:
      "A rebuttal addresses relevant arguments advanced by the opposing side. It should focus on legal reasoning, factual interpretation and weaknesses in the opponent's position.",
  },
  {
    question: "Which approach makes a rebuttal more effective?",
    options: [
      "Addressing every sentence spoken by the opponent.",
      "Making personal comments about opposing counsel.",
      "Selecting important arguments and responding with relevant reasoning and authority.",
      "Repeating memorised submissions without considering the opponent's position.",
    ],
    answer: 2,
    explanation:
      "An effective rebuttal is selective and focused. It prioritises important issues and responds with accurate legal reasoning.",
  },
  {
    question: "What distinguishes a sur-rebuttal from a rebuttal?",
    options: [
      "A sur-rebuttal is always longer.",
      "A sur-rebuttal allows a party to respond to relevant matters raised in the rebuttal.",
      "A sur-rebuttal replaces the original memorial.",
      "A sur-rebuttal is delivered before the opposing side speaks.",
    ],
    answer: 1,
    explanation:
      "A sur-rebuttal is generally a limited response to matters raised during the rebuttal. Its availability and scope depend on the competition rules.",
  },
  {
    question: "What should a mooter do if the opposing side accurately identifies a weakness?",
    options: [
      "Deny the weakness regardless of the law.",
      "Invent an authority to support the original position.",
      "Consider the point honestly and explain any legally sustainable distinction or limitation.",
      "Ignore the argument completely.",
    ],
    answer: 2,
    explanation:
      "A strong advocate responds honestly. If a distinction or limitation exists, explain it accurately. Do not misrepresent the law.",
  },
  {
    question: "When should a mooter introduce a new argument during rebuttal?",
    options: [
      "Whenever there is remaining speaking time.",
      "Whenever the original argument seems weak.",
      "Only when permitted by the competition rules and relevant to the response.",
      "Whenever the opponent mentions an unfamiliar case.",
    ],
    answer: 2,
    explanation:
      "Rebuttal is not automatically an opportunity to introduce an entirely new case. Follow the competition rules and keep the response relevant to the opposing submissions.",
  },
];

export default function RebuttalsAndSurRebuttalsPage() {
  const [answers, setAnswers] = useState<number[]>(
    Array(questions.length).fill(-1)
  );
  const [submitted, setSubmitted] = useState(false);

  const score = answers.reduce(
    (total, answer, index) =>
      total + (answer === questions[index].answer ? 1 : 0),
    0
  );

  const selectAnswer = (questionIndex: number, optionIndex: number) => {
    if (submitted) return;

    setAnswers((previous) =>
      previous.map((answer, index) =>
        index === questionIndex ? optionIndex : answer
      )
    );
  };

  const resetQuiz = () => {
    setAnswers(Array(questions.length).fill(-1));
    setSubmitted(false);
  };

  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10 bg-[#fbf9f4]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="font-serif text-2xl font-bold tracking-tight">
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>

          <Link
            href="/moot-court"
            className="text-sm font-medium text-[#52616a] transition hover:text-[#b18e50]"
          >
            ← Moot Court
          </Link>
        </div>
      </header>

      <section className="border-b border-[#172b3a]/10 bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#c5aa78]">
            Section 05 · Practical Legal Skills
          </p>

          <p className="mb-4 text-sm text-[#c5aa78]">Topic 09</p>

          <h1 className="max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            Rebuttals and Sur-rebuttals
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#d3d9d9] md:text-lg">
            Learn how to respond to opposing submissions, challenge
            arguments through legal reasoning and deliver focused
            rebuttals without losing sight of your central case.
          </p>

          <div className="mt-10 flex flex-wrap gap-3 text-xs text-[#d3d9d9]">
            <span className="border border-white/20 px-4 py-2">Understand</span>
            <span className="border border-white/20 px-4 py-2">Develop</span>
            <span className="border border-white/20 px-4 py-2">Apply</span>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-10">
        <aside className="h-fit lg:sticky lg:top-8">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#9b8152]">
            On this page
          </p>

          <nav className="space-y-3">
            {contents.map(([number, title]) => (
              <a
                key={number}
                href={`#section-${number}`}
                className="flex gap-3 text-sm leading-5 text-[#52616a] transition hover:text-[#a0834f]"
              >
                <span className="font-semibold text-[#b69a65]">
                  {number}
                </span>
                {title}
              </a>
            ))}

            <a
              href="#knowledge-check"
              className="block border-t border-[#172b3a]/10 pt-4 text-sm font-semibold text-[#9b8152]"
            >
              Knowledge check
            </a>
          </nav>
        </aside>

        <article className="min-w-0 max-w-3xl">
          <div className="mb-12 border-l-2 border-[#b69a65] bg-[#eee9dc] px-6 py-5">
            <p className="font-serif text-xl leading-8">
              Advocacy does not end after presenting your own arguments.
              You must also be able to examine the opposing position,
              identify its weaknesses and respond with clear legal reasoning.
            </p>
          </div>

          <section id="section-01" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              01 · FOUNDATION
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Understanding rebuttals and sur-rebuttals
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                In a moot court hearing, both sides present arguments
                supporting their respective positions. After the principal
                submissions, the competition procedure may provide an
                opportunity for one side to respond to arguments made by
                the other.
              </p>

              <p>
                A rebuttal is a focused response to relevant arguments
                presented by the opposing side. It allows a speaker to
                identify weaknesses, challenge interpretations and explain
                why the opposing position should not be accepted.
              </p>

              <p>
                A sur-rebuttal is generally a further response to matters
                raised during the rebuttal. It is usually narrower in scope
                and may be available only to the party permitted by the
                competition rules.
              </p>

              <p>
                These stages are not simply additional opportunities to
                repeat arguments. Their value lies in addressing what has
                actually been said during the hearing.
              </p>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#9b8152]">
                  Rebuttal
                </p>
                <h3 className="mb-3 font-serif text-xl">Respond and challenge</h3>
                <p className="text-sm leading-7 text-[#52616a]">
                  Addresses relevant arguments made by the opposing side
                  during the hearing.
                </p>
              </div>

              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#9b8152]">
                  Sur-rebuttal
                </p>
                <h3 className="mb-3 font-serif text-xl">Clarify and defend</h3>
                <p className="text-sm leading-7 text-[#52616a]">
                  Responds to relevant matters raised in the rebuttal,
                  where the rules permit it.
                </p>
              </div>
            </div>
          </section>

          <section id="section-02" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              02 · PURPOSE
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Purpose and importance
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Rebuttals allow a mooter to engage directly with the
                opposing case. Instead of presenting a prepared argument
                in isolation, the speaker must demonstrate an understanding
                of the other side's legal position.
              </p>

              <p>
                An effective rebuttal can help clarify disputed issues,
                expose gaps in legal reasoning, distinguish authorities
                and explain why an opposing interpretation should not
                determine the outcome.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Testing the strength of arguments
              </h3>

              <p>
                An argument may appear convincing when presented alone.
                Rebuttal tests whether it remains persuasive when examined
                against competing legal principles and factual interpretations.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Demonstrating adaptability
              </h3>

              <p>
                The opposing side may raise a point that was not anticipated.
                Responding effectively requires flexibility, understanding
                and the ability to reason under time constraints.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Helping the bench identify the real dispute
              </h3>

              <p>
                A focused rebuttal can explain where the parties genuinely
                disagree and why the difference matters to the legal outcome.
              </p>
            </div>
          </section>

          <section id="section-03" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              03 · ANALYSIS
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Understanding the opposing arguments
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                A strong rebuttal begins with listening. You cannot respond
                effectively to an argument that you have misunderstood.
              </p>

              <p>
                During the opposing submissions, identify the central
                propositions being advanced. Pay particular attention to
                the legal rules, authorities, factual assumptions and
                remedies relied upon.
              </p>

              <p>
                Do not attempt to write down every sentence. Record the
                important points and note how they relate to the issues
                in the moot proposition.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Identify the central proposition
              </h3>

              <p>
                Ask yourself what the opposing counsel is actually trying
                to establish. Identify the conclusion they want the bench
                to reach and the reasoning used to support it.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Examine the supporting reasoning
              </h3>

              <p>
                Consider whether the cited authority supports the stated
                proposition, whether the facts have been interpreted
                accurately and whether the conclusion follows logically.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Prioritise important issues
              </h3>

              <p>
                Focus on arguments that directly affect the outcome.
                Minor differences in wording or insignificant factual
                details may not deserve valuable rebuttal time.
              </p>
            </div>
          </section>

          <section id="section-04" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              04 · CRITICAL ANALYSIS
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Identifying weaknesses and inconsistencies
            </h2>

            <p className="mb-6 leading-8 text-[#465660]">
              A useful rebuttal does more than disagree. It explains
              precisely why an opposing argument is legally or factually
              unconvincing.
            </p>

            <div className="space-y-4">
              {[
                [
                  "Incorrect legal interpretation",
                  "The opposing side may misunderstand the wording, scope or application of a statutory provision or legal principle.",
                ],
                [
                  "Misapplication of precedent",
                  "A cited judgment may involve materially different facts or address a different legal issue.",
                ],
                [
                  "Unsupported factual assumptions",
                  "An argument may depend on facts that are not established by the moot proposition.",
                ],
                [
                  "Incomplete reasoning",
                  "The conclusion may not follow from the legal rule or factual material presented.",
                ],
                [
                  "Failure to address an exception",
                  "The opposing interpretation may overlook a statutory exception, limitation or relevant qualification.",
                ],
                [
                  "Inconsistency within submissions",
                  "Two propositions advanced by the opposing side may conflict with each other or rely on incompatible assumptions.",
                ],
              ].map(([heading, description]) => (
                <div
                  key={heading}
                  className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5"
                >
                  <h3 className="mb-2 font-semibold">{heading}</h3>
                  <p className="text-sm leading-7 text-[#52616a]">
                    {description}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 leading-8 text-[#465660]">
              Remember that identifying a possible weakness is only the
              beginning. You must explain why it matters and connect it
              to the issue being argued before the court.
            </p>
          </section>

          <section id="section-05" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              05 · PREPARATION
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Preparing an effective rebuttal
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Rebuttal preparation should begin before the oral hearing.
                Once you understand your own arguments, consider how the
                opposing side is likely to challenge them.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Anticipate counterarguments
              </h3>

              <p>
                For every major submission, identify the strongest argument
                that the opposing side could advance. Consider adverse
                authorities, alternative interpretations and difficult facts.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Prepare responses, not scripts
              </h3>

              <p>
                Prepare the legal reasoning and supporting authorities
                needed to answer likely challenges. Avoid memorising long
                responses that may not fit the actual argument made during
                the hearing.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Organise supporting materials
              </h3>

              <p>
                Keep relevant statutory provisions, case references and
                important proposition paragraphs accessible in accordance
                with the competition rules.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Coordinate with your team
              </h3>

              <p>
                Where team communication is permitted, agree on the major
                issues, likely counterarguments and the responsibilities
                of each speaker. Do not assume that every competition
                permits communication during the hearing.
              </p>
            </div>
          </section>

          <section id="section-06" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              06 · DELIVERY
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Structuring a rebuttal
            </h2>

            <p className="mb-6 leading-8 text-[#465660]">
              A clear structure helps the bench follow your response.
              The following approach can be adapted to the time available
              and the nature of the opposing argument.
            </p>

            <div className="space-y-4">
              {[
                [
                  "1. Identify the opposing argument",
                  "Briefly identify the specific proposition or submission you are addressing.",
                ],
                [
                  "2. State your response",
                  "Explain whether you disagree with the proposition, its application or the conclusion drawn from it.",
                ],
                [
                  "3. Provide legal reasoning",
                  "Explain the relevant principle, statutory wording, factual distinction or logical problem.",
                ],
                [
                  "4. Support your position",
                  "Refer to an appropriate authority or relevant material from the proposition.",
                ],
                [
                  "5. Connect to the relief sought",
                  "Explain why the point supports your side's position on the issue before the court.",
                ],
              ].map(([heading, description]) => (
                <div
                  key={heading}
                  className="border-b border-[#172b3a]/10 pb-4"
                >
                  <h3 className="mb-2 font-semibold">{heading}</h3>
                  <p className="text-sm leading-7 text-[#52616a]">
                    {description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 bg-[#172b3a] p-6 text-[#f6f3eb]">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#c5aa78]">
                Illustrative example
              </p>

              <p className="mb-3 text-sm leading-7 text-[#d3d9d9]">
                Opposing counsel: "The provision should be interpreted
                broadly because its language supports a wider application."
              </p>

              <p className="font-serif text-lg leading-8">
                "My Lord, the opposing submission does not sufficiently
                account for the statutory limitation relevant to this issue.
                The provision must be interpreted in the context of its
                complete wording and the applicable legal framework.
                Therefore, a broader interpretation cannot be accepted
                without examining that limitation."
              </p>

              <p className="mt-4 text-xs leading-6 text-[#b9c3c6]">
                This is a structural illustration only. The actual
                statutory interpretation must be supported by the relevant
                legislation and verified authorities.
              </p>
            </div>
          </section>

          <section id="section-07" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              07 · LEGAL SUPPORT
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Using legal authorities and evidence
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Legal authorities can strengthen a rebuttal, but only
                when they genuinely support the proposition being advanced.
                A long list of case names is not a substitute for legal
                analysis.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Verify the authority
              </h3>

              <p>
                Check the judgment, relevant paragraphs, legal principle
                and subsequent treatment where relevant. Do not rely only
                on a summary or an opponent's description of a case.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Distinguish opposing authorities
              </h3>

              <p>
                If an authority cited by the opposing side appears adverse,
                examine its material facts, legal issue and holding.
                Explain a distinction only when it is supported by the
                actual judgment.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Use statutory language accurately
              </h3>

              <p>
                Where the dispute concerns legislation, refer to the
                applicable provision and explain how its wording supports
                your interpretation.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Respect the evidentiary record
              </h3>

              <p>
                Do not introduce unsupported facts or treat assumptions
                as established evidence. Work within the proposition and
                the materials permitted by the competition.
              </p>
            </div>
          </section>

          <section id="section-08" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              08 · SUR-REBUTTAL
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Understanding sur-rebuttals
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                A sur-rebuttal is a further response made after a rebuttal,
                where the competition procedure provides for it. It is
                generally intended to address relevant points introduced
                or developed during the rebuttal.
              </p>

              <p>
                It should not become a second full set of principal
                submissions. Its purpose is narrower: to clarify a disputed
                point, correct a material mischaracterisation or respond
                to a new argument within the permitted scope.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Limited scope
              </h3>

              <p>
                A sur-rebuttal is generally not an unrestricted opportunity
                to reopen every issue. The applicable rules determine who
                may deliver it, how much time is available and what matters
                may be addressed.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Focused response
              </h3>

              <p>
                Identify the precise point requiring a response. Avoid
                repeating the original submissions or raising unrelated
                issues.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Procedural compliance
              </h3>

              <p>
                Some competitions may prescribe a particular order or
                restrict sur-rebuttal entirely. Never assume that the
                procedure is identical across all moot court competitions.
              </p>
            </div>
          </section>

          <section id="section-09" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              09 · NEW ARGUMENTS
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Responding to new arguments
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                During a rebuttal, opposing counsel may raise a point that
                was not clearly addressed in the principal submissions.
                The first task is to determine whether the point is genuinely
                new or simply a different explanation of an argument already
                advanced.
              </p>

              <p>
                A new legal authority, a different interpretation or a
                fresh factual assumption may require a response. However,
                the opportunity to respond depends on the competition's
                procedural rules.
              </p>

              <p>
                If permitted, address the point directly. Explain whether
                it is relevant, whether it is supported by the legal
                materials and whether it changes the analysis.
              </p>

              <p>
                If the point is outside the permitted scope, do not
                automatically attempt to introduce a new case or argument
                in response. Follow the prescribed procedure and seek
                clarification from the bench where appropriate.
              </p>

              <p>
                The objective is to protect the integrity of the argument,
                not to expand the hearing into an unlimited exchange of
                submissions.
              </p>
            </div>
          </section>

          <section id="section-10" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              10 · PROFESSIONAL CONDUCT
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Professional conduct and courtroom etiquette
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Rebuttal can involve direct disagreement, but it must remain
                professional. The strength of your response should come
                from legal reasoning rather than personal criticism.
              </p>

              <p>
                Address the bench respectfully and follow the forms of
                address prescribed by the competition. Do not interrupt
                the opposing speaker or make dismissive comments about
                their submissions.
              </p>

              <p>
                Avoid exaggerated claims such as saying that an argument
                is completely baseless unless you can substantiate that
                conclusion. Identify the actual legal or factual problem.
              </p>

              <p>
                Maintain composure when your own arguments are challenged.
                A disagreement from the opposing side or a difficult
                question from the bench should not affect your professional
                manner.
              </p>

              <p>
                Follow the competition rules on time limits, speaker
                allocation, sur-rebuttal, permitted materials and
                communication between team members.
              </p>
            </div>
          </section>

          <section id="section-11" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              11 · COMMON ERRORS
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Common mistakes and how to avoid them
            </h2>

            <div className="overflow-hidden border border-[#172b3a]/10">
              {[
                [
                  "Repeating the original submissions",
                  "Focus on the opposing argument and explain why it should not be accepted.",
                ],
                [
                  "Responding to every minor point",
                  "Prioritise the arguments that materially affect the issues and outcome.",
                ],
                [
                  "Misrepresenting opposing authorities",
                  "Read and verify the actual judgment before challenging its relevance.",
                ],
                [
                  "Introducing unrelated arguments",
                  "Keep the response connected to the opposing submissions and permitted scope.",
                ],
                [
                  "Making personal remarks",
                  "Challenge the reasoning, not the person presenting it.",
                ],
                [
                  "Exceeding time limits",
                  "Practise concise responses and understand the competition's timing rules.",
                ],
                [
                  "Ignoring a valid weakness",
                  "Acknowledge the point honestly and explain any legally sustainable response.",
                ],
                [
                  "Assuming sur-rebuttal is always available",
                  "Check the specific competition handbook and follow its procedure.",
                ],
              ].map(([mistake, correction], index) => (
                <div
                  key={mistake}
                  className={`grid gap-3 p-5 md:grid-cols-[1fr_1.5fr] ${
                    index % 2 === 0 ? "bg-[#fbf9f4]" : "bg-[#eee9dc]"
                  }`}
                >
                  <p className="font-semibold text-[#172b3a]">{mistake}</p>
                  <p className="text-sm leading-7 text-[#52616a]">
                    {correction}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="section-12" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              12 · PRACTICE
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Practice and preparation
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Rebuttal skills improve when you regularly practise
                analysing arguments rather than simply memorising
                submissions.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Practise both sides
              </h3>

              <p>
                Prepare arguments for the petitioner and respondent.
                Understanding the opposing side helps you anticipate
                challenges and identify weaknesses in your own position.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Conduct mock rebuttal rounds
              </h3>

              <p>
                Ask a teammate to present an opposing argument and
                practise responding within a fixed time. Change the
                arguments in each round so that you learn to adapt.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Build a counterargument register
              </h3>

              <p>
                Record the main arguments likely to be raised against
                your position, the legal authorities relevant to each
                issue and possible responses.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Review your performance
              </h3>

              <p>
                After practice, assess whether your response was relevant,
                accurate, concise and supported by authority. Identify
                whether you addressed the strongest opposing argument
                or avoided it.
              </p>
            </div>
          </section>

          <section className="mb-14 border border-[#b69a65]/40 bg-[#eee9dc] p-7">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#9b8152]">
              Practical exercise
            </p>

            <h2 className="mb-4 font-serif text-2xl">
              Prepare a rebuttal
            </h2>

            <p className="mb-4 leading-8 text-[#465660]">
              Imagine you represent the respondent. The petitioner argues
              that a particular statutory provision should receive a broad
              interpretation because it would provide greater protection
              to the affected party.
            </p>

            <blockquote className="mb-5 border-l-2 border-[#b69a65] pl-5 font-serif text-xl leading-8">
              "The purpose of the legislation requires the court to adopt
              the widest possible interpretation of this provision."
            </blockquote>

            <p className="mb-4 text-sm font-semibold text-[#172b3a]">
              Prepare your response by considering:
            </p>

            <ol className="mb-5 list-decimal space-y-2 pl-5 text-sm leading-7 text-[#52616a]">
              <li>What is the actual legal proposition being advanced?</li>
              <li>Does the statutory wording support that interpretation?</li>
              <li>Are there relevant limitations or exceptions?</li>
              <li>Does the purpose of legislation resolve the interpretation?</li>
              <li>What verified authority supports your response?</li>
            </ol>

            <p className="mb-3 text-sm font-semibold text-[#172b3a]">
              Suggested response approach
            </p>

            <p className="text-sm leading-7 text-[#52616a]">
              Acknowledge the importance of legislative purpose, then
              explain why interpretation must also consider the actual
              statutory language, context and applicable legal principles.
              Identify the relevant limitation and explain why the
              opposing interpretation may extend beyond what the
              provision permits.
            </p>

            <p className="mt-5 text-xs text-[#7b7569]">
              This is an illustrative advocacy exercise, not a conclusion
              about any particular statute or dispute.
            </p>
          </section>

          <section
            id="knowledge-check"
            className="scroll-mt-8 border-t border-[#172b3a]/15 pt-12"
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#a0834f]">
              Test your understanding
            </p>

            <h2 className="mb-3 font-serif text-3xl">Knowledge check</h2>

            <p className="mb-8 leading-7 text-[#52616a]">
              Answer all five questions to review your understanding of
              rebuttals and sur-rebuttals.
            </p>

            <div className="space-y-8">
              {questions.map((item, questionIndex) => (
                <div
                  key={questionIndex}
                  className="border-b border-[#172b3a]/10 pb-7"
                >
                  <p className="mb-4 font-semibold leading-7">
                    <span className="mr-2 text-[#a0834f]">
                      {String(questionIndex + 1).padStart(2, "0")}.
                    </span>
                    {item.question}
                  </p>

                  <div className="space-y-3">
                    {item.options.map((option, optionIndex) => {
                      const selected = answers[questionIndex] === optionIndex;
                      const correct = item.answer === optionIndex;

                      let optionStyle =
                        "border-[#172b3a]/15 bg-[#fbf9f4] hover:border-[#b69a65]";

                      if (submitted && correct) {
                        optionStyle = "border-green-700 bg-green-50";
                      } else if (submitted && selected && !correct) {
                        optionStyle = "border-red-600 bg-red-50";
                      } else if (selected) {
                        optionStyle = "border-[#b69a65] bg-[#eee9dc]";
                      }

                      return (
                        <button
                          type="button"
                          key={optionIndex}
                          onClick={() =>
                            selectAnswer(questionIndex, optionIndex)
                          }
                          disabled={submitted}
                          className={`flex w-full items-start gap-3 border p-4 text-left text-sm leading-6 transition ${optionStyle} disabled:cursor-default`}
                        >
                          <span className="font-semibold text-[#a0834f]">
                            {String.fromCharCode(65 + optionIndex)}.
                          </span>

                          <span>{option}</span>
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="mt-4 bg-[#eee9dc] p-4 text-sm leading-7 text-[#52616a]">
                      <p className="mb-1 font-semibold text-[#172b3a]">
                        {answers[questionIndex] === item.answer
                          ? "Correct"
                          : "Not quite"}
                      </p>
                      {item.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!submitted ? (
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setSubmitted(true)}
                  disabled={answers.some((answer) => answer === -1)}
                  className="bg-[#172b3a] px-7 py-3 text-sm font-semibold text-[#f6f3eb] transition hover:bg-[#294354] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Submit answers
                </button>

                {answers.some((answer) => answer === -1) && (
                  <p className="mt-3 text-xs text-[#7b7569]">
                    Answer all five questions to submit.
                  </p>
                )}
              </div>
            ) : (
              <div className="mt-8 border border-[#b69a65]/40 bg-[#eee9dc] p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#9b8152]">
                  Your result
                </p>

                <p className="my-2 font-serif text-4xl">
                  {score} / {questions.length}
                </p>

                <p className="mb-5 text-sm text-[#52616a]">
                  {score === 5
                    ? "Excellent. You have understood the key principles covered in this lesson."
                    : score >= 3
                      ? "Good attempt. Review the explanations and revisit the relevant sections."
                      : "Review the lesson and try again to strengthen your understanding."}
                </p>

                <button
                  type="button"
                  onClick={resetQuiz}
                  className="border border-[#172b3a] px-6 py-3 text-sm font-semibold transition hover:bg-[#172b3a] hover:text-[#f6f3eb]"
                >
                  Try again
                </button>
              </div>
            )}
          </section>

          <section className="mt-14 border-t border-[#172b3a]/15 pt-10">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#a0834f]">
              Further reading and preparation
            </p>

            <ul className="space-y-3 text-sm leading-7 text-[#52616a]">
              <li>
                <a
                  href="https://www.indiacode.nic.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#9b8152] underline underline-offset-4"
                >
                  India Code
                </a>
                {" "}— consult official Central legislation relevant to your moot.
              </li>

              <li>
                <a
                  href="https://www.sci.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#9b8152] underline underline-offset-4"
                >
                  Supreme Court of India
                </a>
                {" "}— explore judgments and official court resources.
              </li>

              <li>
                <a
                  href="https://www.legislation.gov.uk/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#9b8152] underline underline-offset-4"
                >
                  UK Legislation
                </a>
                {" "}— an official source for UK legislation where relevant.
              </li>
            </ul>

            <p className="mt-6 text-xs leading-6 text-[#7b7569]">
              Always check the applicable moot proposition, competition
              handbook, jurisdiction and current legal authorities.
              Rebuttal rights, sur-rebuttal procedures, time limits and
              permitted arguments may differ between competitions.
            </p>
          </section>

          <nav className="mt-14 grid gap-4 border-t border-[#172b3a]/15 pt-8 sm:grid-cols-2">
            <Link
              href="/moot-court/answering-questions-from-the-bench"
              className="border border-[#172b3a]/15 p-5 transition hover:border-[#b69a65]"
            >
              <span className="mb-2 block text-xs uppercase tracking-wider text-[#9b8152]">
                Previous topic
              </span>

              <span className="font-serif text-lg">
                Answering Questions from the Bench
              </span>
            </Link>

            <Link
              href="/moot-court/moot-court-procedure-and-team-preparation"
              className="border border-[#172b3a]/15 p-5 text-right transition hover:border-[#b69a65]"
            >
              <span className="mb-2 block text-xs uppercase tracking-wider text-[#9b8152]">
                Next topic
              </span>

              <span className="font-serif text-lg">
                Moot Court Procedure and Team Preparation →
              </span>
            </Link>
          </nav>
        </article>
      </div>

      <footer className="border-t border-white/10 bg-[#172b3a] px-6 py-8 text-center text-sm text-[#c4cdce]">
        <p className="font-serif text-xl text-[#f6f3eb]">
          JurisGuide<span className="text-[#b69a65]">.</span>
        </p>

        <p className="mt-2">
          A learning resource for legal writing, research and advocacy.
        </p>
      </footer>
    </main>
  );
}
