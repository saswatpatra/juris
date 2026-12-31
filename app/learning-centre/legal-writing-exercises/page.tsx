"use client";

/* eslint-disable react/no-unescaped-entities */

import React, { useState } from "react";
import Link from "next/link";

const exercises = [
  {
    number: "01",
    category: "Clarity and precision",
    title: "Improve a vague legal sentence",
    level: "Sentence exercise",
    objective: "Practise replacing vague language with precise legal expression.",
    prompt:
      "The defendant did something wrong and the claimant suffered a lot because of it.",
    instruction:
      "Rewrite this sentence so that it communicates the alleged conduct and its consequence more clearly. You may invent reasonable details, but do not present them as established facts.",
    hint:
      "Identify the conduct, the person affected and the alleged consequence. Avoid vague expressions such as 'something wrong' and 'a lot'.",
    model:
      "The claimant alleges that the defendant's failure to repair the defective staircase caused the claimant to fall and sustain a wrist injury.",
    explanation:
      "The revised sentence identifies the alleged failure, the relevant circumstances and the claimed consequence. It also uses 'alleges' to avoid presenting a disputed claim as an established fact.",
    checklist: [
      "Have I identified the relevant conduct?",
      "Have I explained the consequence clearly?",
      "Have I avoided vague or exaggerated expressions?",
      "Have I distinguished an allegation from an established fact?",
    ],
  },
  {
    number: "02",
    category: "Legal reasoning",
    title: "Build a reasoned legal paragraph",
    level: "Paragraph exercise",
    objective: "Connect a legal principle to facts and reach a reasoned conclusion.",
    prompt:
      "A university publishes a rule requiring students to submit assignments by a specified deadline. A student submits an assignment two days late because of a documented medical emergency. The university rejects the assignment without considering the explanation.",
    instruction:
      "Write a short paragraph analysing whether the university should reconsider its decision. Identify the relevant issue, explain what further information or rules matter, apply the facts and reach a qualified conclusion.",
    hint:
      "You do not have a specific university regulation or legal rule here. Avoid inventing one. Explain what would need to be examined before reaching a conclusion.",
    model:
      "The central issue is whether the university's decision to reject the late submission was consistent with its applicable academic regulations. The relevant regulations should first be examined to determine whether they permit extensions or exceptions in cases of medical emergencies. If such a provision exists, the student's documented circumstances may be relevant to the exercise of the university's discretion. However, the outcome would also depend on the wording of the regulations, the evidence submitted and any applicable institutional procedure. The university should therefore assess the student's explanation under the relevant rules before reaching a final decision.",
    explanation:
      "The paragraph identifies an issue, recognises the need to establish the applicable rule, applies the available facts and avoids reaching an unsupported legal conclusion.",
    checklist: [
      "Have I identified a clear legal or analytical issue?",
      "Have I identified the rule or information that needs verification?",
      "Have I applied the facts rather than merely repeating them?",
      "Have I avoided assuming facts or rules that were not provided?",
      "Does my conclusion follow from my analysis?",
    ],
  },
  {
    number: "03",
    category: "Academic argument",
    title: "Develop a focused argument",
    level: "Argument exercise",
    objective: "Move from a broad topic to a clear and defensible academic argument.",
    prompt:
      "Topic: The use of artificial intelligence in the justice system.",
    instruction:
      "Write a short thesis statement expressing a clear position on this topic. Your statement should be focused enough to support an academic essay, rather than simply announcing the topic.",
    hint:
      "Choose a specific aspect, such as transparency, accountability, judicial decision-making or access to justice. State your position and indicate the reasoning behind it.",
    model:
      "Although artificial intelligence may improve administrative efficiency in the justice system, its use in decision-support processes should be subject to transparency, meaningful human oversight and clear accountability safeguards.",
    explanation:
      "The statement takes a position, identifies the specific issue and signals the main grounds on which the argument can be developed. It does not attempt to cover every aspect of artificial intelligence and law.",
    checklist: [
      "Does my statement express a definite position?",
      "Is the argument focused rather than overly broad?",
      "Can I support the argument with legal or academic sources?",
      "Does it indicate the direction of the essay?",
    ],
  },
];

export default function LegalWritingExercisesPage() {
  const [activeExercise, setActiveExercise] = useState(0);
  const [answers, setAnswers] = useState(["", "", ""]);
  const [revealed, setRevealed] = useState([false, false, false]);
  const [checkedItems, setCheckedItems] = useState<boolean[][]>([
    [false, false, false, false],
    [false, false, false, false, false],
    [false, false, false, false],
  ]);

  const exercise = exercises[activeExercise];
  const answer = answers[activeExercise];
  const wordCount = answer.trim()
    ? answer.trim().split(/\s+/).length
    : 0;

  const updateAnswer = (value: string) => {
    setAnswers((previous) =>
      previous.map((item, index) =>
        index === activeExercise ? value : item
      )
    );
  };

  const toggleReveal = () => {
    setRevealed((previous) =>
      previous.map((item, index) =>
        index === activeExercise ? !item : item
      )
    );
  };

  const toggleChecklist = (itemIndex: number) => {
    setCheckedItems((previous) =>
      previous.map((list, exerciseIndex) =>
        exerciseIndex === activeExercise
          ? list.map((checked, index) =>
              index === itemIndex ? !checked : checked
            )
          : list
      )
    );
  };

  const completedChecks = checkedItems[activeExercise].filter(Boolean).length;

  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <div className="border-b border-[#172b3a]/10 bg-[#10212e] text-[#f6f3eb]">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <Link
            href="/learning-centre"
            className="text-sm text-[#d7c49c] transition hover:text-white"
          >
            ← Learning Centre
          </Link>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-12 pt-14 md:pb-16 md:pt-20">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-[#9b8050]">
            Learning Centre / Academic Writing Practice
          </p>

          <h1 className="font-serif text-4xl leading-tight tracking-tight md:text-6xl">
            Legal Writing
            <br />
            <span className="text-[#9b8050]">Exercises</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#52616a] md:text-lg">
            Good legal writing is developed through practice. Work through
            practical exercises designed to improve clarity, legal reasoning
            and academic argument.
          </p>
        </div>

        <div className="mt-12 grid gap-4 border-y border-[#172b3a]/15 py-6 sm:grid-cols-3">
          <div>
            <p className="text-2xl font-serif">03</p>
            <p className="mt-1 text-sm text-[#68757a]">Practice exercises</p>
          </div>
          <div>
            <p className="text-2xl font-serif">01</p>
            <p className="mt-1 text-sm text-[#68757a]">Skill at a time</p>
          </div>
          <div>
            <p className="text-2xl font-serif">Self-paced</p>
            <p className="mt-1 text-sm text-[#68757a]">Learn at your own speed</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
          <aside>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8050]">
              Exercise list
            </p>

            <div className="space-y-2">
              {exercises.map((item, index) => (
                <button
                  key={item.number}
                  onClick={() => setActiveExercise(index)}
                  className={`w-full border p-5 text-left transition ${
                    activeExercise === index
                      ? "border-[#9b8050] bg-[#172b3a] text-[#f6f3eb]"
                      : "border-[#172b3a]/10 bg-[#fbf9f4] hover:border-[#9b8050]/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-semibold tracking-widest ${
                        activeExercise === index
                          ? "text-[#d7c49c]"
                          : "text-[#9b8050]"
                      }`}
                    >
                      EXERCISE {item.number}
                    </span>
                    {answers[index].trim() && (
                      <span className="text-xs text-[#b69a65]">
                        Started
                      </span>
                    )}
                  </div>

                  <p className="mt-3 font-serif text-lg">{item.title}</p>

                  <p
                    className={`mt-2 text-xs ${
                      activeExercise === index
                        ? "text-[#d5d9d8]"
                        : "text-[#7a8588]"
                    }`}
                  >
                    {item.level}
                  </p>
                </button>
              ))}
            </div>

            <div className="mt-7 border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9b8050]">
                How to use this tool
              </p>
              <ol className="mt-4 space-y-3 text-sm leading-6 text-[#58666c]">
                <li>01. Read the exercise carefully.</li>
                <li>02. Write your own response.</li>
                <li>03. Review your work using the checklist.</li>
                <li>04. Compare it with the model approach.</li>
              </ol>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="border border-[#172b3a]/10 bg-[#fbf9f4]">
              <div className="border-b border-[#172b3a]/10 px-6 py-6 md:px-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
                    Exercise {exercise.number} / 03
                  </p>
                  <span className="border border-[#9b8050]/40 px-3 py-1 text-xs text-[#806b45]">
                    {exercise.category}
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-3xl md:text-4xl">
                  {exercise.title}
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#68757a]">
                  {exercise.objective}
                </p>
              </div>

              <div className="space-y-8 px-6 py-8 md:px-9">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#9b8050]">
                    Your task
                  </p>

                  <div className="mt-4 border-l-2 border-[#b69a65] bg-[#f3efe5] p-5 md:p-6">
                    <p className="text-sm leading-7 text-[#344752]">
                      {exercise.prompt}
                    </p>
                  </div>

                  <p className="mt-5 text-sm font-semibold text-[#172b3a]">
                    Instructions
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[#68757a]">
                    {exercise.instruction}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <label
                      htmlFor="exercise-answer"
                      className="text-xs font-semibold uppercase tracking-[0.17em] text-[#9b8050]"
                    >
                      Your response
                    </label>
                    <span className="text-xs text-[#849094]">
                      {wordCount} words
                    </span>
                  </div>

                  <textarea
                    id="exercise-answer"
                    value={answer}
                    onChange={(event) => updateAnswer(event.target.value)}
                    placeholder="Write your response here..."
                    rows={9}
                    className="mt-4 w-full resize-y border border-[#172b3a]/15 bg-white p-5 text-sm leading-7 text-[#263b46] outline-none transition placeholder:text-[#a0a9aa] focus:border-[#9b8050]"
                  />

                  <p className="mt-2 text-xs leading-5 text-[#849094]">
                    Your response stays in this page's current session. It is
                    not submitted to a server or saved to an account.
                  </p>
                </div>

                <div className="border-t border-[#172b3a]/10 pt-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#9b8050]">
                        Self-review
                      </p>
                      <h3 className="mt-2 font-serif text-2xl">
                        Check your writing
                      </h3>
                    </div>

                    <span className="text-sm text-[#68757a]">
                      {completedChecks} / {exercise.checklist.length} reviewed
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-[#68757a]">
                    Read your response again and mark each point you have
                    considered. These checks support reflection; they do not
                    represent an automatic assessment.
                  </p>

                  <div className="mt-5 space-y-3">
                    {exercise.checklist.map((item, index) => (
                      <label
                        key={item}
                        className="flex cursor-pointer items-start gap-3 border border-[#172b3a]/10 p-4 transition hover:border-[#9b8050]/50"
                      >
                        <input
                          type="checkbox"
                          checked={checkedItems[activeExercise][index]}
                          onChange={() => toggleChecklist(index)}
                          className="mt-1 h-4 w-4 accent-[#9b8050]"
                        />
                        <span className="text-sm leading-6 text-[#52616a]">
                          {item}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[#172b3a]/10 pt-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#9b8050]">
                        Learning reference
                      </p>
                      <h3 className="mt-2 font-serif text-2xl">
                        Compare with a model approach
                      </h3>
                    </div>

                    <button
                      onClick={toggleReveal}
                      className="border border-[#9b8050] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#806b45] transition hover:bg-[#172b3a] hover:text-white"
                    >
                      {revealed[activeExercise]
                        ? "Hide model"
                        : "Reveal model"}
                    </button>
                  </div>

                  {revealed[activeExercise] && (
                    <div className="mt-6 space-y-5">
                      <div className="border-l-2 border-[#9b8050] bg-[#f3efe5] p-5 md:p-6">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                          Illustrative model response
                        </p>
                        <p className="mt-4 text-sm leading-8 text-[#344752]">
                          {exercise.model}
                        </p>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[#172b3a]">
                          Why this approach works
                        </p>
                        <p className="mt-2 text-sm leading-7 text-[#68757a]">
                          {exercise.explanation}
                        </p>
                      </div>

                      <p className="text-xs leading-6 text-[#849094]">
                        This is one possible approach, not the only correct
                        answer. Your response may be different while still
                        being clear, reasoned and properly supported.
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#172b3a]/10 pt-7">
                  <button
                    onClick={() =>
                      setActiveExercise((previous) =>
                        Math.max(0, previous - 1)
                      )
                    }
                    disabled={activeExercise === 0}
                    className="border border-[#172b3a]/20 px-5 py-3 text-sm text-[#52616a] transition hover:border-[#9b8050] disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    ← Previous
                  </button>

                  {activeExercise < exercises.length - 1 ? (
                    <button
                      onClick={() =>
                        setActiveExercise((previous) =>
                          Math.min(exercises.length - 1, previous + 1)
                        )
                      }
                      className="bg-[#172b3a] px-5 py-3 text-sm text-[#f6f3eb] transition hover:bg-[#294354]"
                    >
                      Next exercise →
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setActiveExercise(0);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="bg-[#172b3a] px-5 py-3 text-sm text-[#f6f3eb] transition hover:bg-[#294354]"
                    >
                      Review exercises again ↗
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-8 border border-[#172b3a]/10 p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#9b8050]">
                A useful reminder
              </p>
              <p className="mt-3 max-w-2xl font-serif text-xl leading-relaxed text-[#344752]">
                Legal writing is not about using complicated words. It is
                about communicating a clear position through accurate,
                structured and reasoned expression.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#10212e] px-6 py-12 text-[#f6f3eb]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b69a65]">
              Continue learning
            </p>
            <h2 className="mt-3 font-serif text-2xl md:text-3xl">
              Build your legal skills further.
            </h2>
          </div>

          <Link
            href="/learning-centre"
            className="inline-flex w-fit border border-[#b69a65]/60 px-6 py-3 text-sm text-[#e2d5b9] transition hover:bg-[#b69a65] hover:text-[#10212e]"
          >
            Explore Learning Centre →
          </Link>
        </div>
      </section>
    </main>
  );
}
