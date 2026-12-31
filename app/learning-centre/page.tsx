import Link from "next/link";

const toolGroups = [
  {
    number: "01",
    title: "Academic Writing Practice",
    description:
      "Build confidence in legal analysis, academic structure and clear legal communication.",
    tools: [
      {
        title: "Legal Writing Exercises",
        description:
          "Practise paragraph construction, legal explanation, argument development and concise writing.",
        href: "/learning-centre/legal-writing-exercises",
        label: "Writing practice",
      },
      {
        title: "Case Brief Builder",
        description:
          "Work through facts, issues, arguments, decisions and reasoning to prepare structured case briefs.",
        href: "/learning-centre/case-brief-builder",
        label: "Case analysis",
      },
      {
        title: "Legal Issue Spotting",
        description:
          "Identify legal issues hidden within factual situations and learn to frame precise legal questions.",
        href: "/learning-centre/legal-issue-spotting",
        label: "Analytical practice",
      },
    ],
  },
  {
    number: "02",
    title: "Research and Citation Practice",
    description:
      "Develop practical skills in finding legal material, evaluating sources and citing authorities.",
    tools: [
      {
        title: "Legal Research Simulator",
        description:
          "Practise identifying relevant sources and following a structured legal research process.",
        href: "/learning-centre/legal-research-simulator",
        label: "Research practice",
      },
      {
        title: "Citation Practice Lab",
        description:
          "Work with legal citations, footnotes, pinpoint references and reference lists.",
        href: "/learning-centre/citation-practice-lab",
        label: "Citation practice",
      },
      {
        title: "Source Evaluation Exercise",
        description:
          "Assess the authority, relevance, reliability and currency of legal and academic sources.",
        href: "/learning-centre/source-evaluation-exercise",
        label: "Source assessment",
      },
    ],
  },
  {
    number: "03",
    title: "Professional Drafting Practice",
    description:
      "Apply drafting principles through realistic document-based exercises and review activities.",
    tools: [
      {
        title: "Legal Drafting Workshop",
        description:
          "Practise organising facts, selecting appropriate language and preparing structured legal documents.",
        href: "/learning-centre/legal-drafting-workshop",
        label: "Drafting practice",
      },
      {
        title: "Contract Clause Analysis",
        description:
          "Examine contractual clauses, identify ambiguity and understand how drafting choices affect meaning.",
        href: "/learning-centre/contract-clause-analysis",
        label: "Contract analysis",
      },
      {
        title: "Document Review Exercise",
        description:
          "Identify unclear language, structural problems, inconsistencies and potential drafting errors.",
        href: "/learning-centre/document-review-exercise",
        label: "Document review",
      },
    ],
  },
  {
    number: "04",
    title: "Moot Court Training",
    description:
      "Prepare for advocacy through simulated problems, oral submissions and courtroom exercises.",
    tools: [
      {
        title: "Moot Problem Simulator",
        description:
          "Analyse a hypothetical dispute, identify relevant facts and develop arguments for both sides.",
        href: "/learning-centre/moot-problem-simulator",
        label: "Moot simulation",
      },
      {
        title: "Oral Advocacy Practice",
        description:
          "Practise organising oral submissions, answering judicial questions and presenting arguments.",
        href: "/learning-centre/oral-advocacy-practice",
        label: "Advocacy practice",
      },
      {
        title: "Legal Knowledge Assessments",
        description:
          "Test your understanding of legal writing, research, citation, drafting and moot court concepts.",
        href: "/learning-centre/legal-knowledge-assessments",
        label: "Self-assessment",
      },
    ],
  },
];

const principles = [
  {
    number: "01",
    title: "Learn by doing",
    description:
      "Move beyond reading explanations. Apply concepts through practical activities and problem-based exercises.",
  },
  {
    number: "02",
    title: "Understand your mistakes",
    description:
      "Use explanations, suggested approaches and feedback to understand why an answer works or needs improvement.",
  },
  {
    number: "03",
    title: "Build independent skills",
    description:
      "Develop the ability to analyse, research, write and present legal arguments with greater confidence.",
  },
];

export default function LearningCentrePage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10 bg-[#fbf9f4]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link
            href="/"
            className="font-serif text-2xl font-bold tracking-tight"
          >
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>

          <Link
            href="/"
            className="text-sm font-medium text-[#52616a] transition hover:text-[#a0834f]"
          >
            ← Home
          </Link>
        </div>
      </header>

      <section className="border-b border-[#172b3a]/10 bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#c5aa78]">
            Section 06 · Practical Learning
          </p>

          <h1 className="max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            Learn through practice.
            <span className="block text-[#c5aa78]">
              Develop through application.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[#d3d9d9] md:text-lg">
            A collection of practical exercises, interactive activities
            and guided learning tools designed to help you apply legal
            writing, research, drafting and advocacy skills.
          </p>

          <div className="mt-10 flex flex-wrap gap-3 text-xs text-[#d3d9d9]">
            <span className="border border-white/20 px-4 py-2">
              Practice
            </span>
            <span className="border border-white/20 px-4 py-2">
              Apply
            </span>
            <span className="border border-white/20 px-4 py-2">
              Assess
            </span>
            <span className="border border-white/20 px-4 py-2">
              Improve
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#a0834f]">
            The learning experience
          </p>

          <h2 className="font-serif text-3xl leading-tight md:text-4xl">
            Turn legal knowledge into practical ability.
          </h2>

          <p className="mt-5 leading-8 text-[#52616a]">
            Understanding a legal concept is only the beginning.
            Developing the ability to use it requires practice,
            reflection and repeated application. Explore activities
            that help bridge that gap.
          </p>
        </div>

        <div className="grid gap-6 border-y border-[#172b3a]/15 py-9 md:grid-cols-3">
          {principles.map((principle) => (
            <div key={principle.number} className="pr-5">
              <p className="mb-4 text-sm font-semibold text-[#b69a65]">
                {principle.number}
              </p>

              <h3 className="font-serif text-xl">
                {principle.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#52616a]">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
        <div className="mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#a0834f]">
            Explore the tools
          </p>

          <h2 className="font-serif text-3xl md:text-4xl">
            Practice areas
          </h2>

          <p className="mt-4 max-w-2xl leading-8 text-[#52616a]">
            Choose an area and work through its activities. Each tool
            will provide a focused learning experience with practical
            tasks and explanations.
          </p>
        </div>

        <div className="space-y-16">
          {toolGroups.map((group) => (
            <section key={group.number}>
              <div className="mb-7 border-b border-[#172b3a]/15 pb-5 md:flex md:items-end md:justify-between">
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#a0834f]">
                    Practice area {group.number}
                  </p>

                  <h3 className="font-serif text-2xl md:text-3xl">
                    {group.title}
                  </h3>
                </div>

                <p className="mt-3 max-w-md text-sm leading-7 text-[#68757a] md:mt-0 md:text-right">
                  {group.description}
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {group.tools.map((tool, index) => (
                  <Link
                    href={tool.href}
                    key={tool.href}
                    className="group flex min-h-[245px] flex-col border border-[#172b3a]/15 bg-[#fbf9f4] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#b69a65] hover:shadow-[0_12px_30px_rgba(23,43,58,0.07)]"
                  >
                    <div className="mb-7 flex items-center justify-between">
                      <span className="font-serif text-2xl text-[#b69a65]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="text-xs uppercase tracking-wider text-[#8b8170]">
                        {tool.label}
                      </span>
                    </div>

                    <h4 className="font-serif text-xl leading-snug transition group-hover:text-[#9b8152]">
                      {tool.title}
                    </h4>

                    <p className="mt-3 flex-1 text-sm leading-7 text-[#68757a]">
                      {tool.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-[#172b3a]/10 pt-4">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8152]">
                        Explore activity
                      </span>

                      <span className="text-lg text-[#b69a65] transition group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="border-y border-[#172b3a]/10 bg-[#eee9dc]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2 lg:px-10 lg:py-20">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#a0834f]">
              How to use this section
            </p>

            <h2 className="max-w-xl font-serif text-3xl leading-tight md:text-4xl">
              Practice at your own pace.
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-7 text-[#52616a]">
            <p>
              You do not need to complete every activity in one sitting.
              Choose a topic that matches what you are currently learning
              and work through it carefully.
            </p>

            <p>
              Some activities will focus on a single skill, while others
              will combine research, writing and legal reasoning into
              a larger exercise.
            </p>

            <p>
              Use the explanations and suggested approaches to reflect
              on your decisions. The objective is not simply to obtain
              the correct answer, but to understand the reasoning behind it.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#172b3a] px-6 py-16 text-center text-[#f6f3eb] lg:py-20">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#c5aa78]">
          Continue learning
        </p>

        <h2 className="mx-auto max-w-2xl font-serif text-3xl leading-tight md:text-4xl">
          Knowledge becomes useful when you can put it into practice.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#d3d9d9]">
          Explore the learning tools, work through practical problems
          and build skills that extend beyond the classroom.
        </p>

        <Link
          href="/academic-writing"
          className="mt-8 inline-block border border-[#c5aa78] px-7 py-3 text-sm font-semibold text-[#f6f3eb] transition hover:bg-[#c5aa78] hover:text-[#172b3a]"
        >
          Explore Academic Writing →
        </Link>
      </section>

      <footer className="bg-[#172b3a] px-6 pb-8 text-center text-sm text-[#c4cdce]">
        <div className="mx-auto max-w-7xl border-t border-white/10 pt-7">
          <p className="font-serif text-xl text-[#f6f3eb]">
            JurisGuide<span className="text-[#b69a65]">.</span>
          </p>

          <p className="mt-2">
            A learning resource for legal writing, research and advocacy.
          </p>
        </div>
      </footer>
    </main>
  );
}
