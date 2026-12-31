"use client";

/* eslint-disable react/no-unescaped-entities */

import React, { useState } from "react";
import Link from "next/link";

const contents = [
  ["01", "Understanding oral advocacy"],
  ["02", "Purpose of oral submissions"],
  ["03", "Preparing for oral arguments"],
  ["04", "Opening and introducing your case"],
  ["05", "Structuring oral submissions"],
  ["06", "Presenting legal arguments"],
  ["07", "Voice, language and clarity"],
  ["08", "Courtroom etiquette and decorum"],
  ["09", "Addressing the bench"],
  ["10", "Managing time effectively"],
  ["11", "Common advocacy mistakes"],
  ["12", "Practice and self-evaluation"],
];

const questions = [
  {
    question: "What is the primary purpose of oral advocacy in a moot court?",
    options: [
      "To repeat the memorial word for word",
      "To present and defend legal arguments before the bench",
      "To introduce facts that are not in the proposition",
      "To avoid answering questions from judges",
    ],
    answer: 1,
    explanation:
      "Oral advocacy allows counsel to explain, defend and develop the party's legal position while responding to questions from the bench.",
  },
  {
    question: "What should a speaker generally do when beginning oral submissions?",
    options: [
      "Immediately read the entire memorial",
      "Begin with an unrelated quotation",
      "Introduce themselves, identify the party and state the broad submission",
      "Start arguing without identifying the issue",
    ],
    answer: 2,
    explanation:
      "A clear opening identifies counsel, the party represented and the broad structure of the submissions.",
  },
  {
    question: "How should a mooter respond when a judge asks a question?",
    options: [
      "Ignore the question and continue the prepared speech",
      "Listen carefully and answer the question directly",
      "Argue with the judge",
      "Repeat the same sentence until the judge agrees",
    ],
    answer: 1,
    explanation:
      "A strong advocate listens, understands the concern and gives a direct, reasoned response before returning to the argument.",
  },
  {
    question: "Which practice demonstrates appropriate courtroom etiquette?",
    options: [
      "Interrupting the opposing counsel repeatedly",
      "Using informal language throughout",
      "Ignoring the time limit",
      "Addressing the bench respectfully and following the competition's procedure",
    ],
    answer: 3,
    explanation:
      "Professional courtroom conduct includes respectful communication, orderly participation and compliance with the applicable rules.",
  },
  {
    question: "What is the best way to improve oral advocacy?",
    options: [
      "Memorise every sentence without understanding it",
      "Avoid practising before the competition",
      "Practise, receive feedback and evaluate performance",
      "Speak as quickly as possible",
    ],
    answer: 2,
    explanation:
      "Repeated practice, feedback and self-evaluation help improve clarity, confidence, legal reasoning and responsiveness.",
  },
];

export default function OralAdvocacyAndCourtroomEtiquette() {
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [submitted, setSubmitted] = useState(false);

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <section className="bg-[#10212e] px-6 py-16 text-[#f6f3eb] md:px-12">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/moot-court"
            className="text-sm text-[#c5b28a] transition hover:text-white"
          >
            ← Moot Court
          </Link>

          <p className="mt-12 text-xs uppercase tracking-[0.3em] text-[#c5b28a]">
            Section 05 · Topic 07
          </p>

          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            Oral Advocacy and Courtroom Etiquette
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#d5d9d9]">
            Learn how to present legal arguments confidently, structure oral
            submissions, respond to questions from judges and maintain
            professional conduct during moot court proceedings.
          </p>

          <div className="mt-10 flex flex-wrap gap-3 text-xs text-[#d5d9d9]">
            <span className="border border-[#60717b] px-4 py-2">
              Oral advocacy
            </span>
            <span className="border border-[#60717b] px-4 py-2">
              Courtroom conduct
            </span>
            <span className="border border-[#60717b] px-4 py-2">
              Advocacy practice
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 md:grid-cols-[250px_1fr] md:px-12">
        <aside className="h-fit md:sticky md:top-8">
          <p className="text-xs uppercase tracking-[0.25em] text-[#9b8150]">
            In this lesson
          </p>

          <nav className="mt-5 space-y-3">
            {contents.map(([number, title]) => (
              <a
                key={number}
                href={`#section-${number}`}
                className="flex gap-3 text-sm leading-6 text-[#52616a] transition hover:text-[#9b8150]"
              >
                <span className="font-serif text-[#a88d5b]">{number}</span>
                <span>{title}</span>
              </a>
            ))}

            <a
              href="#practice"
              className="block border-t border-[#ded9cd] pt-4 text-sm text-[#9b8150]"
            >
              Practical exercise
            </a>

            <a
              href="#knowledge-check"
              className="block text-sm text-[#9b8150]"
            >
              Knowledge check
            </a>
          </nav>
        </aside>

        <article className="min-w-0 space-y-14">
          <section>
            <p className="text-xs uppercase tracking-[0.25em] text-[#9b8150]">
              Learning objective
            </p>
            <h2 className="mt-3 font-serif text-3xl">
              From written preparation to effective oral presentation
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              Oral advocacy is the ability to present legal arguments
              clearly and persuasively before a court or tribunal. In a
              moot court competition, participants must explain their
              submissions, respond to judicial questions and defend
              their legal positions within a limited period.
            </p>
            <p className="mt-4 leading-8 text-[#52616a]">
              Good advocacy is not simply about speaking confidently.
              It requires legal understanding, organised reasoning,
              careful listening, professional conduct and the ability
              to adapt when the discussion takes an unexpected direction.
            </p>
          </section>

          <section id="section-01" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">01</p>
            <h2 className="mt-2 font-serif text-2xl">
              Understanding oral advocacy
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              Oral advocacy refers to presenting a party's legal position
              through spoken submissions before a judicial or adjudicatory
              body. In mooting, students assume the role of counsel and
              argue the issues arising from a fictional legal dispute.
            </p>
            <p className="mt-4 leading-8 text-[#52616a]">
              Unlike a written memorial, oral submissions involve direct
              interaction with the bench. Judges may interrupt, seek
              clarification, question an assumption or ask counsel to
              address a difficult authority.
            </p>
            <div className="mt-6 border-l-2 border-[#b69a65] bg-[#eee9dd] p-5">
              <p className="font-serif text-lg">The central idea</p>
              <p className="mt-2 text-sm leading-7 text-[#52616a]">
                Effective oral advocacy means explaining legal reasoning,
                not merely delivering a memorised speech.
              </p>
            </div>
          </section>

          <section id="section-02" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">02</p>
            <h2 className="mt-2 font-serif text-2xl">
              Purpose of oral submissions
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              Oral submissions complement written memorials by allowing
              counsel to explain the most important parts of their case
              and respond to concerns raised by the judges.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                ["Clarify legal issues", "Explain the questions the bench must resolve."],
                ["Defend arguments", "Justify the legal position using relevant reasoning and authorities."],
                ["Address judicial concerns", "Respond to questions and identify the implications of difficult points."],
                ["Persuade through reasoning", "Present a coherent and credible legal position."],
              ].map(([title, description]) => (
                <div key={title} className="border border-[#ded9cd] p-5">
                  <h3 className="font-serif text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#52616a]">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="section-03" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">03</p>
            <h2 className="mt-2 font-serif text-2xl">
              Preparing for oral arguments
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              Preparation begins well before the team enters the
              courtroom. Counsel should understand the proposition,
              memorial, applicable law and authorities relied upon.
              Knowing the material is more useful than memorising
              a fixed speech.
            </p>
            <div className="mt-6 space-y-3">
              {[
                ["Understand the record", "Know the relevant facts, procedural background and issues."],
                ["Master your authorities", "Understand the cases and legal provisions cited in your submissions."],
                ["Anticipate questions", "Identify weak points, counterarguments and possible judicial concerns."],
                ["Plan your structure", "Prepare an opening, issue-wise submissions and a concise conclusion."],
                ["Practise under time limits", "Rehearse with a realistic speaking time and interruptions."],
              ].map(([title, description], index) => (
                <div key={title} className="flex gap-4 border-b border-[#ded9cd] pb-4">
                  <span className="font-serif text-lg text-[#a88d5b]">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg">{title}</h3>
                    <p className="mt-1 text-sm leading-7 text-[#52616a]">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="section-04" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">04</p>
            <h2 className="mt-2 font-serif text-2xl">
              Opening and introducing your case
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              The opening creates the first impression of counsel's
              presentation. It should be respectful, concise and
              relevant to the dispute.
            </p>
            <p className="mt-4 leading-8 text-[#52616a]">
              A typical opening may include an appropriate greeting,
              introduction of counsel, identification of the party
              represented and a brief indication of the issues counsel
              intends to address. The precise form depends on the
              competition's rules and courtroom conventions.
            </p>
            <div className="mt-6 border border-[#ded9cd] bg-[#fbf9f4] p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#9b8150]">
                Illustrative opening
              </p>
              <p className="mt-4 font-serif text-lg leading-8 text-[#354a58]">
                May it please the Court. I am counsel appearing on behalf
                of the petitioner. With the Court's permission, I will
                address the first issue concerning the constitutional
                validity of the challenged action.
              </p>
              <p className="mt-4 text-xs leading-6 text-[#7b817f]">
                This is an educational example, not a mandatory formula.
                Follow the terminology and protocol prescribed by the
                competition.
              </p>
            </div>
          </section>

          <section id="section-05" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">05</p>
            <h2 className="mt-2 font-serif text-2xl">
              Structuring oral submissions
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              A clear structure helps judges follow the argument and
              allows counsel to manage the available time. The speaker
              should make it easy to understand which issue is being
              addressed and how the argument supports the requested
              outcome.
            </p>
            <div className="mt-6 space-y-3">
              {[
                ["Opening", "Introduce counsel, the party and the broad submission."],
                ["Roadmap", "Briefly identify the issues or points to be addressed."],
                ["Issue-wise arguments", "Present the legal rule, relevant authority and application to the facts."],
                ["Responses to questions", "Address judicial concerns directly and respectfully."],
                ["Conclusion", "Summarise the position and state the relief requested."],
              ].map(([title, description], index) => (
                <div key={title} className="border-b border-[#ded9cd] pb-4">
                  <div className="flex gap-3">
                    <span className="font-serif text-[#a88d5b]">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg">{title}</h3>
                      <p className="mt-1 text-sm leading-7 text-[#52616a]">
                        {description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-7 text-[#52616a]">
              The roadmap should remain flexible. If the bench wishes to
              discuss a particular issue first, counsel should be prepared
              to adapt rather than insist on following a memorised order.
            </p>
          </section>

          <section id="section-06" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">06</p>
            <h2 className="mt-2 font-serif text-2xl">
              Presenting legal arguments
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              Oral arguments should be built around legal reasoning.
              Counsel must explain why a particular rule applies and
              how it supports the party's position.
            </p>
            <p className="mt-4 leading-8 text-[#52616a]">
              Simply naming a judgment or reading a statutory provision
              is not enough. The advocate should explain the relevant
              principle, its connection with the facts and the result
              that follows.
            </p>
            <div className="mt-6 border border-[#ded9cd] p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#9b8150]">
                A useful argument sequence
              </p>
              <div className="mt-4 space-y-3">
                {[
                  "State the legal proposition.",
                  "Explain the governing rule.",
                  "Refer to relevant authority.",
                  "Apply the principle to the moot facts.",
                  "Explain the conclusion that follows.",
                ].map((item, index) => (
                  <div key={item} className="flex gap-3">
                    <span className="font-serif text-[#a88d5b]">
                      {index + 1}.
                    </span>
                    <p className="text-sm leading-7 text-[#52616a]">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="section-07" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">07</p>
            <h2 className="mt-2 font-serif text-2xl">
              Voice, language and clarity
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              The way an argument is delivered affects how easily it
              can be understood. Counsel should speak clearly, maintain
              a measured pace and use language that communicates the
              legal point without unnecessary complexity.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                ["Pace", "Speak at a controlled speed. Avoid rushing through important points."],
                ["Volume", "Speak loudly enough to be heard without shouting."],
                ["Clarity", "Use short, precise sentences and explain technical terms where necessary."],
                ["Tone", "Maintain a professional and composed tone, even under pressure."],
                ["Pauses", "Pause briefly between important points to improve understanding."],
                ["Eye contact", "Where appropriate, address the bench rather than reading continuously."],
              ].map(([title, description]) => (
                <div key={title} className="border border-[#ded9cd] p-5">
                  <h3 className="font-serif text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#52616a]">
                    {description}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-7 text-[#52616a]">
              Confidence does not mean speaking loudly or dramatically.
              A calm, well-reasoned explanation is usually more effective
              than an aggressive presentation.
            </p>
          </section>

          <section id="section-08" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">08</p>
            <h2 className="mt-2 font-serif text-2xl">
              Courtroom etiquette and decorum
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              Courtroom etiquette refers to the standards of respectful
              and professional behaviour expected during proceedings.
              Moot court competitions often reproduce courtroom
              conventions to help students develop professional
              discipline.
            </p>
            <p className="mt-4 leading-8 text-[#52616a]">
              Participants should understand the prescribed dress code,
              speaking protocol, seating arrangements, manner of
              addressing the bench and rules governing communication
              with opposing counsel.
            </p>
            <div className="mt-6 bg-[#eee9dd] p-5">
              <p className="font-serif text-lg">Professional conduct</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#52616a]">
                <li>Arrive prepared and follow the competition schedule.</li>
                <li>Address judges and opposing counsel respectfully.</li>
                <li>Do not interrupt unnecessarily.</li>
                <li>Follow instructions from the bench and court officials.</li>
                <li>Maintain composure when facing difficult questions.</li>
                <li>Follow the prescribed dress and conduct requirements.</li>
              </ul>
            </div>
          </section>

          <section id="section-09" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">09</p>
            <h2 className="mt-2 font-serif text-2xl">
              Addressing the bench
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              Counsel should address the bench using the form of address
              prescribed by the competition. In many Indian moot court
              settings, expressions such as "May it please the Court"
              and "Your Lordships" or "Your Ladyship" may be used,
              depending on the forum and the instructions provided.
            </p>
            <p className="mt-4 leading-8 text-[#52616a]">
              The important principle is respectful and consistent
              communication. Participants should not assume that one
              form of address is appropriate for every court, tribunal
              or competition.
            </p>
            <div className="mt-6 border-l-2 border-[#b69a65] bg-[#eee9dd] p-5">
              <p className="font-serif text-lg">When a judge interrupts</p>
              <p className="mt-2 text-sm leading-7 text-[#52616a]">
                Stop speaking, listen to the complete question and
                respond to the concern raised. Do not treat judicial
                questions as personal criticism.
              </p>
            </div>
          </section>

          <section id="section-10" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">10</p>
            <h2 className="mt-2 font-serif text-2xl">
              Managing time effectively
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              Moot court competitions generally provide a fixed period
              for oral submissions. Counsel must allocate time carefully
              so that important issues are addressed without exceeding
              the permitted limit.
            </p>
            <p className="mt-4 leading-8 text-[#52616a]">
              The actual allocation should depend on the competition
              rules, the number of issues and the division of speaking
              time between team members.
            </p>
            <div className="mt-6 border border-[#ded9cd] bg-[#fbf9f4] p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#9b8150]">
                Illustrative time plan
              </p>
              <div className="mt-4 space-y-4">
                {[
                  ["Opening and roadmap", "1 minute", "15%"],
                  ["First issue", "2 minutes", "30%"],
                  ["Second issue", "2 minutes", "30%"],
                  ["Conclusion and relief", "1 minute", "15%"],
                  ["Time reserved for flexibility", "Remaining time", "10%"],
                ].map(([title, time, width]) => (
                  <div key={title}>
                    <div className="flex justify-between gap-3 text-sm">
                      <span className="text-[#52616a]">{title}</span>
                      <span className="shrink-0 text-[#9b8150]">{time}</span>
                    </div>
                    <div className="mt-2 h-1.5 bg-[#e6e0d4]">
                      <div
                        className="h-1.5 bg-[#a88d5b]"
                        style={{ width }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs leading-6 text-[#7b817f]">
                This is only an example of a six-minute plan. Actual
                allocations must be adjusted to the competition's
                time limits and speaking rules.
              </p>
            </div>
          </section>

          <section id="section-11" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">11</p>
            <h2 className="mt-2 font-serif text-2xl">
              Common advocacy mistakes
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              Even well-prepared participants can weaken their
              presentation through avoidable mistakes. Recognising
              these problems helps teams improve before the competition.
            </p>
            <div className="mt-6 space-y-3">
              {[
                ["Reading everything", "Relying entirely on a written script instead of engaging with the bench."],
                ["Memorising without understanding", "Being unable to explain an argument when a judge asks a different question."],
                ["Ignoring questions", "Continuing a prepared submission without addressing the judge's concern."],
                ["Overloading arguments", "Using too many authorities without explaining their relevance."],
                ["Exceeding time", "Spending too long on minor points and leaving important issues unfinished."],
                ["Losing composure", "Responding defensively or disrespectfully to challenging questions."],
              ].map(([title, description]) => (
                <div key={title} className="border-b border-[#ded9cd] pb-4">
                  <h3 className="font-serif text-lg">{title}</h3>
                  <p className="mt-1 text-sm leading-7 text-[#52616a]">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="section-12" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">12</p>
            <h2 className="mt-2 font-serif text-2xl">
              Practice and self-evaluation
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              Oral advocacy improves through repeated practice.
              Participants should practise individually and with
              teammates, preferably under conditions similar to the
              actual competition.
            </p>
            <div className="mt-6 space-y-3">
              {[
                "Practise opening submissions without reading a complete script.",
                "Deliver arguments within the prescribed time limit.",
                "Ask teammates to interrupt with realistic judicial questions.",
                "Record practice sessions and review speaking habits.",
                "Check whether each argument is supported by legal authority.",
                "Evaluate clarity, confidence, structure and responsiveness.",
                "Repeat difficult sections until the reasoning can be explained naturally.",
              ].map((item) => (
                <div key={item} className="flex gap-3 border-b border-[#ded9cd] pb-3">
                  <span className="text-[#a88d5b]">✓</span>
                  <p className="text-sm leading-7 text-[#52616a]">{item}</p>
                </div>
              ))}
            </div>
          </section>

          <section
            id="practice"
            className="scroll-mt-8 border border-[#ded9cd] bg-[#fbf9f4] p-6 md:p-8"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-[#9b8150]">
              Practical exercise
            </p>
            <h2 className="mt-3 font-serif text-2xl">
              Deliver a short oral submission
            </h2>
            <p className="mt-4 leading-8 text-[#52616a]">
              Imagine you are counsel for a petitioner challenging a
              fictional government decision on constitutional grounds.
              Your team has prepared a memorial identifying two legal
              issues.
            </p>
            <p className="mt-4 text-sm leading-7 text-[#52616a]">
              Prepare and deliver a short oral submission of approximately
              three minutes. Your presentation should introduce your case,
              explain one legal issue and conclude with the relief sought.
            </p>
            <p className="mt-4 text-sm font-semibold text-[#354a58]">
              Your task:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-[#52616a]">
              <li>Prepare a respectful opening statement.</li>
              <li>Identify the legal issue you intend to address.</li>
              <li>Explain the relevant legal principle.</li>
              <li>Connect the principle to the fictional facts.</li>
              <li>Conclude with the submission you want the bench to accept.</li>
            </ul>
            <p className="mt-5 text-xs leading-6 text-[#7b817f]">
              Ask a teammate to interrupt with two or three questions.
              Practise listening and responding before returning to
              your main submission.
            </p>
          </section>

          <section id="knowledge-check" className="scroll-mt-8">
            <p className="text-xs uppercase tracking-[0.25em] text-[#9b8150]">
              Test your understanding
            </p>
            <h2 className="mt-3 font-serif text-3xl">
              Knowledge check
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#52616a]">
              Answer the five questions to assess your understanding
              of oral advocacy and courtroom etiquette.
            </p>

            <div className="mt-8 space-y-8">
              {questions.map((question, index) => (
                <div key={index} className="border-b border-[#ded9cd] pb-7">
                  <p className="text-xs uppercase tracking-widest text-[#a88d5b]">
                    Question {index + 1} of {questions.length}
                  </p>
                  <h3 className="mt-3 font-serif text-lg">
                    {question.question}
                  </h3>
                  <div className="mt-4 space-y-3">
                    {question.options.map((option, optionIndex) => {
                      const selected = answers[index] === optionIndex;
                      const correct = question.answer === optionIndex;

                      return (
                        <button
                          key={optionIndex}
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            setAnswers((previous) => ({
                              ...previous,
                              [index]: optionIndex,
                            }))
                          }
                          className={`w-full border px-4 py-3 text-left text-sm leading-6 transition ${
                            submitted && correct
                              ? "border-[#66816d] bg-[#e8eee8] text-[#294a34]"
                              : selected
                              ? "border-[#a88d5b] bg-[#eee9dd] text-[#172b3a]"
                              : "border-[#ded9cd] bg-[#fbf9f4] text-[#52616a] hover:border-[#a88d5b]"
                          } ${submitted ? "cursor-default" : ""}`}
                        >
                          <span className="mr-3 font-serif text-[#a88d5b]">
                            {String.fromCharCode(65 + optionIndex)}.
                          </span>
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="mt-4 bg-[#eee9dd] p-4">
                      <p className="text-sm font-semibold text-[#354a58]">
                        {answers[index] === question.answer
                          ? "Correct"
                          : "Not quite"}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[#52616a]">
                        {question.explanation}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!submitted ? (
              <button
                type="button"
                disabled={Object.keys(answers).length !== questions.length}
                onClick={() => setSubmitted(true)}
                className="mt-8 bg-[#172b3a] px-7 py-3 text-sm text-white transition hover:bg-[#294454] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Submit answers
              </button>
            ) : (
              <div className="mt-8 border border-[#ded9cd] bg-[#fbf9f4] p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-[#9b8150]">
                  Your result
                </p>
                <p className="mt-2 font-serif text-3xl">
                  {score} / {questions.length}
                </p>
                <p className="mt-2 text-sm text-[#52616a]">
                  {score === 5
                    ? "Excellent. You have understood the key principles of oral advocacy and courtroom etiquette."
                    : score >= 3
                    ? "Good attempt. Review the explanations and revisit the sections where needed."
                    : "Revisit the lesson and try again to strengthen your understanding."}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setSubmitted(false);
                  }}
                  className="mt-5 border border-[#a88d5b] px-5 py-2 text-sm text-[#172b3a] transition hover:bg-[#eee9dd]"
                >
                  Try again
                </button>
              </div>
            )}
          </section>

          <section className="border-t border-[#ded9cd] pt-10">
            <p className="text-xs uppercase tracking-[0.25em] text-[#9b8150]">
              Further reading
            </p>
            <h2 className="mt-3 font-serif text-2xl">
              Legal and professional reference materials
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-[#52616a]">
              <li>
                <a
                  href="https://www.sci.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#987b49] underline underline-offset-4"
                >
                  Supreme Court of India
                </a>{" "}
                – Court information, judgments and institutional resources.
              </li>
              <li>
                <a
                  href="https://www.indiacode.nic.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#987b49] underline underline-offset-4"
                >
                  India Code
                </a>{" "}
                – Official access to Indian legislation.
              </li>
              <li>
                <a
                  href="https://www.barandbench.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#987b49] underline underline-offset-4"
                >
                  Bar and Bench
                </a>{" "}
                – Legal reporting and developments.
              </li>
            </ul>
            <p className="mt-5 text-xs leading-6 text-[#7b817f]">
              Courtroom conventions and forms of address may differ
              across jurisdictions and competitions. Always follow
              the official moot court rules and instructions.
            </p>
          </section>

          <div className="grid gap-4 border-t border-[#ded9cd] pt-8 sm:grid-cols-2">
            <Link
              href="/moot-court/structuring-written-submissions"
              className="border border-[#ded9cd] p-5 transition hover:border-[#a88d5b]"
            >
              <p className="text-xs text-[#9b8150]">Previous topic</p>
              <p className="mt-2 font-serif text-lg">
                Structuring Written Submissions
              </p>
            </Link>
            <Link
              href="/moot-court/answering-questions-from-the-bench"
              className="border border-[#ded9cd] p-5 text-right transition hover:border-[#a88d5b]"
            >
              <p className="text-xs text-[#9b8150]">Next topic</p>
              <p className="mt-2 font-serif text-lg">
                Answering Questions from the Bench
              </p>
            </Link>
          </div>

          <div className="border-t border-[#ded9cd] pt-6">
            <Link
              href="/moot-court"
              className="text-sm text-[#987b49] transition hover:text-[#172b3a]"
            >
              ← Return to Moot Court
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
