"use client";

/* eslint-disable react/no-unescaped-entities */

import React, { useState } from "react";
import Link from "next/link";

const clauses = [
  {
    id: 1,
    title: "Payment clause",
    category: "Commercial agreement",
    clause:
      "The Client shall pay the Service Provider the agreed fees within thirty days of receiving a valid invoice. Any disputed amount shall be notified to the Service Provider in writing, with reasons for the dispute.",
    scenario:
      "A service provider has completed the agreed work and issued an invoice. The client has not paid within the specified period and has not explained the delay.",
    question:
      "Which contractual obligation is most directly relevant to this situation?",
    options: [
      "The client's obligation to pay within thirty days of receiving a valid invoice.",
      "The service provider's obligation to maintain confidentiality.",
      "The client's right to terminate the agreement at any time.",
    ],
    correct: 0,
    feedback:
      "The payment clause establishes a payment deadline linked to receipt of a valid invoice. Before concluding that a breach occurred, verify the invoice, the date of receipt, any applicable dispute notice and the complete agreement.",
    issues: [
      "What makes an invoice valid under the agreement?",
      "When was the invoice received?",
      "Was any amount disputed in writing?",
      "Does the agreement provide consequences for late payment?",
    ],
  },
  {
    id: 2,
    title: "Confidentiality clause",
    category: "Technology agreement",
    clause:
      "The Receiving Party shall keep Confidential Information confidential and shall use it only for the purpose of performing its obligations under this Agreement. Disclosure may be made to authorised personnel who require the information for that purpose and are subject to appropriate confidentiality obligations.",
    scenario:
      "A company shares confidential customer information with an external marketing agency. The agency uses the information for a separate promotional campaign unrelated to the agreement.",
    question:
      "What is the central contractual concern?",
    options: [
      "The information was shared with any person outside the company.",
      "The information may have been used for a purpose outside the permitted contractual purpose.",
      "The agreement automatically becomes invalid when information is disclosed.",
    ],
    correct: 1,
    feedback:
      "The clause restricts use to performing the agreement. The separate promotional campaign may fall outside that purpose. The complete contract, authorisation arrangements, applicable exceptions and relevant data protection obligations should also be examined.",
    issues: [
      "Was the information within the contractual definition of Confidential Information?",
      "Was the agency an authorised recipient?",
      "Was the promotional campaign connected to the permitted purpose?",
      "Do statutory privacy or data protection obligations also apply?",
    ],
  },
  {
    id: 3,
    title: "Termination clause",
    category: "Service agreement",
    clause:
      "Either party may terminate this Agreement by giving thirty days' written notice to the other party. Either party may also terminate for a material breach if the breach remains unremedied for fifteen days after written notice specifying the breach.",
    scenario:
      "A client wants to end the agreement immediately because the service provider has failed to meet a contractual obligation. No written notice identifying the breach has yet been sent.",
    question:
      "What should the researcher examine first?",
    options: [
      "Whether the agreement requires written notice and an opportunity to remedy the breach.",
      "Whether the client can ignore all contractual termination procedures.",
      "Whether the service provider automatically loses every contractual right.",
    ],
    correct: 0,
    feedback:
      "The clause distinguishes ordinary termination on thirty days' notice from termination for an unremedied material breach. The notice and cure-period requirements are relevant. Other contractual terms and applicable law must also be checked before advising on termination.",
    issues: [
      "Does the alleged failure amount to a material breach?",
      "Does the agreement require written notice specifying the breach?",
      "Has the fifteen-day remedy period begun or expired?",
      "Are there other termination rights or applicable statutory rules?",
    ],
  },
];

const reviewQuestions = [
  "Are the parties clearly identified?",
  "Are important terms defined?",
  "Are obligations specific and understandable?",
  "Are deadlines and conditions clear?",
  "Are exceptions and limitations addressed?",
  "Are the consequences of non-compliance explained?",
];

export default function ContractClauseAnalysis() {
  const [active, setActive] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [notes, setNotes] = useState("");
  const [checks, setChecks] = useState<string[]>([]);
  const [completed, setCompleted] = useState<number[]>([]);

  const clause = clauses[active];

  function changeClause(index: number) {
    setActive(index);
    setAnswer(null);
    setShowAnalysis(false);
    setNotes("");
    setChecks([]);
  }

  function toggleCheck(item: string) {
    setChecks((previous) =>
      previous.includes(item)
        ? previous.filter((entry) => entry !== item)
        : [...previous, item]
    );
  }

  function markComplete() {
    if (!completed.includes(clause.id)) {
      setCompleted([...completed, clause.id]);
    }
  }

  function reset() {
    setCompleted([]);
    changeClause(0);
  }

  const score = clauses.filter((item) => completed.includes(item.id)).length;

  return (
    <main className="min-h-screen bg-[#f5f2eb] text-[#17243a]">
      <header className="bg-[#101c30] text-[#f5f2eb]">
        <div className="mx-auto max-w-6xl px-6 py-5">
          <Link
            href="/learning-centre"
            className="text-sm text-[#d9c18b] hover:text-white"
          >
            ← Learning Centre
          </Link>

          <div className="max-w-3xl pb-12 pt-9">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d9c18b]">
              Learning Centre / Professional Drafting Practice
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              Contract Clause Analysis
            </h1>
            <p className="mt-5 text-base leading-8 text-[#d8dce4]">
              Learn to examine contractual language, identify obligations,
              recognise ambiguity and evaluate how individual clauses
              operate in practical situations.
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-12">
        <section className="grid gap-5 md:grid-cols-3">
          {[
            ["01", "Read", "Understand what a clause actually says."],
            ["02", "Interpret", "Identify obligations, conditions and exceptions."],
            ["03", "Evaluate", "Apply the wording to a factual situation."],
          ].map((item) => (
            <div key={item[0]} className="border border-[#ded8cc] bg-white p-6">
              <p className="text-xs font-semibold tracking-widest text-[#a88b4d]">
                {item[0]}
              </p>
              <h2 className="mt-3 font-serif text-xl">{item[1]}</h2>
              <p className="mt-3 text-sm leading-7 text-[#687181]">
                {item[2]}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-12 border border-[#ded8cc] bg-white p-6 md:p-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
                Practical exercises
              </p>
              <h2 className="mt-2 font-serif text-2xl">
                Select a contract clause
              </h2>
            </div>
            <p className="text-sm text-[#687181]">
              {score} of {clauses.length} completed
            </p>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {clauses.map((item, index) => (
              <button
                key={item.id}
                onClick={() => changeClause(index)}
                className={`border p-5 text-left transition ${
                  active === index
                    ? "border-[#a88b4d] bg-[#f8f4e9]"
                    : "border-[#e5e0d6] hover:border-[#a88b4d]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-widest text-[#a88b4d]">
                    CLAUSE 0{item.id}
                  </span>
                  {completed.includes(item.id) && (
                    <span className="text-xs font-semibold text-[#657d5d]">
                      COMPLETED
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-serif text-lg">{item.title}</h3>
                <p className="mt-2 text-xs uppercase tracking-wider text-[#89909b]">
                  {item.category}
                </p>
              </button>
            ))}
          </div>
        </section>

        <section className="mt-8 border border-[#ded8cc] bg-white p-6 md:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
            Analysis task 0{clause.id}
          </p>
          <h2 className="mt-3 font-serif text-3xl">{clause.title}</h2>

          <div className="mt-7 border-l-2 border-[#a88b4d] bg-[#f8f6f1] p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
              Contract wording
            </p>
            <p className="mt-4 text-sm leading-8 text-[#35445b]">
              "{clause.clause}"
            </p>
          </div>

          <div className="mt-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
              Factual situation
            </p>
            <p className="mt-3 text-sm leading-8 text-[#596477]">
              {clause.scenario}
            </p>
          </div>

          <div className="mt-8 border-t border-[#e5e0d6] pt-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
              Knowledge check
            </p>
            <h3 className="mt-3 font-serif text-xl">{clause.question}</h3>

            <div className="mt-5 space-y-3">
              {clause.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => setAnswer(index)}
                  disabled={answer !== null}
                  className={`w-full border p-4 text-left text-sm leading-7 transition ${
                    answer !== null && index === clause.correct
                      ? "border-[#829a72] bg-[#f0f5ed]"
                      : answer === index
                        ? "border-[#a88b4d] bg-[#fbf7eb]"
                        : "border-[#e5e0d6] hover:border-[#a88b4d]"
                  } disabled:cursor-default`}
                >
                  <span className="mr-3 font-semibold text-[#a88b4d]">
                    {String.fromCharCode(65 + index)}.
                  </span>
                  {option}
                </button>
              ))}
            </div>

            {answer !== null && (
              <div className="mt-5 border border-[#ded8cc] bg-[#f8f6f1] p-5">
                <p className="font-semibold">
                  {answer === clause.correct ? "Correct analysis" : "Review the clause"}
                </p>
                <p className="mt-2 text-sm leading-7 text-[#596477]">
                  {clause.feedback}
                </p>
              </div>
            )}
          </div>

          <div className="mt-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
                  Further examination
                </p>
                <h3 className="mt-2 font-serif text-xl">
                  What else should you investigate?
                </h3>
              </div>
              <button
                onClick={() => setShowAnalysis(!showAnalysis)}
                className="border border-[#a88b4d] px-4 py-2 text-sm text-[#80652e] hover:bg-[#fbf7eb]"
              >
                {showAnalysis ? "Hide analysis prompts" : "Show analysis prompts"}
              </button>
            </div>

            {showAnalysis && (
              <div className="mt-5 border border-[#ded8cc] bg-[#f8f6f1] p-5">
                <ul className="space-y-3">
                  {clause.issues.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-7 text-[#596477]">
                      <span className="text-[#a88b4d]">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="mt-9 border-t border-[#e5e0d6] pt-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
              Clause review checklist
            </p>
            <p className="mt-2 text-sm leading-7 text-[#687181]">
              Select the points you have considered while examining the clause.
            </p>

            <div className="mt-5 space-y-3">
              {reviewQuestions.map((item) => (
                <label
                  key={item}
                  className="flex cursor-pointer items-start gap-3 border border-[#e5e0d6] p-4 hover:bg-[#f8f6f1]"
                >
                  <input
                    type="checkbox"
                    checked={checks.includes(item)}
                    onChange={() => toggleCheck(item)}
                    className="mt-1 accent-[#a88b4d]"
                  />
                  <span className="text-sm leading-6">{item}</span>
                </label>
              ))}
            </div>
            <p className="mt-3 text-xs text-[#89909b]">
              {checks.length} of {reviewQuestions.length} review points checked
            </p>
          </div>

          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
              Your analysis notes
            </p>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              rows={6}
              placeholder="Record the obligation, relevant wording, potential ambiguity, factual questions and your provisional interpretation..."
              className="mt-4 w-full resize-y border border-[#ded8cc] bg-[#fcfbf8] p-4 text-sm leading-8 outline-none focus:border-[#a88b4d]"
            />
            <p className="mt-2 text-xs text-[#89909b]">
              Your notes remain in this browser session.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e0d6] pt-6">
            <button
              onClick={reset}
              className="text-sm text-[#687181] underline underline-offset-4 hover:text-[#17243a]"
            >
              Reset exercise
            </button>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => changeClause(Math.max(0, active - 1))}
                disabled={active === 0}
                className="border border-[#ded8cc] px-5 py-3 text-sm disabled:opacity-40"
              >
                Previous clause
              </button>
              <button
                onClick={markComplete}
                disabled={completed.includes(clause.id)}
                className="border border-[#a88b4d] px-5 py-3 text-sm font-medium text-[#80652e] hover:bg-[#fbf7eb] disabled:opacity-50"
              >
                {completed.includes(clause.id) ? "Completed" : "Mark complete"}
              </button>
              <button
                onClick={() => changeClause(Math.min(clauses.length - 1, active + 1))}
                disabled={active === clauses.length - 1}
                className="bg-[#17243a] px-5 py-3 text-sm font-medium text-white disabled:opacity-40"
              >
                Next clause →
              </button>
            </div>
          </div>
        </section>

        <section className="mt-12 border border-[#ded8cc] bg-[#eee9df] p-6 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
            Important note
          </p>
          <p className="mt-3 text-sm leading-7 text-[#596477]">
            All clauses and situations in this exercise are fictional and
            intended for education. Contract interpretation depends on the
            complete agreement, applicable law, relevant facts and judicial
            interpretation. These examples are not legal advice or ready-to-use
            contract provisions.
          </p>
        </section>

        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-[#ded8cc] pt-6">
          <Link
            href="/learning-centre/legal-drafting-workshop"
            className="text-sm font-medium text-[#80652e] hover:text-[#17243a]"
          >
            ← Legal Drafting Workshop
          </Link>
          <Link
            href="/learning-centre"
            className="text-sm font-medium text-[#80652e] hover:text-[#17243a]"
          >
            Back to Learning Centre →
          </Link>
        </div>
      </div>
    </main>
  );
}
