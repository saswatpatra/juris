
import Link from "next/link";

export const metadata = {
  title: "Understanding Legal Research | JurisGuide",
  description:
    "Learn the meaning, purpose, characteristics and major approaches of legal research.",
};

const sections = [
  { id: "meaning", title: "What is legal research?" },
  { id: "importance", title: "Why legal research matters" },
  { id: "characteristics", title: "Characteristics of good research" },
  { id: "approaches", title: "Major approaches to legal research" },
  { id: "process", title: "The legal research process" },
  { id: "sources", title: "Sources used in legal research" },
  { id: "critical-thinking", title: "Research and critical thinking" },
  { id: "mistakes", title: "Common research mistakes" },
  { id: "knowledge-check", title: "Test your understanding" },
];

export default function UnderstandingLegalResearchPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#263746]">
      <header className="border-b border-[#e5dfd3] bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="font-serif text-2xl tracking-wide text-[#f6f3eb]"
          >
            JurisGuide
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-[#d9d5ca] md:flex">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <Link
              href="/academic-writing"
              className="transition hover:text-white"
            >
              Academic Writing
            </Link>
            <Link
              href="/citation-and-referencing"
              className="transition hover:text-white"
            >
              Citation &amp; Referencing
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 pb-20 pt-8">
        <div className="mb-10 text-sm text-[#7b817f]">
          <Link href="/" className="hover:text-[#a0844f]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link
            href="/legal-research-hub"
            className="hover:text-[#a0844f]"
          >
            Legal Research Hub
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#9b8050]">
            Understanding Legal Research
          </span>
        </div>

        <section className="mb-16 max-w-4xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#a0844f]">
            Topic 01 · Foundations
          </p>

          <h1 className="mb-6 font-serif text-4xl leading-tight text-[#172b3a] md:text-6xl">
            Understanding Legal Research
          </h1>

          <p className="max-w-3xl text-lg leading-8 text-[#64717a]">
            Legal research is the systematic process of investigating legal
            questions, examining relevant authorities and developing
            reasoned conclusions. It goes beyond finding information. It
            requires you to understand, evaluate and interpret what you find.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Foundations
            </span>
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Legal Research
            </span>
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Core Concepts
            </span>
          </div>
        </section>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
          <article className="min-w-0">
            <section className="mb-12 rounded-2xl border border-[#e5dfd3] bg-[#fbf9f4] p-6 md:p-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                Learning outcomes
              </p>

              <h2 className="mb-5 font-serif text-2xl text-[#172b3a]">
                What you will learn
              </h2>

              <ul className="space-y-3 text-sm leading-7 text-[#66737b]">
                <li>Understand the meaning and purpose of legal research.</li>
                <li>Recognise the characteristics of effective research.</li>
                <li>Distinguish major approaches to legal research.</li>
                <li>Understand the stages of a research project.</li>
                <li>Identify the sources used to investigate legal questions.</li>
                <li>Recognise the importance of evaluation and critical thinking.</li>
              </ul>
            </section>

            <section id="meaning" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                01 · The foundation
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                What is legal research?
              </h2>

              <div className="space-y-5 leading-8 text-[#52616a]">
                <p>
                  Legal research is a structured investigation of legal
                  questions, rules, institutions and their operation. It
                  involves locating relevant legal materials, examining
                  their meaning and authority, and using them to answer a
                  particular research question.
                </p>

                <p>
                  For example, a student investigating whether a particular
                  government action violates a constitutional right may
                  need to examine constitutional provisions, judicial
                  decisions, legislation and academic commentary.
                </p>

                <p>
                  The task is not complete once these materials have been
                  collected. The researcher must understand how they relate
                  to the question, whether they support or challenge a
                  particular argument and what conclusions can reasonably
                  be drawn.
                </p>
              </div>

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#f0ece2] p-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                  Remember
                </p>
                <p className="font-serif text-xl leading-8 text-[#172b3a]">
                  Legal research is not simply collecting legal information.
                  It is investigating a question through systematic inquiry
                  and reasoned analysis.
                </p>
              </div>
            </section>

            <section id="importance" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                02 · Purpose
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Why legal research matters
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Legal research supports the development, interpretation and
                application of law. It is important in academic study,
                legal practice, policy development and institutional
                decision-making.
              </p>

              <div className="space-y-5">
                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Understanding the law
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Research helps explain what the law provides, how legal
                    principles have developed and how different authorities
                    relate to one another.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Identifying legal problems
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    It helps reveal uncertainty, conflicting interpretations,
                    gaps in legal frameworks and difficulties in applying
                    existing rules.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Supporting legal arguments
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    A well-supported argument relies on relevant legal
                    authorities and credible evidence rather than unsupported
                    personal opinion.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Evaluating law and policy
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Research can examine whether laws and policies achieve
                    their intended objectives and whether reform may be
                    necessary.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Contributing to legal knowledge
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Research can develop new interpretations, examine
                    previously overlooked issues and contribute evidence
                    to academic and public discussions.
                  </p>
                </div>
              </div>
            </section>

            <section id="characteristics" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                03 · Research quality
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Characteristics of good legal research
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Effective research follows a clear process and maintains
                appropriate standards of accuracy, reasoning and
                transparency.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    title: "Systematic",
                    description:
                      "Follows an organised process instead of relying on random searches or disconnected information.",
                  },
                  {
                    title: "Focused",
                    description:
                      "Addresses a defined research problem rather than attempting to cover an unnecessarily broad subject.",
                  },
                  {
                    title: "Accurate",
                    description:
                      "Uses correct legal materials and verifies important facts, citations and source details.",
                  },
                  {
                    title: "Analytical",
                    description:
                      "Examines meaning, relationships, competing arguments and the implications of legal authorities.",
                  },
                  {
                    title: "Evidence-based",
                    description:
                      "Supports conclusions with appropriate legal sources, data or other relevant evidence.",
                  },
                  {
                    title: "Transparent",
                    description:
                      "Explains the research approach, acknowledges sources and recognises limitations.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="border border-[#e5dfd3] bg-[#fbf9f4] p-5"
                  >
                    <h3 className="font-serif text-xl text-[#172b3a]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[#66737b]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-6 leading-8 text-[#52616a]">
                Objectivity is also important. Researchers should not
                manipulate evidence to support a preferred conclusion.
                However, objectivity does not mean avoiding criticism or
                pretending that every legal position is equally convincing.
              </p>
            </section>

            <section id="approaches" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                04 · Research approaches
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Major approaches to legal research
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Legal research can take different forms depending on what
                the researcher wants to investigate. The following
                approaches are important starting points.
              </p>

              <div className="space-y-6">
                <div className="border-l-2 border-[#b69a65] pl-5">
                  <h3 className="font-serif text-2xl text-[#172b3a]">
                    Doctrinal legal research
                  </h3>
                  <p className="mt-3 leading-7 text-[#66737b]">
                    Examines legal rules, principles and authorities through
                    materials such as legislation, judicial decisions and
                    legal commentary.
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[#52616a]">
                    <strong>Example:</strong> Examining how Indian courts
                    have interpreted the right to equality under Article 14
                    of the Constitution.
                  </p>
                </div>

                <div className="border-l-2 border-[#b69a65] pl-5">
                  <h3 className="font-serif text-2xl text-[#172b3a]">
                    Empirical legal research
                  </h3>
                  <p className="mt-3 leading-7 text-[#66737b]">
                    Uses observed or collected data to investigate legal
                    institutions, processes, behaviour or the operation
                    of law in practice.
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[#52616a]">
                    <strong>Example:</strong> Studying case disposal patterns
                    across selected courts using court records and
                    systematically collected data.
                  </p>
                </div>

                <div className="border-l-2 border-[#b69a65] pl-5">
                  <h3 className="font-serif text-2xl text-[#172b3a]">
                    Socio-legal research
                  </h3>
                  <p className="mt-3 leading-7 text-[#66737b]">
                    Examines the relationship between law and society,
                    including how legal rules affect people and how social
                    conditions influence legal institutions.
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[#52616a]">
                    <strong>Example:</strong> Investigating whether people
                    in a particular community can practically access
                    legal aid services.
                  </p>
                </div>

                <div className="border-l-2 border-[#b69a65] pl-5">
                  <h3 className="font-serif text-2xl text-[#172b3a]">
                    Comparative legal research
                  </h3>
                  <p className="mt-3 leading-7 text-[#66737b]">
                    Studies similarities and differences between legal
                    systems, rules or institutions.
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[#52616a]">
                    <strong>Example:</strong> Comparing approaches to data
                    protection regulation in India and the European Union.
                  </p>
                </div>
              </div>

              <div className="mt-7 rounded-xl bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  An important distinction
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  These approaches are not always mutually exclusive.
                  A project may combine doctrinal analysis with empirical
                  evidence, for example. The research question should guide
                  the selection of an appropriate approach.
                </p>
              </div>
            </section>

            <section id="process" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                05 · The research journey
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                The legal research process
              </h2>

              <p className="mb-7 leading-8 text-[#52616a]">
                Research is rarely a perfectly linear activity. You may
                return to earlier stages when new information changes
                your understanding of the problem. However, most research
                projects involve several connected stages.
              </p>

              <div className="space-y-0">
                {[
                  {
                    number: "01",
                    title: "Choose a broad area",
                    description:
                      "Identify a subject that is relevant, manageable and worth investigating.",
                  },
                  {
                    number: "02",
                    title: "Identify the research problem",
                    description:
                      "Find a specific issue, uncertainty, gap or question within the broader subject.",
                  },
                  {
                    number: "03",
                    title: "Develop research questions",
                    description:
                      "Define what the research will investigate and what it aims to establish.",
                  },
                  {
                    number: "04",
                    title: "Review existing literature",
                    description:
                      "Examine relevant legal authorities and academic work to understand what is already known.",
                  },
                  {
                    number: "05",
                    title: "Select an approach and methodology",
                    description:
                      "Choose an appropriate way to investigate the question and explain why it is suitable.",
                  },
                  {
                    number: "06",
                    title: "Collect and analyse material",
                    description:
                      "Gather relevant legal sources or data, evaluate them and identify significant findings.",
                  },
                  {
                    number: "07",
                    title: "Develop conclusions",
                    description:
                      "Answer the research questions using the evidence and analysis produced by the study.",
                  },
                ].map((step, index) => (
                  <div
                    key={step.number}
                    className="relative flex gap-5 pb-8"
                  >
                    <div className="flex flex-col items-center">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#172b3a] font-serif text-sm text-[#f6f3eb]">
                        {step.number}
                      </span>
                      {index !== 6 && (
                        <span className="mt-2 h-full w-px bg-[#d8cbb1]" />
                      )}
                    </div>

                    <div className="pt-1">
                      <h3 className="font-serif text-xl text-[#172b3a]">
                        {step.title}
                      </h3>
                      <p className="mt-2 leading-7 text-[#66737b]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="sources" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                06 · Research materials
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Sources used in legal research
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Selecting the right sources is essential. Different
                research questions require different kinds of material,
                and not every source carries the same authority or
                reliability.
              </p>

              <div className="space-y-5">
                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Primary legal sources
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Include constitutions, statutes, regulations,
                    judicial decisions and other materials that provide
                    direct evidence of legal rules or official legal action.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Secondary legal sources
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Include textbooks, journal articles, commentaries,
                    research reports and other works that explain,
                    interpret or analyse legal issues.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Empirical materials
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Depending on the project, these may include surveys,
                    interview responses, observations, administrative
                    records and datasets.
                  </p>
                </div>
              </div>

              <p className="mt-6 leading-8 text-[#52616a]">
                A source should be assessed for its authority, relevance,
                accuracy, date, methodology and relationship to the
                research question. Finding a source online does not
                automatically make it reliable.
              </p>

              <div className="mt-6 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                  Useful starting points for Indian legal research
                </p>

                <ul className="space-y-3 text-sm leading-6">
                  <li>
                    <a
                      href="https://www.indiacode.nic.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#947746] underline underline-offset-4"
                    >
                      India Code
                    </a>
                    <span className="text-[#66737b]">
                      {" "}for central legislation and legal materials.
                    </span>
                  </li>
                  <li>
                    <a
                      href="https://www.sci.gov.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#947746] underline underline-offset-4"
                    >
                      Supreme Court of India
                    </a>
                    <span className="text-[#66737b]">
                      {" "}for information and resources relating to the Court.
                    </span>
                  </li>
                  <li>
                    <a
                      href="https://egazette.gov.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#947746] underline underline-offset-4"
                    >
                      e-Gazette of India
                    </a>
                    <span className="text-[#66737b]">
                      {" "}for official Gazette publications.
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            <section id="critical-thinking" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                07 · Beyond information gathering
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Research and critical thinking
              </h2>

              <div className="space-y-5 leading-8 text-[#52616a]">
                <p>
                  A researcher must do more than identify what a source
                  says. They must consider whether the source is
                  authoritative, whether its reasoning is convincing
                  and how it relates to other materials.
                </p>

                <p>
                  Consider a hypothetical research question about the
                  effectiveness of a legal protection. Finding a statute
                  that creates the protection is only one part of the
                  investigation.
                </p>

                <p>
                  You may also need to examine how courts have interpreted
                  it, whether institutions have implemented it effectively,
                  what academic researchers have argued and whether
                  available evidence supports those arguments.
                </p>
              </div>

              <div className="mt-7 overflow-hidden rounded-xl border border-[#e5dfd3]">
                <div className="grid bg-[#172b3a] text-sm font-semibold text-[#f6f3eb] sm:grid-cols-2">
                  <div className="p-4">Descriptive research activity</div>
                  <div className="p-4">Analytical research activity</div>
                </div>

                <div className="grid sm:grid-cols-2">
                  <div className="border-b border-[#e5dfd3] p-5 sm:border-b-0 sm:border-r">
                    <p className="leading-7 text-[#66737b]">
                      Identifying what a statute provides and summarising
                      its provisions.
                    </p>
                  </div>
                  <div className="bg-[#fbf9f4] p-5">
                    <p className="leading-7 text-[#52616a]">
                      Examining how the statute has been interpreted,
                      identifying implementation problems and evaluating
                      its effectiveness against appropriate evidence.
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-6 leading-8 text-[#52616a]">
                Both description and analysis have a place in research.
                Description establishes the relevant material; analysis
                explains its meaning, significance and implications.
              </p>
            </section>

            <section id="mistakes" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                08 · What to avoid
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Common research mistakes
              </h2>

              <div className="space-y-5">
                {[
                  {
                    title: "Choosing an excessively broad topic",
                    description:
                      "A topic that covers too many issues becomes difficult to investigate in sufficient depth. Narrow it to a manageable research problem.",
                  },
                  {
                    title: "Collecting sources without a clear question",
                    description:
                      "Gathering large amounts of information without knowing what you are investigating wastes time and weakens the research direction.",
                  },
                  {
                    title: "Relying on one type of source",
                    description:
                      "Depending entirely on textbooks, blogs or a small number of cases may leave important perspectives and authorities unexplored.",
                  },
                  {
                    title: "Treating every source as equally authoritative",
                    description:
                      "A commentary, an official statute and a judicial decision serve different purposes and do not carry the same legal authority.",
                  },
                  {
                    title: "Confusing summary with analysis",
                    description:
                      "Repeating what sources say is not enough. Explain their relevance and assess how they answer your research question.",
                  },
                  {
                    title: "Ignoring limitations",
                    description:
                      "Acknowledge gaps in available data, methodological constraints and the limits of what your evidence can establish.",
                  },
                ].map((mistake) => (
                  <div key={mistake.title}>
                    <h3 className="font-semibold text-[#172b3a]">
                      {mistake.title}
                    </h3>
                    <p className="mt-2 leading-7 text-[#66737b]">
                      {mistake.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="knowledge-check" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                09 · Check your understanding
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Test your understanding
              </h2>

              <p className="mb-7 leading-7 text-[#66737b]">
                Attempt each question before revealing the explanation.
              </p>

              <div className="space-y-5">
                <details className="group rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <summary className="cursor-pointer font-semibold leading-7 text-[#172b3a]">
                    1. What is the primary purpose of legal research?
                  </summary>
                  <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                    <p className="font-semibold text-[#947746]">
                      Answer: To investigate legal questions systematically.
                    </p>
                    <p className="mt-2">
                      Legal research involves locating, examining and
                      evaluating relevant legal materials or evidence to
                      develop reasoned conclusions.
                    </p>
                  </div>
                </details>

                <details className="group rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <summary className="cursor-pointer font-semibold leading-7 text-[#172b3a]">
                    2. Which approach primarily examines legislation,
                    judicial decisions and legal principles?
                  </summary>
                  <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                    <p className="font-semibold text-[#947746]">
                      Answer: Doctrinal legal research.
                    </p>
                    <p className="mt-2">
                      Doctrinal research examines legal rules and principles
                      through legal authorities and related commentary.
                    </p>
                  </div>
                </details>

                <details className="group rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <summary className="cursor-pointer font-semibold leading-7 text-[#172b3a]">
                    3. Does finding a large number of sources automatically
                    make research effective?
                  </summary>
                  <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                    <p className="font-semibold text-[#947746]">
                      Answer: No.
                    </p>
                    <p className="mt-2">
                      Sources must be relevant, reliable and evaluated in
                      relation to the research question. Quantity alone
                      does not establish research quality.
                    </p>
                  </div>
                </details>

                <details className="group rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <summary className="cursor-pointer font-semibold leading-7 text-[#172b3a]">
                    4. Can a legal research project combine doctrinal and
                    empirical approaches?
                  </summary>
                  <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                    <p className="font-semibold text-[#947746]">
                      Answer: Yes.
                    </p>
                    <p className="mt-2">
                      A researcher may examine legal rules alongside
                      collected data about how those rules operate in
                      practice. The combination should be justified by
                      the research questions and methodology.
                    </p>
                  </div>
                </details>

                <details className="group rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <summary className="cursor-pointer font-semibold leading-7 text-[#172b3a]">
                    5. What is the difference between description and
                    analysis in legal research?
                  </summary>
                  <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                    <p className="font-semibold text-[#947746]">
                      Answer: Description explains what the material says;
                      analysis examines its meaning and significance.
                    </p>
                    <p className="mt-2">
                      Strong research generally needs both. Description
                      establishes the relevant information, while analysis
                      evaluates and interprets it.
                    </p>
                  </div>
                </details>
              </div>
            </section>

            <section className="mt-14 border-y border-[#e5dfd3] py-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                Topic completed
              </p>

              <h2 className="font-serif text-2xl text-[#172b3a]">
                From understanding research to identifying a problem
              </h2>

              <p className="mt-3 leading-7 text-[#66737b]">
                Now that you understand the foundations of legal research,
                the next step is learning how to identify a specific,
                meaningful and manageable research problem.
              </p>

              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/legal-research-hub"
                  className="inline-flex items-center rounded-full border border-[#cfc5b3] px-5 py-3 text-sm text-[#53616a] transition hover:border-[#a0844f] hover:text-[#947746]"
                >
                  ← Research Hub
                </Link>

                <Link
                  href="/legal-research-hub/identifying-a-research-problem"
                  className="inline-flex items-center rounded-full bg-[#172b3a] px-5 py-3 text-sm text-white transition hover:bg-[#263e50]"
                >
                  Next topic →
                </Link>
              </div>
            </section>

            <p className="mt-8 text-xs leading-6 text-[#92938c]">
              Editorial note: This is an introductory educational resource.
              Research classifications and methodological terminology may
              vary across academic disciplines. Examples are illustrative
              and should be checked against relevant legal and academic
              sources. Formal academic and editorial review is required
              before publication.
            </p>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-8 rounded-2xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#a0844f]">
                On this page
              </p>

              <nav className="space-y-4 text-sm text-[#66737b]">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block transition hover:text-[#a0844f]"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
