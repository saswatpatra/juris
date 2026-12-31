"use client";

/* eslint-disable react/no-unescaped-entities */

import React, { useState } from "react";
import Link from "next/link";

const sources = [
  {
    id: 1,
    title: "Supreme Court judgment",
    type: "Primary legal source",
    description:
      "A published judgment of the Supreme Court of India addressing the constitutional validity of a statutory provision.",
    details: [
      "Issued by the highest court in India's judicial hierarchy.",
      "Contains the court's reasoning and decision.",
      "Must be read in its full context, including the issues decided and the applicable legal principles.",
    ],
    question: "How would you assess this source's legal authority?",
    options: [
      "It is a primary legal source with substantial precedential authority, subject to the issue decided and applicable legal principles.",
      "It is a secondary source because judges explain the law.",
      "It is automatically binding on every court in every country.",
    ],
    correct: 0,
    feedback:
      "A Supreme Court judgment is a primary legal source. Under Article 141 of the Constitution of India, the law declared by the Supreme Court is binding on all courts within the territory of India. The scope of the legal principle must still be identified carefully.",
  },
  {
    id: 2,
    title: "Academic journal article",
    type: "Secondary source",
    description:
      "A peer-reviewed journal article discussing recent developments in Indian environmental law. It cites legislation, judgments and academic research.",
    details: [
      "Written by an academic researcher.",
      "Published in a scholarly journal.",
      "Contains references to primary legal materials.",
    ],
    question: "What is the strongest reason to use this source?",
    options: [
      "It automatically overrides conflicting judicial decisions.",
      "It can provide analysis, criticism and context that help develop a research argument.",
      "Every statement in a peer-reviewed article is legally binding.",
    ],
    correct: 1,
    feedback:
      "A scholarly article can provide valuable analysis and help identify debates, authorities and research gaps. Peer review improves academic scrutiny but does not make the article binding law or guarantee that every argument is correct.",
  },
  {
    id: 3,
    title: "Anonymous online post",
    type: "Unverified online material",
    description:
      "An anonymous website claims that a recent court decision has completely changed Indian constitutional law. It provides no case name, judgment link or supporting references.",
    details: [
      "No identifiable author.",
      "No supporting legal citations.",
      "No clear publication date or editorial process.",
    ],
    question: "How should you treat this source?",
    options: [
      "Accept it because it discusses a recent legal development.",
      "Cite it as an authoritative statement of the law.",
      "Treat it as an unverified lead and independently locate the actual judgment or reliable reporting.",
    ],
    correct: 2,
    feedback:
      "The post is not a reliable legal authority. It may suggest a topic worth investigating, but its claims must be independently verified against the judgment and other credible sources. Do not rely on it as proof of the law.",
  },
];

const criteria = [
  {
    title: "Authority",
    question: "Who created or issued the source? What expertise or legal authority do they have?",
  },
  {
    title: "Accuracy",
    question: "Are the claims supported by evidence, citations or verifiable material?",
  },
  {
    title: "Currency",
    question: "Is the source sufficiently recent for your research question?",
  },
  {
    title: "Relevance",
    question: "Does the source directly address your legal issue and jurisdiction?",
  },
  {
    title: "Purpose and bias",
    question: "Why was the source created? Does it inform, persuade, advertise or advocate a position?",
  },
];

export default function SourceEvaluationExercise() {
  const [active, setActive] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [revealed, setRevealed] = useState<number[]>([]);
  const [notes, setNotes] = useState("");
  const [selectedCriteria, setSelectedCriteria] = useState<string[]>([]);

  const source = sources[active];
  const answered = answers[source.id] !== undefined;
  const correct = answers[source.id] === source.correct;
  const score = sources.filter(
    (item) => answers[item.id] === item.correct
  ).length;

  function chooseAnswer(index: number) {
    setAnswers({ ...answers, [source.id]: index });
  }

  function toggleReveal(id: number) {
    setRevealed((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function toggleCriteria(title: string) {
    setSelectedCriteria((previous) =>
      previous.includes(title)
        ? previous.filter((item) => item !== title)
        : [...previous, title]
    );
  }

  function reset() {
    setActive(0);
    setAnswers({});
    setRevealed([]);
    setNotes("");
    setSelectedCriteria([]);
  }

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
              Learning Centre / Research and Citation Practice
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              Source Evaluation Exercise
            </h1>
            <p className="mt-5 text-base leading-8 text-[#d8dce4]">
              Not every source deserves the same level of trust. Learn to
              assess legal authority, academic credibility, reliability and
              relevance before using material in legal research.
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-12">
        <section className="grid gap-5 md:grid-cols-3">
          {[
            ["Authority", "Determine whether a source has legal or academic authority."],
            ["Reliability", "Examine evidence, authorship and publication quality."],
            ["Relevance", "Check whether the source actually supports your research."],
          ].map((item) => (
            <div key={item[0]} className="border border-[#ded8cc] bg-white p-6">
              <h2 className="font-serif text-xl">{item[0]}</h2>
              <p className="mt-3 text-sm leading-7 text-[#687181]">
                {item[1]}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-12 border border-[#ded8cc] bg-white p-6 md:p-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
                Part 01 / Source assessment
              </p>
              <h2 className="mt-2 font-serif text-2xl">
                Examine the source
              </h2>
            </div>
            <p className="text-sm text-[#687181]">
              Source {active + 1} of {sources.length}
            </p>
          </div>

          <div className="mt-6 h-1.5 bg-[#eeeae2]">
            <div
              className="h-full bg-[#a88b4d] transition-all"
              style={{ width: `${((active + 1) / sources.length) * 100}%` }}
            />
          </div>

          <div className="mt-8">
            <span className="inline-block bg-[#f4efe3] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#80652e]">
              {source.type}
            </span>
            <h3 className="mt-4 font-serif text-3xl">{source.title}</h3>
            <p className="mt-4 text-sm leading-8 text-[#596477]">
              {source.description}
            </p>

            <div className="mt-6 bg-[#f8f6f1] p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
                Source characteristics
              </p>
              <ul className="mt-4 space-y-3">
                {source.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex gap-3 text-sm leading-7 text-[#596477]"
                  >
                    <span className="text-[#a88b4d]">•</span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-9 border-t border-[#e5e0d6] pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
              Assessment question
            </p>
            <h3 className="mt-3 font-serif text-xl">{source.question}</h3>

            <div className="mt-5 space-y-3">
              {source.options.map((option, index) => {
                const selected = answers[source.id] === index;
                const isCorrect = source.correct === index;

                return (
                  <button
                    key={index}
                    onClick={() => chooseAnswer(index)}
                    disabled={answered}
                    className={`w-full border p-4 text-left text-sm leading-7 transition ${
                      answered && isCorrect
                        ? "border-[#829a72] bg-[#f0f5ed]"
                        : selected
                          ? "border-[#a88b4d] bg-[#fbf7eb]"
                          : "border-[#e5e0d6] hover:border-[#a88b4d]"
                    } disabled:cursor-default`}
                  >
                    <span className="mr-3 font-semibold text-[#a88b4d]">
                      {String.fromCharCode(65 + index)}.
                    </span>
                    {option}
                  </button>
                );
              })}
            </div>

            {answered && (
              <div className="mt-5 border border-[#ded8cc] bg-[#f8f6f1] p-5">
                <p className="font-semibold">
                  {correct ? "Correct assessment" : "Review this assessment"}
                </p>
                <p className="mt-2 text-sm leading-7 text-[#596477]">
                  {source.feedback}
                </p>
              </div>
            )}

            <div className="mt-7 flex flex-wrap justify-between gap-3">
              <button
                onClick={() => setActive(Math.max(0, active - 1))}
                disabled={active === 0}
                className="border border-[#ded8cc] px-5 py-3 text-sm disabled:opacity-40"
              >
                Previous source
              </button>

              {active < sources.length - 1 ? (
                <button
                  onClick={() => setActive(active + 1)}
                  disabled={!answered}
                  className="bg-[#17243a] px-5 py-3 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next source →
                </button>
              ) : (
                <span className="self-center text-sm font-medium text-[#80652e]">
                  All sources assessed
                </span>
              )}
            </div>
          </div>
        </section>

        <section className="mt-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
            Part 02 / Evaluation framework
          </p>
          <h2 className="mt-3 font-serif text-3xl">
            Five questions to ask about any source
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-[#687181]">
            Use these criteria when reviewing judgments, legislation,
            textbooks, academic articles, reports and online material.
          </p>

          <div className="mt-7 space-y-3">
            {criteria.map((item, index) => (
              <button
                key={item.title}
                onClick={() => toggleCriteria(item.title)}
                className={`flex w-full items-start gap-4 border p-5 text-left transition ${
                  selectedCriteria.includes(item.title)
                    ? "border-[#a88b4d] bg-[#fbf7eb]"
                    : "border-[#ded8cc] bg-white hover:border-[#a88b4d]"
                }`}
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center bg-[#17243a] text-xs font-semibold text-white">
                  0{index + 1}
                </span>
                <span>
                  <span className="block font-serif text-xl">
                    {item.title}
                  </span>
                  <span className="mt-2 block text-sm leading-7 text-[#687181]">
                    {item.question}
                  </span>
                </span>
                <span className="ml-auto text-[#a88b4d]">
                  {selectedCriteria.includes(item.title) ? "✓" : "+"}
                </span>
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-[#89909b]">
            Select each criterion as you review it.
          </p>
        </section>

        <section className="mt-12 border border-[#ded8cc] bg-white p-6 md:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
            Part 03 / Independent application
          </p>
          <h2 className="mt-3 font-serif text-2xl">
            Evaluate a source from your own research
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#687181]">
            Choose a judgment, statute, journal article or report related to
            your current research topic. Record your assessment using the
            criteria above.
          </p>

          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            rows={7}
            placeholder="Source title and author:&#10;Authority:&#10;Accuracy:&#10;Currency:&#10;Relevance:&#10;Purpose or potential bias:&#10;My conclusion:"
            className="mt-6 w-full resize-y border border-[#ded8cc] bg-[#fcfbf8] p-4 text-sm leading-7 outline-none focus:border-[#a88b4d]"
          />
          <p className="mt-2 text-xs text-[#89909b]">
            Your notes are temporary and are not saved to an account.
          </p>
        </section>

        <section className="mt-12 border border-[#ded8cc] bg-[#eee9df] p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
                Exercise result
              </p>
              <h2 className="mt-2 font-serif text-2xl">
                Your assessment score
              </h2>
            </div>
            <p className="font-serif text-3xl text-[#80652e]">
              {score}/{sources.length}
            </p>
          </div>
          <p className="mt-4 text-sm leading-7 text-[#596477]">
            {Object.keys(answers).length < sources.length
              ? "Complete all three source assessments to see your final score."
              : score === sources.length
                ? "You identified the strongest assessment for all three sources."
                : "Review the explanations for each source and consider why the other options were less appropriate."}
          </p>
          <button
            onClick={reset}
            className="mt-5 border border-[#a88b4d] px-5 py-3 text-sm font-medium text-[#80652e] hover:bg-white"
          >
            Restart exercise
          </button>
        </section>

        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-[#ded8cc] pt-6">
          <Link
            href="/learning-centre/citation-practice-lab"
            className="text-sm font-medium text-[#80652e] hover:text-[#17243a]"
          >
            ← Citation Practice Lab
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
