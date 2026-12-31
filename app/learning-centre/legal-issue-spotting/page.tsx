"use client";

/* eslint-disable react/no-unescaped-entities */

import React, { useState } from "react";
import Link from "next/link";

const scenarios = [
  {
    number: "01",
    category: "Constitutional Law",
    title: "The university restriction",
    difficulty: "Rights and constitutional questions",
    introduction:
      "A public university introduces a new rule prohibiting students from organising demonstrations or distributing printed material anywhere on campus without prior written permission. A group of students challenges the rule after being prevented from holding a peaceful demonstration.",
    facts: [
      "The university is a public institution.",
      "The rule requires prior written permission for demonstrations and distribution of printed material.",
      "The students planned a peaceful demonstration.",
      "University officials prevented the demonstration from taking place.",
      "The university states that the rule is necessary to maintain discipline and prevent disruption.",
    ],
    question:
      "Identify the possible legal issues arising from the university's rule and its application to the students.",
    guidance:
      "Consider constitutional freedoms, restrictions on those freedoms, the nature of the institution, the purpose of the rule and whether the restriction is reasonable and proportionate.",
    model: {
      issues: [
        "Whether the restriction affects the students' freedom of speech and expression under Article 19(1)(a) of the Constitution of India.",
        "Whether the restriction affects the right to assemble peacefully under Article 19(1)(b).",
        "Whether the restriction can be justified under the constitutionally permitted grounds of restriction.",
        "Whether the university's rule is excessively broad or disproportionate to its stated objectives.",
        "Whether the manner in which the rule was applied was fair and consistent with applicable university regulations.",
      ],
      research:
        "Examine Articles 19(1)(a), 19(1)(b) and 19(2) of the Constitution of India. Research judicial decisions concerning freedom of speech, peaceful assembly and reasonable restrictions. Examine the university's statutory status, governing legislation and applicable regulations. The outcome cannot be determined without examining the precise legal framework and facts.",
      lesson:
        "A strong analysis does not simply declare that a restriction is unconstitutional. It identifies the protected right, the possible justification and the legal test that must be applied.",
    },
  },
  {
    number: "02",
    category: "Contract Law",
    title: "The cancelled agreement",
    difficulty: "Formation and breach of contract",
    introduction:
      "A small business agrees in writing to purchase 100 computers from a supplier for a specified price. The agreement states that delivery must take place within 30 days. The buyer pays an advance amount. On the agreed delivery date, the supplier informs the buyer that it cannot deliver because the computers have been sold to another customer. The supplier offers to refund the advance.",
    facts: [
      "The parties entered into a written agreement.",
      "The agreement identifies the quantity, price and delivery period.",
      "The buyer paid an advance amount.",
      "The supplier failed to deliver within the agreed period.",
      "The supplier says it sold the computers to another customer.",
      "The supplier offers to return the advance payment.",
    ],
    question:
      "Identify the possible contractual issues and the remedies that the buyer may need to investigate.",
    guidance:
      "Consider contractual obligations, breach, the significance of the advance payment, available remedies and whether any contractual terms affect the parties' rights.",
    model: {
      issues: [
        "Whether a valid and enforceable contract was formed between the buyer and supplier.",
        "Whether the supplier's failure to deliver constitutes a breach of contract.",
        "Whether the supplier's stated reason affects its contractual liability.",
        "Whether the buyer is entitled only to a refund or may claim additional compensation.",
        "Whether the agreement contains clauses dealing with cancellation, delay, damages or dispute resolution.",
      ],
      research:
        "Examine the Indian Contract Act, 1872, including provisions concerning performance and breach of contractual obligations. Investigate the relevant provisions of the Specific Relief Act, 1963 where appropriate, and the applicable rules governing compensation for breach. Review the agreement carefully, particularly its termination, limitation of liability and dispute resolution clauses.",
      lesson:
        "The offer to refund the advance does not automatically settle every contractual issue. The buyer's rights depend on the agreement, applicable law, the nature of the breach and the loss established.",
    },
  },
  {
    number: "03",
    category: "Consumer Protection",
    title: "The defective product",
    difficulty: "Consumer rights and product liability",
    introduction:
      "A consumer purchases a new electric appliance from an authorised retailer. Within a few days, the appliance stops functioning. The consumer contacts the retailer and requests a replacement. The retailer refuses, stating that the manufacturer's warranty requires the product to be sent for inspection before any replacement can be considered. The consumer believes the retailer must immediately replace the appliance.",
    facts: [
      "The consumer purchased a new electric appliance.",
      "The purchase was made from an authorised retailer.",
      "The appliance stopped functioning within a few days.",
      "The retailer refused an immediate replacement.",
      "The retailer referred to the manufacturer's warranty and inspection procedure.",
      "The consumer wants a replacement.",
    ],
    question:
      "Identify the possible consumer protection issues and distinguish the consumer's expectations from rights that must be established under applicable law.",
    guidance:
      "Consider the meaning of defect, the seller's and manufacturer's responsibilities, warranty conditions, available remedies and the evidence required.",
    model: {
      issues: [
        "Whether the appliance has a defect within the meaning of applicable consumer protection law.",
        "Whether the defect existed at the time of sale or arose because of another cause.",
        "Whether the retailer, manufacturer or both may have legal responsibilities.",
        "Whether the warranty terms affect the consumer's available remedies.",
        "Whether the consumer may seek repair, replacement, refund or compensation under applicable law.",
        "Whether the refusal to replace the appliance immediately amounts to an unfair or unlawful practice.",
      ],
      research:
        "Examine the Consumer Protection Act, 2019, particularly its provisions concerning defects in goods, consumer rights and product liability. Review the warranty documentation, purchase invoice and communications with the retailer. Investigate the relevant consumer commission procedures and decisions involving defective goods.",
      lesson:
        "A warranty procedure and statutory consumer rights are not necessarily identical. The existence of a defect, the evidence and the applicable legal provisions must be examined before determining the remedy.",
    },
  },
];

export default function LegalIssueSpottingPage() {
  const [activeScenario, setActiveScenario] = useState(0);
  const [facts, setFacts] = useState(["", "", ""]);
  const [issues, setIssues] = useState(["", "", ""]);
  const [research, setResearch] = useState(["", "", ""]);
  const [revealed, setRevealed] = useState([false, false, false]);
  const [showHint, setShowHint] = useState(false);

  const scenario = scenarios[activeScenario];

  const updateValue = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    value: string
  ) => {
    setter((previous) =>
      previous.map((item, index) =>
        index === activeScenario ? value : item
      )
    );
  };

  const selectScenario = (index: number) => {
    setActiveScenario(index);
    setShowHint(false);
  };

  const currentProgress = [
    facts[activeScenario],
    issues[activeScenario],
    research[activeScenario],
  ].filter((value) => value.trim()).length;

  const toggleModel = () => {
    setRevealed((previous) =>
      previous.map((value, index) =>
        index === activeScenario ? !value : value
      )
    );
  };

  const clearCurrent = () => {
    setFacts((previous) =>
      previous.map((value, index) =>
        index === activeScenario ? "" : value
      )
    );
    setIssues((previous) =>
      previous.map((value, index) =>
        index === activeScenario ? "" : value
      )
    );
    setResearch((previous) =>
      previous.map((value, index) =>
        index === activeScenario ? "" : value
      )
    );
    setRevealed((previous) =>
      previous.map((value, index) =>
        index === activeScenario ? false : value
      )
    );
  };

  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="bg-[#10212e] text-[#f6f3eb]">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <Link
            href="/learning-centre"
            className="text-sm text-[#d7c49c] transition hover:text-white"
          >
            ← Learning Centre
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-12 pt-14 md:pb-16 md:pt-20">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-[#9b8050]">
          Learning Centre / Academic Writing Practice
        </p>

        <h1 className="font-serif text-4xl leading-tight tracking-tight md:text-6xl">
          Legal Issue
          <br />
          <span className="text-[#9b8050]">Spotting</span>
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-8 text-[#52616a] md:text-lg">
          Legal problem-solving begins with recognising the right questions.
          Analyse fictional situations, separate important facts from
          distractions and identify the legal issues that require further
          investigation.
        </p>

        <div className="mt-12 grid gap-5 border-y border-[#172b3a]/15 py-6 sm:grid-cols-3">
          <div>
            <p className="font-serif text-2xl">03</p>
            <p className="mt-1 text-sm text-[#68757a]">
              Fictional scenarios
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl">03</p>
            <p className="mt-1 text-sm text-[#68757a]">
              Analysis stages
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl">Self-paced</p>
            <p className="mt-1 text-sm text-[#68757a]">
              Guided learning
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-10 lg:grid-cols-[270px_1fr]">
          <aside>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8050]">
              Choose a scenario
            </p>

            <div className="space-y-2">
              {scenarios.map((item, index) => (
                <button
                  key={item.number}
                  onClick={() => selectScenario(index)}
                  className={`w-full border p-5 text-left transition ${
                    activeScenario === index
                      ? "border-[#9b8050] bg-[#172b3a] text-[#f6f3eb]"
                      : "border-[#172b3a]/10 bg-[#fbf9f4] hover:border-[#9b8050]/60"
                  }`}
                >
                  <span
                    className={`text-xs font-semibold tracking-widest ${
                      activeScenario === index
                        ? "text-[#d7c49c]"
                        : "text-[#9b8050]"
                    }`}
                  >
                    SCENARIO {item.number}
                  </span>

                  <p className="mt-3 font-serif text-lg">{item.title}</p>

                  <p
                    className={`mt-2 text-xs leading-5 ${
                      activeScenario === index
                        ? "text-[#d5d9d8]"
                        : "text-[#7a8588]"
                    }`}
                  >
                    {item.category}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <span
                      className={`text-[10px] uppercase tracking-wider ${
                        activeScenario === index
                          ? "text-[#d7c49c]"
                          : "text-[#9b8050]"
                      }`}
                    >
                      {currentProgress === 3 && activeScenario === index
                        ? "Analysis completed"
                        : "Practice exercise"}
                    </span>
                    <span className="text-xs">
                      {activeScenario === index ? "●" : "○"}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-7 border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9b8050]">
                Analysis method
              </p>

              <ol className="mt-4 space-y-4">
                {[
                  ["01", "Identify facts"],
                  ["02", "Spot legal issues"],
                  ["03", "Plan further research"],
                ].map(([number, label]) => (
                  <li key={number} className="flex gap-3">
                    <span className="text-xs font-semibold text-[#9b8050]">
                      {number}
                    </span>
                    <span className="text-sm text-[#58666c]">
                      {label}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="border border-[#172b3a]/10 bg-[#fbf9f4]">
              <div className="border-b border-[#172b3a]/10 px-6 py-6 md:px-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
                    Scenario {scenario.number} / 03
                  </p>

                  <span className="border border-[#9b8050]/40 px-3 py-1 text-xs text-[#806b45]">
                    {scenario.category}
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-3xl md:text-4xl">
                  {scenario.title}
                </h2>

                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                  Scenario background
                </p>

                <p className="mt-3 text-sm leading-8 text-[#52616a]">
                  {scenario.introduction}
                </p>
              </div>

              <div className="space-y-9 px-6 py-8 md:px-9">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-serif text-2xl">
                      01. Identify the material facts
                    </h3>

                    <span className="text-xs text-[#849094]">
                      Stage 1 of 3
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-7 text-[#68757a]">
                    List the facts that could influence the legal analysis.
                    Distinguish established information in the scenario from
                    assumptions or opinions.
                  </p>

                  <div className="mt-5 border-l-2 border-[#b69a65] bg-[#f3efe5] p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                      Information provided
                    </p>

                    <ul className="mt-4 space-y-3">
                      {scenario.facts.map((fact, index) => (
                        <li
                          key={index}
                          className="flex gap-3 text-sm leading-6 text-[#52616a]"
                        >
                          <span className="text-[#9b8050]">•</span>
                          {fact}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <textarea
                    value={facts[activeScenario]}
                    onChange={(event) =>
                      updateValue(setFacts, event.target.value)
                    }
                    rows={5}
                    placeholder="Write the material facts in your own words..."
                    className="mt-5 w-full resize-y border border-[#172b3a]/15 bg-white p-5 text-sm leading-7 text-[#263b46] outline-none transition placeholder:text-[#a0a9aa] focus:border-[#9b8050]"
                  />
                </div>

                <div className="border-t border-[#172b3a]/10 pt-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-serif text-2xl">
                      02. Identify the legal issues
                    </h3>

                    <span className="text-xs text-[#849094]">
                      Stage 2 of 3
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-7 text-[#68757a]">
                    Think about the legal questions raised by the facts. An
                    issue should be framed as a question that legal analysis
                    can answer.
                  </p>

                  <div className="mt-5 border border-[#172b3a]/10 bg-[#f3efe5] p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                      Question to address
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[#52616a]">
                      {scenario.question}
                    </p>
                  </div>

                  <textarea
                    value={issues[activeScenario]}
                    onChange={(event) =>
                      updateValue(setIssues, event.target.value)
                    }
                    rows={6}
                    placeholder="List and explain the possible legal issues..."
                    className="mt-5 w-full resize-y border border-[#172b3a]/15 bg-white p-5 text-sm leading-7 text-[#263b46] outline-none transition placeholder:text-[#a0a9aa] focus:border-[#9b8050]"
                  />
                </div>

                <div className="border-t border-[#172b3a]/10 pt-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-serif text-2xl">
                      03. Plan further research
                    </h3>

                    <span className="text-xs text-[#849094]">
                      Stage 3 of 3
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-7 text-[#68757a]">
                    Identify the legislation, legal principles, judicial
                    decisions or other sources you would investigate before
                    reaching a conclusion.
                  </p>

                  <textarea
                    value={research[activeScenario]}
                    onChange={(event) =>
                      updateValue(setResearch, event.target.value)
                    }
                    rows={5}
                    placeholder="Which laws, cases or legal sources would you research? What information is still missing?"
                    className="mt-5 w-full resize-y border border-[#172b3a]/15 bg-white p-5 text-sm leading-7 text-[#263b46] outline-none transition placeholder:text-[#a0a9aa] focus:border-[#9b8050]"
                  />

                  <button
                    onClick={() => setShowHint((previous) => !previous)}
                    className="mt-4 text-sm font-medium text-[#947849] underline decoration-[#b69a65]/50 underline-offset-4 transition hover:text-[#172b3a]"
                  >
                    {showHint
                      ? "Hide research guidance"
                      : "Need a hint? View research guidance"}
                  </button>

                  {showHint && (
                    <div className="mt-4 border-l-2 border-[#b69a65] bg-[#f3efe5] p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                        Research direction
                      </p>
                      <p className="mt-3 text-sm leading-7 text-[#52616a]">
                        {scenario.guidance}
                      </p>
                    </div>
                  )}
                </div>

                <div className="border-t border-[#172b3a]/10 pt-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#9b8050]">
                        Review your analysis
                      </p>
                      <h3 className="mt-2 font-serif text-2xl">
                        Compare with the model
                      </h3>
                    </div>

                    <button
                      onClick={toggleModel}
                      className="border border-[#9b8050] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#806b45] transition hover:bg-[#172b3a] hover:text-white"
                    >
                      {revealed[activeScenario]
                        ? "Hide model answer"
                        : "Reveal model answer"}
                    </button>
                  </div>

                  {!revealed[activeScenario] && (
                    <p className="mt-4 text-sm leading-7 text-[#68757a]">
                      Try completing all three stages before revealing the
                      guided analysis. Compare your reasoning rather than
                      simply checking whether your wording matches.
                    </p>
                  )}

                  {revealed[activeScenario] && (
                    <div className="mt-6 space-y-6">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                          Possible legal issues
                        </p>

                        <ol className="mt-4 space-y-3">
                          {scenario.model.issues.map((item, index) => (
                            <li
                              key={index}
                              className="flex gap-3 text-sm leading-7 text-[#52616a]"
                            >
                              <span className="font-semibold text-[#9b8050]">
                                {index + 1}.
                              </span>
                              {item}
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="border-l-2 border-[#b69a65] bg-[#f3efe5] p-5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                          Suggested research direction
                        </p>
                        <p className="mt-3 text-sm leading-7 text-[#52616a]">
                          {scenario.model.research}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                          Key learning point
                        </p>
                        <p className="mt-3 text-sm leading-7 text-[#52616a]">
                          {scenario.model.lesson}
                        </p>
                      </div>

                      <p className="text-xs leading-6 text-[#849094]">
                        This is an illustrative learning guide, not a legal
                        opinion or a definitive determination of the dispute.
                        More than one issue may be relevant, depending on the
                        facts and applicable law.
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#172b3a]/10 pt-7">
                  <button
                    onClick={clearCurrent}
                    className="border border-[#172b3a]/20 px-5 py-3 text-sm text-[#68757a] transition hover:border-red-400 hover:text-red-700"
                  >
                    Reset scenario
                  </button>

                  {activeScenario < scenarios.length - 1 ? (
                    <button
                      onClick={() => selectScenario(activeScenario + 1)}
                      className="bg-[#172b3a] px-5 py-3 text-sm text-[#f6f3eb] transition hover:bg-[#294354]"
                    >
                      Next scenario →
                    </button>
                  ) : (
                    <button
                      onClick={() => selectScenario(0)}
                      className="bg-[#172b3a] px-5 py-3 text-sm text-[#f6f3eb] transition hover:bg-[#294354]"
                    >
                      Return to first scenario ↗
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-8 border border-[#172b3a]/10 p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#9b8050]">
                Remember
              </p>
              <p className="mt-3 max-w-2xl font-serif text-xl leading-relaxed text-[#344752]">
                Identifying a legal issue is not the same as deciding a case.
                Good analysis begins with the right questions, not premature
                conclusions.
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
              Explore legal research practice.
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
