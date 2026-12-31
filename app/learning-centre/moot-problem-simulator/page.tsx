"use client";

/* eslint-disable react/no-unescaped-entities */

import React, { useState } from "react";
import Link from "next/link";

const stages = [
  {
    title: "Understand the proposition",
    instruction: "Read the moot problem and identify the important facts before forming legal arguments.",
  },
  {
    title: "Identify legal issues",
    instruction: "Frame the questions of law that the court must decide.",
  },
  {
    title: "Build arguments for both sides",
    instruction: "Develop the strongest reasonable submissions for the petitioner and respondent.",
  },
  {
    title: "Plan legal research",
    instruction: "Identify the legal materials and authorities you would need to research.",
  },
  {
    title: "Prepare your submission",
    instruction: "Organise your position into a clear and reasoned structure.",
  },
];

const facts = [
  "The fictional State of Varuna has enacted the Public Order and Digital Safety Act, 2026.",
  "Section 12 authorises the District Commissioner to restrict access to an online platform where it is considered necessary to prevent serious public disorder.",
  "The order must contain written reasons, but the provision does not expressly require that those reasons be communicated to the affected platform.",
  "A student-led organisation operates an online platform used for public discussions and criticism of government policy.",
  "Following protests in the capital, the District Commissioner restricts access to the platform for 30 days.",
  "The order refers generally to a possible threat to public order but does not identify specific posts, incidents or supporting material.",
  "The organisation challenges the restriction before the Constitutional Court of Varuna.",
];

const issues = [
  {
    question: "Whether the restriction violates freedom of speech and expression.",
    petitioner:
      "The petitioner may argue that the restriction substantially interferes with expression and political discussion. A restriction must satisfy the applicable constitutional limitations and cannot rest on a vague assertion of public disorder.",
    respondent:
      "The respondent may argue that the restriction pursues the legitimate objective of preventing serious public disorder and that the government has authority to take proportionate preventive measures.",
  },
  {
    question: "Whether the restriction is arbitrary or disproportionate.",
    petitioner:
      "The petitioner may argue that a blanket 30-day restriction, unsupported by specific reasons or evidence, is excessive when narrower measures may have been available.",
    respondent:
      "The respondent may argue that the restriction was temporary and adopted in response to a serious public order concern, and that preventive decisions should be assessed in light of the circumstances.",
  },
  {
    question: "Whether the absence of communicated reasons affects procedural fairness.",
    petitioner:
      "The petitioner may argue that meaningful judicial review and an effective opportunity to challenge the restriction require sufficient disclosure of the reasons, subject to legitimate confidentiality concerns.",
    respondent:
      "The respondent may argue that the statute requires written reasons and that some operational information may legitimately remain confidential, provided adequate legal safeguards exist.",
  },
];

const researchAreas = [
  "Constitutional protection of freedom of speech and expression",
  "Permissible restrictions in the interest of public order",
  "Proportionality and judicial review",
  "Procedural fairness and reasoned administrative decisions",
  "Transparency, confidentiality and disclosure of reasons",
];

export default function MootProblemSimulator() {
  const [stage, setStage] = useState(0);
  const [side, setSide] = useState("petitioner");
  const [selectedIssues, setSelectedIssues] = useState<number[]>([]);
  const [argumentsText, setArgumentsText] = useState("");
  const [research, setResearch] = useState<string[]>([]);
  const [submission, setSubmission] = useState("");
  const [showGuidance, setShowGuidance] = useState(false);
  const [completed, setCompleted] = useState<number[]>([]);

  function toggleIssue(index: number) {
    setSelectedIssues((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  }

  function toggleResearch(item: string) {
    setResearch((previous) =>
      previous.includes(item)
        ? previous.filter((value) => value !== item)
        : [...previous, item]
    );
  }

  function markStageComplete() {
    if (!completed.includes(stage)) {
      setCompleted([...completed, stage]);
    }
  }

  function reset() {
    setStage(0);
    setSide("petitioner");
    setSelectedIssues([]);
    setArgumentsText("");
    setResearch([]);
    setSubmission("");
    setShowGuidance(false);
    setCompleted([]);
  }

  const progress = Math.round((completed.length / stages.length) * 100);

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
              Moot Problem Simulator
            </h1>
            <p className="mt-5 text-base leading-8 text-[#d8dce4]">
              Work through a fictional constitutional dispute. Examine the
              facts, frame legal issues, develop competing arguments and
              prepare a structured moot court submission.
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-12">
        <section className="border border-[#ded8cc] bg-white p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
                Your simulation
              </p>
              <h2 className="mt-2 font-serif text-2xl">Five stages of preparation</h2>
            </div>
            <p className="text-sm text-[#687181]">
              {completed.length} / 5 stages completed
            </p>
          </div>

          <div className="mt-5 h-2 overflow-hidden bg-[#eee9df]">
            <div
              className="h-full bg-[#a88b4d] transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-7 grid gap-2 md:grid-cols-5">
            {stages.map((item, index) => (
              <button
                key={item.title}
                onClick={() => {
                  setStage(index);
                  setShowGuidance(false);
                }}
                className={`border p-4 text-left transition ${
                  stage === index
                    ? "border-[#a88b4d] bg-[#f8f4e9]"
                    : "border-[#e5e0d6] hover:border-[#a88b4d]"
                }`}
              >
                <span className="text-xs font-semibold text-[#a88b4d]">
                  {completed.includes(index) ? "✓ COMPLETED" : `STAGE 0${index + 1}`}
                </span>
                <p className="mt-2 text-sm font-medium">{item.title}</p>
              </button>
            ))}
          </div>
        </section>

        <section className="mt-8 border border-[#ded8cc] bg-white p-6 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
                Stage 0{stage + 1}
              </p>
              <h2 className="mt-2 font-serif text-3xl">{stages[stage].title}</h2>
            </div>
            <span className="text-xs uppercase tracking-wider text-[#89909b]">
              {stage + 1} of 5
            </span>
          </div>

          <p className="mt-4 text-sm leading-7 text-[#687181]">
            {stages[stage].instruction}
          </p>

          {stage === 0 && (
            <div className="mt-8">
              <div className="border-l-2 border-[#a88b4d] bg-[#f8f6f1] p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
                  Moot proposition
                </p>
                <h3 className="mt-3 font-serif text-2xl">
                  The State of Varuna v. Student Digital Forum
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#596477]">
                  The Constitutional Court of Varuna has been approached by a
                  student-led organisation challenging a government order
                  restricting access to its online discussion platform.
                </p>
              </div>

              <h3 className="mt-8 font-serif text-xl">Material facts</h3>
              <ol className="mt-4 space-y-3">
                {facts.map((fact, index) => (
                  <li key={index} className="flex gap-4 border-b border-[#eee9df] pb-3">
                    <span className="text-sm font-semibold text-[#a88b4d]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm leading-7 text-[#596477]">{fact}</p>
                  </li>
                ))}
              </ol>

              <div className="mt-7 bg-[#f8f6f1] p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
                  Your task
                </p>
                <p className="mt-3 text-sm leading-7 text-[#596477]">
                  Prepare arguments for both parties on the constitutional
                  validity of the restriction. Assume that the fictional
                  Constitution of Varuna contains protections for freedom of
                  expression and permits certain reasonable restrictions.
                  You must identify the applicable legal questions rather
                  than assume that either party automatically wins.
                </p>
              </div>
            </div>
          )}

          {stage === 1 && (
            <div className="mt-8">
              <h3 className="font-serif text-xl">Select the legal issues</h3>
              <p className="mt-2 text-sm leading-7 text-[#687181]">
                Choose the questions you believe the court needs to decide.
                You can select more than one.
              </p>

              <div className="mt-5 space-y-3">
                {issues.map((issue, index) => (
                  <label
                    key={index}
                    className={`flex cursor-pointer gap-4 border p-5 transition ${
                      selectedIssues.includes(index)
                        ? "border-[#a88b4d] bg-[#f8f4e9]"
                        : "border-[#e5e0d6] hover:border-[#a88b4d]"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedIssues.includes(index)}
                      onChange={() => toggleIssue(index)}
                      className="mt-1 accent-[#a88b4d]"
                    />
                    <span>
                      <span className="block text-xs font-semibold text-[#a88b4d]">
                        ISSUE 0{index + 1}
                      </span>
                      <span className="mt-2 block text-sm leading-7">
                        {issue.question}
                      </span>
                    </span>
                  </label>
                ))}
              </div>

              <p className="mt-4 text-sm text-[#687181]">
                {selectedIssues.length} issues selected.
              </p>
            </div>
          )}

          {stage === 2 && (
            <div className="mt-8">
              <h3 className="font-serif text-xl">Develop competing arguments</h3>
              <p className="mt-2 text-sm leading-7 text-[#687181]">
                A strong mooter understands both sides of the dispute. Select
                a party to examine its possible submissions.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => setSide("petitioner")}
                  className={`border px-5 py-3 text-sm ${
                    side === "petitioner"
                      ? "border-[#a88b4d] bg-[#f8f4e9] text-[#80652e]"
                      : "border-[#ded8cc]"
                  }`}
                >
                  Petitioner
                </button>
                <button
                  onClick={() => setSide("respondent")}
                  className={`border px-5 py-3 text-sm ${
                    side === "respondent"
                      ? "border-[#a88b4d] bg-[#f8f4e9] text-[#80652e]"
                      : "border-[#ded8cc]"
                  }`}
                >
                  Respondent
                </button>
              </div>

              <div className="mt-6 space-y-4">
                {issues.map((issue, index) => (
                  <div key={index} className="border border-[#ded8cc] p-5">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
                      Issue 0{index + 1}
                    </p>
                    <h4 className="mt-2 font-medium leading-7">{issue.question}</h4>
                    <p className="mt-4 text-sm leading-8 text-[#596477]">
                      {side === "petitioner" ? issue.petitioner : issue.respondent}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <label className="font-medium" htmlFor="arguments">
                  Develop your own argument
                </label>
                <textarea
                  id="arguments"
                  value={argumentsText}
                  onChange={(event) => setArgumentsText(event.target.value)}
                  rows={6}
                  placeholder={`Write your strongest argument for the ${side}...`}
                  className="mt-3 w-full border border-[#ded8cc] bg-[#fcfbf8] p-4 text-sm leading-8 outline-none focus:border-[#a88b4d]"
                />
              </div>
            </div>
          )}

          {stage === 3 && (
            <div className="mt-8">
              <h3 className="font-serif text-xl">Plan your legal research</h3>
              <p className="mt-2 text-sm leading-7 text-[#687181]">
                Select the legal areas and materials you would investigate
                before preparing final submissions.
              </p>

              <div className="mt-5 space-y-3">
                {researchAreas.map((item) => (
                  <label
                    key={item}
                    className={`flex cursor-pointer gap-4 border p-5 ${
                      research.includes(item)
                        ? "border-[#a88b4d] bg-[#f8f4e9]"
                        : "border-[#e5e0d6]"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={research.includes(item)}
                      onChange={() => toggleResearch(item)}
                      className="mt-1 accent-[#a88b4d]"
                    />
                    <span className="text-sm leading-7">{item}</span>
                  </label>
                ))}
              </div>

              <div className="mt-7 border-l-2 border-[#a88b4d] bg-[#f8f6f1] p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#a88b4d]">
                  Research reminder
                </p>
                <p className="mt-3 text-sm leading-7 text-[#596477]">
                  Look for the applicable constitutional text, legislation,
                  binding judicial decisions and relevant persuasive
                  authorities. Verify the court, date, current status and
                  relevant passages of every authority. Do not rely on a case
                  merely because its title sounds relevant.
                </p>
              </div>
            </div>
          )}

          {stage === 4 && (
            <div className="mt-8">
              <h3 className="font-serif text-xl">Prepare your submission outline</h3>
              <p className="mt-2 text-sm leading-7 text-[#687181]">
                Organise your written or oral submissions using a logical
                structure. Keep the arguments focused on the issues.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  ["01", "Introduction", "Identify the party and the relief sought."],
                  ["02", "Questions presented", "State the legal issues clearly."],
                  ["03", "Material facts", "Present relevant facts accurately and fairly."],
                  ["04", "Summary of arguments", "Give a concise overview of your position."],
                  ["05", "Detailed submissions", "Develop legal reasoning supported by verified authority."],
                  ["06", "Prayer or conclusion", "State precisely what you ask the court to decide."],
                ].map((item) => (
                  <div key={item[0]} className="flex gap-4 border-b border-[#eee9df] pb-4">
                    <span className="text-sm font-semibold text-[#a88b4d]">{item[0]}</span>
                    <div>
                      <p className="font-medium">{item[1]}</p>
                      <p className="mt-1 text-sm leading-7 text-[#687181]">{item[2]}</p>
                    </div>
                  </div>
                ))}
              </div>

              <label htmlFor="submission" className="mt-8 block font-medium">
                Write your submission outline
              </label>
              <textarea
                id="submission"
                value={submission}
                onChange={(event) => setSubmission(event.target.value)}
                rows={9}
                placeholder="Begin with your party's position, identify the issues, and outline your principal arguments..."
                className="mt-3 w-full border border-[#ded8cc] bg-[#fcfbf8] p-4 text-sm leading-8 outline-none focus:border-[#a88b4d]"
              />

              <button
                onClick={() => setShowGuidance(!showGuidance)}
                className="mt-5 border border-[#a88b4d] px-5 py-3 text-sm text-[#80652e] hover:bg-[#f8f4e9]"
              >
                {showGuidance ? "Hide guidance" : "Reveal preparation guidance"}
              </button>

              {showGuidance && (
                <div className="mt-5 border border-[#ded8cc] bg-[#f8f6f1] p-5">
                  <h4 className="font-serif text-lg">What a strong submission should do</h4>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#596477]">
                    <li>Answer the actual legal question rather than repeat the facts.</li>
                    <li>Explain the legal rule and support it with verified authorities.</li>
                    <li>Apply the law to specific facts in the proposition.</li>
                    <li>Address the strongest counterargument.</li>
                    <li>Explain why the requested outcome follows from the analysis.</li>
                    <li>Use clear, precise and professional language.</li>
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e0d6] pt-6">
            <button
              onClick={reset}
              className="text-sm text-[#687181] underline underline-offset-4"
            >
              Reset simulation
            </button>

            <div className="flex flex-wrap gap-3">
              {stage > 0 && (
                <button
                  onClick={() => {
                    setStage(stage - 1);
                    setShowGuidance(false);
                  }}
                  className="border border-[#ded8cc] px-5 py-3 text-sm"
                >
                  Previous stage
                </button>
              )}

              <button
                onClick={markStageComplete}
                className="border border-[#a88b4d] px-5 py-3 text-sm text-[#80652e] hover:bg-[#f8f4e9]"
              >
                {completed.includes(stage) ? "Stage completed ✓" : "Mark stage complete"}
              </button>

              {stage < stages.length - 1 && (
                <button
                  onClick={() => {
                    setStage(stage + 1);
                    setShowGuidance(false);
                  }}
                  className="bg-[#17243a] px-5 py-3 text-sm text-white"
                >
                  Next stage →
                </button>
              )}
            </div>
          </div>
        </section>

        <section className="mt-10 border border-[#ded8cc] bg-[#eee9df] p-6 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a88b4d]">
            Simulation disclaimer
          </p>
          <p className="mt-3 text-sm leading-7 text-[#596477]">
            The State of Varuna, its legislation, constitutional provisions
            and dispute are fictional. The suggested arguments are
            illustrative, not verified legal opinions or authorities.
            Research applicable law independently before relying on any
            argument in an actual moot competition or legal matter.
          </p>
        </section>

        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-[#ded8cc] pt-6">
          <Link
            href="/learning-centre/document-review-exercise"
            className="text-sm font-medium text-[#80652e] hover:text-[#17243a]"
          >
            ← Document Review Exercise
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
