"use client";

/* eslint-disable react/no-unescaped-entities */

import React, { useState } from "react";
import Link from "next/link";

const exercises = [
  {
    id: 1,
    title: "Identify the citation elements",
    description: "Recognise the different parts of a legal case citation.",
    question:
      "Examine this fictional citation: Sharma v State of Aruna (2022) 5 ABC 120.",
    task: "Identify the case name, year, volume, reporter and starting page.",
    hint: "A case citation generally identifies the parties, year of publication, report series and page number.",
    answer: [
      "Case name: Sharma v State of Aruna",
      "Year: 2022",
      "Volume: 5",
      "Reporter: ABC",
      "Starting page: 120",
    ],
    explanation:
      "A case citation helps readers locate a judicial decision. The case name identifies the dispute, while the remaining elements identify its publication details. This is a fictional citation created for practice.",
  },
  {
    id: 2,
    title: "Choose the appropriate source",
    description: "Distinguish between primary and secondary legal sources.",
    question:
      "You are researching whether a particular statutory provision has been interpreted by the Supreme Court of India.",
    task: "Which source should you consult first, and which sources can help you understand the issue?",
    hint: "Start with the legal authority itself before relying on commentary about it.",
    answer: [
      "First: The relevant statutory provision.",
      "Next: Supreme Court judgments interpreting that provision.",
      "Supporting material: Textbooks, journal articles and legal commentaries.",
    ],
    explanation:
      "Legislation and judicial decisions are primary legal sources. Textbooks and journal articles are secondary sources. Secondary sources can explain and guide research, but they do not replace the primary authority.",
  },
  {
    id: 3,
    title: "Spot the incomplete reference",
    description: "Identify missing information in a reference.",
    question:
      "A student writes the following reference for a journal article: 'A. Kumar, Privacy and Constitutional Law, Legal Studies Journal.'",
    task: "Identify the information that may be missing from this reference.",
    hint: "Think about the details a reader needs to identify and locate a journal article.",
    answer: [
      "Publication year.",
      "Volume and issue number, where applicable.",
      "Opening page or page range.",
      "A DOI or stable URL, where required by the applicable citation style.",
    ],
    explanation:
      "A journal reference normally requires enough publication information to identify the exact article. The precise format depends on the citation style and the source itself.",
  },
];

const citationStyles = [
  {
    name: "OSCOLA",
    description:
      "A legal citation style widely used in UK legal scholarship. It relies heavily on footnotes and has specific rules for cases, legislation and secondary sources.",
    use: "Common in UK law schools and legal publications.",
  },
  {
    name: "Bluebook",
    description:
      "A detailed legal citation system used extensively in American legal scholarship and legal practice.",
    use: "Common in US law reviews and legal institutions.",
  },
  {
    name: "Indian citation practices",
    description:
      "Indian legal writing uses several reporting and citation conventions. Requirements can vary across courts, journals and institutions.",
    use: "Always check the relevant court, publication or university guidelines.",
  },
];

export default function CitationPracticeLab() {
  const [activeExercise, setActiveExercise] = useState(0);
  const [response, setResponse] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [completed, setCompleted] = useState<number[]>([]);
  const [styleOpen, setStyleOpen] = useState<number | null>(null);

  const exercise = exercises[activeExercise];

  function markComplete() {
    if (!completed.includes(exercise.id)) {
      setCompleted([...completed, exercise.id]);
    }
  }

  function changeExercise(index: number) {
    setActiveExercise(index);
    setResponse("");
    setShowHint(false);
    setShowAnswer(false);
  }

  function resetProgress() {
    setCompleted([]);
    changeExercise(0);
  }

  const progress = Math.round(
    (completed.length / exercises.length) * 100
  );

  return (
    <main className="min-h-screen bg-[#f5f2eb] text-[#17243a]">
      <div className="border-b border-[#ded8cc] bg-[#101c30] text-[#f5f2eb]">
        <div className="mx-auto max-w-6xl px-6 py-5">
          <Link
            href="/learning-centre"
            className="text-sm text-[#d9c18b] hover:text-white"
          >
            ← Learning Centre
          </Link>
          <div className="mt-8 max-w-3xl pb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d9c18b]">
              Learning Centre / Research and Citation Practice
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              Citation Practice Lab
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#d8dce4]">
              Develop the ability to identify legal authorities, understand
              citation structures and recognise incomplete references.
              Practice applying citation principles rather than simply
              memorising formats.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-12">
        <section className="mb-12 grid gap-5 md:grid-cols-3">
          {[
            ["01", "Understand", "Learn what makes a legal reference identifiable."],
            ["02", "Practise", "Work through realistic citation problems."],
            ["03", "Review", "Compare your response with an explanation."],
          ].map((item) => (
            <div
              key={item[0]}
              className="border border-[#ded8cc] bg-white p-6"
            >
              <p className="text-sm font-semibold tracking-widest text-[#a88b4d]">
                {item[0]}
              </p>
              <h2 className="mt-3 font-serif text-2xl">{item[1]}</h2>
              <p className="mt-3 text-sm leading-7 text-[#687181]">
                {item[2]}
              </p>
            </div>
          ))}
        </section>

        <section className="mb-12 border border-[#ded8cc] bg-white p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
                Your practice progress
              </p>
              <h2 className="mt-2 font-serif text-2xl">
                Citation exercises
              </h2>
            </div>
            <p className="text-sm text-[#687181]">
              {completed.length} of {exercises.length} completed
            </p>
          </div>

          <div className="mt-5 h-2 overflow-hidden bg-[#eeeae2]">
            <div
              className="h-full bg-[#a88b4d] transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {exercises.map((item, index) => (
              <button
                key={item.id}
                onClick={() => changeExercise(index)}
                className={`border p-4 text-left transition ${
                  activeExercise === index
                    ? "border-[#a88b4d] bg-[#f8f4e9]"
                    : "border-[#e5e0d6] hover:border-[#a88b4d]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-widest text-[#a88b4d]">
                    EXERCISE 0{item.id}
                  </span>
                  {completed.includes(item.id) && (
                    <span className="text-xs font-semibold text-[#657d5d]">
                      COMPLETED
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-serif text-lg">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#687181]">
                  {item.description}
                </p>
              </button>
            ))}
          </div>
        </section>

        <section className="border border-[#ded8cc] bg-white p-6 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
              Exercise 0{exercise.id} / 0{exercises.length}
            </p>
            <span className="text-xs text-[#687181]">
              Practice activity
            </span>
          </div>

          <h2 className="mt-4 font-serif text-3xl">{exercise.title}</h2>

          <p className="mt-4 text-sm leading-7 text-[#687181]">
            {exercise.description}
          </p>

          <div className="mt-8 border-l-2 border-[#a88b4d] bg-[#f8f6f1] p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
              Research situation
            </p>
            <p className="mt-3 text-base leading-8">{exercise.question}</p>
          </div>

          <div className="mt-8">
            <h3 className="font-semibold">Your task</h3>
            <p className="mt-2 text-sm leading-7 text-[#687181]">
              {exercise.task}
            </p>

            <textarea
              value={response}
              onChange={(event) => setResponse(event.target.value)}
              placeholder="Write your answer here..."
              rows={6}
              className="mt-4 w-full resize-y border border-[#ded8cc] bg-[#fcfbf8] p-4 text-sm leading-7 outline-none transition focus:border-[#a88b4d]"
            />

            <div className="mt-2 flex justify-between text-xs text-[#89909b]">
              <span>Your response stays in this browser session.</span>
              <span>{response.trim() ? response.trim().split(/\s+/).length : 0} words</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => setShowHint(!showHint)}
              className="border border-[#ded8cc] px-5 py-3 text-sm font-medium hover:border-[#a88b4d]"
            >
              {showHint ? "Hide hint" : "Show hint"}
            </button>

            <button
              onClick={() => setShowAnswer(!showAnswer)}
              className="bg-[#17243a] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#263b5b]"
            >
              {showAnswer ? "Hide model answer" : "Reveal model answer"}
            </button>
          </div>

          {showHint && (
            <div className="mt-5 border border-[#e5d8b8] bg-[#fbf7eb] p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
                Hint
              </p>
              <p className="mt-2 text-sm leading-7">{exercise.hint}</p>
            </div>
          )}

          {showAnswer && (
            <div className="mt-5 border border-[#ded8cc] bg-[#f8f6f1] p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
                Model answer
              </p>
              <ul className="mt-4 space-y-3">
                {exercise.answer.map((answer, index) => (
                  <li
                    key={index}
                    className="flex gap-3 text-sm leading-7 text-[#3e4b60]"
                  >
                    <span className="font-semibold text-[#a88b4d]">•</span>
                    {answer}
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-[#ded8cc] pt-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
                  Explanation
                </p>
                <p className="mt-3 text-sm leading-7 text-[#687181]">
                  {exercise.explanation}
                </p>
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e0d6] pt-6">
            <button
              onClick={resetProgress}
              className="text-sm text-[#687181] underline underline-offset-4 hover:text-[#17243a]"
            >
              Reset all progress
            </button>

            <div className="flex flex-wrap gap-3">
              <button
                disabled={activeExercise === 0}
                onClick={() => changeExercise(activeExercise - 1)}
                className="border border-[#ded8cc] px-5 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <button
                onClick={markComplete}
                className="border border-[#a88b4d] px-5 py-3 text-sm font-medium text-[#80652e] hover:bg-[#fbf7eb]"
              >
                {completed.includes(exercise.id)
                  ? "Completed"
                  : "Mark as completed"}
              </button>

              <button
                disabled={activeExercise === exercises.length - 1}
                onClick={() => changeExercise(activeExercise + 1)}
                className="bg-[#17243a] px-5 py-3 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next exercise →
              </button>
            </div>
          </div>
        </section>

        <section className="mt-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
            Reference guide
          </p>
          <h2 className="mt-3 font-serif text-3xl">
            Understanding citation systems
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-[#687181]">
            Different legal systems and academic institutions follow different
            citation conventions. The appropriate system depends on the
            jurisdiction, publication and institutional requirements.
          </p>

          <div className="mt-7 space-y-4">
            {citationStyles.map((style, index) => (
              <div
                key={style.name}
                className="border border-[#ded8cc] bg-white"
              >
                <button
                  onClick={() =>
                    setStyleOpen(styleOpen === index ? null : index)
                  }
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-serif text-xl">{style.name}</span>
                  <span className="text-xl text-[#a88b4d]">
                    {styleOpen === index ? "−" : "+"}
                  </span>
                </button>

                {styleOpen === index && (
                  <div className="border-t border-[#e5e0d6] px-5 py-5">
                    <p className="text-sm leading-7 text-[#687181]">
                      {style.description}
                    </p>
                    <p className="mt-3 text-sm leading-7">
                      <strong>Where used:</strong> {style.use}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 border border-[#ded8cc] bg-[#eee9df] p-6 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
            Important note
          </p>
          <p className="mt-3 text-sm leading-7 text-[#596477]">
            The citations and situations in this activity are illustrative.
            Citation requirements can differ between courts, journals and
            universities. Always consult the applicable official citation
            manual or institutional guidelines before submitting academic or
            professional work.
          </p>
        </section>

        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-[#ded8cc] pt-6">
          <Link
            href="/learning-centre/case-brief-builder"
            className="text-sm font-medium text-[#80652e] hover:text-[#17243a]"
          >
            ← Case Brief Builder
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
