
import Link from "next/link";

export const metadata = {
  title: "Citation and Referencing | JurisGuide",
  description:
    "Learn legal citation methods, referencing systems, footnotes and academic integrity.",
};

const topics = [
  {
    number: "01",
    title: "Understanding citations and referencing",
    description:
      "Understand why legal authorities must be acknowledged and how citations support academic arguments.",
    href: "/citation-and-referencing/understanding-citations",
  },
  {
    number: "02",
    title: "Understanding legal sources",
    description:
      "Learn how to identify and cite legislation, judicial decisions, books, journal articles and online sources.",
    href: "/citation-and-referencing/legal-sources",
  },
  {
    number: "03",
    title: "Indian legal citation practices",
    description:
      "Explore citation conventions used in Indian legal writing and academic publications.",
    href: "/citation-and-referencing/indian-citation-practices",
  },
  {
    number: "04",
    title: "OSCOLA referencing",
    description:
      "Learn the Oxford University Standard for the Citation of Legal Authorities, including its footnote and bibliography rules.",
    href: "/citation-and-referencing/oscola",
  },
  {
    number: "05",
    title: "Bluebook citation",
    description:
      "Understand the Bluebook system and its approach to citing cases, legislation and other legal materials.",
    href: "/citation-and-referencing/bluebook",
  },
  {
    number: "06",
    title: "Footnotes and pinpoint references",
    description:
      "Use footnotes effectively and direct readers to the exact pages, paragraphs or provisions supporting your arguments.",
    href: "/citation-and-referencing/footnotes-and-pinpoint-references",
  },
  {
    number: "07",
    title: "Bibliographies and reference lists",
    description:
      "Organise and present the sources used in your academic legal work.",
    href: "/citation-and-referencing/bibliographies-and-reference-lists",
  },
  {
    number: "08",
    title: "Academic integrity and plagiarism",
    description:
      "Learn responsible attribution, accurate paraphrasing and how to avoid plagiarism.",
    href: "/citation-and-referencing/academic-integrity-and-plagiarism",
  },
  {
    number: "09",
    title: "Practical citation exercises",
    description:
      "Apply citation rules to legal materials and practise identifying and correcting referencing errors.",
    href: "/citation-and-referencing/practical-citation-exercises",
  },
];

export default function CitationAndReferencingPage() {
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
            <a href="#learning-path" className="hover:underline">
              Learning path
            </a>
            <a href="#topics" className="hover:underline">
              Topics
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
          Citation and Referencing
        </div>

        <div className="max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
            Learning area 02
          </p>

          <h1 className="font-serif text-5xl leading-tight md:text-6xl">
            Citation and Referencing
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#53636d]">
            Learn how to acknowledge legal authorities, cite academic
            materials and reference sources accurately. Develop the skills
            to use citation systems confidently and maintain academic
            integrity in your legal writing.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#learning-path"
              className="bg-[#172b3a] px-6 py-3 text-sm font-medium text-white hover:bg-[#263f50]"
            >
              Start learning
            </a>
            <a
              href="#topics"
              className="border border-[#172b3a]/30 px-6 py-3 text-sm font-medium hover:bg-white/60"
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
            Your learning journey
          </p>

          <h2 className="font-serif text-3xl md:text-4xl">
            Understand the rules. Apply them accurately.
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-[#53636d]">
            Citation is not simply a formatting exercise. It allows readers
            to trace legal authorities, verify supporting material and
            distinguish your own analysis from the work of others.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="border-t-2 border-[#b69a65] pt-5">
              <span className="text-sm text-[#9b8050]">STAGE 01</span>
              <h3 className="mt-3 font-serif text-2xl">Understand</h3>
              <p className="mt-3 leading-7 text-[#53636d]">
                Learn the purpose of citations, different legal sources
                and the principles of academic attribution.
              </p>
            </div>

            <div className="border-t-2 border-[#b69a65] pt-5">
              <span className="text-sm text-[#9b8050]">STAGE 02</span>
              <h3 className="mt-3 font-serif text-2xl">Learn the systems</h3>
              <p className="mt-3 leading-7 text-[#53636d]">
                Explore Indian citation practices, OSCOLA, Bluebook
                and the structure of legal references.
              </p>
            </div>

            <div className="border-t-2 border-[#b69a65] pt-5">
              <span className="text-sm text-[#9b8050]">STAGE 03</span>
              <h3 className="mt-3 font-serif text-2xl">Apply</h3>
              <p className="mt-3 leading-7 text-[#53636d]">
                Practise citations, prepare bibliographies and
                identify common referencing mistakes.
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
            What do you want to learn?
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-[#53636d]">
            Build your understanding step by step, from the basic
            principles of citation to the practical application of
            recognised legal referencing systems.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {topics.map((topic) => (
            <article
              key={topic.number}
              className="border border-[#172b3a]/15 bg-[#fbf9f4] p-7"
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
                className="mt-6 inline-block border-b border-[#9b8050] pb-1 text-sm font-semibold hover:text-[#9b8050]"
              >
                Explore this topic →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#c5aa76]">
            An important principle
          </p>

          <h2 className="font-serif text-3xl md:text-4xl">
            Every authority should be traceable.
          </h2>

          <p className="mt-5 max-w-3xl leading-8 text-[#d0d7d9]">
            A citation should help readers locate and verify the source
            behind a legal proposition. The correct citation method may
            depend on the institution, publication, jurisdiction or
            referencing system being followed. Always check the
            applicable requirements rather than assuming that one
            format works everywhere.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#9b8050]">
            A note before you begin
          </p>

          <h2 className="font-serif text-3xl">
            Accuracy matters more than appearance.
          </h2>

          <p className="mt-5 leading-8 text-[#53636d]">
            A reference may look correctly formatted and still be
            inaccurate. Learning citation means understanding what
            information a source requires, checking the original
            material and ensuring that every reference points to
            the authority you actually relied upon.
          </p>
        </div>
      </section>

      <footer className="border-t border-[#172b3a]/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-7 text-sm text-[#64727a]">
          <Link href="/" className="font-semibold text-[#172b3a]">
            JurisGuide
          </Link>

          <span>Citation and Referencing</span>

          <Link href="/" className="hover:underline">
            Back to homepage
          </Link>
        </div>
      </footer>
    </main>
  );
}
