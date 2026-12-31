
import Link from "next/link";

export const metadata = {
  title: "Professional Legal Drafting | JurisGuide",
  description:
    "Learn the principles, language and practical methods of drafting professional legal documents, including notices, agreements, pleadings and legal opinions.",
};

const topics = [
  {
    number: "01",
    title: "Foundations of Professional Legal Drafting",
    description:
      "Understand the purpose, nature, structure and essential characteristics of professional legal documents.",
    href: "/professional-legal-drafting/foundations-of-legal-drafting",
  },
  {
    number: "02",
    title: "Legal Drafting Principles and Language",
    description:
      "Develop clarity, precision, consistency and appropriate legal language while avoiding ambiguity and unnecessary complexity.",
    href: "/professional-legal-drafting/legal-drafting-principles-and-language",
  },
  {
    number: "03",
    title: "Drafting Legal Notices",
    description:
      "Learn how to structure legal notices, identify relevant facts, communicate demands and frame appropriate responses.",
    href: "/professional-legal-drafting/drafting-legal-notices",
  },
  {
    number: "04",
    title: "Drafting Contracts and Agreements",
    description:
      "Understand contractual structure, essential clauses, obligations, rights, conditions and common drafting considerations.",
    href: "/professional-legal-drafting/contracts-and-agreements",
  },
  {
    number: "05",
    title: "Drafting Affidavits and Declarations",
    description:
      "Explore the structure and language of affidavits, declarations, statements of fact and supporting documents.",
    href: "/professional-legal-drafting/affidavits-and-declarations",
  },
  {
    number: "06",
    title: "Drafting Petitions and Applications",
    description:
      "Learn the basic structure of legal petitions and applications, including facts, grounds, prayers and supporting material.",
    href: "/professional-legal-drafting/petitions-and-applications",
  },
  {
    number: "07",
    title: "Drafting Written Statements and Replies",
    description:
      "Understand how to respond to allegations, organise factual positions and prepare structured written replies.",
    href: "/professional-legal-drafting/written-statements-and-replies",
  },
  {
    number: "08",
    title: "Drafting Memoranda and Legal Opinions",
    description:
      "Develop the ability to prepare legal memoranda and opinions that present issues, applicable law, analysis and conclusions.",
    href: "/professional-legal-drafting/legal-memoranda-and-opinions",
  },
  {
    number: "09",
    title: "Drafting Legislative and Policy Documents",
    description:
      "Explore the structure and language of legislative proposals, policy briefs, explanatory notes and regulatory documents.",
    href: "/professional-legal-drafting/legislative-and-policy-drafting",
  },
  {
    number: "10",
    title: "Reviewing and Editing Legal Documents",
    description:
      "Learn how to review legal documents for accuracy, consistency, completeness, clarity and structural effectiveness.",
    href: "/professional-legal-drafting/reviewing-and-editing-legal-documents",
  },
  {
    number: "11",
    title: "Practical Legal Drafting Exercises",
    description:
      "Apply drafting principles through practical scenarios, document analysis, clause writing and structured exercises.",
    href: "/professional-legal-drafting/practical-legal-drafting-exercises",
  },
  {
    number: "12",
    title: "Legal Drafting Ethics and Professional Responsibility",
    description:
      "Understand confidentiality, accuracy, professional duties, responsible representation and ethical drafting practices.",
    href: "/professional-legal-drafting/legal-drafting-ethics-and-responsibility",
  },
];

const principles = [
  {
    number: "01",
    title: "Clarity and precision",
    description:
      "Every sentence should communicate its intended meaning without unnecessary complexity or ambiguity.",
  },
  {
    number: "02",
    title: "Accuracy and consistency",
    description:
      "Facts, dates, names, legal provisions and defined terms must be carefully checked and used consistently.",
  },
  {
    number: "03",
    title: "Purpose-driven structure",
    description:
      "The organisation and language of a document should reflect its legal purpose and intended reader.",
  },
  {
    number: "04",
    title: "Professional responsibility",
    description:
      "Drafting must respect applicable law, procedural requirements, confidentiality and professional obligations.",
  },
];

export default function ProfessionalLegalDraftingPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10 bg-[#f6f3eb]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link
            href="/"
            className="font-serif text-2xl font-semibold tracking-tight"
          >
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-[#172b3a]/70 md:flex">
            <Link href="/" className="transition hover:text-[#b69a65]">
              Home
            </Link>
            <Link
              href="/academic-writing"
              className="transition hover:text-[#b69a65]"
            >
              Academic Writing
            </Link>
            <Link
              href="/citation-and-referencing"
              className="transition hover:text-[#b69a65]"
            >
              Citation
            </Link>
            <Link
              href="/legal-research-hub"
              className="transition hover:text-[#b69a65]"
            >
              Legal Research
            </Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-8 lg:px-10 lg:pb-28">
        <div className="mb-12 text-sm text-[#172b3a]/50">
          <Link href="/" className="hover:text-[#b69a65]">
            Home
          </Link>
          <span className="mx-3">/</span>
          <span className="text-[#172b3a]/80">
            Professional Legal Drafting
          </span>
        </div>

        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#b69a65]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9b8050]">
                Section 04 · Professional Skills
              </span>
            </div>

            <h1 className="max-w-3xl font-serif text-5xl leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              Professional
              <br />
              Legal Drafting<span className="text-[#b69a65]">.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-[#172b3a]/65">
              Learn to transform legal knowledge, facts and arguments into
              clear, structured and effective legal documents. Develop the
              skills required to draft, review and communicate legal matters
              with precision and professional responsibility.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#topics"
                className="inline-flex items-center bg-[#172b3a] px-7 py-4 text-sm font-medium text-[#f6f3eb] transition hover:bg-[#294456]"
              >
                Explore the topics
                <span className="ml-4">→</span>
              </a>
              <a
                href="#approach"
                className="inline-flex items-center border border-[#172b3a]/20 px-7 py-4 text-sm font-medium text-[#172b3a] transition hover:border-[#b69a65]"
              >
                Understand the approach
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-3 -top-3 h-full w-full border border-[#b69a65]/40" />
            <div className="relative bg-[#172b3a] p-9 text-[#f6f3eb] sm:p-12">
              <div className="mb-12 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-[#b69a65]">
                  The drafting process
                </span>
                <span className="font-serif text-3xl text-[#b69a65]">
                  04
                </span>
              </div>

              <div className="space-y-8">
                {[
                  ["01", "Understand the purpose", "Identify the document's legal objective."],
                  ["02", "Organise the material", "Examine facts, law and relevant instructions."],
                  ["03", "Draft with precision", "Structure the document using clear legal language."],
                  ["04", "Review and refine", "Check accuracy, consistency and completeness."],
                ].map((item) => (
                  <div key={item[0]} className="flex gap-5">
                    <span className="pt-1 font-serif text-xl text-[#b69a65]">
                      {item[0]}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl">{item[1]}</h3>
                      <p className="mt-2 text-sm leading-6 text-[#f6f3eb]/55">
                        {item[2]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 border-t border-[#f6f3eb]/15 pt-6">
                <p className="text-xs uppercase tracking-[0.18em] text-[#f6f3eb]/40">
                  Knowledge into professional practice
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="approach"
        className="border-y border-[#172b3a]/10 bg-[#fbf9f4] py-20"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8050]">
              Learning approach
            </span>
            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              From understanding documents to drafting them effectively.
            </h2>
            <p className="mt-6 leading-8 text-[#172b3a]/60">
              Professional drafting requires more than knowledge of legal
              terminology. It involves understanding the purpose of a
              document, selecting relevant information and presenting it in
              an appropriate legal form.
            </p>
          </div>

          <div className="mt-14 grid gap-px border border-[#172b3a]/10 bg-[#172b3a]/10 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Understand",
                description:
                  "Explore the purpose, structure and legal function of different documents.",
              },
              {
                number: "02",
                title: "Develop",
                description:
                  "Learn drafting principles, document conventions and appropriate legal language.",
              },
              {
                number: "03",
                title: "Apply",
                description:
                  "Practise preparing, analysing and reviewing different types of legal documents.",
              },
            ].map((stage) => (
              <div key={stage.number} className="bg-[#fbf9f4] p-8 sm:p-10">
                <span className="font-serif text-3xl text-[#b69a65]">
                  {stage.number}
                </span>
                <h3 className="mt-8 font-serif text-2xl">{stage.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/60">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="topics" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8050]">
              Curriculum
            </span>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl">
              Explore the topics
            </h2>
            <p className="mt-5 leading-8 text-[#172b3a]/60">
              Twelve focused learning modules covering the principles,
              preparation and review of professional legal documents.
            </p>
          </div>

          <div className="text-sm text-[#172b3a]/50">
            12 learning modules
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {topics.map((topic) => (
            <Link
              key={topic.number}
              href={topic.href}
              className="group flex min-h-[230px] flex-col justify-between border border-[#172b3a]/10 bg-[#fbf9f4] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#b69a65]/60 hover:shadow-lg hover:shadow-[#172b3a]/5 sm:p-9"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl text-[#b69a65]">
                    {topic.number}
                  </span>
                  <span className="text-xl text-[#172b3a]/30 transition group-hover:translate-x-1 group-hover:text-[#b69a65]">
                    ↗
                  </span>
                </div>

                <h3 className="mt-7 max-w-md font-serif text-2xl leading-snug">
                  {topic.title}
                </h3>

                <p className="mt-4 max-w-lg text-sm leading-7 text-[#172b3a]/60">
                  {topic.description}
                </p>
              </div>

              <div className="mt-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#9b8050]">
                Explore topic
                <span className="transition group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#172b3a] py-20 text-[#f6f3eb]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b69a65]">
              Essential drafting principles
            </span>
            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              Good drafting is built on discipline.
            </h2>
            <p className="mt-6 leading-8 text-[#f6f3eb]/60">
              A professionally drafted document should communicate its
              purpose accurately, use appropriate language and withstand
              careful scrutiny.
            </p>
          </div>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle) => (
              <div
                key={principle.number}
                className="border-t border-[#f6f3eb]/20 pt-6"
              >
                <span className="font-serif text-2xl text-[#b69a65]">
                  {principle.number}
                </span>
                <h3 className="mt-6 font-serif text-xl">
                  {principle.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#f6f3eb]/55">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-10 border border-[#b69a65]/30 bg-[#fbf9f4] p-8 sm:p-12 md:grid-cols-[1fr_auto] md:items-center">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8050]">
              Important note
            </span>
            <h2 className="mt-5 font-serif text-3xl">
              Drafting requires context, not just format.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#172b3a]/60">
              The examples and learning materials in this section are
              educational resources. Actual legal documents must be adapted
              to the relevant facts, jurisdiction, applicable law and
              procedural requirements. Court filings and professional
              documents should be checked against current rules and reviewed
              by an appropriately qualified professional where required.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center justify-center border border-[#172b3a]/20 px-7 py-4 text-sm font-medium transition hover:border-[#b69a65] hover:text-[#9b8050]"
          >
            Back to home <span className="ml-4">→</span>
          </Link>
        </div>
      </section>

      <footer className="border-t border-[#172b3a]/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-8 text-sm text-[#172b3a]/50 sm:flex-row lg:px-10">
          <Link
            href="/"
            className="font-serif text-lg font-semibold text-[#172b3a]"
          >
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>
          <p>Learn. Research. Write. Draft.</p>
          <p>© 2026 JurisGuide</p>
        </div>
      </footer>
    </main>
  );
}
