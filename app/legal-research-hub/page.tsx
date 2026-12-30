
import Link from "next/link";

export const metadata = {
  title: "Legal Research Hub | JurisGuide",
  description:
    "Learn how to identify legal research problems, develop research questions, select methodologies and conduct effective legal research.",
};

const topics = [
  {
    number: "01",
    title: "Understanding Legal Research",
    description:
      "Understand the purpose, nature and importance of legal research and how it contributes to legal knowledge and development.",
    href: "/legal-research-hub/understanding-legal-research",
  },
  {
    number: "02",
    title: "Identifying a Research Problem",
    description:
      "Learn how to identify research gaps, narrow broad subjects and develop a meaningful legal research problem.",
    href: "/legal-research-hub/identifying-a-research-problem",
  },
  {
    number: "03",
    title: "Research Questions, Aims and Objectives",
    description:
      "Turn a research problem into clear questions, define the purpose of your study and establish achievable objectives.",
    href: "/legal-research-hub/research-questions-aims-and-objectives",
  },
  {
    number: "04",
    title: "Doctrinal Legal Research",
    description:
      "Explore traditional legal research through legislation, judicial decisions, legal principles and academic commentary.",
    href: "/legal-research-hub/doctrinal-legal-research",
  },
  {
    number: "05",
    title: "Empirical and Socio-Legal Research",
    description:
      "Understand how legal research can examine the relationship between law, institutions and society through real-world evidence.",
    href: "/legal-research-hub/empirical-and-socio-legal-research",
  },
  {
    number: "06",
    title: "Comparative Legal Research",
    description:
      "Learn how to compare legal systems, laws and institutions while accounting for differences in legal and social contexts.",
    href: "/legal-research-hub/comparative-legal-research",
  },
  {
    number: "07",
    title: "Finding and Evaluating Research Sources",
    description:
      "Discover reliable legal databases, academic literature, official publications and methods for evaluating source quality.",
    href: "/legal-research-hub/finding-and-evaluating-research-sources",
  },
  {
    number: "08",
    title: "Legal Research Methodology",
    description:
      "Understand research approaches, methods, data collection, sampling and the process of selecting an appropriate methodology.",
    href: "/legal-research-hub/legal-research-methodology",
  },
  {
    number: "09",
    title: "Data Analysis and Interpretation",
    description:
      "Learn how to organise research material, analyse legal arguments and interpret qualitative and quantitative findings.",
    href: "/legal-research-hub/data-analysis-and-interpretation",
  },
  {
    number: "10",
    title: "Writing a Legal Research Proposal",
    description:
      "Learn how to prepare a structured research proposal covering the problem, questions, objectives, literature and methodology.",
    href: "/legal-research-hub/writing-a-legal-research-proposal",
  },
];

export default function LegalResearchHubPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-semibold tracking-tight">
            JurisGuide
          </Link>

          <nav className="hidden items-center gap-6 text-sm md:flex">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <Link href="/academic-writing" className="hover:underline">
              Academic Writing
            </Link>
            <Link
              href="/citation-and-referencing"
              className="hover:underline"
            >
              Citation &amp; Referencing
            </Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-12">
        <div className="mb-8 text-sm text-[#64727a]">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span className="mx-2">/</span>
          Legal Research Hub
        </div>

        <div className="max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
            Learning Area 03
          </p>

          <h1 className="font-serif text-5xl leading-tight md:text-6xl">
            Legal Research Hub
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#53636d]">
            Legal research is more than finding laws and reading judgments.
            It involves identifying problems, asking meaningful questions,
            selecting appropriate methods and examining legal issues through
            reliable evidence and critical analysis.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#learning-path"
              className="bg-[#172b3a] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#263f50]"
            >
              Start learning
            </a>

            <a
              href="#topics"
              className="border border-[#172b3a]/30 px-6 py-3 text-sm font-medium transition hover:bg-white/60"
            >
              Explore topics
            </a>
          </div>
        </div>
      </section>

      <section
        id="learning-path"
        className="border-y border-[#172b3a]/10 bg-[#ebe7dc]"
      >
        <div className="mx-auto max-w-7xl px-6 py-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#9b8050]">
            Your research journey
          </p>

          <h2 className="font-serif text-3xl md:text-4xl">
            From a research idea to a structured study.
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#53636d]">
            A sound research project requires more than an interesting topic.
            You need a clear problem, a suitable research approach, reliable
            materials and a method of analysing what you discover.
          </p>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <div className="border-t-2 border-[#b69a65] pt-5">
              <span className="text-sm text-[#9b8050]">STAGE 01</span>
              <h3 className="mt-3 font-serif text-2xl">Understand</h3>
              <p className="mt-3 leading-7 text-[#53636d]">
                Explore the foundations of legal research, identify research
                problems and develop focused research questions.
              </p>
            </div>

            <div className="border-t-2 border-[#b69a65] pt-5">
              <span className="text-sm text-[#9b8050]">STAGE 02</span>
              <h3 className="mt-3 font-serif text-2xl">Choose your approach</h3>
              <p className="mt-3 leading-7 text-[#53636d]">
                Examine doctrinal, empirical, socio-legal and comparative
                research, then understand how methodology shapes a study.
              </p>
            </div>

            <div className="border-t-2 border-[#b69a65] pt-5">
              <span className="text-sm text-[#9b8050]">STAGE 03</span>
              <h3 className="mt-3 font-serif text-2xl">Conduct and present</h3>
              <p className="mt-3 leading-7 text-[#53636d]">
                Find reliable sources, analyse research material and develop
                a structured legal research proposal.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="topics" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#9b8050]">
            Explore the subject
          </p>

          <h2 className="font-serif text-3xl md:text-4xl">
            What do you want to research?
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#53636d]">
            Follow the topics in sequence or explore the research skill you
            need. Each topic will build on the concepts introduced in the
            previous stages.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {topics.map((topic) => (
            <article
              key={topic.number}
              className="border border-[#172b3a]/15 bg-[#fbf9f4] p-7 transition hover:border-[#b69a65]/70"
            >
              <span className="font-serif text-3xl text-[#b69a65]">
                {topic.number}
              </span>

              <h3 className="mt-5 font-serif text-2xl">
                {topic.title}
              </h3>

              <p className="mt-3 leading-7 text-[#53636d]">
                {topic.description}
              </p>

              <Link
                href={topic.href}
                className="mt-6 inline-block border-b border-[#9b8050] pb-1 text-sm font-semibold transition hover:text-[#9b8050]"
              >
                Explore this topic →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#172b3a]/10 bg-[#ebe7dc]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#9b8050]">
              Two important approaches
            </p>

            <h2 className="font-serif text-3xl md:text-4xl">
              Different questions require different methods.
            </h2>

            <p className="mt-5 leading-8 text-[#53636d]">
              Legal research does not follow one universal method. The
              appropriate approach depends on the research problem, the
              questions being asked and the kind of evidence needed.
            </p>
          </div>

          <div className="space-y-6">
            <div className="border-l-2 border-[#b69a65] pl-5">
              <h3 className="font-serif text-2xl">Doctrinal research</h3>
              <p className="mt-3 leading-7 text-[#53636d]">
                Examines legal rules, principles and authorities through
                sources such as legislation, judicial decisions and legal
                commentary.
              </p>
            </div>

            <div className="border-l-2 border-[#b69a65] pl-5">
              <h3 className="font-serif text-2xl">
                Empirical and socio-legal research
              </h3>
              <p className="mt-3 leading-7 text-[#53636d]">
                Examines how law operates in practice, often using interviews,
                surveys, observations, documents or other forms of data.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#9b8050]">
            A guiding principle
          </p>

          <h2 className="font-serif text-3xl md:text-4xl">
            Good research begins with a good question.
          </h2>

          <p className="mt-5 leading-8 text-[#53636d]">
            A broad subject may be interesting, but it does not automatically
            make a workable research project. A focused research problem
            helps determine what you need to investigate, which materials
            matter and how your findings can contribute to a meaningful
            conclusion.
          </p>
        </div>
      </section>

      <section className="bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#c5aa76]">
            Where research leads
          </p>

          <h2 className="font-serif text-3xl md:text-4xl">
            Develop the ability to investigate, not just collect information.
          </h2>

          <p className="mt-5 max-w-3xl leading-8 text-[#d0d7d9]">
            The objective of legal research is not simply to gather authorities
            or repeat existing explanations. It is to examine a question
            systematically, evaluate competing perspectives and develop
            conclusions supported by appropriate evidence.
          </p>
        </div>
      </section>

      <footer className="border-t border-[#172b3a]/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-7 text-sm text-[#64727a]">
          <Link href="/" className="font-semibold text-[#172b3a]">
            JurisGuide
          </Link>

          <span>Legal Research Hub</span>

          <Link href="/" className="hover:underline">
            Back to homepage
          </Link>
        </div>
      </footer>
    </main>
  );
}
