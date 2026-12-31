"use client";

/* eslint-disable react/no-unescaped-entities */

import React, { useState } from "react";
import Link from "next/link";

const exercises = [
  {
    title: "Opening submission",
    subtitle: "Introduce your case with clarity and confidence.",
    scenario:
      "You represent the petitioner challenging a government restriction on an online discussion platform. The bench has invited you to begin.",
    task: "Prepare a short opening statement introducing your appearance, the relief sought and the central issue.",
    prompt:
      "May it please this Hon'ble Court. I appear on behalf of the petitioner...",
    guidance: [
      "Address the bench respectfully.",
      "Identify the party you represent.",
      "State the relief sought.",
      "Briefly identify the central legal issue.",
      "Avoid narrating every fact in your opening.",
    ],
    model:
      "May it please this Hon'ble Court. I appear on behalf of the petitioner. The present matter concerns the constitutional validity of a restriction imposed on an online discussion platform. The petitioner respectfully submits that the restriction is disproportionate and insufficiently supported by specific reasons. I will address the constitutional protection of expression, the limits of permissible restrictions and the procedural safeguards required in the present case.",
  },
  {
    title: "Presenting a legal argument",
    subtitle: "Move from legal principle to application and conclusion.",
    scenario:
      "The opposing party argues that a restriction on online expression is justified because it was imposed in the interest of public order.",
    task: "Prepare a response that explains why the restriction may still be legally unjustified.",
    prompt:
      "The petitioner's submission is that the existence of a public order objective does not, by itself...",
    guidance: [
      "Identify the opposing argument accurately.",
      "State the legal principle you rely upon.",
      "Connect that principle to the specific facts.",
      "Explain why the opposing position is insufficient.",
      "Finish with a clear conclusion.",
    ],
    model:
      "The petitioner's submission is that the existence of a public order objective does not, by itself, establish the validity of every restriction. The measure must also satisfy the applicable constitutional requirements. In the present case, the order imposes a blanket restriction for 30 days without identifying specific posts, incidents or supporting material. The petitioner therefore submits that the measure requires closer scrutiny as to its necessity and proportionality.",
  },
  {
    title: "Answering the bench",
    subtitle: "Respond directly to judicial questions.",
    scenario:
      "A judge asks: 'Counsel, are you suggesting that the government can never restrict online expression in the interest of public order?'",
    task: "Answer the question without avoiding the point or overstating your position.",
    prompt:
      "No, Your Lordship. The petitioner's submission is not that...",
    guidance: [
      "Answer the question directly.",
      "Avoid an absolute or exaggerated position.",
      "Acknowledge the legitimate legal principle.",
      "Explain the distinction relevant to your case.",
      "Return to the facts supporting your submission.",
    ],
    model:
      "No, Your Lordship. The petitioner's submission is not that the government can never impose restrictions in the interest of public order. The submission is that such restrictions must satisfy the applicable constitutional requirements. In this case, the petitioner questions whether a blanket 30-day restriction, unsupported by specific reasons in the communicated order, meets those requirements.",
  },
  {
    title: "Handling an interruption",
    subtitle: "Maintain composure when the bench interrupts.",
    scenario:
      "While presenting your argument, a judge interrupts: 'Counsel, we have understood your point. Please explain how this fact changes the legal position.'",
    task: "Respond respectfully, acknowledge the question and address the specific point.",
    prompt:
      "Certainly, Your Lordship. The significance of this fact is...",
    guidance: [
      "Stop speaking and listen fully.",
      "Acknowledge the question respectfully.",
      "Do not repeat your entire earlier submission.",
      "Address the precise point raised.",
      "Return to your argument only after answering.",
    ],
    model:
      "Certainly, Your Lordship. The significance of this fact is that the restriction was imposed without identifying the specific material said to create a public order concern. The petitioner relies on this circumstance to question whether the measure was adequately justified and whether its scope was proportionate to the stated objective.",
  },
  {
    title: "Closing submission",
    subtitle: "End with a precise statement of the relief sought.",
    scenario:
      "You have completed your submissions on behalf of the petitioner. The bench invites you to conclude.",
    task: "Deliver a concise closing submission summarising your position and requested relief.",
    prompt:
      "For these reasons, the petitioner respectfully submits that...",
    guidance: [
      "Do not introduce a completely new argument.",
      "Briefly recall the central legal grounds.",
      "Connect your conclusion to the relief sought.",
      "Remain respectful and concise.",
    ],
    model:
      "For these reasons, the petitioner respectfully submits that the impugned restriction requires constitutional scrutiny in light of its breadth, duration and the absence of specific communicated reasons. The petitioner therefore requests this Hon'ble Court to grant the relief sought in the petition. Much obliged.",
  },
];

const deliveryChecks = [
  "I speak at a controlled and understandable pace.",
  "I use short sentences rather than unnecessarily complex language.",
  "I address the bench respectfully.",
  "I answer questions directly before expanding my argument.",
  "I avoid repeating the same point unnecessarily.",
  "I finish each submission with a clear conclusion.",
];

export default function OralAdvocacyPractice() {
  const [active, setActive] = useState(0);
  const [responses, setResponses] = useState<string[]>(Array(5).fill(""));
  const [checked, setChecked] = useState<number[]>([]);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [delivery, setDelivery] = useState<number[]>([]);
  const [completed, setCompleted] = useState<number[]>([]);

  const exercise = exercises[active];

  function updateResponse(value: string) {
    setResponses((previous) =>
      previous.map((item, index) => (index === active ? value : item))
    );
  }

  function toggleChecklist(index: number) {
    setChecked((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  }

  function toggleDelivery(index: number) {
    setDelivery((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  }

  function toggleModel() {
    setRevealed((previous) =>
      previous.includes(active)
        ? previous.filter((item) => item !== active)
        : [...previous, active]
    );
  }

  function markComplete() {
    if (!completed.includes(active)) {
      setCompleted([...completed, active]);
    }
  }

  function reset() {
    setActive(0);
    setResponses(Array(5).fill(""));
    setChecked([]);
    setRevealed([]);
    setDelivery([]);
    setCompleted([]);
  }

  const totalWords = responses[active].trim()
    ? responses[active].trim().split(/\s+/).length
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
              Learning Centre / Moot Court Training
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              Oral Advocacy Practice
            </h1>
            <p className="mt-5 text-base leading-8 text-[#d8dce4]">
              Effective advocacy is not about speaking for the longest time.
              It is about presenting a clear argument, responding to the
              bench and explaining why your position should succeed.
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-12">
        <section className="grid gap-5 md:grid-cols-3">
          {[
            ["01", "Structure", "Organise submissions around clear legal points."],
            ["02", "Respond", "Listen carefully and answer judicial questions."],
            ["03", "Deliver", "Speak clearly, professionally and confidently."],
          ].map((item) => (
            <div key={item[0]} className="border border-[#ded8cc] bg-white p-6">
              <p className="text-xs font-semibold tracking-widest text-[#a88b4d]">
                {item[0]}
              </p>
              <h2 className="mt-3 font-serif text-xl">{item[1]}</h2>
              <p className="mt-3 text-sm leading-7 text-[#687181]">{item[2]}</p>
            </div>
          ))}
        </section>

        <section className="mt-12 border border-[#ded8cc] bg-white p-6 md:p-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
                Practice exercises
              </p>
              <h2 className="mt-2 font-serif text-2xl">Choose a speaking situation</h2>
            </div>
            <p className="text-sm text-[#687181]">
              {completed.length} of 5 completed
            </p>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-5">
            {exercises.map((item, index) => (
              <button
                key={item.title}
                onClick={() => setActive(index)}
                className={`border p-4 text-left ${
                  active === index
                    ? "border-[#a88b4d] bg-[#f8f4e9]"
                    : "border-[#e5e0d6] hover:border-[#a88b4d]"
                }`}
              >
                <span className="text-xs font-semibold text-[#a88b4d]">
                  {completed.includes(index) ? "✓ COMPLETED" : `EXERCISE 0${index + 1}`}
                </span>
                <p className="mt-3 text-sm font-medium">{item.title}</p>
              </button>
            ))}
          </div>
        </section>

        <section className="mt-8 border border-[#ded8cc] bg-white p-6 md:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
            Exercise 0{active + 1}
          </p>
          <h2 className="mt-3 font-serif text-3xl">{exercise.title}</h2>
          <p className="mt-2 text-sm leading-7 text-[#687181]">
            {exercise.subtitle}
          </p>

          <div className="mt-7 border-l-2 border-[#a88b4d] bg-[#f8f6f1] p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
              Courtroom situation
            </p>
            <p className="mt-3 text-sm leading-8 text-[#596477]">
              {exercise.scenario}
            </p>
          </div>

          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
              Your task
            </p>
            <p className="mt-3 text-sm leading-8 text-[#596477]">
              {exercise.task}
            </p>

            <div className="mt-5 bg-[#f8f6f1] p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
                Suggested opening
              </p>
              <p className="mt-3 font-serif text-base leading-8 text-[#35445b]">
                {exercise.prompt}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-serif text-xl">Prepare your response</h3>
              <span className="text-xs text-[#89909b]">
                {totalWords} words
              </span>
            </div>

            <textarea
              value={responses[active]}
              onChange={(event) => updateResponse(event.target.value)}
              rows={8}
              placeholder="Write the words you would actually say in court..."
              className="mt-4 w-full border border-[#ded8cc] bg-[#fcfbf8] p-4 text-sm leading-8 outline-none focus:border-[#a88b4d]"
            />

            <p className="mt-2 text-xs leading-6 text-[#89909b]">
              Read your response aloud after writing it. This exercise
              assesses structure and preparation, not your actual voice or
              courtroom delivery.
            </p>
          </div>

          <div className="mt-9 border-t border-[#e5e0d6] pt-8">
            <h3 className="font-serif text-xl">Self-review checklist</h3>
            <p className="mt-2 text-sm leading-7 text-[#687181]">
              Review your response against these points before comparing it
              with the suggested model.
            </p>

            <div className="mt-5 space-y-3">
              {exercise.guidance.map((item, index) => (
                <label
                  key={item}
                  className="flex cursor-pointer items-start gap-3 border-b border-[#eee9df] pb-3"
                >
                  <input
                    type="checkbox"
                    checked={checked.includes(index)}
                    onChange={() => toggleChecklist(index)}
                    className="mt-1 accent-[#a88b4d]"
                  />
                  <span className="text-sm leading-7 text-[#596477]">{item}</span>
                </label>
              ))}
            </div>

            <p className="mt-4 text-xs text-[#89909b]">
              {checked.length} of {exercise.guidance.length} review points checked
            </p>
          </div>

          <div className="mt-8">
            <button
              onClick={toggleModel}
              className="border border-[#a88b4d] px-5 py-3 text-sm text-[#80652e] hover:bg-[#f8f4e9]"
            >
              {revealed.includes(active)
                ? "Hide suggested response"
                : "Reveal suggested response"}
            </button>

            {revealed.includes(active) && (
              <div className="mt-5 border border-[#ded8cc] bg-[#f8f6f1] p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
                  Illustrative model response
                </p>
                <p className="mt-4 font-serif text-base leading-8 text-[#35445b]">
                  {exercise.model}
                </p>
                <p className="mt-4 text-xs leading-6 text-[#89909b]">
                  This is one possible approach. Other well-reasoned responses
                  may also be appropriate.
                </p>
              </div>
            )}
          </div>

          <div className="mt-9 border-t border-[#e5e0d6] pt-7">
            <h3 className="font-serif text-xl">Delivery preparation</h3>
            <p className="mt-2 text-sm leading-7 text-[#687181]">
              Before speaking, consider these practical delivery habits.
            </p>

            <div className="mt-5 space-y-3">
              {deliveryChecks.map((item, index) => (
                <label
                  key={item}
                  className="flex cursor-pointer items-start gap-3"
                >
                  <input
                    type="checkbox"
                    checked={delivery.includes(index)}
                    onChange={() => toggleDelivery(index)}
                    className="mt-1 accent-[#a88b4d]"
                  />
                  <span className="text-sm leading-7 text-[#596477]">{item}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e0d6] pt-6">
            <button
              onClick={reset}
              className="text-sm text-[#687181] underline underline-offset-4"
            >
              Reset all exercises
            </button>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setActive(Math.max(0, active - 1))}
                disabled={active === 0}
                className="border border-[#ded8cc] px-5 py-3 text-sm disabled:opacity-40"
              >
                Previous
              </button>
              <button
                onClick={markComplete}
                disabled={completed.includes(active)}
                className="border border-[#a88b4d] px-5 py-3 text-sm text-[#80652e] hover:bg-[#f8f4e9] disabled:opacity-50"
              >
                {completed.includes(active) ? "Exercise completed ✓" : "Mark completed"}
              </button>
              <button
                onClick={() => setActive(Math.min(exercises.length - 1, active + 1))}
                disabled={active === exercises.length - 1}
                className="bg-[#17243a] px-5 py-3 text-sm text-white disabled:opacity-40"
              >
                Next exercise →
              </button>
            </div>
          </div>
        </section>

        <section className="mt-12 border border-[#ded8cc] bg-[#eee9df] p-6 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
            Practice note
          </p>
          <p className="mt-3 text-sm leading-7 text-[#596477]">
            Written preparation is only one part of oral advocacy. Practise
            speaking aloud, recording yourself and responding to unexpected
            questions. The suggested responses are illustrative educational
            examples, not mandatory courtroom formulas.
          </p>
        </section>

        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-[#ded8cc] pt-6">
          <Link
            href="/learning-centre/moot-problem-simulator"
            className="text-sm font-medium text-[#80652e] hover:text-[#17243a]"
          >
            ← Moot Problem Simulator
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
