"use client";

/* eslint-disable react/no-unescaped-entities */

import React, { useState } from "react";
import Link from "next/link";

const contents = [
  ["01", "What are written submissions?"],
  ["02", "Purpose and function"],
  ["03", "The overall structure"],
  ["04", "Cover page and preliminary details"],
  ["05", "Table of contents and abbreviations"],
  ["06", "Index of authorities"],
  ["07", "Statement of jurisdiction"],
  ["08", "Statement of facts"],
  ["09", "Issues and summary of arguments"],
  ["10", "Detailed arguments and submissions"],
  ["11", "Prayer and final relief"],
  ["12", "Reviewing the completed submission"],
];

const questions = [
  {
    question: "What is the primary purpose of written submissions in a moot court?",
    options: [
      "To reproduce the entire moot proposition",
      "To present structured legal arguments supported by authorities",
      "To list every law related to the subject",
      "To replace oral arguments completely",
    ],
    answer: 1,
    explanation:
      "Written submissions present the team's legal position in an organised manner, connecting issues, arguments and supporting authorities.",
  },
  {
    question: "Which section generally explains why the court or tribunal can hear the matter?",
    options: [
      "Statement of facts",
      "Prayer",
      "Statement of jurisdiction",
      "Index of authorities",
    ],
    answer: 2,
    explanation:
      "The statement of jurisdiction identifies the legal basis on which the court or tribunal has authority to hear the dispute.",
  },
  {
    question: "What should a statement of facts primarily contain?",
    options: [
      "A chronological and relevant account of the facts",
      "The team's personal opinions",
      "A list of unrelated legal provisions",
      "The final relief requested",
    ],
    answer: 0,
    explanation:
      "The statement of facts should present relevant events clearly and accurately, without turning into a detailed argument section.",
  },
  {
    question: "What makes a summary of arguments effective?",
    options: [
      "Repeating the entire memorial word for word",
      "Introducing new facts not found in the proposition",
      "Listing authorities without explaining their relevance",
      "Briefly presenting the central reasoning behind each issue",
    ],
    answer: 3,
    explanation:
      "A useful summary gives the reader a concise overview of the team's position and the main reasoning supporting it.",
  },
  {
    question: "What should determine the final format of a moot memorial?",
    options: [
      "The format used by another university",
      "The competition's official rules and applicable requirements",
      "The personal preference of one team member",
      "A fixed format used in every competition",
    ],
    answer: 1,
    explanation:
      "Competition rules may prescribe the order, formatting, word limits, anonymity requirements and citation style. Always check the official rulebook.",
  },
];

export default function StructuringWrittenSubmissions() {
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
            Section 05 · Topic 06
          </p>

          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            Structuring Written Submissions
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#d5d9d9]">
            Learn how to organise a moot court memorial, arrange its
            components, present legal arguments and create written
            submissions that are clear, persuasive and professionally
            structured.
          </p>

          <div className="mt-10 flex flex-wrap gap-3 text-xs text-[#d5d9d9]">
            <span className="border border-[#60717b] px-4 py-2">
              Written advocacy
            </span>
            <span className="border border-[#60717b] px-4 py-2">
              Memorial preparation
            </span>
            <span className="border border-[#60717b] px-4 py-2">
              Practical application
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
              From legal research to a persuasive memorial
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              A moot court memorial is more than a collection of legal
              authorities and arguments. It is a carefully organised
              document that guides the reader from the background of a
              dispute to the legal questions involved and the relief
              requested by the party.
            </p>
            <p className="mt-4 leading-8 text-[#52616a]">
              Even strong legal research can lose its effectiveness when
              the written submission is poorly organised. A clear structure
              helps judges locate relevant information, understand the
              team's reasoning and evaluate its position.
            </p>
          </section>

          <section id="section-01" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">01</p>
            <h2 className="mt-2 font-serif text-2xl">
              What are written submissions?
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              Written submissions are formal documents prepared by the
              participating teams in a moot court competition. They
              communicate the legal arguments of the parties represented
              by the team.
            </p>
            <p className="mt-4 leading-8 text-[#52616a]">
              These documents are commonly presented as memorials or
              written pleadings. They generally contain preliminary
              information, relevant facts, legal issues, summaries of
              arguments, detailed submissions and the relief sought.
            </p>
            <div className="mt-6 border-l-2 border-[#b69a65] bg-[#eee9dd] p-5">
              <p className="font-serif text-lg">The central idea</p>
              <p className="mt-2 text-sm leading-7 text-[#52616a]">
                A written submission should make the team's legal position
                understandable, traceable and persuasive.
              </p>
            </div>
          </section>

          <section id="section-02" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">02</p>
            <h2 className="mt-2 font-serif text-2xl">
              Purpose and function
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              Written submissions serve several important functions in
              mooting:
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                ["Present the legal position", "Explain the party's position on each issue."],
                ["Support arguments", "Connect legal propositions with statutes, cases and other authorities."],
                ["Guide the bench", "Help judges understand the dispute and locate relevant material."],
                ["Demonstrate preparation", "Show the team's research, analysis and written advocacy skills."],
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
              The overall structure
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              Although the exact format varies between competitions, a
              memorial commonly follows a sequence such as the one below.
            </p>

            <div className="mt-6 space-y-3">
              {[
                "Cover page",
                "Table of contents",
                "List of abbreviations",
                "Index of authorities",
                "Statement of jurisdiction",
                "Statement of facts",
                "Issues raised",
                "Summary of arguments",
                "Arguments advanced",
                "Prayer",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-4 border-b border-[#ded9cd] pb-3"
                >
                  <span className="font-serif text-sm text-[#a88d5b]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm text-[#354a58]">{item}</span>
                </div>
              ))}
            </div>

            <p className="mt-5 text-sm leading-7 text-[#52616a]">
              This is an illustrative sequence, not a universal mandatory
              format. Some competitions require additional sections,
              different ordering or specific preliminary pages.
            </p>
          </section>

          <section id="section-04" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">04</p>
            <h2 className="mt-2 font-serif text-2xl">
              Cover page and preliminary details
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              The cover page identifies the competition, the forum or
              court, the case and the party represented by the team.
              It provides the reader with the essential identity of the
              document.
            </p>
            <p className="mt-4 leading-8 text-[#52616a]">
              Depending on the competition rules, it may include the
              competition name, case title, court name, team code,
              designation as petitioner or respondent and other
              prescribed details.
            </p>
            <div className="mt-6 border border-[#ded9cd] bg-[#fbf9f4] p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#9b8150]">
                Illustrative cover page
              </p>
              <div className="mt-5 border border-[#d8d1c3] p-6 text-center">
                <p className="text-xs uppercase tracking-widest text-[#7b817f]">
                  Name of the moot court competition
                </p>
                <p className="mt-8 font-serif text-xl">
                  Before the Hon'ble Moot Court
                </p>
                <p className="mt-3 text-sm text-[#52616a]">
                  In the matter of:
                </p>
                <p className="mt-3 font-serif text-lg">A v. B</p>
                <p className="mt-8 text-sm font-semibold">
                  MEMORIAL ON BEHALF OF THE PETITIONER
                </p>
                <p className="mt-8 text-xs text-[#7b817f]">
                  TEAM CODE: [As prescribed]
                </p>
              </div>
              <p className="mt-4 text-xs leading-6 text-[#7b817f]">
                This is a fictional illustration. Actual cover pages must
                follow the competition's prescribed format and anonymity
                requirements.
              </p>
            </div>
          </section>

          <section id="section-05" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">05</p>
            <h2 className="mt-2 font-serif text-2xl">
              Table of contents and abbreviations
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              The table of contents provides a navigational overview of
              the memorial. It lists the sections and their corresponding
              page numbers, allowing the reader to locate material
              efficiently.
            </p>
            <p className="mt-4 leading-8 text-[#52616a]">
              A list of abbreviations explains shortened forms used
              throughout the document. Abbreviations should be
              understandable, consistent and used only when appropriate.
            </p>
            <div className="mt-6 rounded-sm bg-[#eee9dd] p-5">
              <p className="font-serif text-lg">Example</p>
              <div className="mt-3 space-y-2 text-sm text-[#52616a]">
                <p><strong>Art.</strong> – Article</p>
                <p><strong>SC</strong> – Supreme Court</p>
                <p><strong>HC</strong> – High Court</p>
                <p><strong>IPC</strong> – Indian Penal Code</p>
              </div>
              <p className="mt-4 text-xs leading-6 text-[#7b817f]">
                Use terminology and abbreviations relevant to the
                jurisdiction and subject matter of the problem. The
                examples are illustrative.
              </p>
            </div>
          </section>

          <section id="section-06" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">06</p>
            <h2 className="mt-2 font-serif text-2xl">
              Index of authorities
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              The index of authorities identifies the legal materials
              relied upon in the memorial. It allows judges and readers
              to locate the authorities supporting the team's arguments.
            </p>
            <p className="mt-4 leading-8 text-[#52616a]">
              Depending on the competition's rules, authorities may be
              grouped into categories such as:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-[#52616a]">
              <li>Constitutional provisions and statutes.</li>
              <li>Judicial decisions and case law.</li>
              <li>Rules, regulations and delegated legislation.</li>
              <li>Books, journal articles and academic commentary.</li>
              <li>International instruments and other relevant materials.</li>
            </ul>
            <p className="mt-4 leading-8 text-[#52616a]">
              Every authority listed should genuinely support or inform
              the arguments made in the memorial. Citation details should
              be accurate and consistent.
            </p>
          </section>

          <section id="section-07" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">07</p>
            <h2 className="mt-2 font-serif text-2xl">
              Statement of jurisdiction
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              The statement of jurisdiction explains the legal basis on
              which the court or tribunal is competent to hear the
              matter. It connects the dispute with the relevant
              constitutional, statutory or procedural provisions.
            </p>
            <p className="mt-4 leading-8 text-[#52616a]">
              A good statement should be concise and identify the
              relevant source of jurisdiction. It should not simply
              declare that the court has jurisdiction without explaining
              the legal basis.
            </p>
            <div className="mt-6 border-l-2 border-[#b69a65] bg-[#eee9dd] p-5">
              <p className="font-serif text-lg">Ask yourself</p>
              <p className="mt-2 text-sm leading-7 text-[#52616a]">
                Which legal provision or rule gives this forum the power
                to consider the dispute?
              </p>
            </div>
          </section>

          <section id="section-08" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">08</p>
            <h2 className="mt-2 font-serif text-2xl">
              Statement of facts
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              The statement of facts presents the relevant factual
              background of the dispute. It should help the reader
              understand what happened before examining the legal
              arguments.
            </p>
            <p className="mt-4 leading-8 text-[#52616a]">
              Facts should generally be presented in a logical,
              chronological and concise manner. The writer must avoid
              introducing information that is not supported by the
              moot proposition or permitted clarifications.
            </p>
            <p className="mt-4 leading-8 text-[#52616a]">
              In competitions involving opposing parties, teams may
              emphasise facts relevant to their position, but they
              should not distort the record or misrepresent the
              proposition.
            </p>
          </section>

          <section id="section-09" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">09</p>
            <h2 className="mt-2 font-serif text-2xl">
              Issues and summary of arguments
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              The issues raised identify the legal questions that the
              court is being asked to resolve. Each issue should be
              framed precisely and should arise from the facts and
              applicable law.
            </p>
            <p className="mt-4 leading-8 text-[#52616a]">
              The summary of arguments then briefly explains the
              team's position on each issue. It should communicate
              the central reasoning without reproducing the entire
              detailed argument.
            </p>
            <div className="mt-6 border border-[#ded9cd] p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#9b8150]">
                Illustrative issue
              </p>
              <p className="mt-3 font-serif text-lg">
                Whether the respondent's action violated the
                petitioner's constitutional rights?
              </p>
              <p className="mt-4 text-sm leading-7 text-[#52616a]">
                The summary should state the team's answer and identify
                the main legal principles and authorities supporting it.
              </p>
            </div>
          </section>

          <section id="section-10" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">10</p>
            <h2 className="mt-2 font-serif text-2xl">
              Detailed arguments and submissions
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              This is generally the substantive core of the memorial.
              It contains the detailed legal reasoning supporting the
              team's position on each issue.
            </p>
            <p className="mt-4 leading-8 text-[#52616a]">
              Each argument should follow a logical progression. A
              useful approach is to identify the legal proposition,
              explain the governing rule, support it with authority,
              apply it to the facts and state the conclusion.
            </p>

            <div className="mt-6 space-y-3">
              {[
                ["Proposition", "State the legal point being advanced."],
                ["Rule", "Identify the relevant law or legal principle."],
                ["Authority", "Support the proposition with relevant cases or other sources."],
                ["Application", "Explain how the rule applies to the facts."],
                ["Conclusion", "Show why the reasoning supports the party's position."],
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

            <div className="mt-6 bg-[#eee9dd] p-5">
              <p className="font-serif text-lg">Avoid these problems</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#52616a]">
                <li>Making unsupported legal assertions.</li>
                <li>Quoting cases without explaining their relevance.</li>
                <li>Repeating the same argument under different headings.</li>
                <li>Ignoring contrary authorities or difficult facts.</li>
                <li>Using unnecessarily complicated language.</li>
              </ul>
            </div>
          </section>

          <section id="section-11" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">11</p>
            <h2 className="mt-2 font-serif text-2xl">
              Prayer and final relief
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              The prayer is the concluding section in which the team
              identifies the relief it requests from the court or
              tribunal. It should follow logically from the arguments
              advanced in the memorial.
            </p>
            <p className="mt-4 leading-8 text-[#52616a]">
              Depending on the case, the requested relief might include
              dismissal of a claim, grant of a petition, a declaration,
              an injunction or another appropriate order.
            </p>
            <div className="mt-6 border border-[#ded9cd] bg-[#fbf9f4] p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#9b8150]">
                Illustrative prayer
              </p>
              <p className="mt-4 text-sm leading-8 text-[#52616a]">
                In light of the facts presented, issues raised and
                arguments advanced, the counsel respectfully requests
                this Hon'ble Court to:
              </p>
              <ol className="mt-4 list-decimal space-y-2 pl-6 text-sm leading-7 text-[#52616a]">
                <li>Grant the relief sought by the petitioner.</li>
                <li>Pass any other order deemed appropriate in the circumstances.</li>
              </ol>
              <p className="mt-4 text-xs leading-6 text-[#7b817f]">
                This is only a generic illustration. The actual prayer
                must be tailored to the moot problem and competition
                requirements.
              </p>
            </div>
          </section>

          <section id="section-12" className="scroll-mt-8">
            <p className="text-sm font-semibold text-[#a88d5b]">12</p>
            <h2 className="mt-2 font-serif text-2xl">
              Reviewing the completed submission
            </h2>
            <p className="mt-5 leading-8 text-[#52616a]">
              A memorial should never be submitted immediately after
              completing the first draft. It needs a careful review
              for legal accuracy, consistency, readability and
              compliance with the competition rules.
            </p>
            <div className="mt-6 space-y-3">
              {[
                "Every required section is included and correctly ordered.",
                "The statement of facts accurately reflects the proposition.",
                "Issues and arguments are logically connected.",
                "Legal authorities are genuine and correctly cited.",
                "The table of contents and page numbers are accurate.",
                "Formatting, margins, font and word limits comply with the rules.",
                "Team anonymity and submission requirements are respected.",
                "The final document has been proofread.",
              ].map((item) => (
                <div key={item} className="flex gap-3 border-b border-[#ded9cd] pb-3">
                  <span className="text-[#a88d5b]">✓</span>
                  <p className="text-sm leading-7 text-[#52616a]">{item}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="practice" className="scroll-mt-8 border border-[#ded9cd] bg-[#fbf9f4] p-6 md:p-8">
            <p className="text-xs uppercase tracking-[0.25em] text-[#9b8150]">
              Practical exercise
            </p>
            <h2 className="mt-3 font-serif text-2xl">
              Organise a memorial
            </h2>
            <p className="mt-4 leading-8 text-[#52616a]">
              Imagine you are representing a petitioner in a fictional
              constitutional dispute. Your team has completed its
              research and identified two legal issues.
            </p>
            <p className="mt-4 text-sm leading-7 text-[#52616a]">
              Prepare a proposed memorial outline containing the
              preliminary sections, factual background, issues,
              summary of arguments, detailed submissions and prayer.
            </p>
            <p className="mt-4 text-sm font-semibold text-[#354a58]">
              Your task:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-[#52616a]">
              <li>Arrange the sections in a logical order.</li>
              <li>Write two concise legal issues.</li>
              <li>Draft a short summary for each issue.</li>
              <li>Identify at least two authorities relevant to your arguments.</li>
              <li>Write a prayer that matches the relief sought.</li>
            </ul>
            <p className="mt-5 text-xs leading-6 text-[#7b817f]">
              Compare your outline with the official memorial structure
              prescribed by a moot court competition. There may be
              differences in the required sequence and content.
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
              of written submissions.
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
                    ? "Excellent. You have understood the key principles of structuring written submissions."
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
              Rules and reference materials
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-[#52616a]">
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
                  href="https://www.sci.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#987b49] underline underline-offset-4"
                >
                  Supreme Court of India
                </a>{" "}
                – Court information, judgments and related resources.
              </li>
              <li>
                <a
                  href="https://www.livelaw.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#987b49] underline underline-offset-4"
                >
                  LiveLaw
                </a>{" "}
                – Legal news and developments.
              </li>
            </ul>
            <p className="mt-5 text-xs leading-6 text-[#7b817f]">
              Always prioritise the official rulebook and instructions
              issued by the specific moot court competition. The
              structure described here is educational and illustrative,
              not a universal procedural requirement.
            </p>
          </section>

          <div className="grid gap-4 border-t border-[#ded9cd] pt-8 sm:grid-cols-2">
            <Link
              href="/moot-court/preparing-moot-court-memorials"
              className="border border-[#ded9cd] p-5 transition hover:border-[#a88d5b]"
            >
              <p className="text-xs text-[#9b8150]">Previous topic</p>
              <p className="mt-2 font-serif text-lg">
                Preparing Moot Court Memorials
              </p>
            </Link>
            <Link
              href="/moot-court/oral-advocacy-and-courtroom-etiquette"
              className="border border-[#ded9cd] p-5 text-right transition hover:border-[#a88d5b]"
            >
              <p className="text-xs text-[#9b8150]">Next topic</p>
              <p className="mt-2 font-serif text-lg">
                Oral Advocacy and Courtroom Etiquette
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
