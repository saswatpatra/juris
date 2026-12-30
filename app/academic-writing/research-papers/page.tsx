import Link from "next/link";

export const metadata = {
  title: "Legal Research Papers | JurisGuide",
  description:
    "Learn how to choose a legal research topic, develop research questions, select a methodology and structure an academic legal research paper.",
};

const sections = [
  { id: "understanding", title: "Understanding research papers" },
  { id: "topic", title: "Choosing a research topic" },
  { id: "problem", title: "Identifying a research problem" },
  { id: "questions", title: "Developing research questions" },
  { id: "objectives", title: "Research aims and objectives" },
  { id: "literature", title: "Reviewing existing literature" },
  { id: "methodology", title: "Choosing a research methodology" },
  { id: "structure", title: "Structuring the research paper" },
  { id: "analysis", title: "Analysis and discussion" },
  { id: "conclusion", title: "Conclusion and recommendations" },
  { id: "mistakes", title: "Common research mistakes" },
  { id: "exercise", title: "Practical exercise" },
  { id: "check", title: "Test your understanding" },
];

export default function ResearchPapersPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10 bg-[#fbf9f4]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-serif text-2xl font-semibold">
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>

          <nav className="flex items-center gap-6 text-sm">
            <Link href="/" className="transition hover:text-[#a58a58]">
              Home
            </Link>
            <Link
              href="/academic-writing"
              className="transition hover:text-[#a58a58]"
            >
              Academic Writing
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-10 text-sm text-[#687780]">
          <Link href="/" className="hover:text-[#b69a65]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link
            href="/academic-writing"
            className="hover:text-[#b69a65]"
          >
            Academic Legal Writing
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#172b3a]">Research Papers</span>
        </div>

        <section className="mb-16 max-w-4xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#a58a65]">
            Writing Formats · Intermediate
          </p>

          <h1 className="mb-7 font-serif text-5xl leading-tight md:text-6xl">
            Legal Research Papers
          </h1>

          <p className="max-w-3xl text-lg leading-8 text-[#53636d]">
            Learn how to move from a broad legal interest to a focused
            research problem, develop meaningful research questions, select
            an appropriate methodology and produce a structured academic
            research paper.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 text-sm text-[#53636d]">
            <span className="border border-[#172b3a]/15 px-4 py-2">
              Intermediate level
            </span>
            <span className="border border-[#172b3a]/15 px-4 py-2">
              Explore · Investigate · Present
            </span>
          </div>
        </section>

        <section className="mb-16 grid gap-8 border-y border-[#172b3a]/15 py-9 md:grid-cols-3">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
              01 · Identify
            </p>
            <h2 className="mb-2 font-serif text-2xl">
              Find a research problem
            </h2>
            <p className="text-sm leading-7 text-[#687780]">
              Identify a focused issue, define its boundaries and establish
              what you want to investigate.
            </p>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
              02 · Investigate
            </p>
            <h2 className="mb-2 font-serif text-2xl">
              Build your research
            </h2>
            <p className="text-sm leading-7 text-[#687780]">
              Review existing literature, select suitable methods and
              examine relevant legal materials.
            </p>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
              03 · Present
            </p>
            <h2 className="mb-2 font-serif text-2xl">
              Develop your findings
            </h2>
            <p className="text-sm leading-7 text-[#687780]">
              Organise your analysis, explain your findings and communicate
              your conclusions clearly.
            </p>
          </div>
        </section>

        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_270px]">
          <article className="max-w-3xl space-y-16">
            <section id="understanding" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 01
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Understanding legal research papers
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                A legal research paper is a structured academic investigation
                of a legal issue. It examines a defined subject through
                systematic research, critical analysis and reasoned
                conclusions.
              </p>

              <p className="mb-5 leading-8 text-[#53636d]">
                Unlike a general essay, a research paper normally requires a
                more clearly defined research problem, an explanation of how
                the investigation is conducted and a sustained engagement
                with existing scholarship and legal materials.
              </p>

              <div className="border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="mb-2 font-semibold">The central idea</p>
                <p className="leading-7 text-[#53636d]">
                  A research paper should investigate a meaningful question
                  and contribute a reasoned understanding of the issue. It
                  should not simply collect and reproduce information from
                  existing sources.
                </p>
              </div>

              <h3 className="mb-4 mt-8 font-serif text-xl">
                Essay versus research paper
              </h3>

              <div className="overflow-hidden border border-[#172b3a]/15">
                <div className="grid grid-cols-2 bg-[#eee9dd] text-sm font-semibold">
                  <div className="border-r border-[#172b3a]/10 p-4">
                    Legal essay
                  </div>
                  <div className="p-4">Research paper</div>
                </div>

                {[
                  [
                    "Usually responds to a given question or topic.",
                    "Investigates a defined research problem.",
                  ],
                  [
                    "Focuses on developing an argument.",
                    "Explains research questions, methods and findings where relevant.",
                  ],
                  [
                    "May rely on a relatively focused range of sources.",
                    "Usually requires more systematic engagement with literature and materials.",
                  ],
                  [
                    "Often follows a flexible argumentative structure.",
                    "Usually follows a more defined research structure.",
                  ],
                ].map(([essay, paper]) => (
                  <div
                    key={essay}
                    className="grid grid-cols-2 border-t border-[#172b3a]/10 text-sm leading-7 text-[#687780]"
                  >
                    <div className="border-r border-[#172b3a]/10 p-4">
                      {essay}
                    </div>
                    <div className="p-4">{paper}</div>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs leading-6 text-[#89949a]">
                These are general distinctions. Actual requirements vary by
                institution, assignment and research discipline.
              </p>
            </section>

            <section id="topic" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 02
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Choosing a research topic
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                A research topic is the broad subject area you want to
                investigate. Choosing one is not simply about selecting a
                topic that sounds interesting. It must also be suitable for
                meaningful research.
              </p>

              <h3 className="mb-4 font-serif text-xl">
                What makes a suitable topic?
              </h3>

              <div className="space-y-4">
                {[
                  [
                    "Relevance",
                    "The subject should have legal, academic or practical significance.",
                  ],
                  [
                    "Researchability",
                    "You should be able to locate sufficient reliable sources and materials.",
                  ],
                  [
                    "Manageable scope",
                    "The topic must be narrow enough to investigate within your available time and word limit.",
                  ],
                  [
                    "Clear direction",
                    "There should be an identifiable issue, question or problem to explore.",
                  ],
                  [
                    "Original contribution",
                    "Where appropriate, the research should offer a useful perspective, application or evaluation rather than merely repeat existing work.",
                  ],
                ].map(([heading, description]) => (
                  <div
                    key={heading}
                    className="border-b border-[#172b3a]/15 pb-4"
                  >
                    <h3 className="mb-2 font-semibold">{heading}</h3>
                    <p className="text-sm leading-7 text-[#687780]">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <h3 className="mb-3 mt-8 font-serif text-xl">
                From a broad subject to a focused topic
              </h3>

              <div className="space-y-3">
                {[
                  ["Broad subject", "Cybercrime"],
                  ["Narrower area", "Legal regulation of cybercrime in India"],
                  ["Focused topic", "Challenges in the legal regulation of online financial fraud in India"],
                  [
                    "More specific direction",
                    "The effectiveness of existing legal remedies for victims of online financial fraud in India",
                  ],
                ].map(([label, value], index) => (
                  <div
                    key={label}
                    className="border-l-2 border-[#b69a65] bg-[#eee9dd] p-4"
                  >
                    <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                      {label}
                    </p>
                    <p className="leading-7 text-[#53636d]">{value}</p>
                    {index < 3 && (
                      <p className="mt-2 text-xs text-[#89949a]">
                        ↓ Narrow the focus
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="mb-2 font-semibold">Avoid topics that are too broad</p>
                <p className="leading-7 text-[#53636d]">
                  A topic such as &quot;Human Rights in India&quot; covers an
                  enormous field. A focused study of a particular right,
                  legal framework or implementation problem is usually more
                  manageable and analytically useful.
                </p>
              </div>
            </section>

            <section id="problem" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 03
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Identifying a research problem
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                A research problem identifies the issue, uncertainty,
                limitation or gap that your research intends to examine.
                It explains why the study is worth conducting.
              </p>

              <p className="mb-5 leading-8 text-[#53636d]">
                A topic tells the reader what area you are studying. A
                research problem explains what needs to be investigated
                within that area.
              </p>

              <div className="border border-[#172b3a]/15 p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                  Illustrative example
                </p>
                <p className="mb-2 font-semibold">Topic</p>
                <p className="mb-5 leading-7 text-[#53636d]">
                  Legal remedies for victims of online financial fraud in
                  India.
                </p>

                <p className="mb-2 font-semibold">Possible research problem</p>
                <p className="leading-7 text-[#53636d]">
                  Although legal mechanisms exist to address online financial
                  fraud, questions may arise about the accessibility,
                  effectiveness and practical operation of remedies available
                  to affected individuals.
                </p>
              </div>

              <h3 className="mb-4 mt-8 font-serif text-xl">
                Where can research problems come from?
              </h3>

              <ul className="list-disc space-y-3 pl-5 leading-7 text-[#53636d]">
                <li>Uncertainty in the interpretation of a legal provision.</li>
                <li>Differences between legal rules and their practical implementation.</li>
                <li>Conflicting judicial approaches or interpretations.</li>
                <li>New social, economic or technological developments.</li>
                <li>Limitations or unanswered questions in existing scholarship.</li>
                <li>Questions about the effectiveness of an existing legal framework.</li>
              </ul>
            </section>

            <section id="questions" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 04
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Developing research questions
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                A research question converts your research problem into a
                focused question that guides the investigation. It determines
                what information you need, what materials you should examine
                and what your paper should ultimately answer.
              </p>

              <h3 className="mb-4 font-serif text-xl">
                Characteristics of a useful research question
              </h3>

              <div className="space-y-4">
                {[
                  ["Clear", "The question should be understandable and unambiguous."],
                  ["Focused", "It should address a defined issue rather than an entire subject area."],
                  ["Researchable", "It should be possible to investigate using appropriate materials and methods."],
                  ["Relevant", "It should connect directly to a meaningful legal or academic problem."],
                  ["Manageable", "It should be answerable within the limits of the project."],
                ].map(([heading, description]) => (
                  <div
                    key={heading}
                    className="flex gap-4 border-b border-[#172b3a]/15 pb-4"
                  >
                    <span className="mt-1 text-[#b69a65]">◆</span>
                    <div>
                      <h4 className="mb-1 font-semibold">{heading}</h4>
                      <p className="text-sm leading-7 text-[#687780]">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <h3 className="mb-3 mt-8 font-serif text-xl">
                Improving a research question
              </h3>

              <div className="space-y-4">
                <div className="border border-[#172b3a]/15 p-5">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#89949a]">
                    Too broad
                  </p>
                  <p className="leading-7 text-[#53636d]">
                    What is the law relating to cybercrime?
                  </p>
                </div>

                <div className="border border-[#b69a65] bg-[#eee9dd] p-5">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                    More focused
                  </p>
                  <p className="leading-7 text-[#53636d]">
                    To what extent do existing Indian legal mechanisms provide
                    effective remedies to victims of online financial fraud?
                  </p>
                </div>
              </div>

              <p className="mt-5 leading-8 text-[#53636d]">
                The second question identifies a jurisdiction, a particular
                legal problem and an issue that can be critically evaluated.
              </p>

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="mb-2 font-semibold">One project, several questions</p>
                <p className="leading-7 text-[#53636d]">
                  A study may have one main research question supported by
                  smaller sub-questions. The sub-questions divide the main
                  investigation into manageable parts.
                </p>
              </div>
            </section>

            <section id="objectives" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 05
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Research aims and objectives
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                A research aim describes the overall purpose of a study.
                Research objectives identify the specific tasks through which
                that purpose will be achieved.
              </p>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="border border-[#172b3a]/15 p-5">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                    Research aim
                  </p>
                  <p className="leading-7 text-[#53636d]">
                    To examine the effectiveness of legal remedies available
                    to victims of online financial fraud in India.
                  </p>
                </div>

                <div className="border border-[#172b3a]/15 p-5">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                    Research objectives
                  </p>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[#53636d]">
                    <li>Identify the relevant legal framework.</li>
                    <li>Examine available remedies.</li>
                    <li>Analyse practical challenges.</li>
                    <li>Evaluate possible improvements.</li>
                  </ul>
                </div>
              </div>

              <p className="mt-6 leading-8 text-[#53636d]">
                Objectives should be specific enough to guide the research.
                They should also be consistent with the research question and
                the methodology you intend to use.
              </p>
            </section>

            <section id="literature" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 06
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Reviewing existing literature
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                A literature review examines and evaluates existing academic
                work related to your research topic. It helps establish what
                is already known, which debates exist and what questions
                remain open.
              </p>

              <p className="mb-5 leading-8 text-[#53636d]">
                It is not simply a list of books and articles. The purpose is
                to identify relationships between sources, compare
                viewpoints and understand how your proposed research fits
                within the existing discussion.
              </p>

              <h3 className="mb-4 font-serif text-xl">
                What should you look for?
              </h3>

              <ul className="list-disc space-y-3 pl-5 leading-7 text-[#53636d]">
                <li>Major arguments and established viewpoints.</li>
                <li>Areas where scholars agree or disagree.</li>
                <li>Different interpretations of legal principles.</li>
                <li>Changes in legal or academic thinking over time.</li>
                <li>Limitations in existing research.</li>
                <li>Questions that your study may investigate further.</li>
              </ul>

              <h3 className="mb-3 mt-8 font-serif text-xl">
                Description versus synthesis
              </h3>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="border border-[#172b3a]/15 p-5">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#89949a]">
                    Descriptive approach
                  </p>
                  <p className="text-sm leading-7 text-[#53636d]">
                    Author A discusses online fraud. Author B examines
                    consumer protection. Author C writes about digital
                    evidence.
                  </p>
                  <p className="mt-4 text-xs text-[#89949a]">
                    Sources are presented separately.
                  </p>
                </div>

                <div className="border border-[#b69a65] bg-[#eee9dd] p-5">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                    Synthesised approach
                  </p>
                  <p className="text-sm leading-7 text-[#53636d]">
                    Existing scholarship examines online fraud from several
                    perspectives, including consumer protection and digital
                    evidence. These discussions together raise questions
                    about how effectively legal remedies operate in practice.
                  </p>
                  <p className="mt-4 text-xs text-[#89949a]">
                    Sources are connected through a common issue.
                  </p>
                </div>
              </div>

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="mb-2 font-semibold">A literature gap is not automatically a research gap</p>
                <p className="leading-7 text-[#53636d]">
                  The fact that you cannot find a publication on a particular
                  subject does not automatically make it an important research
                  gap. You must explain why the missing discussion matters and
                  establish that the gap genuinely exists through systematic
                  review.
                </p>
              </div>
            </section>

            <section id="methodology" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 07
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Choosing a research methodology
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                Research methodology explains the overall approach used to
                investigate a research problem. It describes how the study is
                designed and why the selected methods are appropriate.
              </p>

              <p className="mb-5 leading-8 text-[#53636d]">
                Legal research does not always use the same methodology.
                The appropriate approach depends on the research question,
                available evidence and the purpose of the study.
              </p>

              <h3 className="mb-4 font-serif text-xl">
                Common approaches in legal research
              </h3>

              <div className="space-y-5">
                <div className="border border-[#172b3a]/15 p-5">
                  <h3 className="mb-2 font-serif text-xl">
                    Doctrinal legal research
                  </h3>
                  <p className="mb-3 text-sm leading-7 text-[#53636d]">
                    Examines legal rules, principles and authorities through
                    the analysis of legal texts and judicial decisions.
                  </p>
                  <p className="text-sm text-[#687780]">
                    Example: Analysing the constitutional interpretation of
                    freedom of speech in India.
                  </p>
                </div>

                <div className="border border-[#172b3a]/15 p-5">
                  <h3 className="mb-2 font-serif text-xl">
                    Empirical legal research
                  </h3>
                  <p className="mb-3 text-sm leading-7 text-[#53636d]">
                    Uses observed or collected data to examine how law
                    operates in practice.
                  </p>
                  <p className="text-sm text-[#687780]">
                    Example: Studying how individuals experience access to
                    legal remedies after online financial fraud.
                  </p>
                </div>

                <div className="border border-[#172b3a]/15 p-5">
                  <h3 className="mb-2 font-serif text-xl">
                    Comparative legal research
                  </h3>
                  <p className="mb-3 text-sm leading-7 text-[#53636d]">
                    Examines legal systems, rules or institutions across
                    different jurisdictions to identify similarities,
                    differences and possible explanations.
                  </p>
                  <p className="text-sm text-[#687780]">
                    Example: Comparing approaches to data protection under
                    Indian and European legal frameworks.
                  </p>
                </div>

                <div className="border border-[#172b3a]/15 p-5">
                  <h3 className="mb-2 font-serif text-xl">
                    Socio-legal research
                  </h3>
                  <p className="mb-3 text-sm leading-7 text-[#53636d]">
                    Studies the relationship between law and society,
                    including how legal rules interact with social behaviour
                    and institutions.
                  </p>
                  <p className="text-sm text-[#687780]">
                    Example: Examining how social and economic factors affect
                    access to justice.
                  </p>
                </div>
              </div>

              <p className="mb-4 mt-8 leading-8 text-[#53636d]">
                These approaches are not always mutually exclusive. Some
                projects combine doctrinal analysis with empirical or
                comparative methods where the research design supports that
                combination.
              </p>

              <div className="border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="mb-2 font-semibold">Do not choose methodology just because it sounds impressive</p>
                <p className="leading-7 text-[#53636d]">
                  Your methodology must answer a practical question: how will
                  you investigate the problem? If your paper analyses
                  constitutional provisions and judgments, calling it an
                  empirical study without collecting or analysing empirical
                  data would be inaccurate.
                </p>
              </div>
            </section>

            <section id="structure" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 08
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Structuring the research paper
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                A research paper needs a structure that allows the reader to
                understand the problem, follow the investigation and assess
                the conclusions. The exact format varies across universities,
                journals and research disciplines.
              </p>

              <h3 className="mb-4 font-serif text-xl">
                A common research paper structure
              </h3>

              <div className="space-y-0 border border-[#172b3a]/15">
                {[
                  ["01", "Title", "Clearly identifies the subject of the study."],
                  ["02", "Abstract", "Summarises the problem, approach, findings and conclusion."],
                  ["03", "Introduction", "Establishes the background, problem and purpose of the research."],
                  ["04", "Literature Review", "Examines existing scholarship and relevant debates."],
                  ["05", "Research Methodology", "Explains the approach, methods and materials used."],
                  ["06", "Analysis and Discussion", "Develops the main investigation and interprets the material."],
                  ["07", "Findings", "Presents the outcomes of the investigation where applicable."],
                  ["08", "Conclusion", "Answers the research question and draws together the findings."],
                  ["09", "References", "Lists the sources used according to the required citation style."],
                ].map(([number, heading, description]) => (
                  <div
                    key={number}
                    className="grid gap-3 border-b border-[#172b3a]/10 p-5 last:border-0 md:grid-cols-[45px_180px_1fr]"
                  >
                    <span className="text-sm font-semibold text-[#b69a65]">
                      {number}
                    </span>
                    <h4 className="font-semibold">{heading}</h4>
                    <p className="text-sm leading-7 text-[#687780]">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-sm leading-7 text-[#687780]">
                Not every paper needs a separate findings section, and some
                formats combine the literature review, methodology and
                discussion differently. Follow the specific requirements
                provided by your institution or publisher.
              </p>
            </section>

            <section id="analysis" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 09
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Analysis and discussion
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                Analysis is where you move beyond presenting collected
                information and explain what it means in relation to your
                research question.
              </p>

              <p className="mb-5 leading-8 text-[#53636d]">
                In legal research, this may involve interpreting statutory
                provisions, examining judicial reasoning, comparing legal
                positions, evaluating institutional effectiveness or
                assessing arguments found in academic literature.
              </p>

              <h3 className="mb-4 font-serif text-xl">
                A useful analytical sequence
              </h3>

              <ol className="space-y-5">
                {[
                  ["Present the material", "Identify the relevant legal provision, judgment, evidence or scholarly position."],
                  ["Explain its significance", "Show how it relates to the issue being investigated."],
                  ["Examine its implications", "Consider its legal, practical or theoretical consequences."],
                  ["Evaluate competing views", "Engage with limitations, alternative interpretations and counterarguments."],
                  ["Connect to the research question", "Explain what the analysis establishes about your central problem."],
                ].map(([heading, description], index) => (
                  <li key={heading} className="flex gap-4">
                    <span className="font-serif text-2xl text-[#b69a65]">
                      0{index + 1}
                    </span>
                    <div>
                      <h4 className="mb-1 font-semibold">{heading}</h4>
                      <p className="text-sm leading-7 text-[#687780]">
                        {description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="mb-2 font-semibold">Evidence is not analysis</p>
                <p className="leading-7 text-[#53636d]">
                  Quoting a judgment or reproducing a statutory provision does
                  not, by itself, demonstrate analysis. You must explain why
                  the material matters and how it contributes to answering
                  your research question.
                </p>
              </div>
            </section>

            <section id="conclusion" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 10
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Conclusion and recommendations
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                The conclusion brings the research together and provides a
                direct response to the central research question. It should
                reflect the analysis conducted throughout the paper.
              </p>

              <h3 className="mb-3 font-serif text-xl">
                A strong conclusion should
              </h3>

              <ul className="list-disc space-y-3 pl-5 leading-7 text-[#53636d]">
                <li>Restate the research problem in light of the investigation.</li>
                <li>Summarise the most important findings.</li>
                <li>Explain what the findings establish.</li>
                <li>Acknowledge relevant limitations of the study.</li>
                <li>Offer recommendations where supported by the research.</li>
                <li>Identify possible areas for future research where appropriate.</li>
              </ul>

              <div className="mt-7 border border-[#172b3a]/15 p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                  An important distinction
                </p>
                <p className="mb-3 font-semibold">Findings</p>
                <p className="mb-5 text-sm leading-7 text-[#687780]">
                  What the research established through its investigation.
                </p>
                <p className="mb-3 font-semibold">Recommendations</p>
                <p className="text-sm leading-7 text-[#687780]">
                  What actions or changes may be justified by those findings.
                </p>
              </div>

              <p className="mt-5 leading-8 text-[#53636d]">
                Recommendations should not be arbitrary suggestions. They
                should follow logically from the research and acknowledge
                the limits of what the study actually establishes.
              </p>
            </section>

            <section id="mistakes" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 11
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Common research mistakes
              </h2>

              <div className="space-y-4">
                {[
                  [
                    "Selecting an excessively broad topic",
                    "A topic that covers too much cannot be examined meaningfully within a limited paper.",
                  ],
                  [
                    "Confusing a topic with a research problem",
                    "Naming a subject does not explain what needs to be investigated.",
                  ],
                  [
                    "Writing vague research questions",
                    "Questions without clear boundaries make research difficult to organise.",
                  ],
                  [
                    "Choosing an unsuitable methodology",
                    "The research approach must match the question and available evidence.",
                  ],
                  [
                    "Treating the literature review as a source list",
                    "A review should connect, compare and evaluate existing scholarship.",
                  ],
                  [
                    "Making unsupported claims of originality",
                    "Claims about research gaps require evidence from a meaningful review of existing work.",
                  ],
                  [
                    "Confusing information with analysis",
                    "A research paper needs interpretation and reasoning, not just collected facts.",
                  ],
                  [
                    "Ignoring research limitations",
                    "A credible study acknowledges what its methods and evidence cannot establish.",
                  ],
                ].map(([heading, description]) => (
                  <div
                    key={heading}
                    className="border-b border-[#172b3a]/15 pb-4"
                  >
                    <h3 className="mb-2 font-semibold">{heading}</h3>
                    <p className="text-sm leading-7 text-[#687780]">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="exercise" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 12
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Practical exercise
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                Apply the research planning process to a topic of your choice.
                Use the example below as a starting point.
              </p>

              <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                  Research topic
                </p>

                <h3 className="mb-5 font-serif text-2xl leading-9">
                  Legal remedies for victims of online financial fraud in
                  India.
                </h3>

                <p className="mb-4 text-sm font-semibold">
                  Your task:
                </p>

                <ol className="list-decimal space-y-3 pl-5 text-sm leading-7 text-[#53636d]">
                  <li>Identify a specific research problem.</li>
                  <li>Write one main research question.</li>
                  <li>Develop at least three research objectives.</li>
                  <li>Identify the legal and academic materials you would need.</li>
                  <li>Select a suitable research methodology and explain why.</li>
                  <li>Prepare a possible structure for your paper.</li>
                </ol>

                <details className="mt-7 border-t border-[#172b3a]/15 pt-5">
                  <summary className="cursor-pointer font-semibold text-[#a58a65]">
                    View a suggested research plan
                  </summary>

                  <div className="mt-5 space-y-4 text-sm leading-7 text-[#53636d]">
                    <p>
                      <strong className="text-[#172b3a]">Possible problem:</strong>{" "}
                      The practical effectiveness and accessibility of
                      existing legal remedies for victims of online financial
                      fraud may require closer examination.
                    </p>

                    <p>
                      <strong className="text-[#172b3a]">Research question:</strong>{" "}
                      To what extent do existing Indian legal mechanisms
                      provide effective remedies to victims of online
                      financial fraud?
                    </p>

                    <p>
                      <strong className="text-[#172b3a]">Possible objectives:</strong>
                    </p>

                    <ul className="list-disc space-y-2 pl-5">
                      <li>Identify the relevant legal framework.</li>
                      <li>Examine the remedies available to victims.</li>
                      <li>Analyse challenges in accessing those remedies.</li>
                      <li>Evaluate possible improvements.</li>
                    </ul>

                    <p>
                      <strong className="text-[#172b3a]">Possible methodology:</strong>{" "}
                      A doctrinal approach could examine legislation, judicial
                      decisions and legal commentary. An empirical component
                      could be added if the study also collects and analyses
                      data about victims&apos; experiences.
                    </p>

                    <p>
                      <strong className="text-[#172b3a]">Important:</strong>{" "}
                      This is an illustrative plan. A real research project
                      must verify the legal framework, establish its scope
                      and justify the selected methods.
                    </p>
                  </div>
                </details>
              </div>
            </section>

            <section id="check" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 13
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Test your understanding
              </h2>

              <p className="mb-7 leading-8 text-[#53636d]">
                Check your understanding of the main concepts. Select each
                question to reveal its answer.
              </p>

              <div className="space-y-4">
                {[
                  {
                    question:
                      "1. What is the difference between a research topic and a research problem?",
                    answer:
                      "A topic identifies the broad subject being studied. A research problem identifies the specific issue, uncertainty or gap that the research will investigate.",
                  },
                  {
                    question:
                      "2. Why should a research question be focused?",
                    answer:
                      "A focused question gives the research clear boundaries and makes it possible to investigate the issue within the available time, resources and word limit.",
                  },
                  {
                    question:
                      "3. What is the purpose of a literature review?",
                    answer:
                      "It examines existing scholarship, connects different viewpoints, identifies debates and helps establish how the research relates to existing knowledge.",
                  },
                  {
                    question:
                      "4. Is doctrinal research the same as empirical research?",
                    answer:
                      "No. Doctrinal research primarily analyses legal texts and authorities. Empirical research examines observed or collected data about law and its operation.",
                  },
                  {
                    question:
                      "5. What should the conclusion of a research paper do?",
                    answer:
                      "It should answer the central research question based on the analysis, summarise the findings and offer justified recommendations where appropriate.",
                  },
                ].map((item) => (
                  <details
                    key={item.question}
                    className="border-b border-[#172b3a]/15 pb-4"
                  >
                    <summary className="cursor-pointer py-2 font-semibold leading-7">
                      {item.question}
                    </summary>
                    <p className="mt-3 pl-4 text-sm leading-7 text-[#687780]">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <section className="border-t border-[#172b3a]/15 pt-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Key takeaways
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Before you begin your research
              </h2>

              <ul className="space-y-3 text-[#53636d]">
                <li>Choose a relevant and manageable research topic.</li>
                <li>Identify a specific research problem.</li>
                <li>Develop clear and researchable questions.</li>
                <li>Set objectives that match your research purpose.</li>
                <li>Review existing literature critically.</li>
                <li>Select a methodology that fits your research question.</li>
                <li>Analyse your material rather than merely reproducing it.</li>
                <li>Draw conclusions that are supported by your findings.</li>
              </ul>
            </section>

            <div className="border-y border-[#172b3a]/15 py-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Continue learning
              </p>
              <h2 className="mb-3 font-serif text-2xl">
                Explore another writing format
              </h2>
              <p className="mb-6 leading-7 text-[#687780]">
                Continue with case comments to learn how to examine and
                critically analyse judicial decisions.
              </p>
              <Link
                href="/academic-writing"
                className="inline-flex items-center border border-[#172b3a] px-5 py-3 text-sm transition hover:bg-[#172b3a] hover:text-[#fbf9f4]"
              >
                Back to Academic Legal Writing →
              </Link>
            </div>

            <p className="text-xs leading-6 text-[#89949a]">
              Editorial note: This is an introductory educational resource.
              Legal authorities, jurisdiction-specific requirements,
              institutional guidelines and academic references must be
              verified and added during the editorial review process before
              publication as a reviewed resource.
            </p>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-8 border-l border-[#172b3a]/15 pl-6">
              <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                On this page
              </p>

              <nav className="space-y-3">
                {sections.map((section, index) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block text-sm leading-6 text-[#687780] transition hover:text-[#a58a65]"
                  >
                    <span className="mr-2 text-xs text-[#b69a65]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.title}
                  </a>
                ))}
              </nav>

              <div className="mt-10 border-t border-[#172b3a]/15 pt-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                  Learning path
                </p>
                <p className="text-sm leading-6 text-[#687780]">
                  Academic Legal Writing
                </p>
                <p className="mt-2 text-sm font-semibold">
                  Research Papers
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <footer className="mt-20 border-t border-[#172b3a]/15 bg-[#172b3a] px-6 py-10 text-center text-sm text-[#d0d7d9]">
        <p className="font-serif text-xl text-[#fbf9f4]">
          JurisGuide<span className="text-[#b69a65]">.</span>
        </p>
        <p className="mt-3">
          A learning resource for legal writing and research.
        </p>
      </footer>
    </main>
  );
}
