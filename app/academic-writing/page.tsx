
import Link from "next/link";

export const metadata = {
  title: "Academic Legal Writing | JurisGuide",
  description:
    "Learn how to plan, research, structure and write academic legal work.",
};

const writingFormats = [
  {
    number: "01",
    title: "Legal Essays",
    description:
      "Understand essay questions, develop a position, construct arguments and write coherent legal analysis.",
    level: "Beginner",
    topics: ["Understanding essay questions", "Planning an essay", "Building arguments"],
    href: "#legal-essays",
  },
  {
    number: "02",
    title: "Research Papers",
    description:
      "Learn how to identify a research problem, develop research questions and produce structured academic research.",
    level: "Intermediate",
    topics: ["Choosing a research topic", "Research questions", "Methodology and structure"],
    href: "#research-papers",
  },
  {
    number: "03",
    title: "Case Comments",
    description:
      "Examine judicial decisions, understand their reasoning and critically evaluate their legal significance.",
    level: "Intermediate",
    topics: ["Understanding judgments", "Ratio and obiter", "Critical case analysis"],
    href: "#case-comments",
  },
  {
    number: "04",
    title: "Literature Reviews",
    description:
      "Review existing academic discussions, identify different perspectives and recognise gaps in research.",
    level: "Advanced",
    topics: ["Finding academic literature", "Comparing viewpoints", "Identifying research gaps"],
    href: "#literature-reviews",
  },
];

const foundations = [
  {
    title: "Understanding legal writing",
    description:
      "Learn what distinguishes legal academic writing from general academic and descriptive writing.",
    href: "/academic-writing/understanding-legal-writing",
    level: "Beginner",
  },
  {
    title: "Structuring your work",
    description:
      "Organise introductions, arguments, sections and conclusions into a logical sequence.",
    href: "/academic-writing/structuring-your-work",
    level: "Beginner",
  },
  {
    title: "Legal reasoning and analysis",
    description:
      "Move beyond describing the law to interpreting, applying and evaluating legal principles.",
    href: "/academic-writing/legal-reasoning-and-analysis",
    level: "Beginner to Intermediate",
  },
  {
    title: "Research and source integration",
    description:
      "Find relevant legal authorities and academic materials, evaluate their reliability and incorporate them responsibly.",
    href: "/academic-writing/research-and-source-integration",
    level: "Beginner to Intermediate",
  },
  {
    title: "Editing and proofreading",
    description:
      "Improve clarity, consistency, academic tone and the overall quality of your writing.",
    href: "/academic-writing/editing-and-proofreading",
    level: "Beginner to Intermediate",
  },
];

export default function AcademicWritingPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-semibold tracking-tight">
            JurisGuide
          </Link>

          <nav className="flex items-center gap-6 text-sm">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <a href="#formats" className="hover:underline">
              Writing formats
            </a>
            <a href="#foundations" className="hover:underline">
              Core skills
            </a>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-12">
        <div className="mb-8 text-sm text-[#64727a]">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span className="mx-2">/</span>
          Academic Legal Writing
        </div>

        <div className="max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
            Learning area 01
          </p>

          <h1 className="font-serif text-5xl leading-tight md:text-6xl">
            Academic Legal Writing
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#53636d]">
            Learn how to think, research and communicate legal ideas through
            structured academic writing. From your first legal essay to
            independent research, build the skills to produce clear,
            reasoned and well-supported work.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#learning-path"
              className="bg-[#172b3a] px-6 py-3 text-sm font-medium text-white hover:bg-[#263f50]"
            >
              Start learning
            </a>
            <a
              href="#formats"
              className="border border-[#172b3a]/30 px-6 py-3 text-sm font-medium hover:bg-white/60"
            >
              Explore writing formats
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
            Your learning journey
          </p>
          <h2 className="font-serif text-3xl md:text-4xl">
            Build the foundations first.
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-[#53636d]">
            Academic legal writing is not just about following a format. It
            requires understanding the law, developing an argument and
            supporting your conclusions with reliable sources.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="border-t-2 border-[#b69a65] pt-5">
              <span className="text-sm text-[#9b8050]">STAGE 01</span>
              <h3 className="mt-3 font-serif text-2xl">Understand</h3>
              <p className="mt-3 leading-7 text-[#53636d]">
                Learn the principles, purpose and expectations of academic
                legal writing.
              </p>
            </div>

            <div className="border-t-2 border-[#b69a65] pt-5">
              <span className="text-sm text-[#9b8050]">STAGE 02</span>
              <h3 className="mt-3 font-serif text-2xl">Develop</h3>
              <p className="mt-3 leading-7 text-[#53636d]">
                Practise research, legal reasoning, argument development and
                academic structure.
              </p>
            </div>

            <div className="border-t-2 border-[#b69a65] pt-5">
              <span className="text-sm text-[#9b8050]">STAGE 03</span>
              <h3 className="mt-3 font-serif text-2xl">Apply</h3>
              <p className="mt-3 leading-7 text-[#53636d]">
                Use what you have learned to prepare complete academic legal
                documents.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="formats" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#9b8050]">
            Explore the formats
          </p>
          <h2 className="font-serif text-3xl md:text-4xl">
            What do you want to write?
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-[#53636d]">
            Different forms of academic legal writing have different purposes,
            structures and expectations. Start by understanding the format you
            need.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {writingFormats.map((format) => (
            <article
              key={format.number}
              className="border border-[#172b3a]/15 bg-[#fbf9f4] p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-3xl text-[#b69a65]">
                  {format.number}
                </span>
                <span className="text-xs uppercase tracking-wider text-[#64727a]">
                  {format.level}
                </span>
              </div>

              <h3 className="mt-5 font-serif text-2xl">{format.title}</h3>
              <p className="mt-3 leading-7 text-[#53636d]">
                {format.description}
              </p>

              <ul className="mt-5 space-y-2 text-sm text-[#53636d]">
                {format.topics.map((topic) => (
                  <li key={topic}>• {topic}</li>
                ))}
              </ul>

              <a
                href={format.href}
                className="mt-6 inline-block border-b border-[#9b8050] pb-1 text-sm font-semibold hover:text-[#9b8050]"
              >
                Explore this format →
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="foundations" className="bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#c5aa76]">
            Essential knowledge
          </p>
          <h2 className="font-serif text-3xl md:text-4xl">
            The skills behind good legal writing.
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-[#d0d7d9]">
            Before producing strong academic work, develop the skills that
            support it. These five modules form the foundation for essays,
            research papers and other academic formats.
          </p>

          <div className="mt-10 divide-y divide-white/15 border-y border-white/15">
            {foundations.map((item, index) => (
              <div
                key={item.title}
                className="grid gap-3 py-6 md:grid-cols-[60px_1fr_1.2fr]"
              >
                <span className="text-sm text-[#c5aa76]">
                  0{index + 1}
                </span>

                <div>
                  <h3 className="font-serif text-xl">
                    <Link
                      href={item.href}
                      className="transition hover:text-[#c5aa76]"
                    >
                      {item.title} →
                    </Link>
                  </h3>
                  <p className="mt-2 text-xs uppercase tracking-wider text-[#c5aa76]">
                    {item.level}
                  </p>
                </div>

                <p className="leading-7 text-[#d0d7d9]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#d0d7d9]">
              Five foundational modules. One complete learning pathway.
            </p>
            <Link
              href="/academic-writing/understanding-legal-writing"
              className="border-b border-[#c5aa76] pb-1 text-sm font-semibold text-[#f6f3eb] transition hover:text-[#c5aa76]"
            >
              Begin with Module 01 →
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#9b8050]">
            A note before you begin
          </p>
          <h2 className="font-serif text-3xl">
            Good legal writing is more than good language.
          </h2>
          <p className="mt-5 leading-8 text-[#53636d]">
            A well-written legal paper does not simply describe statutes,
            judgments or academic opinions. It examines them, connects them
            to a question and develops a reasoned position. That is the
            central skill this learning area aims to develop.
          </p>
        </div>
      </section>

      <footer className="border-t border-[#172b3a]/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-7 text-sm text-[#64727a]">
          <Link href="/" className="font-semibold text-[#172b3a]">
            JurisGuide
          </Link>
          <span>Academic Legal Writing</span>
          <Link href="/" className="hover:underline">
            Back to homepage
          </Link>
        </div>
      </footer>
    </main>
  );
}
