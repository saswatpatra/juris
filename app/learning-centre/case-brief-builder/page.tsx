"use client";

/* eslint-disable react/no-unescaped-entities */

import React, { useState } from "react";
import Link from "next/link";

type BriefFields = {
  caseName: string;
  citation: string;
  court: string;
  year: string;
  facts: string;
  proceduralHistory: string;
  issues: string;
  arguments: string;
  decision: string;
  reasoning: string;
  principle: string;
  significance: string;
};

const emptyBrief: BriefFields = {
  caseName: "",
  citation: "",
  court: "",
  year: "",
  facts: "",
  proceduralHistory: "",
  issues: "",
  arguments: "",
  decision: "",
  reasoning: "",
  principle: "",
  significance: "",
};

const sections: {
  key: keyof BriefFields;
  number: string;
  title: string;
  description: string;
  placeholder: string;
  required?: boolean;
}[] = [
  {
    key: "caseName",
    number: "01",
    title: "Case name",
    description: "Identify the case and the parties involved.",
    placeholder: "Example: A v B",
    required: true,
  },
  {
    key: "citation",
    number: "02",
    title: "Case citation",
    description:
      "Enter the official or recognised citation, if available. Do not invent a citation.",
    placeholder: "Enter the reported or neutral citation...",
  },
  {
    key: "court",
    number: "03",
    title: "Court",
    description: "Identify the court or tribunal that decided the case.",
    placeholder: "Example: Supreme Court of India",
  },
  {
    key: "year",
    number: "04",
    title: "Year of decision",
    description: "Enter the year in which the judgment was delivered.",
    placeholder: "Example: 2025",
  },
  {
    key: "facts",
    number: "05",
    title: "Material facts",
    description:
      "Summarise the important facts that influenced the legal dispute. Leave out unnecessary background details.",
    placeholder:
      "Who were the parties? What happened? Which facts are important to the dispute?",
    required: true,
  },
  {
    key: "proceduralHistory",
    number: "06",
    title: "Procedural history",
    description:
      "Explain how the matter reached the court. Include earlier proceedings or appeals where relevant.",
    placeholder:
      "Describe the earlier court proceedings, decisions or appeals...",
  },
  {
    key: "issues",
    number: "07",
    title: "Legal issues",
    description:
      "Identify the legal questions the court was required to decide. Frame them as specific questions where possible.",
    placeholder:
      "Example: Whether the challenged action violated the applicable constitutional or statutory provision?",
    required: true,
  },
  {
    key: "arguments",
    number: "08",
    title: "Arguments of the parties",
    description:
      "Briefly explain the principal submissions made by each side. Distinguish the parties' arguments from the court's findings.",
    placeholder:
      "Petitioner's or claimant's arguments...\n\nRespondent's or defendant's arguments...",
  },
  {
    key: "decision",
    number: "09",
    title: "Decision and outcome",
    description:
      "State how the court resolved the issues and what relief or order it made.",
    placeholder:
      "Explain the outcome, including whether the appeal or petition was allowed, dismissed or otherwise disposed of...",
    required: true,
  },
  {
    key: "reasoning",
    number: "10",
    title: "Court's reasoning",
    description:
      "Explain why the court reached its conclusion. Focus on the legal rules, interpretation and application of facts.",
    placeholder:
      "What legal principles did the court apply? How did it connect those principles to the facts?",
    required: true,
  },
  {
    key: "principle",
    number: "11",
    title: "Legal principle",
    description:
      "Identify the central legal rule or proposition emerging from the judgment. Avoid overstating its scope.",
    placeholder:
      "State the legal principle established, clarified or applied by the court...",
  },
  {
    key: "significance",
    number: "12",
    title: "Significance and observations",
    description:
      "Explain why the decision matters. You may discuss its implications, limitations or relationship with earlier decisions.",
    placeholder:
      "What does this decision contribute to the relevant area of law? Are there any important limitations?",
  },
];

export default function CaseBriefBuilderPage() {
  const [brief, setBrief] = useState<BriefFields>(emptyBrief);
  const [copied, setCopied] = useState(false);
  const [showGuide, setShowGuide] = useState(true);

  const updateField = (key: keyof BriefFields, value: string) => {
    setBrief((previous) => ({
      ...previous,
      [key]: value,
    }));
    setCopied(false);
  };

  const filledSections = sections.filter(
    (section) => brief[section.key].trim().length > 0
  ).length;

  const requiredSections = sections.filter(
    (section) => section.required
  );

  const completedRequired = requiredSections.filter(
    (section) => brief[section.key].trim().length > 0
  ).length;

  const progress = Math.round(
    (filledSections / sections.length) * 100
  );

  const loadExample = () => {
    setBrief({
      caseName: "Kesavananda Bharati v State of Kerala",
      citation: "(1973) 4 SCC 225",
      court: "Supreme Court of India",
      year: "1973",
      facts:
        "The petitioner challenged amendments to the Constitution of India in the context of disputes concerning land reforms and the scope of Parliament's power to amend the Constitution.",
      proceduralHistory:
        "The matter came before a thirteen-judge Constitution Bench of the Supreme Court of India. The Court considered the constitutional validity and extent of Parliament's amending power.",
      issues:
        "Whether Parliament's power to amend the Constitution under Article 368 was unlimited, including whether it could alter or destroy the Constitution's basic structure.",
      arguments:
        "The petitioners challenged the extent of Parliament's amending power and argued that constitutional limitations had to be recognised.\n\nThe Union of India defended Parliament's constituent power to amend the Constitution under Article 368.",
      decision:
        "By a narrow majority, the Supreme Court held that Parliament could amend any part of the Constitution, but could not alter or destroy its basic structure.",
      reasoning:
        "The majority examined the constitutional text, structure and distribution of powers. It concluded that the power to amend the Constitution was broad but not unlimited. Certain foundational features of the Constitution could not be destroyed through an amendment.",
      principle:
        "Parliament's power to amend the Constitution under Article 368 does not extend to destroying or abrogating its basic structure.",
      significance:
        "The judgment established the basic structure doctrine, which remains a central principle of Indian constitutional law. Its precise application has developed through subsequent judicial decisions.",
    });
    setCopied(false);
  };

  const clearBrief = () => {
    setBrief(emptyBrief);
    setCopied(false);
  };

  const previewSections = [
    { title: "Material Facts", value: brief.facts },
    { title: "Procedural History", value: brief.proceduralHistory },
    { title: "Legal Issues", value: brief.issues },
    { title: "Arguments of the Parties", value: brief.arguments },
    { title: "Decision and Outcome", value: brief.decision },
    { title: "Court's Reasoning", value: brief.reasoning },
    { title: "Legal Principle", value: brief.principle },
    { title: "Significance and Observations", value: brief.significance },
  ];

  const buildPlainText = () => {
    const lines = [
      brief.caseName || "Untitled Case Brief",
      brief.citation ? `Citation: ${brief.citation}` : "",
      brief.court ? `Court: ${brief.court}` : "",
      brief.year ? `Year: ${brief.year}` : "",
      "",
      ...previewSections.flatMap((section) => [
        section.title.toUpperCase(),
        section.value.trim() || "Not provided.",
        "",
      ]),
    ];

    return lines.join("\n");
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainText());
      setCopied(true);
    } catch {
      setCopied(false);
    }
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

        <div className="grid gap-8 lg:grid-cols-[1fr_300px] lg:items-end">
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl leading-tight tracking-tight md:text-6xl">
              Case Brief
              <br />
              <span className="text-[#9b8050]">Builder</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-[#52616a] md:text-lg">
              Break down a judicial decision into its essential components.
              Organise the facts, legal issues, arguments, reasoning and
              outcome into a structured case brief.
            </p>
          </div>

          <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#9b8050]">
              Your progress
            </p>
            <div className="mt-4 flex items-end justify-between">
              <span className="font-serif text-3xl">{progress}%</span>
              <span className="text-xs text-[#68757a]">
                {filledSections} of 12 sections
              </span>
            </div>
            <div className="mt-3 h-1.5 bg-[#e8e2d5]">
              <div
                className="h-full bg-[#9b8050] transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-4 text-xs leading-5 text-[#849094]">
              Required sections completed: {completedRequired} of{" "}
              {requiredSections.length}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-y border-[#172b3a]/15 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Start building
            </p>
            <p className="mt-2 text-sm text-[#68757a]">
              Complete the fields and your case brief preview will update
              automatically.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={loadExample}
              className="border border-[#9b8050] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#806b45] transition hover:bg-[#172b3a] hover:text-white"
            >
              Load example
            </button>
            <button
              onClick={clearBrief}
              className="border border-[#172b3a]/20 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#68757a] transition hover:border-red-400 hover:text-red-700"
            >
              Clear all
            </button>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_390px]">
          <div>
            <div className="mb-7 flex items-center justify-between">
              <h2 className="font-serif text-2xl md:text-3xl">
                Case information
              </h2>
              <span className="text-xs text-[#849094]">
                12 fields
              </span>
            </div>

            <div className="space-y-5">
              {sections.map((section) => (
                <div
                  key={section.key}
                  className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5 md:p-7"
                >
                  <div className="flex items-start gap-4">
                    <span className="pt-1 text-xs font-semibold tracking-widest text-[#9b8050]">
                      {section.number}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <label
                          htmlFor={section.key}
                          className="font-serif text-xl"
                        >
                          {section.title}
                        </label>

                        {section.required && (
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9b8050]">
                            Required
                          </span>
                        )}

                        {brief[section.key].trim() && (
                          <span className="ml-auto text-[10px] font-semibold uppercase tracking-wider text-[#71816e]">
                            Completed
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-sm leading-6 text-[#788388]">
                        {section.description}
                      </p>

                      <textarea
                        id={section.key}
                        value={brief[section.key]}
                        onChange={(event) =>
                          updateField(section.key, event.target.value)
                        }
                        placeholder={section.placeholder}
                        rows={
                          section.key === "caseName" ||
                          section.key === "citation" ||
                          section.key === "court" ||
                          section.key === "year"
                            ? 1
                            : 4
                        }
                        className="mt-4 w-full resize-y border border-[#172b3a]/15 bg-white px-4 py-3 text-sm leading-7 text-[#263b46] outline-none transition placeholder:text-[#a0a9aa] focus:border-[#9b8050]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border border-[#172b3a]/10 bg-[#f0ece1] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#9b8050]">
                Important distinction
              </p>
              <p className="mt-3 text-sm leading-7 text-[#58666c]">
                The facts of a case, arguments made by the parties and
                findings reached by the court are different things. Do not
                combine them. A good case brief preserves these distinctions
                and accurately reflects the judgment.
              </p>
            </div>
          </div>

          <aside className="min-w-0">
            <div className="sticky top-6">
              <div className="border border-[#172b3a]/15 bg-[#fbf9f4]">
                <div className="bg-[#172b3a] px-6 py-5 text-[#f6f3eb]">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d7c49c]">
                    Live document
                  </p>
                  <h2 className="mt-2 font-serif text-2xl">
                    Case brief preview
                  </h2>
                  <p className="mt-2 text-xs leading-5 text-[#c5cdce]">
                    Your structured brief appears here as you complete the
                    fields.
                  </p>
                </div>

                <div className="max-h-[650px] overflow-y-auto p-6">
                  <h3 className="font-serif text-xl leading-snug">
                    {brief.caseName || "Case name"}
                  </h3>

                  <div className="mt-3 space-y-1 text-xs leading-5 text-[#788388]">
                    {brief.citation && <p>{brief.citation}</p>}
                    {brief.court && <p>{brief.court}</p>}
                    {brief.year && <p>Year: {brief.year}</p>}
                    {!brief.citation &&
                      !brief.court &&
                      !brief.year && (
                        <p>Case details will appear here.</p>
                      )}
                  </div>

                  <div className="my-5 border-t border-[#172b3a]/15" />

                  {previewSections.map((section) => (
                    <div key={section.title} className="mb-5">
                      <h4 className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#9b8050]">
                        {section.title}
                      </h4>
                      <p className="mt-2 whitespace-pre-wrap text-xs leading-6 text-[#58666c]">
                        {section.value.trim() || "Not provided yet."}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#172b3a]/10 p-5">
                  <button
                    onClick={copyBrief}
                    className="w-full bg-[#172b3a] px-5 py-3.5 text-sm font-medium text-[#f6f3eb] transition hover:bg-[#294354]"
                  >
                    {copied ? "Copied to clipboard ✓" : "Copy complete brief"}
                  </button>

                  <p className="mt-3 text-center text-xs leading-5 text-[#849094]">
                    Copy the text into your preferred document editor to
                    save or format it.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowGuide((previous) => !previous)}
                className="mt-5 flex w-full items-center justify-between border border-[#172b3a]/15 bg-[#f0ece1] px-5 py-4 text-left"
              >
                <span className="text-sm font-semibold">
                  Case briefing guidance
                </span>
                <span className="text-[#9b8050]">
                  {showGuide ? "−" : "+"}
                </span>
              </button>

              {showGuide && (
                <div className="border-x border-b border-[#172b3a]/15 bg-[#fbf9f4] p-5">
                  <p className="text-sm leading-7 text-[#68757a]">
                    A case brief is a concise and organised account of a
                    judicial decision. It helps readers understand what
                    happened, what questions the court considered, how it
                    decided them and why.
                  </p>
                  <p className="mt-4 text-sm leading-7 text-[#68757a]">
                    Read the original judgment before preparing your brief.
                    Verify the case name, citation, court, relevant passages
                    and final order against the authoritative source.
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-[#10212e] px-6 py-12 text-[#f6f3eb]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b69a65]">
              Continue learning
            </p>
            <h2 className="mt-3 font-serif text-2xl md:text-3xl">
              Practise identifying legal issues.
            </h2>
          </div>

          <Link
            href="/learning-centre/legal-issue-spotting"
            className="inline-flex w-fit border border-[#b69a65]/60 px-6 py-3 text-sm text-[#e2d5b9] transition hover:bg-[#b69a65] hover:text-[#10212e]"
          >
            Next: Legal Issue Spotting →
          </Link>
        </div>
      </section>
    </main>
  );
}
