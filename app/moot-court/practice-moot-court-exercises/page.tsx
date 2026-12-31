"use client";

/* eslint-disable react/no-unescaped-entities */

import React, { useState } from "react";
import Link from "next/link";

const contents = [
  ["01", "Purpose of practical moot exercises"],
  ["02", "Exercise: analysing a moot proposition"],
  ["03", "Exercise: identifying legal issues"],
  ["04", "Exercise: developing legal arguments"],
  ["05", "Exercise: finding and using authorities"],
  ["06", "Exercise: preparing a memorial outline"],
  ["07", "Exercise: structuring oral submissions"],
  ["08", "Exercise: responding to judicial questions"],
  ["09", "Exercise: rebuttal practice"],
  ["10", "Exercise: courtroom presentation"],
  ["11", "Full simulated moot court problem"],
  ["12", "Self-assessment and improvement"],
];

const questions = [
  {
    question: "What should a participant do first when receiving a moot proposition?",
    options: [
      "Immediately start writing the memorial.",
      "Read the proposition carefully and understand the facts, parties and procedural context.",
      "Search for arguments without understanding the dispute.",
      "Prepare an oral speech before identifying the issues.",
    ],
    answer: 1,
    explanation:
      "A careful reading establishes the factual and procedural foundation for identifying issues, conducting research and developing arguments.",
  },
  {
    question: "Which of the following is the strongest way to develop a legal argument?",
    options: [
      "Make a conclusion without supporting reasons.",
      "Rely entirely on personal opinion.",
      "State a legal proposition, support it with authority and apply it to the facts.",
      "Repeat the facts without analysing the law.",
    ],
    answer: 2,
    explanation:
      "A persuasive legal argument connects a legal rule or principle with reliable authority and the relevant facts.",
  },
  {
    question: "What should a speaker do when a judge asks a difficult question?",
    options: [
      "Ignore the question and continue reading.",
      "Listen carefully, identify the concern and respond directly.",
      "Immediately change the entire argument.",
      "Interrupt the judge to finish the prepared speech.",
    ],
    answer: 1,
    explanation:
      "Judicial questions require attentive and reasoned responses. A speaker should address the actual concern rather than mechanically continue a prepared submission.",
  },
  {
    question: "What is the main purpose of a rebuttal?",
    options: [
      "To introduce unrelated arguments.",
      "To repeat the entire memorial.",
      "To respond to relevant opposing submissions.",
      "To criticise the opposing speaker personally.",
    ],
    answer: 2,
    explanation:
      "A rebuttal addresses relevant arguments advanced by the opposing side and explains why they should not be accepted.",
  },
  {
    question: "Why should a moot team conduct a full practice hearing?",
    options: [
      "To avoid researching legal authorities.",
      "To test legal arguments, timing, teamwork and responses under realistic conditions.",
      "To memorise every sentence without understanding it.",
      "To replace the competition handbook.",
    ],
    answer: 1,
    explanation:
      "A simulated hearing helps identify weaknesses in legal reasoning, oral delivery, timing and coordination before the actual competition.",
  },
];

export default function PracticeMootExercisesPage() {
  const [answers, setAnswers] = useState<number[]>(
    Array(questions.length).fill(-1)
  );
  const [submitted, setSubmitted] = useState(false);
  const [revealed, setRevealed] = useState<number[]>([]);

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

  const toggleReveal = (number: number) => {
    setRevealed((previous) =>
      previous.includes(number)
        ? previous.filter((item) => item !== number)
        : [...previous, number]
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

          <p className="mb-4 text-sm text-[#c5aa78]">Topic 11</p>

          <h1 className="max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            Practice Moot Court Exercises
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#d3d9d9] md:text-lg">
            Move from understanding moot court concepts to applying them.
            Practise analysing legal problems, developing arguments,
            preparing submissions and responding to judicial questions
            through structured exercises and a simulated case.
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
              Reading about advocacy is not the same as practising it.
              Moot court skills develop through repeated application,
              constructive criticism and the ability to improve after
              mistakes.
            </p>
          </div>

          <section id="section-01" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              01 · LEARNING THROUGH PRACTICE
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Purpose of practical moot exercises
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Moot court exercises provide an opportunity to apply
                legal knowledge in a structured simulated courtroom
                environment. They help participants move beyond theoretical
                understanding and develop practical advocacy skills.
              </p>

              <p>
                A participant may understand how to identify legal issues
                but still struggle to frame them as precise questions.
                Similarly, knowing a judgment does not automatically mean
                being able to explain its relevance during oral arguments.
              </p>

              <p>
                Practical exercises help bridge this gap by requiring
                participants to analyse facts, research legal principles,
                develop submissions and respond to challenges.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Skills developed through practice
              </h3>

              <ul className="list-disc space-y-2 pl-6">
                <li>Reading and analysing hypothetical legal disputes.</li>
                <li>Identifying material facts and legal issues.</li>
                <li>Finding and evaluating legal authorities.</li>
                <li>Building structured legal arguments.</li>
                <li>Preparing written memorials and oral submissions.</li>
                <li>Answering questions from judges.</li>
                <li>Managing time and working collaboratively.</li>
              </ul>
            </div>
          </section>

          <section id="section-02" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              02 · FACTUAL ANALYSIS
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Exercise: analysing a moot proposition
            </h2>

            <p className="mb-5 leading-8 text-[#465660]">
              Read the following fictional situation and identify its
              important factual elements.
            </p>

            <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#9b8152]">
                Practice proposition
              </p>

              <p className="leading-8 text-[#465660]">
                The Government of State A introduces a law requiring all
                public universities to install a digital attendance system.
                Under the system, students must register their attendance
                using facial recognition technology. The university
                authorities state that the system is intended to prevent
                proxy attendance and improve administrative efficiency.
              </p>

              <p className="mt-4 leading-8 text-[#465660]">
                A group of students challenges the system, arguing that
                the compulsory collection and processing of facial data
                raises concerns about privacy, consent and the protection
                of personal information. The university maintains that
                the system is necessary for legitimate administrative
                purposes.
              </p>

              <p className="mt-4 text-xs leading-6 text-[#7b7569]">
                This is a fictional educational problem, not a statement
                of actual law or a real dispute.
              </p>
            </div>

            <div className="mt-7 space-y-3">
              {[
                "Identify the parties involved in the dispute.",
                "List the important facts concerning the attendance system.",
                "Distinguish established facts from the parties' claims.",
                "Identify facts that may be legally relevant to the dispute.",
                "Identify additional information that may be necessary to resolve the problem.",
              ].map((item, index) => (
                <div key={item} className="flex gap-3 text-sm leading-7">
                  <span className="font-semibold text-[#b69a65]">
                    {index + 1}.
                  </span>
                  <span className="text-[#52616a]">{item}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => toggleReveal(1)}
              className="mt-6 border border-[#172b3a] px-5 py-3 text-sm font-semibold transition hover:bg-[#172b3a] hover:text-[#f6f3eb]"
            >
              {revealed.includes(1) ? "Hide guidance" : "Reveal suggested approach"}
            </button>

            {revealed.includes(1) && (
              <div className="mt-4 border-l-2 border-[#b69a65] bg-[#eee9dc] p-5 text-sm leading-7 text-[#52616a]">
                <p className="mb-2 font-semibold text-[#172b3a]">
                  Suggested approach
                </p>
                <p>
                  The parties include the students and the university or
                  relevant government authority. Important facts include
                  compulsory use of facial recognition, collection of
                  facial data, the stated administrative purpose and the
                  students' challenge. The parties' positions concerning
                  necessity and privacy are claims that require examination.
                  Further facts may include the data retention policy,
                  available alternatives, safeguards, applicable law and
                  the consequences of refusing to participate.
                </p>
              </div>
            )}
          </section>

          <section id="section-03" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              03 · ISSUE IDENTIFICATION
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Exercise: identifying legal issues
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Legal issues identify the questions that a court must
                consider to resolve a dispute. A good issue is specific,
                legally relevant and connected to the facts.
              </p>

              <p>
                Using the fictional digital attendance problem above,
                attempt to frame the central legal questions.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Your task
              </h3>

              <ol className="list-decimal space-y-2 pl-6">
                <li>Identify the possible legal interests involved.</li>
                <li>Determine what legal rules may apply.</li>
                <li>Frame questions that require legal determination.</li>
                <li>Separate the main issue from supporting questions.</li>
              </ol>

              <p>
                Avoid writing an issue as a conclusion. For example,
                saying that the university has violated privacy rights
                assumes the result before the legal analysis has begun.
              </p>
            </div>

            <button
              type="button"
              onClick={() => toggleReveal(2)}
              className="mt-6 border border-[#172b3a] px-5 py-3 text-sm font-semibold transition hover:bg-[#172b3a] hover:text-[#f6f3eb]"
            >
              {revealed.includes(2) ? "Hide suggested issues" : "Reveal suggested issues"}
            </button>

            {revealed.includes(2) && (
              <div className="mt-4 border-l-2 border-[#b69a65] bg-[#eee9dc] p-5 text-sm leading-7 text-[#52616a]">
                <p className="mb-2 font-semibold text-[#172b3a]">
                  Possible legal issues
                </p>

                <ol className="list-decimal space-y-2 pl-5">
                  <li>
                    Whether compulsory facial recognition attendance
                    engages a legally protected right to privacy.
                  </li>
                  <li>
                    Whether the collection and processing of facial data
                    satisfies applicable legal requirements.
                  </li>
                  <li>
                    Whether the measure is justified by its stated
                    administrative objective.
                  </li>
                  <li>
                    Whether less intrusive alternatives or additional
                    safeguards should be considered.
                  </li>
                </ol>

                <p className="mt-3">
                  These are possible research questions, not established
                  legal conclusions. The applicable law and complete facts
                  must be examined before reaching an answer.
                </p>
              </div>
            )}
          </section>

          <section id="section-04" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              04 · ARGUMENT DEVELOPMENT
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Exercise: developing legal arguments
            </h2>

            <p className="mb-5 leading-8 text-[#465660]">
              A legal argument should explain why a particular legal
              conclusion follows from the applicable law and facts.
              It should not simply state what a party wants the court
              to decide.
            </p>

            <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
              <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#9b8152]">
                Argument-building framework
              </p>

              {[
                ["Proposition", "State the legal principle or proposition."],
                ["Authority", "Support it with a relevant legal source."],
                ["Application", "Explain how the principle applies to the facts."],
                ["Conclusion", "State the conclusion that follows from the analysis."],
              ].map(([heading, description], index) => (
                <div
                  key={heading}
                  className="mb-4 flex gap-4 last:mb-0"
                >
                  <span className="font-serif text-2xl text-[#b69a65]">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold">{heading}</p>
                    <p className="text-sm leading-7 text-[#52616a]">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="mb-3 mt-7 font-semibold">
              Practice question
            </h3>

            <p className="leading-8 text-[#465660]">
              Assume that the applicable legal framework recognises a
              protected interest in privacy. Develop an argument for
              the students challenging the compulsory facial recognition
              system. Then develop a counterargument for the university.
            </p>

            <button
              type="button"
              onClick={() => toggleReveal(3)}
              className="mt-6 border border-[#172b3a] px-5 py-3 text-sm font-semibold transition hover:bg-[#172b3a] hover:text-[#f6f3eb]"
            >
              {revealed.includes(3) ? "Hide example arguments" : "Reveal example arguments"}
            </button>

            {revealed.includes(3) && (
              <div className="mt-4 space-y-4 bg-[#eee9dc] p-5 text-sm leading-7 text-[#52616a]">
                <div>
                  <p className="mb-1 font-semibold text-[#172b3a]">
                    Students' possible argument
                  </p>
                  <p>
                    Compulsory facial recognition involves the processing
                    of sensitive identifying information. The university
                    should demonstrate that the system has a lawful basis,
                    serves a legitimate purpose and includes adequate
                    safeguards. The availability of less intrusive
                    alternatives may be relevant to assessing its
                    justification.
                  </p>
                </div>

                <div>
                  <p className="mb-1 font-semibold text-[#172b3a]">
                    University's possible argument
                  </p>
                  <p>
                    The system is introduced to address proxy attendance
                    and improve administrative accountability. The
                    university may argue that the measure serves a
                    legitimate objective and that appropriate limitations,
                    security measures and data handling safeguards make
                    its use justified.
                  </p>
                </div>

                <p className="text-xs">
                  These are illustrative arguments. Their legal strength
                  depends on the applicable law and the evidence in the
                  hypothetical record.
                </p>
              </div>
            )}
          </section>

          <section id="section-05" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              05 · LEGAL RESEARCH
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Exercise: finding and using authorities
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                A legal argument becomes more persuasive when it is
                supported by reliable and relevant authorities.
                Participants should identify the applicable legal
                framework before selecting judgments or secondary sources.
              </p>

              <p>
                For the fictional privacy problem, research may involve
                constitutional provisions, legislation concerning
                personal data, relevant judicial decisions and applicable
                regulations.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Research tasks
              </h3>

              <ol className="list-decimal space-y-2 pl-6">
                <li>Identify the jurisdiction and applicable legal framework.</li>
                <li>Locate relevant statutory provisions.</li>
                <li>Find judicial decisions addressing the legal issues.</li>
                <li>Check whether the authorities remain valid and relevant.</li>
                <li>Record precise citations and relevant passages.</li>
                <li>Explain how each authority supports or challenges an argument.</li>
              </ol>

              <p>
                Do not cite a judgment merely because it mentions the same
                broad topic. Explain the principle established by the
                authority and why it is relevant to the proposition.
              </p>
            </div>
          </section>

          <section id="section-06" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              06 · MEMORIAL PREPARATION
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Exercise: preparing a memorial outline
            </h2>

            <p className="mb-5 leading-8 text-[#465660]">
              A memorial presents a party's written legal submissions.
              Before drafting full arguments, prepare an outline that
              organises the case into clear sections.
            </p>

            <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
              <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#9b8152]">
                Suggested memorial structure
              </p>

              <ol className="list-decimal space-y-3 pl-5 text-sm leading-7 text-[#52616a]">
                <li>Cover page and team identification, as permitted.</li>
                <li>Table of contents.</li>
                <li>Index of authorities.</li>
                <li>Statement of jurisdiction.</li>
                <li>Statement of facts.</li>
                <li>Issues raised.</li>
                <li>Summary of arguments.</li>
                <li>Arguments advanced.</li>
                <li>Prayer or relief sought.</li>
              </ol>
            </div>

            <h3 className="mb-3 mt-7 font-semibold">
              Your drafting task
            </h3>

            <p className="leading-8 text-[#465660]">
              Prepare a one-page outline for the students' side in the
              digital attendance problem. Include the possible issues,
              the legal principles you would research and the relief
              you would request.
            </p>

            <button
              type="button"
              onClick={() => toggleReveal(4)}
              className="mt-6 border border-[#172b3a] px-5 py-3 text-sm font-semibold transition hover:bg-[#172b3a] hover:text-[#f6f3eb]"
            >
              {revealed.includes(4) ? "Hide drafting guidance" : "Reveal drafting guidance"}
            </button>

            {revealed.includes(4) && (
              <div className="mt-4 border-l-2 border-[#b69a65] bg-[#eee9dc] p-5 text-sm leading-7 text-[#52616a]">
                <p className="mb-2 font-semibold text-[#172b3a]">
                  Suggested outline
                </p>

                <p>
                  Frame the dispute around the legality and justification
                  of compulsory facial recognition. Organise the arguments
                  around the applicable privacy framework, legal basis
                  for processing, necessity, safeguards and available
                  alternatives. The requested relief could include
                  appropriate declaratory or other relief supported by
                  the applicable legal framework and facts.
                </p>
              </div>
            )}
          </section>

          <section id="section-07" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              07 · ORAL ADVOCACY
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Exercise: structuring oral submissions
            </h2>

            <p className="mb-5 leading-8 text-[#465660]">
              Oral submissions should be clear, organised and responsive.
              A speaker must communicate the important parts of the
              argument without simply reading the memorial aloud.
            </p>

            <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
              <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#9b8152]">
                Five-minute practice structure
              </p>

              {[
                ["Opening", "Introduce yourself, your side and the issues."],
                ["Main proposition", "State the central legal argument."],
                ["Supporting reasoning", "Explain the applicable principle and authority."],
                ["Application", "Connect the law with the relevant facts."],
                ["Conclusion", "Summarise the submission and requested relief."],
              ].map(([heading, description], index) => (
                <div key={heading} className="mb-4 flex gap-4 last:mb-0">
                  <span className="font-serif text-2xl text-[#b69a65]">
                    {index + 1}
                  </span>

                  <div>
                    <p className="font-semibold">{heading}</p>
                    <p className="text-sm leading-7 text-[#52616a]">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="mb-3 mt-7 font-semibold">Speaking exercise</h3>

            <p className="leading-8 text-[#465660]">
              Prepare a five-minute submission explaining why compulsory
              facial recognition may raise privacy concerns. Deliver
              the argument aloud without reading a complete written
              script. Record your presentation and assess its clarity,
              structure and timing.
            </p>
          </section>

          <section id="section-08" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              08 · JUDICIAL QUESTIONS
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Exercise: responding to judicial questions
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                During a moot hearing, judges may interrupt submissions
                to clarify legal principles, challenge assumptions or
                test the consequences of an argument.
              </p>

              <p>
                A speaker should listen carefully, identify the concern
                behind the question and respond directly. Avoid giving
                a memorised answer that does not address what the judge
                has asked.
              </p>
            </div>

            <div className="mt-6 space-y-4">
              {[
                {
                  q: "If the university has a legitimate administrative objective, why should the system be restricted?",
                  guidance:
                    "Acknowledge the objective. Explain that a legitimate objective does not automatically establish that every method of achieving it is legally justified. Address applicable safeguards, necessity and alternatives.",
                },
                {
                  q: "Would your argument change if students were given an alternative attendance method?",
                  guidance:
                    "Consider how the availability of a genuine alternative affects the analysis of compulsion, necessity and the practical impact on students.",
                },
                {
                  q: "What evidence would demonstrate that the system is necessary?",
                  guidance:
                    "Identify the evidence relevant to the stated objective, the effectiveness of the system, available alternatives and the risks associated with data processing.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="border border-[#172b3a]/15 bg-[#fbf9f4] p-5"
                >
                  <p className="font-semibold leading-7">
                    <span className="mr-2 text-[#b69a65]">
                      Q{index + 1}.
                    </span>
                    {item.q}
                  </p>

                  <button
                    type="button"
                    onClick={() => toggleReveal(10 + index)}
                    className="mt-4 text-sm font-semibold text-[#9b8152] underline underline-offset-4"
                  >
                    {revealed.includes(10 + index)
                      ? "Hide response guidance"
                      : "Reveal response guidance"}
                  </button>

                  {revealed.includes(10 + index) && (
                    <p className="mt-4 border-l-2 border-[#b69a65] bg-[#eee9dc] p-4 text-sm leading-7 text-[#52616a]">
                      {item.guidance}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section id="section-09" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              09 · REBUTTAL PRACTICE
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Exercise: rebuttal practice
            </h2>

            <p className="mb-5 leading-8 text-[#465660]">
              A rebuttal should respond to the opposing side's relevant
              arguments. It should not become an opportunity to introduce
              unrelated submissions or make personal remarks.
            </p>

            <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#9b8152]">
                Opposing submission
              </p>

              <p className="leading-8 text-[#465660]">
                The university argues that facial recognition is an
                efficient method of preventing proxy attendance.
                It maintains that administrative convenience and
                institutional accountability justify the system.
              </p>

              <p className="mb-3 mt-6 text-xs font-bold uppercase tracking-wider text-[#9b8152]">
                Your task
              </p>

              <ol className="list-decimal space-y-2 pl-5 text-sm leading-7 text-[#52616a]">
                <li>Identify the central claim made by the university.</li>
                <li>Identify what the argument does not establish.</li>
                <li>Respond using relevant legal principles.</li>
                <li>Explain why your position should be preferred.</li>
              </ol>
            </div>

            <button
              type="button"
              onClick={() => toggleReveal(20)}
              className="mt-6 border border-[#172b3a] px-5 py-3 text-sm font-semibold transition hover:bg-[#172b3a] hover:text-[#f6f3eb]"
            >
              {revealed.includes(20) ? "Hide example rebuttal" : "Reveal example rebuttal"}
            </button>

            {revealed.includes(20) && (
              <div className="mt-4 border-l-2 border-[#b69a65] bg-[#eee9dc] p-5 text-sm leading-7 text-[#52616a]">
                <p className="mb-2 font-semibold text-[#172b3a]">
                  Illustrative rebuttal
                </p>

                <p>
                  The university's administrative objective may be
                  legitimate, but the existence of that objective does
                  not by itself establish that compulsory facial
                  recognition is the appropriate or legally justified
                  method. The university must address the applicable
                  legal requirements, the extent of data processing,
                  safeguards and whether less intrusive alternatives
                  could achieve the same objective.
                </p>
              </div>
            )}
          </section>

          <section id="section-10" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              10 · PRESENTATION
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Exercise: courtroom presentation
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Effective advocacy involves more than legal knowledge.
                The manner in which a speaker presents arguments affects
                how clearly the bench can understand and evaluate them.
              </p>

              <p>
                Practise the following behaviours during a simulated
                hearing:
              </p>

              <ul className="list-disc space-y-2 pl-6">
                <li>Address the bench respectfully.</li>
                <li>Speak clearly and at a controlled pace.</li>
                <li>Maintain professional body language.</li>
                <li>Listen without interrupting.</li>
                <li>Use notes without becoming dependent on them.</li>
                <li>Observe time limits and instructions.</li>
                <li>Respond calmly when an argument is challenged.</li>
              </ul>

              <p>
                Record a short oral submission and evaluate whether
                your presentation is understandable, appropriately
                paced and professionally delivered.
              </p>
            </div>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#eee9dc] p-6">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#9b8152]">
                Self-observation
              </p>

              <p className="leading-7 text-[#52616a]">
                Ask yourself: Did I answer the question asked? Was my
                argument easy to follow? Did I rely too heavily on notes?
                Did I respect the speaking time? Could I explain my
                authorities without reading from them?
              </p>
            </div>
          </section>

          <section id="section-11" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              11 · FULL SIMULATION
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Full simulated moot court problem
            </h2>

            <p className="mb-5 leading-8 text-[#465660]">
              The following hypothetical problem combines factual analysis,
              issue identification, legal research, written submissions
              and oral advocacy. Use it as a complete practice exercise.
            </p>

            <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
              <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#9b8152]">
                Moot proposition · The Digital Campus Dispute
              </p>

              <h3 className="mb-4 font-serif text-2xl">
                Students' Privacy Association v. State University
              </h3>

              <div className="space-y-4 text-sm leading-8 text-[#52616a]">
                <p>
                  State University introduces a compulsory digital
                  attendance platform for all students. The platform
                  uses facial recognition to identify students when
                  they enter designated campus buildings.
                </p>

                <p>
                  The university states that the system will reduce
                  fraudulent attendance records and improve campus
                  administration. It enters into an agreement with a
                  private technology provider to operate the platform.
                </p>

                <p>
                  The university's notice to students explains that
                  facial data will be collected but does not clearly
                  specify the retention period, access controls or
                  circumstances in which the data may be shared.
                </p>

                <p>
                  A group of students challenges the system. They argue
                  that compulsory biometric collection without sufficient
                  information or safeguards raises legal concerns.
                  They also contend that the university has not adequately
                  considered alternative attendance methods.
                </p>

                <p>
                  The university responds that the system serves an
                  important administrative purpose and that the
                  technology provider is contractually required to
                  protect the information.
                </p>
              </div>

              <div className="mt-6 border-t border-[#172b3a]/10 pt-5">
                <p className="mb-3 font-semibold text-[#172b3a]">
                  Issues for consideration
                </p>

                <ol className="list-decimal space-y-2 pl-5 text-sm leading-7 text-[#52616a]">
                  <li>
                    Whether the compulsory collection and processing
                    of facial data raises a legally protected privacy
                    interest.
                  </li>
                  <li>
                    Whether the university has complied with the
                    applicable legal requirements governing personal
                    data processing.
                  </li>
                  <li>
                    Whether the university's stated objective justifies
                    the system in the circumstances.
                  </li>
                  <li>
                    Whether the arrangements with the private technology
                    provider provide adequate legal and practical safeguards.
                  </li>
                  <li>
                    Whether alternative attendance methods should be
                    considered.
                  </li>
                </ol>
              </div>
            </div>

            <div className="mt-7 space-y-5">
              <div>
                <h3 className="mb-2 font-semibold">Part A · Research</h3>
                <p className="text-sm leading-7 text-[#52616a]">
                  Identify the applicable jurisdiction and research
                  relevant constitutional provisions, legislation,
                  regulations and judicial decisions. Verify the current
                  legal position.
                </p>
              </div>

              <div>
                <h3 className="mb-2 font-semibold">Part B · Written submissions</h3>
                <p className="text-sm leading-7 text-[#52616a]">
                  Prepare arguments for both the students and the
                  university. Include relevant authorities, factual
                  application and a reasoned request for relief.
                </p>
              </div>

              <div>
                <h3 className="mb-2 font-semibold">Part C · Oral hearing</h3>
                <p className="text-sm leading-7 text-[#52616a]">
                  Conduct a simulated hearing with one team representing
                  each side and a third person acting as the bench.
                  Follow an agreed speaking time and allow questions
                  during submissions.
                </p>
              </div>

              <div>
                <h3 className="mb-2 font-semibold">Part D · Evaluation</h3>
                <p className="text-sm leading-7 text-[#52616a]">
                  Evaluate the legal research, argument structure,
                  authority usage, response to questions, courtroom
                  etiquette and overall clarity of each team.
                </p>
              </div>
            </div>

            <div className="mt-7 border-l-2 border-[#b69a65] bg-[#eee9dc] p-5">
              <p className="mb-2 font-semibold text-[#172b3a]">
                Important note
              </p>

              <p className="text-sm leading-7 text-[#52616a]">
                This problem is fictional and deliberately leaves legal
                questions open for research. It does not prescribe a
                particular legal outcome. Participants must identify
                the applicable jurisdiction and verify the relevant
                legal framework independently.
              </p>
            </div>
          </section>

          <section id="section-12" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              12 · REFLECTION
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Self-assessment and improvement
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Practice is valuable only when participants examine
                their performance and make deliberate improvements.
                Completing an exercise without reviewing its weaknesses
                limits the learning gained from it.
              </p>

              <p>
                After each practice round, assess your preparation,
                legal reasoning, research, written work and oral delivery.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Questions for reflection
              </h3>

              <ul className="list-disc space-y-2 pl-6">
                <li>Did I correctly identify the important legal issues?</li>
                <li>Were my arguments supported by reliable authorities?</li>
                <li>Did I apply the law to the facts rather than merely describe it?</li>
                <li>Could I answer unexpected judicial questions?</li>
                <li>Did I manage the available time effectively?</li>
                <li>Was my courtroom conduct professional?</li>
                <li>What should I improve before the next practice round?</li>
              </ul>

              <p>
                Maintain a record of feedback and improvement goals.
                Over time, this creates a practical record of your
                development as a legal researcher and oral advocate.
              </p>
            </div>
          </section>

          <section className="mb-14 border border-[#b69a65]/40 bg-[#eee9dc] p-7">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#9b8152]">
              Final practice task
            </p>

            <h2 className="mb-4 font-serif text-2xl">
              Conduct your own mini moot
            </h2>

            <p className="mb-5 text-sm leading-7 text-[#52616a]">
              Use the simulated problem to organise a complete practice
              hearing. Divide participants into opposing teams and
              appoint a person to act as the bench.
            </p>

            <ol className="list-decimal space-y-2 pl-5 text-sm leading-7 text-[#52616a]">
              <li>Read and analyse the proposition.</li>
              <li>Identify the legal issues.</li>
              <li>Research the applicable authorities.</li>
              <li>Prepare written arguments for both sides.</li>
              <li>Allocate speaking responsibilities.</li>
              <li>Conduct the hearing under timed conditions.</li>
              <li>Exchange feedback and identify improvements.</li>
            </ol>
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
              Answer all five questions to review the key concepts
              covered in this lesson.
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
              Further reading and research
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
                {" "}— locate official Central legislation relevant to legal research exercises.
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
                {" "}— access judgments and official court resources.
              </li>

              <li>
                <a
                  href="https://www.barcouncilofindia.org/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#9b8152] underline underline-offset-4"
                >
                  Bar Council of India
                </a>
                {" "}— explore legal education and professional resources.
              </li>
            </ul>

            <p className="mt-6 text-xs leading-6 text-[#7b7569]">
              The exercises and propositions on this page are educational
              simulations. They do not constitute legal advice or establish
              the law of any particular jurisdiction. Verify all legal
              authorities and follow the rules of the relevant competition.
            </p>
          </section>

          <nav className="mt-14 grid gap-4 border-t border-[#172b3a]/15 pt-8 sm:grid-cols-2">
            <Link
              href="/moot-court/moot-court-procedure-and-team-preparation"
              className="border border-[#172b3a]/15 p-5 transition hover:border-[#b69a65]"
            >
              <span className="mb-2 block text-xs uppercase tracking-wider text-[#9b8152]">
                Previous topic
              </span>

              <span className="font-serif text-lg">
                Moot Court Procedure and Team Preparation
              </span>
            </Link>

            <Link
              href="/moot-court/moot-court-ethics-and-professional-conduct"
              className="border border-[#172b3a]/15 p-5 text-right transition hover:border-[#b69a65]"
            >
              <span className="mb-2 block text-xs uppercase tracking-wider text-[#9b8152]">
                Next topic
              </span>

              <span className="font-serif text-lg">
                Moot Court Ethics and Professional Conduct →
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
