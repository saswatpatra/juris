"use client";

/* eslint-disable react/no-unescaped-entities */

import React, { useState } from "react";
import Link from "next/link";

const stages = [
  "Research question",
  "Search strategy",
  "Find legal sources",
  "Evaluate authority",
  "Organise findings",
];

const scenario = {
  title: "The defective online purchase",
  background:
    "A consumer purchases a laptop through an online marketplace. The product arrives with a defective screen. The product listing displayed a seven-day replacement policy. The consumer contacts the seller and requests a replacement, but the seller refuses. The marketplace's customer support team says that the issue must be resolved directly with the seller.",
  facts: [
    "The consumer purchased the laptop through an online marketplace.",
    "The laptop arrived with a defective screen.",
    "The product listing displayed a seven-day replacement policy.",
    "The consumer requested a replacement.",
    "The seller refused the request.",
    "The marketplace directed the consumer to contact the seller.",
  ],
  question:
    "What legal obligations may apply to the seller and the e-commerce entity when a consumer receives defective goods, and what remedies may be available?",
};

const keywordOptions = [
  {
    id: "general",
    title: "General search",
    terms: ["consumer rights", "online shopping", "defective products"],
    explanation:
      "These terms are useful for initial orientation, but they are too broad to retrieve focused legal authorities efficiently.",
    quality: "Too broad",
  },
  {
    id: "focused",
    title: "Focused legal search",
    terms: [
      "Consumer Protection Act 2019 defective goods",
      "Consumer Protection E-Commerce Rules 2020",
      "seller obligations defective product India",
      "e-commerce consumer grievance redressal India",
    ],
    explanation:
      "These terms identify the legal framework, the type of dispute and the relevant parties. They provide a stronger starting point for legal research.",
    quality: "Strong starting point",
  },
  {
    id: "unrelated",
    title: "Unrelated search",
    terms: [
      "laptop processor comparison",
      "best laptop brands",
      "computer hardware specifications",
    ],
    explanation:
      "These searches may help compare products, but they do not directly investigate the legal obligations arising from a defective purchase.",
    quality: "Not relevant",
  },
];

const sourceOptions = [
  {
    id: "official",
    title: "Official legislation",
    description:
      "The Consumer Protection Act, 2019 and the Consumer Protection (E-Commerce) Rules, 2020, accessed through official government sources.",
    explanation:
      "These are primary legal materials. They should be examined to identify the actual statutory provisions applicable to the dispute.",
    quality: "Primary authority",
  },
  {
    id: "commentary",
    title: "Legal blog article",
    description:
      "An online article explaining consumer rights and defective products.",
    explanation:
      "A legal article may provide useful background and help identify relevant provisions, but its statements should be checked against the legislation and authoritative decisions.",
    quality: "Secondary source",
  },
  {
    id: "social",
    title: "Social media discussion",
    description:
      "A public discussion in which users share their experiences with online shopping disputes.",
    explanation:
      "Personal experiences may reveal practical concerns, but they do not establish the applicable legal rule or prove what happened in this particular dispute.",
    quality: "Informal material",
  },
];

const evaluationOptions = [
  {
    id: "official",
    title: "Use an official government publication",
    explanation:
      "This is the strongest choice for verifying the text and current status of legislation. You should still check amendments, commencement and applicability.",
    correct: true,
  },
  {
    id: "blog",
    title: "Rely entirely on a legal blog",
    explanation:
      "A blog can help explain a topic, but it should not replace verification against the legislation and relevant judicial decisions.",
    correct: false,
  },
  {
    id: "social",
    title: "Use the most popular social media answer",
    explanation:
      "Popularity does not establish legal authority, accuracy or applicability. Social media discussions should not be treated as legal sources.",
    correct: false,
  },
];

export default function LegalResearchSimulatorPage() {
  const [activeStage, setActiveStage] = useState(0);
  const [researchQuestion, setResearchQuestion] = useState("");
  const [selectedKeyword, setSelectedKeyword] = useState("");
  const [selectedSource, setSelectedSource] = useState("");
  const [selectedEvaluation, setSelectedEvaluation] = useState("");
  const [findings, setFindings] = useState("");
  const [notes, setNotes] = useState("");
  const [feedbackVisible, setFeedbackVisible] = useState(false);
  const [completedStages, setCompletedStages] = useState<boolean[]>(
    [false, false, false, false, false]
  );

  const completeStage = (index: number) => {
    setCompletedStages((previous) =>
      previous.map((value, i) => (i === index ? true : value))
    );
  };

  const selectStage = (index: number) => {
    setActiveStage(index);
    setFeedbackVisible(false);
  };

  const completionCount = completedStages.filter(Boolean).length;

  const canContinue = () => {
    if (activeStage === 0) return researchQuestion.trim().length > 0;
    if (activeStage === 1) return selectedKeyword !== "";
    if (activeStage === 2) return selectedSource !== "";
    if (activeStage === 3) return selectedEvaluation !== "";
    return findings.trim().length > 0;
  };

  const finishStage = () => {
    if (!canContinue()) return;
    completeStage(activeStage);
    setFeedbackVisible(true);
  };

  const selectedKeywordData = keywordOptions.find(
    (item) => item.id === selectedKeyword
  );

  const selectedSourceData = sourceOptions.find(
    (item) => item.id === selectedSource
  );

  const selectedEvaluationData = evaluationOptions.find(
    (item) => item.id === selectedEvaluation
  );

  const resetSimulator = () => {
    setActiveStage(0);
    setResearchQuestion("");
    setSelectedKeyword("");
    setSelectedSource("");
    setSelectedEvaluation("");
    setFindings("");
    setNotes("");
    setFeedbackVisible(false);
    setCompletedStages([false, false, false, false, false]);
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
          Learning Centre / Research and Citation Practice
        </p>

        <h1 className="font-serif text-4xl leading-tight tracking-tight md:text-6xl">
          Legal Research
          <br />
          <span className="text-[#9b8050]">Simulator</span>
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-8 text-[#52616a] md:text-lg">
          Work through a simulated legal research problem. Develop a research
          question, choose search terms, identify legal authorities and
          organise your findings into a research record.
        </p>

        <div className="mt-12 grid gap-5 border-y border-[#172b3a]/15 py-6 sm:grid-cols-3">
          <div>
            <p className="font-serif text-2xl">05</p>
            <p className="mt-1 text-sm text-[#68757a]">Research stages</p>
          </div>
          <div>
            <p className="font-serif text-2xl">01</p>
            <p className="mt-1 text-sm text-[#68757a]">Simulated problem</p>
          </div>
          <div>
            <p className="font-serif text-2xl">Practical</p>
            <p className="mt-1 text-sm text-[#68757a]">Guided research workflow</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-8 border border-[#172b3a]/10 bg-[#fbf9f4] p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Research assignment
            </p>
            <span className="border border-[#9b8050]/40 px-3 py-1 text-xs text-[#806b45]">
              Fictional scenario
            </span>
          </div>

          <h2 className="mt-4 font-serif text-2xl md:text-3xl">
            {scenario.title}
          </h2>

          <p className="mt-4 text-sm leading-8 text-[#58666c]">
            {scenario.background}
          </p>

          <div className="mt-6 grid gap-7 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                Facts to consider
              </p>
              <ul className="mt-4 space-y-3">
                {scenario.facts.map((fact, index) => (
                  <li
                    key={index}
                    className="flex gap-3 text-sm leading-6 text-[#58666c]"
                  >
                    <span className="text-[#9b8050]">•</span>
                    {fact}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-l-2 border-[#b69a65] bg-[#f3efe5] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                Your research question
              </p>
              <p className="mt-4 font-serif text-lg leading-8 text-[#344752]">
                {scenario.question}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[270px_1fr]">
          <aside>
            <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#9b8050]">
                  Your progress
                </p>
                <span className="text-xs text-[#68757a]">
                  {completionCount}/5
                </span>
              </div>

              <div className="mt-4 h-1.5 bg-[#e8e2d5]">
                <div
                  className="h-full bg-[#9b8050] transition-all"
                  style={{ width: `${completionCount * 20}%` }}
                />
              </div>

              <div className="mt-6 space-y-2">
                {stages.map((stage, index) => (
                  <button
                    key={stage}
                    onClick={() => selectStage(index)}
                    className={`flex w-full items-center gap-3 p-3 text-left transition ${
                      activeStage === index
                        ? "bg-[#172b3a] text-[#f6f3eb]"
                        : "text-[#58666c] hover:bg-[#f0ece1]"
                    }`}
                  >
                    <span
                      className={`text-xs font-semibold ${
                        activeStage === index
                          ? "text-[#d7c49c]"
                          : "text-[#9b8050]"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span className="flex-1 text-sm">{stage}</span>
                    <span className="text-xs">
                      {completedStages[index] ? "✓" : ""}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#9b8050]">
                Research principles
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-[#68757a]">
                <li>Start with a focused question.</li>
                <li>Prefer authoritative legal sources.</li>
                <li>Verify the current law.</li>
                <li>Keep a record of your findings.</li>
                <li>Never invent a legal citation.</li>
              </ul>
            </div>
          </aside>

          <div className="min-w-0 border border-[#172b3a]/10 bg-[#fbf9f4]">
            <div className="border-b border-[#172b3a]/10 px-6 py-6 md:px-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
                Stage 0{activeStage + 1} / 05
              </p>

              <h2 className="mt-3 font-serif text-3xl md:text-4xl">
                {stages[activeStage]}
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#68757a]">
                {[
                  "Turn the problem into a focused and researchable legal question.",
                  "Choose search terms that help you locate relevant legal material.",
                  "Identify the sources you should consult to investigate the question.",
                  "Assess the authority, reliability and relevance of your research material.",
                  "Bring your findings together into a clear and traceable research record.",
                ][activeStage]}
              </p>
            </div>

            <div className="px-6 py-8 md:px-9">
              {activeStage === 0 && (
                <div>
                  <p className="text-sm leading-7 text-[#58666c]">
                    A research question defines the boundaries of your
                    investigation. It should identify the legal problem,
                    relevant parties and the legal issue you intend to
                    examine.
                  </p>

                  <div className="mt-6 border-l-2 border-[#b69a65] bg-[#f3efe5] p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                      Choose the strongest research question
                    </p>
                    <div className="mt-4 space-y-3">
                      {[
                        "Are online shopping websites good for consumers?",
                        "What legal obligations may apply to sellers and e-commerce entities when consumers receive defective goods under Indian consumer protection law?",
                        "Which laptop brands offer the best warranty?",
                      ].map((item, index) => (
                        <button
                          key={index}
                          onClick={() => setResearchQuestion(item)}
                          className={`w-full border p-4 text-left text-sm leading-6 transition ${
                            researchQuestion === item
                              ? "border-[#9b8050] bg-white"
                              : "border-[#172b3a]/10 bg-[#fbf9f4] hover:border-[#9b8050]/60"
                          }`}
                        >
                          <span className="mr-3 font-semibold text-[#9b8050]">
                            0{index + 1}
                          </span>
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label
                    htmlFor="research-question"
                    className="mt-7 block text-xs font-semibold uppercase tracking-wider text-[#9b8050]"
                  >
                    Your research question
                  </label>

                  <textarea
                    id="research-question"
                    value={researchQuestion}
                    onChange={(event) => {
                      setResearchQuestion(event.target.value);
                      setFeedbackVisible(false);
                    }}
                    rows={4}
                    placeholder="Write or edit your research question..."
                    className="mt-3 w-full resize-y border border-[#172b3a]/15 bg-white p-5 text-sm leading-7 outline-none transition focus:border-[#9b8050]"
                  />
                </div>
              )}

              {activeStage === 1 && (
                <div>
                  <p className="text-sm leading-7 text-[#58666c]">
                    Search terms influence the quality of research results.
                    A focused search combines the subject, relevant legal
                    terminology and jurisdiction.
                  </p>

                  <div className="mt-6 space-y-3">
                    {keywordOptions.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => {
                          setSelectedKeyword(option.id);
                          setFeedbackVisible(false);
                        }}
                        className={`w-full border p-5 text-left transition ${
                          selectedKeyword === option.id
                            ? "border-[#9b8050] bg-[#f3efe5]"
                            : "border-[#172b3a]/10 bg-white hover:border-[#9b8050]/60"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-serif text-lg">
                            {option.title}
                          </span>
                          <span className="text-xs text-[#9b8050]">
                            {selectedKeyword === option.id ? "Selected ✓" : "Select"}
                          </span>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {option.terms.map((term) => (
                            <span
                              key={term}
                              className="bg-[#f0ece1] px-3 py-2 text-xs text-[#68757a]"
                            >
                              {term}
                            </span>
                          ))}
                        </div>
                      </button>
                    ))}
                  </div>

                  {feedbackVisible && selectedKeywordData && (
                    <div className="mt-6 border-l-2 border-[#b69a65] bg-[#f3efe5] p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                        {selectedKeywordData.quality}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-[#58666c]">
                        {selectedKeywordData.explanation}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {activeStage === 2 && (
                <div>
                  <p className="text-sm leading-7 text-[#58666c]">
                    Legal research requires more than finding information
                    about a topic. You must identify the legal materials
                    capable of establishing the applicable rules.
                  </p>

                  <div className="mt-6 space-y-3">
                    {sourceOptions.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => {
                          setSelectedSource(option.id);
                          setFeedbackVisible(false);
                        }}
                        className={`w-full border p-5 text-left transition ${
                          selectedSource === option.id
                            ? "border-[#9b8050] bg-[#f3efe5]"
                            : "border-[#172b3a]/10 bg-white hover:border-[#9b8050]/60"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="font-serif text-lg">
                            {option.title}
                          </span>
                          <span className="text-xs text-[#9b8050]">
                            {selectedSource === option.id ? "Selected ✓" : "Select"}
                          </span>
                        </div>

                        <p className="mt-3 text-sm leading-7 text-[#68757a]">
                          {option.description}
                        </p>
                      </button>
                    ))}
                  </div>

                  {feedbackVisible && selectedSourceData && (
                    <div className="mt-6 border-l-2 border-[#b69a65] bg-[#f3efe5] p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                        {selectedSourceData.quality}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-[#58666c]">
                        {selectedSourceData.explanation}
                      </p>
                    </div>
                  )}

                  <div className="mt-7 border-t border-[#172b3a]/10 pt-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                      Useful official research portals
                    </p>

                    <div className="mt-4 space-y-3 text-sm">
                      <a
                        href="https://www.indiacode.nic.in/"
                        target="_blank"
                        rel="noreferrer"
                        className="block text-[#806b45] underline underline-offset-4 hover:text-[#172b3a]"
                      >
                        India Code – Central and State legislation
                      </a>
                      <a
                        href="https://consumeraffairs.nic.in/"
                        target="_blank"
                        rel="noreferrer"
                        className="block text-[#806b45] underline underline-offset-4 hover:text-[#172b3a]"
                      >
                        Department of Consumer Affairs
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {activeStage === 3 && (
                <div>
                  <p className="text-sm leading-7 text-[#58666c]">
                    Finding a source is only the beginning. You must assess
                    whether it is authoritative, reliable, current and
                    relevant to the specific question.
                  </p>

                  <div className="mt-6 border-l-2 border-[#b69a65] bg-[#f3efe5] p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                      Research situation
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[#58666c]">
                      You find three materials discussing defective online
                      purchases. Which source should you use first to verify
                      the applicable statutory obligations?
                    </p>
                  </div>

                  <div className="mt-6 space-y-3">
                    {evaluationOptions.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => {
                          setSelectedEvaluation(option.id);
                          setFeedbackVisible(false);
                        }}
                        className={`w-full border p-5 text-left transition ${
                          selectedEvaluation === option.id
                            ? "border-[#9b8050] bg-[#f3efe5]"
                            : "border-[#172b3a]/10 bg-white hover:border-[#9b8050]/60"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-serif text-lg">
                            {option.title}
                          </span>
                          <span className="text-xs text-[#9b8050]">
                            {selectedEvaluation === option.id
                              ? "Selected ✓"
                              : "Select"}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>

                  {feedbackVisible && selectedEvaluationData && (
                    <div className="mt-6 border-l-2 border-[#b69a65] bg-[#f3efe5] p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                        {selectedEvaluationData.correct
                          ? "Sound research choice"
                          : "Reconsider this choice"}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-[#58666c]">
                        {selectedEvaluationData.explanation}
                      </p>
                    </div>
                  )}

                  <div className="mt-7 border-t border-[#172b3a]/10 pt-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                      Questions to ask when evaluating a source
                    </p>
                    <ul className="mt-4 space-y-3 text-sm leading-6 text-[#68757a]">
                      <li>Who published or issued the material?</li>
                      <li>Is it primary or secondary legal authority?</li>
                      <li>Is it current and applicable to the jurisdiction?</li>
                      <li>Does it directly support the proposition being researched?</li>
                      <li>Has the relevant legislation or decision been amended, overruled or distinguished?</li>
                    </ul>
                  </div>
                </div>
              )}

              {activeStage === 4 && (
                <div>
                  <p className="text-sm leading-7 text-[#58666c]">
                    A research record helps you explain what you found, where
                    you found it and how it relates to your research
                    question. Do not treat an unverified proposition as a
                    confirmed legal rule.
                  </p>

                  <div className="mt-6 space-y-5">
                    <div className="border-l-2 border-[#b69a65] bg-[#f3efe5] p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                        Suggested materials to investigate
                      </p>
                      <ul className="mt-4 space-y-3 text-sm leading-7 text-[#58666c]">
                        <li>
                          Consumer Protection Act, 2019.
                        </li>
                        <li>
                          Consumer Protection (E-Commerce) Rules, 2020.
                        </li>
                        <li>
                          Relevant regulations and official consumer
                          protection guidance.
                        </li>
                        <li>
                          Judicial decisions concerning defective goods,
                          seller obligations and e-commerce entities.
                        </li>
                      </ul>
                      <p className="mt-4 text-xs leading-6 text-[#849094]">
                        These are research leads, not a completed list of
                        applicable provisions or authorities. Verify the
                        current text, amendments, relevant rules and
                        decisions before relying on them.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="findings"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#9b8050]"
                      >
                        Summary of your findings
                      </label>
                      <textarea
                        id="findings"
                        value={findings}
                        onChange={(event) => {
                          setFindings(event.target.value);
                          setFeedbackVisible(false);
                        }}
                        rows={6}
                        placeholder="Summarise the legal materials you would investigate and how they relate to the research question..."
                        className="mt-3 w-full resize-y border border-[#172b3a]/15 bg-white p-5 text-sm leading-7 outline-none transition focus:border-[#9b8050]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="research-notes"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#9b8050]"
                      >
                        Source references and research notes
                      </label>
                      <textarea
                        id="research-notes"
                        value={notes}
                        onChange={(event) => setNotes(event.target.value)}
                        rows={5}
                        placeholder="Record the source title, issuing authority, relevant section or paragraph, URL and date accessed..."
                        className="mt-3 w-full resize-y border border-[#172b3a]/15 bg-white p-5 text-sm leading-7 outline-none transition focus:border-[#9b8050]"
                      />
                    </div>
                  </div>

                  {feedbackVisible && (
                    <div className="mt-6 border-l-2 border-[#b69a65] bg-[#f3efe5] p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                        Research record prepared
                      </p>
                      <p className="mt-3 text-sm leading-7 text-[#58666c]">
                        You have completed the five stages of the simulated
                        research workflow. Review your findings and verify
                        each legal proposition against the original sources
                        before using them in academic work.
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-[#172b3a]/10 pt-7">
                <button
                  onClick={() => selectStage(Math.max(0, activeStage - 1))}
                  disabled={activeStage === 0}
                  className="border border-[#172b3a]/20 px-5 py-3 text-sm text-[#68757a] transition hover:border-[#9b8050] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  ← Previous stage
                </button>

                <div className="flex flex-wrap gap-3">
                  {activeStage < 4 ? (
                    <button
                      onClick={finishStage}
                      disabled={!canContinue()}
                      className="bg-[#172b3a] px-5 py-3 text-sm text-[#f6f3eb] transition hover:bg-[#294354] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {completedStages[activeStage]
                        ? "Review selection ✓"
                        : "Submit stage"}
                    </button>
                  ) : (
                    <button
                      onClick={finishStage}
                      disabled={!canContinue()}
                      className="bg-[#172b3a] px-5 py-3 text-sm text-[#f6f3eb] transition hover:bg-[#294354] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {completedStages[activeStage]
                        ? "Review research record ✓"
                        : "Complete research"}
                    </button>
                  )}

                  {activeStage < 4 && (
                    <button
                      onClick={() => selectStage(activeStage + 1)}
                      disabled={!completedStages[activeStage]}
                      className="border border-[#9b8050] px-5 py-3 text-sm text-[#806b45] transition hover:bg-[#f3efe5] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next stage →
                    </button>
                  )}
                </div>
              </div>

              {activeStage === 4 && completionCount === 5 && (
                <div className="mt-7 border-t border-[#172b3a]/10 pt-6">
                  <button
                    onClick={resetSimulator}
                    className="text-sm text-[#806b45] underline underline-offset-4 hover:text-[#172b3a]"
                  >
                    Restart the research simulation
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 border border-[#172b3a]/10 p-6 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#9b8050]">
            Research responsibly
          </p>
          <p className="mt-3 max-w-3xl font-serif text-xl leading-relaxed text-[#344752]">
            Good legal research is not about collecting the largest number of
            sources. It is about finding the right authorities, checking their
            status and using them accurately.
          </p>
        </div>
      </section>

      <section className="bg-[#10212e] px-6 py-12 text-[#f6f3eb]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b69a65]">
              Continue learning
            </p>
            <h2 className="mt-3 font-serif text-2xl md:text-3xl">
              Practise citation and source evaluation.
            </h2>
          </div>

          <Link
            href="/learning-centre/citation-practice-lab"
            className="inline-flex w-fit border border-[#b69a65]/60 px-6 py-3 text-sm text-[#e2d5b9] transition hover:bg-[#b69a65] hover:text-[#10212e]"
          >
            Next: Citation Practice Lab →
          </Link>
        </div>
      </section>
    </main>
  );
}
