"use client";

/* eslint-disable react/no-unescaped-entities */

import React, { useState } from "react";
import Link from "next/link";

const documents = [
  {
    id: 1,
    title: "Review a legal notice",
    category: "Legal notice",
    brief:
      "A college has paid an advance to a fictional supplier for office furniture. The supplier has not delivered the goods by the agreed date.",
    draft: `To,
The Supplier

Subject: Notice regarding non-delivery of goods

You agreed to supply 100 office chairs to Meridian College by 1 June 2026. The college paid an advance under the agreement.

You have not delivered the chairs. You are therefore guilty of fraud and cheating.

You must deliver the chairs immediately or refund the payment. If you fail to do so, we will take all possible action against you.

Regards,
Meridian College`,
    issues: [
      {
        title: "Unsupported allegation",
        explanation:
          "The draft alleges fraud and cheating without providing facts or legal analysis supporting those allegations. A failure to perform a contract does not automatically establish a criminal offence.",
      },
      {
        title: "Unclear demand",
        explanation:
          "The notice should state precisely what is demanded, such as delivery of the goods or refund of the advance, and should avoid ambiguity.",
      },
      {
        title: "Missing factual details",
        explanation:
          "The draft does not identify the agreement date, payment details, relevant correspondence or the basis on which the deadline was agreed.",
      },
      {
        title: "Vague consequences",
        explanation:
          "The phrase 'all possible action' is imprecise. Any reservation of remedies should be expressed professionally and consistently with applicable law.",
      },
    ],
    question:
      "Which is the most serious drafting problem in the notice?",
    options: [
      "It uses a subject line.",
      "It makes an unsupported allegation of fraud and cheating.",
      "It identifies the supplier.",
    ],
    correct: 1,
    model:
      "A revised notice should identify the parties, refer to the agreement and payment, describe the non-delivery factually, state a clear demand and specify an appropriate response period. It should avoid unsupported accusations and preserve applicable legal remedies.",
  },
  {
    id: 2,
    title: "Review a contract clause",
    category: "Contract clause",
    brief:
      "A software company wants a clause explaining when a client must pay for services.",
    draft: `The Client shall pay the Company whenever payment is required. The Company may change the payment amount at any time. The Client must pay without delay. If the Client does not pay, the Company may take suitable action.`,
    issues: [
      {
        title: "No payment deadline",
        explanation:
          "The clause does not establish a clear payment date or time period.",
      },
      {
        title: "Unilateral price variation",
        explanation:
          "It allows the company to change the payment amount without specifying conditions, notice or agreement.",
      },
      {
        title: "Undefined payment trigger",
        explanation:
          "The phrase 'whenever payment is required' does not identify the event that makes payment due.",
      },
      {
        title: "Vague consequences",
        explanation:
          "The phrase 'suitable action' does not explain the contractual consequences of non-payment.",
      },
    ],
    question:
      "What is the best first improvement to this clause?",
    options: [
      "Define the amount or method of calculating fees and establish when payment is due.",
      "Make the clause longer without changing its meaning.",
      "Remove all payment obligations.",
    ],
    correct: 0,
    model:
      "A better clause should identify the agreed fees or a clear calculation method, explain when invoices are issued, specify the payment deadline and establish how disputed invoices and late payment are handled.",
  },
  {
    id: 3,
    title: "Review a legal memorandum",
    category: "Legal memorandum",
    brief:
      "A researcher is preparing a memorandum on whether a supplier's repeated delay in delivering goods amounts to a contractual breach.",
    draft: `The supplier is obviously wrong because the goods were delayed. The law always supports the buyer in these situations. Therefore, the buyer can terminate the agreement and claim compensation. This is a clear case and no further research is necessary.`,
    issues: [
      {
        title: "Unsupported conclusion",
        explanation:
          "The draft reaches a firm conclusion without examining the contract, applicable law or relevant facts.",
      },
      {
        title: "Overgeneralisation",
        explanation:
          "The statement that the law always supports the buyer is inaccurate and ignores the circumstances of individual disputes.",
      },
      {
        title: "No legal authority",
        explanation:
          "The memorandum identifies no statutory provisions, judicial decisions or contractual terms supporting its conclusion.",
      },
      {
        title: "No balanced analysis",
        explanation:
          "It ignores possible explanations, extensions, waiver, contractual exceptions and other relevant considerations.",
      },
    ],
    question:
      "What is the central weakness of this memorandum?",
    options: [
      "It contains a conclusion.",
      "It uses a short paragraph.",
      "It reaches a categorical legal conclusion without supporting authority or analysis.",
    ],
    correct: 2,
    model:
      "A sound memorandum should identify the legal question, summarise relevant facts, state the applicable law, analyse the contract and available evidence, consider possible counterarguments and give a qualified conclusion supported by research.",
  },
];

export default function DocumentReviewExercise() {
  const [active, setActive] = useState(0);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [answer, setAnswer] = useState<number | null>(null);
  const [notes, setNotes] = useState("");
  const [completed, setCompleted] = useState<number[]>([]);

  const document = documents[active];

  function changeDocument(index: number) {
    setActive(index);
    setAnswer(null);
    setNotes("");
  }

  function toggleIssue(index: number) {
    setRevealed((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  }

  function markComplete() {
    if (!completed.includes(document.id)) {
      setCompleted([...completed, document.id]);
    }
  }

  function reset() {
    setActive(0);
    setRevealed([]);
    setAnswer(null);
    setNotes("");
    setCompleted([]);
  }

  const score = documents.filter((item) => completed.includes(item.id)).length;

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
              Document Review Exercise
            </h1>
            <p className="mt-5 text-base leading-8 text-[#d8dce4]">
              A legal document can look professional and still contain
              serious weaknesses. Practise identifying drafting errors,
              unsupported statements, missing information and structural
              problems before a document is finalised.
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-12">
        <section className="grid gap-5 md:grid-cols-3">
          {[
            ["01", "Inspect", "Read the document carefully and understand its purpose."],
            ["02", "Identify", "Locate errors, omissions and unclear language."],
            ["03", "Improve", "Develop practical corrections and revisions."],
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
                Review activities
              </p>
              <h2 className="mt-2 font-serif text-2xl">
                Select a document
              </h2>
            </div>
            <p className="text-sm text-[#687181]">
              {score} of {documents.length} reviewed
            </p>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {documents.map((item, index) => (
              <button
                key={item.id}
                onClick={() => changeDocument(index)}
                className={`border p-5 text-left transition ${
                  active === index
                    ? "border-[#a88b4d] bg-[#f8f4e9]"
                    : "border-[#e5e0d6] hover:border-[#a88b4d]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-widest text-[#a88b4d]">
                    DOCUMENT 0{item.id}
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
            Review task 0{document.id}
          </p>
          <h2 className="mt-3 font-serif text-3xl">{document.title}</h2>

          <div className="mt-7 border-l-2 border-[#a88b4d] bg-[#f8f6f1] p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
              Background
            </p>
            <p className="mt-3 text-sm leading-8 text-[#596477]">
              {document.brief}
            </p>
          </div>

          <div className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-semibold">Document under review</h3>
              <span className="text-xs uppercase tracking-wider text-[#89909b]">
                Illustrative defective draft
              </span>
            </div>

            <div className="mt-4 whitespace-pre-wrap border border-[#ded8cc] bg-[#fcfbf8] p-6 font-serif text-sm leading-8 text-[#35445b]">
              {document.draft}
            </div>
          </div>

          <div className="mt-9">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
              Part 01 / Identify the defects
            </p>
            <h3 className="mt-2 font-serif text-xl">
              Examine the problems in this document
            </h3>
            <p className="mt-2 text-sm leading-7 text-[#687181]">
              Select each issue to reveal why it matters and how it can be
              improved.
            </p>

            <div className="mt-5 space-y-3">
              {document.issues.map((issue, index) => (
                <div key={issue.title} className="border border-[#ded8cc]">
                  <button
                    onClick={() => toggleIssue(index)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left hover:bg-[#f8f6f1]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-[#a88b4d]">
                        0{index + 1}
                      </span>
                      <span className="font-medium">{issue.title}</span>
                    </span>
                    <span className="text-xl text-[#a88b4d]">
                      {revealed.includes(index) ? "−" : "+"}
                    </span>
                  </button>

                  {revealed.includes(index) && (
                    <div className="border-t border-[#e5e0d6] bg-[#f8f6f1] p-5">
                      <p className="text-sm leading-7 text-[#596477]">
                        {issue.explanation}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-9 border-t border-[#e5e0d6] pt-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
              Part 02 / Knowledge check
            </p>
            <h3 className="mt-3 font-serif text-xl">{document.question}</h3>

            <div className="mt-5 space-y-3">
              {document.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => setAnswer(index)}
                  disabled={answer !== null}
                  className={`w-full border p-4 text-left text-sm leading-7 transition ${
                    answer !== null && index === document.correct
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
                  {answer === document.correct
                    ? "Correct"
                    : "Review the drafting problem"}
                </p>
                <p className="mt-3 text-sm leading-7 text-[#596477]">
                  {document.model}
                </p>
              </div>
            )}
          </div>

          <div className="mt-9">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
              Part 03 / Your corrections
            </p>
            <h3 className="mt-2 font-serif text-xl">
              How would you improve this document?
            </h3>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              rows={7}
              placeholder="Identify the main problems and write how you would correct the document..."
              className="mt-4 w-full resize-y border border-[#ded8cc] bg-[#fcfbf8] p-4 text-sm leading-8 outline-none focus:border-[#a88b4d]"
            />
            <p className="mt-2 text-xs text-[#89909b]">
              Your notes are temporary and remain in this browser session.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e0d6] pt-6">
            <button
              onClick={reset}
              className="text-sm text-[#687181] underline underline-offset-4 hover:text-[#17243a]"
            >
              Reset all exercises
            </button>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => changeDocument(Math.max(0, active - 1))}
                disabled={active === 0}
                className="border border-[#ded8cc] px-5 py-3 text-sm disabled:opacity-40"
              >
                Previous document
              </button>
              <button
                onClick={markComplete}
                disabled={completed.includes(document.id)}
                className="border border-[#a88b4d] px-5 py-3 text-sm font-medium text-[#80652e] hover:bg-[#fbf7eb] disabled:opacity-50"
              >
                {completed.includes(document.id)
                  ? "Review completed"
                  : "Mark review complete"}
              </button>
              <button
                onClick={() => changeDocument(Math.min(documents.length - 1, active + 1))}
                disabled={active === documents.length - 1}
                className="bg-[#17243a] px-5 py-3 text-sm font-medium text-white disabled:opacity-40"
              >
                Next document →
              </button>
            </div>
          </div>
        </section>

        <section className="mt-12 border border-[#ded8cc] bg-[#eee9df] p-6 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
            Important note
          </p>
          <p className="mt-3 text-sm leading-7 text-[#596477]">
            These documents are fictional and deliberately contain drafting
            weaknesses for educational purposes. Actual legal documents
            require review of the complete facts, applicable law, relevant
            evidence and professional requirements.
          </p>
        </section>

        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-[#ded8cc] pt-6">
          <Link
            href="/learning-centre/contract-clause-analysis"
            className="text-sm font-medium text-[#80652e] hover:text-[#17243a]"
          >
            ← Contract Clause Analysis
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
