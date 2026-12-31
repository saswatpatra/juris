"use client";

/* eslint-disable react/no-unescaped-entities */

import React, { useState } from "react";
import Link from "next/link";

const questions = [
  {
    category: "Academic Legal Writing",
    question: "What is the primary purpose of a thesis statement in a legal essay?",
    options: [
      "To list every source used in the essay.",
      "To communicate the central argument or position of the essay.",
      "To repeat the essay question word for word.",
      "To provide a summary of every paragraph.",
    ],
    correct: 1,
    explanation:
      "A thesis statement communicates the central position that the essay will develop and defend. It gives the reader a clear understanding of the argument.",
  },
  {
    category: "Academic Legal Writing",
    question: "Which approach best demonstrates legal reasoning?",
    options: [
      "Listing statutes without explaining their relevance.",
      "Repeating a judgment without discussing its reasoning.",
      "Applying an identified legal principle to the relevant facts.",
      "Giving a personal opinion without supporting reasons.",
    ],
    correct: 2,
    explanation:
      "Legal reasoning involves identifying relevant legal principles, applying them to the facts and explaining how they support a conclusion.",
  },
  {
    category: "Academic Legal Writing",
    question: "What should a researcher do when credible sources disagree?",
    options: [
      "Ignore the source that disagrees with their argument.",
      "Examine the differences, authority, reasoning and context of the sources.",
      "Use only the most recent source.",
      "Present both sources without analysis.",
    ],
    correct: 1,
    explanation:
      "Disagreement between sources requires critical evaluation. Consider authority, jurisdiction, date, context and the reasoning behind each position.",
  },
  {
    category: "Citation and Referencing",
    question: "Why are pinpoint references important?",
    options: [
      "They make footnotes longer.",
      "They identify the specific page or paragraph supporting a proposition.",
      "They replace the need for a bibliography.",
      "They are required only for textbooks.",
    ],
    correct: 1,
    explanation:
      "Pinpoint references direct readers to the precise part of a source that supports a particular statement, making verification easier.",
  },
  {
    category: "Citation and Referencing",
    question: "Which source generally has the greatest legal authority when interpreting a statutory provision?",
    options: [
      "An anonymous online article.",
      "A personal blog post.",
      "A relevant binding judicial decision of a competent court.",
      "An informal social media discussion.",
    ],
    correct: 2,
    explanation:
      "A relevant binding judicial decision may have authoritative force within its jurisdiction and hierarchy. Its applicability and current status must still be checked.",
  },
  {
    category: "Citation and Referencing",
    question: "What is plagiarism?",
    options: [
      "Using any source in academic writing.",
      "Presenting another person's work or ideas as one's own without appropriate acknowledgement.",
      "Writing a paragraph in one's own words.",
      "Providing references at the end of a paper.",
    ],
    correct: 1,
    explanation:
      "Plagiarism involves presenting another person's work, words or ideas as one's own without proper acknowledgement. Citation alone does not excuse improper copying.",
  },
  {
    category: "Legal Research",
    question: "What is the main purpose of a legal research question?",
    options: [
      "To make the research title longer.",
      "To define the specific issue the research will investigate.",
      "To list every legal provision in a subject.",
      "To state the researcher's final conclusion in advance.",
    ],
    correct: 1,
    explanation:
      "A research question gives direction to the investigation. It helps determine the scope, sources, methodology and analysis.",
  },
  {
    category: "Legal Research",
    question: "Which best describes doctrinal legal research?",
    options: [
      "Research based primarily on laboratory experiments.",
      "Research focused on analysing legal rules, principles, legislation and judicial decisions.",
      "Research based exclusively on public opinion surveys.",
      "Research concerned only with financial statistics.",
    ],
    correct: 1,
    explanation:
      "Doctrinal research examines legal materials to identify, interpret and analyse legal rules and principles.",
  },
  {
    category: "Legal Research",
    question: "What should a researcher do before relying on a judicial decision?",
    options: [
      "Check its relevance, jurisdiction, authority and current status.",
      "Assume every judgment is binding.",
      "Rely only on its headline or summary.",
      "Use it without reading the relevant reasoning.",
    ],
    correct: 0,
    explanation:
      "A researcher must establish whether the decision is relevant, authoritative, applicable in the jurisdiction and still good law.",
  },
  {
    category: "Professional Legal Drafting",
    question: "What is the most important feature of an effective contractual obligation?",
    options: [
      "Complex vocabulary.",
      "Unspecified deadlines.",
      "Clear identification of the responsible party, required action and relevant conditions.",
      "Long sentences containing multiple unrelated duties.",
    ],
    correct: 2,
    explanation:
      "An effective obligation should clearly identify who must do what, when and under which conditions. Ambiguity can create disputes.",
  },
  {
    category: "Professional Legal Drafting",
    question: "Why should a legal notice distinguish facts from allegations?",
    options: [
      "To make the document unnecessarily complicated.",
      "To avoid presenting unverified allegations as established facts.",
      "To eliminate all legal consequences.",
      "To avoid identifying the parties.",
    ],
    correct: 1,
    explanation:
      "A legal notice should accurately describe the known facts and clearly identify allegations or claims. Unsupported accusations can create legal and professional risks.",
  },
  {
    category: "Professional Legal Drafting",
    question: "What is a useful first step when reviewing a draft legal document?",
    options: [
      "Correct formatting without reading the substance.",
      "Understand the document's purpose, parties and intended legal effect.",
      "Replace every short word with a technical term.",
      "Delete all provisions that appear unfamiliar.",
    ],
    correct: 1,
    explanation:
      "Review begins by understanding the document's purpose, parties, legal context and intended effect. Only then can substantive and drafting problems be assessed properly.",
  },
  {
    category: "Moot Court",
    question: "What should a mooter do when a judge asks a direct question?",
    options: [
      "Ignore it and continue the prepared speech.",
      "Answer the question directly before returning to the broader argument.",
      "Immediately change to an unrelated argument.",
      "Argue with the judge.",
    ],
    correct: 1,
    explanation:
      "A mooter should listen carefully, answer the question directly and respectfully, then connect the answer to the wider submission where appropriate.",
  },
  {
    category: "Moot Court",
    question: "What makes an effective legal argument in a moot?",
    options: [
      "A confident tone without legal support.",
      "A long speech containing every possible point.",
      "A reasoned application of legal principles to the facts, supported by relevant authority.",
      "Avoiding difficult questions from the bench.",
    ],
    correct: 2,
    explanation:
      "Effective advocacy combines legal knowledge, relevant authority, factual application, logical reasoning and clear communication.",
  },
  {
    category: "Moot Court",
    question: "Why should a mooter prepare arguments for the opposing side?",
    options: [
      "To weaken their own case deliberately.",
      "To identify counterarguments and prepare reasoned responses.",
      "To avoid researching legal authorities.",
      "To make the memorial longer.",
    ],
    correct: 1,
    explanation:
      "Understanding the opposing position helps identify weaknesses, anticipate judicial questions and prepare stronger, more balanced submissions.",
  },
];

export default function LegalKnowledgeAssessments() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [current, setCurrent] = useState(0);

  const question = questions[current];

  const score = questions.reduce(
    (total, item, index) =>
      total + (answers[index] === item.correct ? 1 : 0),
    0
  );

  const answeredCount = Object.keys(answers).length;
  const percentage = Math.round((score / questions.length) * 100);

  const categories = Array.from(
    new Set(questions.map((item) => item.category))
  );

  const categoryResults = categories.map((category) => {
    const indexes = questions
      .map((item, index) => (item.category === category ? index : -1))
      .filter((index) => index !== -1);

    const correct = indexes.filter(
      (index) => answers[index] === questions[index].correct
    ).length;

    return {
      category,
      correct,
      total: indexes.length,
      percentage: Math.round((correct / indexes.length) * 100),
    };
  });

  function selectAnswer(option: number) {
    if (submitted) return;

    setAnswers((previous) => ({
      ...previous,
      [current]: option,
    }));
  }

  function restart() {
    setAnswers({});
    setSubmitted(false);
    setCurrent(0);
  }

  function getPerformance() {
    if (percentage >= 85) return "Excellent understanding";
    if (percentage >= 70) return "Strong understanding";
    if (percentage >= 50) return "Developing understanding";
    return "Further revision recommended";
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
              Learning Centre / Assessments
            </p>

            <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              Legal Knowledge Assessments
            </h1>

            <p className="mt-5 text-base leading-8 text-[#d8dce4]">
              Test your understanding of academic legal writing, citation,
              legal research, professional drafting and moot court through
              a structured assessment.
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-12">
        {!submitted ? (
          <>
            <section className="border border-[#ded8cc] bg-white p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
                    Comprehensive assessment
                  </p>

                  <h2 className="mt-2 font-serif text-2xl">
                    15 questions · 5 subject areas
                  </h2>
                </div>

                <span className="text-sm text-[#687181]">
                  {answeredCount} / {questions.length} answered
                </span>
              </div>

              <div className="mt-6 h-2 overflow-hidden bg-[#eee9df]">
                <div
                  className="h-full bg-[#a88b4d] transition-all"
                  style={{
                    width: `${(answeredCount / questions.length) * 100}%`,
                  }}
                />
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {questions.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={`flex h-10 w-10 items-center justify-center border text-xs font-medium ${
                      current === index
                        ? "border-[#a88b4d] bg-[#f8f4e9] text-[#80652e]"
                        : answers[index] !== undefined
                          ? "border-[#a88b4d] bg-[#eee9df]"
                          : "border-[#ded8cc] text-[#687181]"
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            </section>

            <section className="mt-8 border border-[#ded8cc] bg-white p-6 md:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
                  {question.category}
                </span>

                <span className="text-xs text-[#89909b]">
                  Question {current + 1} of {questions.length}
                </span>
              </div>

              <h2 className="mt-5 max-w-3xl font-serif text-2xl leading-relaxed md:text-3xl">
                {question.question}
              </h2>

              <div className="mt-8 space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => selectAnswer(index)}
                    className={`flex w-full items-start gap-4 border p-5 text-left transition ${
                      answers[current] === index
                        ? "border-[#a88b4d] bg-[#f8f4e9]"
                        : "border-[#e5e0d6] hover:border-[#a88b4d]"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center border text-xs ${
                        answers[current] === index
                          ? "border-[#a88b4d] bg-[#a88b4d] text-white"
                          : "border-[#ded8cc] text-[#687181]"
                      }`}
                    >
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span className="text-sm leading-7">{option}</span>
                  </button>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e0d6] pt-6">
                <button
                  onClick={() => setCurrent(Math.max(0, current - 1))}
                  disabled={current === 0}
                  className="border border-[#ded8cc] px-5 py-3 text-sm disabled:opacity-40"
                >
                  ← Previous
                </button>

                <div className="flex flex-wrap gap-3">
                  {current < questions.length - 1 ? (
                    <button
                      onClick={() =>
                        setCurrent(
                          Math.min(questions.length - 1, current + 1)
                        )
                      }
                      className="bg-[#17243a] px-5 py-3 text-sm text-white"
                    >
                      Next question →
                    </button>
                  ) : (
                    <button
                      onClick={() => setSubmitted(true)}
                      disabled={answeredCount !== questions.length}
                      className="bg-[#17243a] px-5 py-3 text-sm text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Submit assessment
                    </button>
                  )}
                </div>
              </div>

              {current === questions.length - 1 &&
                answeredCount !== questions.length && (
                  <p className="mt-4 text-right text-xs text-[#9a6e3d]">
                    Answer all questions before submitting.
                  </p>
                )}
            </section>
          </>
        ) : (
          <>
            <section className="border border-[#ded8cc] bg-white p-8 text-center md:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
                Assessment completed
              </p>

              <h2 className="mt-5 font-serif text-3xl">
                Your results
              </h2>

              <div className="mx-auto mt-8 flex h-40 w-40 flex-col items-center justify-center rounded-full border-4 border-[#a88b4d]">
                <span className="font-serif text-5xl">{percentage}%</span>
                <span className="mt-1 text-xs uppercase tracking-widest text-[#687181]">
                  Your score
                </span>
              </div>

              <p className="mt-7 font-serif text-2xl">
                {score} / {questions.length}
              </p>

              <p className="mt-2 text-sm text-[#687181]">
                {getPerformance()}
              </p>
            </section>

            <section className="mt-8 border border-[#ded8cc] bg-white p-6 md:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
                Subject breakdown
              </p>

              <h3 className="mt-2 font-serif text-2xl">
                Performance by learning area
              </h3>

              <div className="mt-7 space-y-6">
                {categoryResults.map((item) => (
                  <div key={item.category}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-sm font-medium">{item.category}</p>

                      <p className="text-sm text-[#687181]">
                        {item.correct} / {item.total} correct
                      </p>
                    </div>

                    <div className="mt-3 h-2 bg-[#eee9df]">
                      <div
                        className="h-full bg-[#a88b4d]"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8 border border-[#ded8cc] bg-white p-6 md:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
                Answer review
              </p>

              <h3 className="mt-2 font-serif text-2xl">
                Questions and explanations
              </h3>

              <div className="mt-7 space-y-6">
                {questions.map((item, index) => {
                  const correct = answers[index] === item.correct;

                  return (
                    <div
                      key={index}
                      className="border-b border-[#e5e0d6] pb-6 last:border-0"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
                          {item.category}
                        </span>

                        <span
                          className={`text-xs font-semibold ${
                            correct ? "text-[#657d5d]" : "text-[#a45e50]"
                          }`}
                        >
                          {correct ? "CORRECT" : "INCORRECT"}
                        </span>
                      </div>

                      <h4 className="mt-3 font-medium leading-7">
                        {index + 1}. {item.question}
                      </h4>

                      <p className="mt-3 text-sm leading-7 text-[#687181]">
                        Your answer: {item.options[answers[index]]}
                      </p>

                      {!correct && (
                        <p className="mt-2 text-sm leading-7 text-[#657d5d]">
                          Correct answer: {item.options[item.correct]}
                        </p>
                      )}

                      <div className="mt-4 bg-[#f8f6f1] p-4">
                        <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
                          Explanation
                        </p>

                        <p className="mt-2 text-sm leading-7 text-[#596477]">
                          {item.explanation}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <div className="mt-8 flex flex-wrap justify-between gap-4">
              <button
                onClick={restart}
                className="border border-[#a88b4d] px-6 py-3 text-sm text-[#80652e] hover:bg-[#f8f4e9]"
              >
                Retake assessment
              </button>

              <Link
                href="/learning-centre"
                className="bg-[#17243a] px-6 py-3 text-sm text-white"
              >
                Return to Learning Centre →
              </Link>
            </div>
          </>
        )}

        <section className="mt-12 border border-[#ded8cc] bg-[#eee9df] p-6 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
            Assessment information
          </p>

          <p className="mt-3 text-sm leading-7 text-[#596477]">
            This is an introductory educational assessment, not a formal
            examination or professional qualification. Questions test
            foundational concepts and do not replace detailed study,
            jurisdiction-specific research or verification of legal rules.
            Your answers and results are stored only in the current page
            session and are not submitted to a database.
          </p>
        </section>

        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-[#ded8cc] pt-6">
          <Link
            href="/learning-centre/oral-advocacy-practice"
            className="text-sm font-medium text-[#80652e] hover:text-[#17243a]"
          >
            ← Oral Advocacy Practice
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
