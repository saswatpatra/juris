"use client";

/* eslint-disable react/no-unescaped-entities */

import React, { useState } from "react";
import Link from "next/link";

const exercises = [
  {
    id: 1,
    title: "Draft a legal notice",
    category: "Legal notice",
    scenario:
      "A fictional supplier, Arjun Traders, agreed to deliver 100 office chairs to Meridian College by 1 June 2026. The supplier received an advance payment but has not delivered the chairs or provided a satisfactory explanation. The college wants to formally demand performance or a refund.",
    task: "Prepare the essential parts of a formal legal notice based on the facts provided.",
    fields: [
      "Parties and their details",
      "Relevant agreement and date",
      "Material facts and breach",
      "Demand or relief sought",
      "Time allowed for compliance",
    ],
    hint:
      "A clear notice identifies the parties, explains the relevant events chronologically, states the alleged breach and communicates the action demanded.",
    model: [
      "Identify the sender and recipient accurately.",
      "Refer to the agreement and the payment made.",
      "Describe the failure to deliver the goods without adding unsupported facts.",
      "Clearly demand delivery of the goods or an appropriate refund.",
      "Specify a reasonable response period, subject to applicable law and the circumstances.",
      "Reserve any lawful remedies without making threats or unsupported claims.",
    ],
  },
  {
    id: 2,
    title: "Draft a contract clause",
    category: "Contract clause",
    scenario:
      "A fictional software company, Northstar Systems, is entering into an agreement with a client. The parties want a clause requiring the company to keep confidential business information received from the client and to use it only for performing the agreement.",
    task: "Draft a confidentiality clause that explains what information is protected and how it may be used.",
    fields: [
      "Definition of confidential information",
      "Permitted purpose",
      "Confidentiality obligation",
      "Exceptions, where appropriate",
      "Return or destruction of information",
    ],
    hint:
      "Avoid vague language. Define the information covered and connect the confidentiality obligation to a specific permitted purpose.",
    model: [
      "Define confidential information with sufficient clarity.",
      "State that the receiving party must protect it from unauthorised disclosure.",
      "Limit its use to performing the agreement.",
      "Consider appropriate exceptions for information already public or lawfully obtained independently.",
      "Address return or destruction when the agreement ends, subject to lawful retention requirements.",
      "Consider duration, permitted disclosures and applicable remedies.",
    ],
  },
  {
    id: 3,
    title: "Prepare a legal memorandum",
    category: "Legal memorandum",
    scenario:
      "A fictional business, Greenfield Foods, asks its legal researcher whether a supplier's repeated failure to meet agreed delivery dates may amount to a contractual breach. The agreement contains a delivery schedule, but the consequences of delay are not clearly stated in the facts provided.",
    task: "Prepare a short memorandum outline identifying the legal question, relevant facts, issues for research and provisional conclusion.",
    fields: [
      "To, From, Date and Subject",
      "Question presented",
      "Relevant facts",
      "Issues and applicable law",
      "Analysis and provisional conclusion",
    ],
    hint:
      "Separate established facts from assumptions. Identify what the agreement says and what additional legal information is needed before reaching a conclusion.",
    model: [
      "State the precise question: whether the delivery failures constitute a breach under the agreement and applicable law.",
      "Summarise only the facts supplied.",
      "Identify the relevant contractual terms and governing law.",
      "Research the applicable provisions of the Indian Contract Act, 1872, if Indian law governs.",
      "Examine the significance of the delivery schedule, any extensions, notices and available remedies.",
      "Give a qualified conclusion only after verifying the agreement and relevant authorities.",
    ],
  },
];

export default function LegalDraftingWorkshop() {
  const [active, setActive] = useState(0);
  const [draft, setDraft] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [review, setReview] = useState<string[]>([]);
  const [completed, setCompleted] = useState<number[]>([]);

  const exercise = exercises[active];

  function changeExercise(index: number) {
    setActive(index);
    setDraft("");
    setShowHint(false);
    setShowModel(false);
    setReview([]);
  }

  function toggleReview(item: string) {
    setReview((previous) =>
      previous.includes(item)
        ? previous.filter((entry) => entry !== item)
        : [...previous, item]
    );
  }

  function markComplete() {
    if (!completed.includes(exercise.id)) {
      setCompleted([...completed, exercise.id]);
    }
  }

  function reset() {
    setCompleted([]);
    changeExercise(0);
  }

  const wordCount = draft.trim()
    ? draft.trim().split(/\s+/).length
    : 0;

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
              Legal Drafting Workshop
            </h1>
            <p className="mt-5 text-base leading-8 text-[#d8dce4]">
              Apply legal drafting principles to practical situations.
              Develop clear, structured and purposeful legal documents
              through guided drafting exercises and self-review.
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-12">
        <section className="grid gap-5 md:grid-cols-3">
          {[
            ["01", "Understand the task", "Identify the purpose, parties and relevant facts."],
            ["02", "Prepare the draft", "Structure your document using clear legal language."],
            ["03", "Review the result", "Check accuracy, completeness and clarity."],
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
                Workshop activities
              </p>
              <h2 className="mt-2 font-serif text-2xl">
                Choose a drafting exercise
              </h2>
            </div>
            <p className="text-sm text-[#687181]">
              {completed.length} of {exercises.length} completed
            </p>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {exercises.map((item, index) => (
              <button
                key={item.id}
                onClick={() => changeExercise(index)}
                className={`border p-5 text-left transition ${
                  active === index
                    ? "border-[#a88b4d] bg-[#f8f4e9]"
                    : "border-[#e5e0d6] hover:border-[#a88b4d]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-widest text-[#a88b4d]">
                    TASK 0{item.id}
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
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
              Drafting task 0{exercise.id}
            </p>
            <span className="text-xs text-[#687181]">
              {exercise.category}
            </span>
          </div>

          <h2 className="mt-4 font-serif text-3xl">{exercise.title}</h2>

          <div className="mt-7 border-l-2 border-[#a88b4d] bg-[#f8f6f1] p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
              Client brief / factual situation
            </p>
            <p className="mt-3 text-sm leading-8 text-[#596477]">
              {exercise.scenario}
            </p>
          </div>

          <div className="mt-8">
            <h3 className="font-semibold">Your drafting assignment</h3>
            <p className="mt-2 text-sm leading-7 text-[#687181]">
              {exercise.task}
            </p>
          </div>

          <div className="mt-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
              Drafting checklist
            </p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {exercise.fields.map((field) => (
                <div key={field} className="flex items-start gap-3 bg-[#f8f6f1] p-4">
                  <span className="mt-0.5 text-[#a88b4d]">•</span>
                  <span className="text-sm leading-6">{field}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-semibold">Write your draft</h3>
              <span className="text-xs text-[#89909b]">
                {wordCount} words
              </span>
            </div>

            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              rows={13}
              placeholder="Begin drafting your document here..."
              className="mt-4 w-full resize-y border border-[#ded8cc] bg-[#fcfbf8] p-4 text-sm leading-8 outline-none transition focus:border-[#a88b4d]"
            />

            <p className="mt-2 text-xs text-[#89909b]">
              Your draft is temporary and will not be saved to an account.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={() => setShowHint(!showHint)}
              className="border border-[#ded8cc] px-5 py-3 text-sm hover:border-[#a88b4d]"
            >
              {showHint ? "Hide guidance" : "Show drafting guidance"}
            </button>
            <button
              onClick={() => setShowModel(!showModel)}
              className="bg-[#17243a] px-5 py-3 text-sm font-medium text-white hover:bg-[#263b5b]"
            >
              {showModel ? "Hide model structure" : "Reveal model structure"}
            </button>
          </div>

          {showHint && (
            <div className="mt-5 border border-[#e5d8b8] bg-[#fbf7eb] p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
                Drafting guidance
              </p>
              <p className="mt-3 text-sm leading-7 text-[#596477]">
                {exercise.hint}
              </p>
            </div>
          )}

          {showModel && (
            <div className="mt-5 border border-[#ded8cc] bg-[#f8f6f1] p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
                Suggested structure and review points
              </p>
              <ol className="mt-4 space-y-3">
                {exercise.model.map((item, index) => (
                  <li
                    key={index}
                    className="flex gap-3 text-sm leading-7 text-[#596477]"
                  >
                    <span className="font-semibold text-[#a88b4d]">
                      {index + 1}.
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="mt-9 border-t border-[#e5e0d6] pt-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
              Self-review
            </p>
            <h3 className="mt-2 font-serif text-xl">
              Review your draft before completing the task
            </h3>
            <p className="mt-2 text-sm leading-7 text-[#687181]">
              Select each point after checking your work.
            </p>

            <div className="mt-5 space-y-3">
              {[
                "The document serves a clear and appropriate purpose.",
                "The parties and relevant facts are accurately identified.",
                "The language is clear, precise and professional.",
                "The document is logically organised.",
                "I have avoided inventing facts or making unsupported legal claims.",
                "The document has been checked for omissions and inconsistencies.",
              ].map((item) => (
                <label
                  key={item}
                  className="flex cursor-pointer items-start gap-3 border border-[#e5e0d6] p-4 hover:bg-[#f8f6f1]"
                >
                  <input
                    type="checkbox"
                    checked={review.includes(item)}
                    onChange={() => toggleReview(item)}
                    className="mt-1 accent-[#a88b4d]"
                  />
                  <span className="text-sm leading-6">{item}</span>
                </label>
              ))}
            </div>
            <p className="mt-3 text-xs text-[#89909b]">
              {review.length} of 6 review points checked
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e0d6] pt-6">
            <button
              onClick={reset}
              className="text-sm text-[#687181] underline underline-offset-4 hover:text-[#17243a]"
            >
              Reset workshop
            </button>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => changeExercise(Math.max(0, active - 1))}
                disabled={active === 0}
                className="border border-[#ded8cc] px-5 py-3 text-sm disabled:opacity-40"
              >
                Previous task
              </button>
              <button
                onClick={markComplete}
                disabled={completed.includes(exercise.id)}
                className="border border-[#a88b4d] px-5 py-3 text-sm font-medium text-[#80652e] hover:bg-[#fbf7eb] disabled:opacity-50"
              >
                {completed.includes(exercise.id)
                  ? "Task completed"
                  : "Mark task complete"}
              </button>
              <button
                onClick={() => changeExercise(Math.min(exercises.length - 1, active + 1))}
                disabled={active === exercises.length - 1}
                className="bg-[#17243a] px-5 py-3 text-sm font-medium text-white disabled:opacity-40"
              >
                Next task →
              </button>
            </div>
          </div>
        </section>

        <section className="mt-12 border border-[#ded8cc] bg-[#eee9df] p-6 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
            Important note
          </p>
          <p className="mt-3 text-sm leading-7 text-[#596477]">
            These are fictional educational exercises, not ready-to-use legal
            documents. Actual notices, contracts and memoranda require
            jurisdiction-specific research, accurate facts and appropriate
            legal review. The exercises do not establish that a particular
            legal remedy is available in any real dispute.
          </p>
        </section>

        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-[#ded8cc] pt-6">
          <Link
            href="/learning-centre/source-evaluation-exercise"
            className="text-sm font-medium text-[#80652e] hover:text-[#17243a]"
          >
            ← Source Evaluation Exercise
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
