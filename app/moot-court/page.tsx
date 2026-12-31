import Link from "next/link";

export const metadata = {
  title: "Moot Court | JurisGuide",
  description:
    "Learn moot court preparation, legal research, memorial writing, oral advocacy, courtroom procedure and effective argument presentation.",
};

const foundations = [
  {
    number: "01",
    title: "Introduction to Moot Court",
    description:
      "Understand the purpose, structure and educational value of moot court competitions, including the roles of participants and judges.",
    href: "/moot-court/introduction-to-moot-court",
  },
  {
    number: "02",
    title: "Understanding Moot Problems and Facts",
    description:
      "Learn how to read a moot proposition, identify relevant facts, understand procedural history and distinguish material facts from background information.",
    href: "/moot-court/understanding-moot-problems-and-facts",
  },
  {
    number: "03",
    title: "Identifying Issues and Framing Arguments",
    description:
      "Develop legal issues from a factual problem, frame precise questions and organise arguments for both sides of a dispute.",
    href: "/moot-court/identifying-issues-and-framing-arguments",
  },
  {
    number: "04",
    title: "Legal Research for Moot Court",
    description:
      "Find and evaluate legislation, judicial decisions, constitutional provisions and other legal authorities to support your submissions.",
    href: "/moot-court/legal-research-for-moot-court",
  },
  {
    number: "05",
    title: "Preparing Moot Court Memorials",
    description:
      "Understand the purpose, structure and preparation of written memorials, from the cover page and index to arguments and prayer.",
    href: "/moot-court/preparing-moot-court-memorials",
  },
  {
    number: "06",
    title: "Structuring Written Submissions",
    description:
      "Present legal arguments in a logical sequence, connect authorities with propositions and develop clear, persuasive written submissions.",
    href: "/moot-court/structuring-written-submissions",
  },
];

const advocacy = [
  {
    number: "07",
    title: "Oral Advocacy and Courtroom Etiquette",
    description:
      "Develop courtroom communication, submission structure, professional conduct and the practical skills required to present arguments confidently.",
    href: "/moot-court/oral-advocacy-and-courtroom-etiquette",
  },
  {
    number: "08",
    title: "Answering Questions from the Bench",
    description:
      "Learn to understand judicial questions, respond directly, handle difficult questions and support answers with legal reasoning.",
    href: "/moot-court/answering-questions-from-the-bench",
  },
  {
    number: "09",
    title: "Rebuttals and Sur-rebuttals",
    description:
      "Understand how to respond to opposing submissions, identify weaknesses in arguments and address new points effectively.",
    href: "/moot-court/rebuttals-and-sur-rebuttals",
  },
  {
    number: "10",
    title: "Moot Court Procedure and Team Preparation",
    description:
      "Understand competition procedures, speaker allocation, time management, coordination between team members and preparation before a round.",
    href: "/moot-court/moot-court-procedure-and-team-preparation",
  },
  {
    number: "11",
    title: "Practice Moot Court Exercises",
    description:
      "Apply research, memorial writing and oral advocacy skills through practical problems, argument exercises and simulated courtroom situations.",
    href: "/moot-court/practice-moot-court-exercises",
  },
  {
    number: "12",
    title: "Moot Court Ethics and Professional Conduct",
    description:
      "Understand professional responsibility, accurate representation of authorities, respectful advocacy and ethical conduct during competitions.",
    href: "/moot-court/moot-court-ethics-and-professional-conduct",
  },
];

const principles = [
  {
    number: "01",
    title: "Research before argument",
    description:
      "Build submissions on verified legal authorities, not assumptions or unsupported statements.",
  },
  {
    number: "02",
    title: "Structure before presentation",
    description:
      "Organise facts, issues, arguments and authorities before preparing oral submissions.",
  },
  {
    number: "03",
    title: "Respond, don't recite",
    description:
      "Listen carefully to questions from the bench and respond to the actual legal concern.",
  },
  {
    number: "04",
    title: "Advocate with integrity",
    description:
      "Represent legal authorities accurately, acknowledge weaknesses and maintain professional respect.",
  },
];

export default function MootCourtPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <div className="border-b border-[#172b3a]/10">
        <div className="mx-auto max-w-7xl px-6 py-5 md:px-10">
          <Link
            href="/"
            className="text-sm text-[#172b3a]/65 transition hover:text-[#b69a65]"
          >
            JurisGuide
          </Link>
          <span className="mx-3 text-[#b69a65]">/</span>
          <span className="text-sm text-[#172b3a]">Moot Court</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#172b3a] text-[#f6f3eb]">
        <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border border-[#b69a65]/20" />
        <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border border-[#b69a65]/20" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="max-w-3xl">
            <p className="mb-7 text-xs font-semibold uppercase tracking-[0.28em] text-[#c9ad78]">
              Section 05 · Practical Legal Skills
            </p>

            <h1 className="font-serif text-5xl leading-[1.12] tracking-tight md:text-7xl">
              Moot Court
              <span className="block text-[#c9ad78]">
                Research. Argue. Persuade.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-[#f6f3eb]/75 md:text-lg">
              Learn how to approach moot problems, research legal issues,
              prepare persuasive memorials and present structured arguments
              before a simulated court. Develop the practical skills behind
              effective legal advocacy.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#learning-path"
                className="inline-flex items-center bg-[#b69a65] px-7 py-3.5 text-sm font-semibold text-[#172b3a] transition hover:bg-[#d0b783]"
              >
                Explore the learning path
                <span className="ml-3">→</span>
              </a>

              <span className="text-sm text-[#f6f3eb]/55">
                A practical guide to mooting
              </span>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-8 border-t border-[#f6f3eb]/15 pt-8 md:grid-cols-4">
            {[
              ["01", "Understand the problem"],
              ["02", "Research the law"],
              ["03", "Prepare submissions"],
              ["04", "Present arguments"],
            ].map(([number, label]) => (
              <div key={number}>
                <p className="font-serif text-3xl text-[#c9ad78]">
                  {number}
                </p>
                <p className="mt-2 text-sm text-[#f6f3eb]/70">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#a48750]">
              The purpose
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Learning law through the practice of advocacy.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-[#172b3a]/75">
            <p>
              Moot court is a simulated legal proceeding in which participants
              analyse a legal dispute, research applicable law and present
              arguments before a panel acting as a court or tribunal.
            </p>
            <p>
              It brings together several areas of legal education. Participants
              must understand the facts, identify legal issues, locate relevant
              authorities, prepare written submissions and respond to questions
              during oral arguments.
            </p>
            <p>
              The objective is not simply to memorise arguments. It is to
              develop the ability to reason carefully, communicate clearly and
              defend a legal position while engaging critically with the
              opposing side.
            </p>
          </div>
        </div>
      </section>

      <section
        id="learning-path"
        className="border-y border-[#172b3a]/10 bg-[#fbf9f4] py-20 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#a48750]">
              The learning path
            </p>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl">
              Build your mooting skills step by step.
            </h2>
            <p className="mt-5 leading-7 text-[#172b3a]/65">
              Start with the fundamentals of a moot court competition, develop
              your written submissions and progress towards effective oral
              advocacy and practical courtroom exercises.
            </p>
          </div>

          <div className="mb-8 flex items-center gap-4">
            <span className="flex h-10 w-10 items-center justify-center bg-[#172b3a] font-serif text-lg text-[#c9ad78]">
              I
            </span>
            <div>
              <h3 className="font-serif text-2xl">Research and Preparation</h3>
              <p className="mt-1 text-sm text-[#172b3a]/55">
                Understand the problem and build your legal submissions.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {foundations.map((topic) => (
              <Link
                key={topic.number}
                href={topic.href}
                className="group flex min-h-[245px] flex-col border border-[#172b3a]/10 bg-[#f6f3eb] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#b69a65]/70 hover:shadow-lg hover:shadow-[#172b3a]/5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl text-[#b69a65]">
                    {topic.number}
                  </span>
                  <span className="text-xl text-[#172b3a]/35 transition group-hover:translate-x-1 group-hover:text-[#b69a65]">
                    →
                  </span>
                </div>

                <h4 className="mt-7 font-serif text-xl leading-snug">
                  {topic.title}
                </h4>

                <p className="mt-3 text-sm leading-6 text-[#172b3a]/65">
                  {topic.description}
                </p>
              </Link>
            ))}
          </div>

          <div className="mb-8 mt-20 flex items-center gap-4">
            <span className="flex h-10 w-10 items-center justify-center bg-[#172b3a] font-serif text-lg text-[#c9ad78]">
              II
            </span>
            <div>
              <h3 className="font-serif text-2xl">Advocacy and Practice</h3>
              <p className="mt-1 text-sm text-[#172b3a]/55">
                Present arguments, engage with the bench and apply your skills.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {advocacy.map((topic) => (
              <Link
                key={topic.number}
                href={topic.href}
                className="group flex min-h-[245px] flex-col border border-[#172b3a]/10 bg-[#f6f3eb] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#b69a65]/70 hover:shadow-lg hover:shadow-[#172b3a]/5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl text-[#b69a65]">
                    {topic.number}
                  </span>
                  <span className="text-xl text-[#172b3a]/35 transition group-hover:translate-x-1 group-hover:text-[#b69a65]">
                    →
                  </span>
                </div>

                <h4 className="mt-7 font-serif text-xl leading-snug">
                  {topic.title}
                </h4>

                <p className="mt-3 text-sm leading-6 text-[#172b3a]/65">
                  {topic.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <div className="grid gap-14 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#a48750]">
              Principles of advocacy
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Good advocacy is built on more than confidence.
            </h2>
            <p className="mt-6 leading-7 text-[#172b3a]/65">
              Persuasive advocacy requires preparation, legal accuracy,
              structured reasoning and the ability to engage with questions
              critically.
            </p>
          </div>

          <div className="divide-y divide-[#172b3a]/10">
            {principles.map((principle) => (
              <div
                key={principle.number}
                className="grid gap-3 py-7 sm:grid-cols-[60px_1fr]"
              >
                <span className="font-serif text-xl text-[#b69a65]">
                  {principle.number}
                </span>
                <div>
                  <h3 className="font-serif text-xl">{principle.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#172b3a]/65">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#eae5d9]">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#a48750]">
              An important distinction
            </p>
            <h2 className="mt-5 font-serif text-3xl md:text-4xl">
              Practice with accuracy and professional responsibility.
            </h2>
            <p className="mt-5 leading-8 text-[#172b3a]/70">
              Moot court exercises are educational simulations. Competition
              rules, memorial formats, time limits, courtroom conventions and
              procedural requirements can differ between institutions,
              competitions and jurisdictions. Always follow the applicable
              competition rules and verify legal authorities before relying on
              them in a submission.
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <p className="font-serif text-2xl">JurisGuide</p>
            <p className="mt-2 text-sm text-[#f6f3eb]/55">
              Building legal knowledge through structured learning.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center text-sm text-[#c9ad78] transition hover:text-[#f6f3eb]"
          >
            ← Return to home
          </Link>
        </div>
      </footer>
    </main>
  );
}
