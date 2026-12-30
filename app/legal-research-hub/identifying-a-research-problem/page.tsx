
import Link from "next/link";

export const metadata = {
  title: "Identifying a Research Problem | JurisGuide",
  description:
    "Learn how to identify, evaluate and narrow a legal research problem into a focused and manageable study.",
};

const sections = [
  { id: "meaning", title: "What is a research problem?" },
  { id: "topic-vs-problem", title: "Topic vs research problem" },
  { id: "identify", title: "Identifying a research problem" },
  { id: "sources", title: "Where do research problems come from?" },
  { id: "narrowing", title: "Narrowing your research topic" },
  { id: "feasibility", title: "Checking feasibility and relevance" },
  { id: "formulation", title: "Formulating the problem" },
  { id: "mistakes", title: "Common mistakes" },
  { id: "exercise", title: "Practical exercise" },
  { id: "knowledge-check", title: "Test your understanding" },
];

export default function IdentifyingResearchProblemPage() {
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
            Identifying a Research Problem
          </span>
        </div>

        <section className="mb-16 max-w-4xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#a0844f]">
            Topic 02 · Research Foundations
          </p>

          <h1 className="mb-6 font-serif text-4xl leading-tight text-[#172b3a] md:text-6xl">
            Identifying a Research Problem
          </h1>

          <p className="max-w-3xl text-lg leading-8 text-[#64717a]">
            Every meaningful research project begins with a problem worth
            investigating. Learn how to move beyond a broad legal subject,
            recognise an issue that needs investigation and turn it into
            a focused research problem.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Research Foundations
            </span>
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Topic Development
            </span>
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Problem Formulation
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
                <li>Understand what makes an issue a research problem.</li>
                <li>Distinguish a broad research topic from a specific problem.</li>
                <li>Identify possible problems through legal and academic sources.</li>
                <li>Recognise research gaps and unanswered questions.</li>
                <li>Narrow a broad subject into a manageable area of study.</li>
                <li>Evaluate the relevance and feasibility of a research problem.</li>
                <li>Formulate a clear preliminary problem statement.</li>
              </ul>
            </section>

            <section id="meaning" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                01 · The foundation
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                What is a research problem?
              </h2>

              <div className="space-y-5 leading-8 text-[#52616a]">
                <p>
                  A research problem is a specific issue, difficulty,
                  uncertainty or unanswered question that a researcher
                  intends to investigate systematically.
                </p>

                <p>
                  It provides direction to the entire research project.
                  It helps determine what information is needed, which
                  sources should be examined, what methodology may be
                  appropriate and what the research is expected to
                  contribute.
                </p>

                <p>
                  In legal research, a problem may arise from uncertainty
                  in the interpretation of a legal provision, conflicting
                  judicial approaches, gaps in existing scholarship or
                  questions about how a law operates in practice.
                </p>
              </div>

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#f0ece2] p-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                  Remember
                </p>
                <p className="font-serif text-xl leading-8 text-[#172b3a]">
                  A research problem is not simply a subject you find
                  interesting. It is an issue that gives your research
                  a clear purpose.
                </p>
              </div>
            </section>

            <section id="topic-vs-problem" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                02 · An important distinction
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Research topic vs research problem
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                A topic identifies the general subject you want to study.
                A research problem identifies the particular issue within
                that subject that needs investigation.
              </p>

              <div className="overflow-hidden rounded-xl border border-[#e5dfd3]">
                <div className="grid bg-[#172b3a] text-sm font-semibold text-[#f6f3eb] sm:grid-cols-2">
                  <div className="p-4">Broad research topic</div>
                  <div className="p-4">Specific research problem</div>
                </div>

                {[
                  [
                    "Access to justice",
                    "Barriers faced by people seeking legal aid in a selected district.",
                  ],
                  [
                    "Environmental law",
                    "Challenges in enforcing selected environmental protections in a particular context.",
                  ],
                  [
                    "Cybercrime",
                    "Difficulties in addressing online financial fraud and obtaining effective remedies.",
                  ],
                  [
                    "Constitutional rights",
                    "Uncertainty surrounding the interpretation of a particular constitutional protection.",
                  ],
                  [
                    "Women and the law",
                    "Practical barriers affecting the implementation of a specific legal protection.",
                  ],
                ].map((item) => (
                  <div
                    key={item[0]}
                    className="grid border-t border-[#e5dfd3] sm:grid-cols-2"
                  >
                    <div className="p-5 font-medium text-[#52616a]">
                      {item[0]}
                    </div>
                    <div className="bg-[#fbf9f4] p-5 leading-7 text-[#66737b]">
                      {item[1]}
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-6 leading-8 text-[#52616a]">
                Notice how the second column identifies something that
                can actually be investigated. It also begins to suggest
                the scope and direction of the research.
              </p>
            </section>

            <section id="identify" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                03 · Finding the issue
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Identifying a research problem
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Identifying a research problem requires more than choosing
                a topic. You need to examine the subject and determine
                what is unclear, contested, insufficiently understood
                or worth investigating.
              </p>

              <div className="space-y-6">
                <div className="border-l-2 border-[#b69a65] pl-5">
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Step 1: Choose a broad area of interest
                  </h3>
                  <p className="mt-3 leading-7 text-[#66737b]">
                    Start with an area of law that interests you, such
                    as constitutional law, criminal law, environmental
                    law, human rights or intellectual property.
                  </p>
                </div>

                <div className="border-l-2 border-[#b69a65] pl-5">
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Step 2: Explore the existing material
                  </h3>
                  <p className="mt-3 leading-7 text-[#66737b]">
                    Read relevant legislation, judgments, books,
                    journal articles and research reports. Look for
                    recurring debates, unresolved questions and
                    differing interpretations.
                  </p>
                </div>

                <div className="border-l-2 border-[#b69a65] pl-5">
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Step 3: Identify what needs investigation
                  </h3>
                  <p className="mt-3 leading-7 text-[#66737b]">
                    Ask whether a legal rule is unclear, whether
                    authorities disagree, whether evidence is limited
                    or whether the practical operation of a law raises
                    further questions.
                  </p>
                </div>

                <div className="border-l-2 border-[#b69a65] pl-5">
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Step 4: Check what has already been researched
                  </h3>
                  <p className="mt-3 leading-7 text-[#66737b]">
                    Review existing scholarship and research. Determine
                    whether your proposed question has already been
                    answered and whether a meaningful contribution
                    remains possible.
                  </p>
                </div>

                <div className="border-l-2 border-[#b69a65] pl-5">
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Step 5: Define the boundaries
                  </h3>
                  <p className="mt-3 leading-7 text-[#66737b]">
                    Decide which legal issue, jurisdiction, institution,
                    population or period your research will cover.
                    Exclude material that does not directly serve
                    the research purpose.
                  </p>
                </div>
              </div>
            </section>

            <section id="sources" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                04 · Sources of research ideas
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Where do research problems come from?
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Research problems can emerge from several places. You
                do not always need to invent a completely new subject.
                Often, a useful problem develops by examining an existing
                issue more closely.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    1. Gaps in existing literature
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Previous studies may leave certain questions
                    unanswered, overlook a group or context, or identify
                    limitations that require further investigation.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    2. Conflicting legal decisions
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Different judicial approaches or interpretations
                    may raise questions about consistency, reasoning
                    or the development of legal principles.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    3. Changes in law and policy
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    New legislation, amendments, regulations or policy
                    changes may create questions about interpretation,
                    implementation and their broader implications.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    4. Practical difficulties
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Problems experienced by individuals, institutions
                    or communities may reveal a difference between
                    legal rules and their operation in practice.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    5. Recommendations for future research
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Academic studies sometimes identify limitations
                    or suggest areas that deserve further investigation.
                    These suggestions can provide useful starting points.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    6. Comparative questions
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Differences between jurisdictions or legal systems
                    may raise questions about why particular approaches
                    exist and what can reasonably be learned from
                    comparing them.
                  </p>
                </div>
              </div>

              <div className="mt-7 rounded-xl bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  What is a research gap?
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  A research gap is an area where existing knowledge
                  or investigation is limited in relation to a particular
                  question. It may involve an unanswered question,
                  an overlooked context, insufficient evidence or
                  conflicting findings.
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  A gap should be demonstrated through a review of
                  relevant work. Simply claiming that nobody has
                  researched a subject is not enough.
                </p>
              </div>
            </section>

            <section id="narrowing" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                05 · Defining the scope
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Narrowing your research topic
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                A broad topic may contain several separate legal questions.
                Trying to investigate all of them in one project often
                leads to superficial analysis. Narrowing the topic helps
                create a realistic and focused study.
              </p>

              <div className="overflow-hidden rounded-xl border border-[#e5dfd3] bg-[#fbf9f4]">
                <div className="border-b border-[#e5dfd3] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    Starting point
                  </p>
                  <p className="mt-2 font-serif text-xl text-[#172b3a]">
                    Environmental Law
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#66737b]">
                    Too broad for a focused research project.
                  </p>
                </div>

                <div className="border-b border-[#e5dfd3] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    Narrowed subject
                  </p>
                  <p className="mt-2 font-serif text-xl text-[#172b3a]">
                    Environmental Protection and Industrial Pollution
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#66737b]">
                    Identifies a more specific area of interest, but
                    remains broad.
                  </p>
                </div>

                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    Focused research direction
                  </p>
                  <p className="mt-2 font-serif text-xl text-[#172b3a]">
                    Enforcement challenges relating to industrial
                    pollution controls in a selected region
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#66737b]">
                    Identifies a particular issue and a possible
                    geographical boundary.
                  </p>
                </div>
              </div>

              <p className="mt-6 leading-8 text-[#52616a]">
                You can narrow a topic by considering several dimensions:
              </p>

              <ul className="mt-4 space-y-3 text-sm leading-7 text-[#66737b]">
                <li>
                  <strong className="text-[#172b3a]">Subject:</strong>{" "}
                  Which specific legal issue will you examine?
                </li>
                <li>
                  <strong className="text-[#172b3a]">Jurisdiction:</strong>{" "}
                  Which country, state or legal system is relevant?
                </li>
                <li>
                  <strong className="text-[#172b3a]">Time period:</strong>{" "}
                  Is the research limited to a particular period?
                </li>
                <li>
                  <strong className="text-[#172b3a]">Institution or group:</strong>{" "}
                  Are you examining a particular court, institution
                  or population?
                </li>
                <li>
                  <strong className="text-[#172b3a]">Legal material:</strong>{" "}
                  Are you focusing on a statute, group of judgments,
                  policy or legal principle?
                </li>
              </ul>

              <p className="mt-6 leading-8 text-[#52616a]">
                Not every project needs all these boundaries. Use only
                those that help make the research question precise
                and manageable.
              </p>
            </section>

            <section id="feasibility" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                06 · Practical evaluation
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Checking feasibility and relevance
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                An interesting research problem is not necessarily a
                workable one. Before finalising it, consider whether
                you can investigate it properly with the time, resources
                and access available to you.
              </p>

              <div className="space-y-5">
                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Availability of sources
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Can you access the relevant legislation, judgments,
                    academic literature, records or data?
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Scope and time
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Can the problem be investigated adequately within
                    the project deadline and word limit?
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Research skills and resources
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Do you have the skills, tools and resources required
                    by the proposed approach?
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Ethical considerations
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    If your research involves interviews, surveys or
                    personal information, consider consent, privacy,
                    confidentiality and applicable institutional
                    requirements.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Academic relevance
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Does the problem contribute to understanding a
                    meaningful legal or social issue?
                  </p>
                </div>
              </div>

              <div className="mt-7 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                <p className="mb-4 font-semibold text-[#172b3a]">
                  A quick feasibility checklist
                </p>

                <ul className="space-y-3 text-sm leading-6 text-[#66737b]">
                  <li>Can I clearly explain what the problem is?</li>
                  <li>Can I identify relevant sources or evidence?</li>
                  <li>Is the scope manageable?</li>
                  <li>Can I investigate it within the available time?</li>
                  <li>Is the proposed approach appropriate?</li>
                  <li>Does the project raise ethical or access concerns?</li>
                </ul>
              </div>
            </section>

            <section id="formulation" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                07 · Putting the problem into words
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Formulating the research problem
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Once the issue and its boundaries are reasonably clear,
                you can express the problem in a short statement. This
                statement should communicate what needs investigation
                and why it deserves attention.
              </p>

              <h3 className="mb-3 font-semibold text-[#172b3a]">
                Example: An illustrative problem statement
              </h3>

              <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                <p className="leading-8 text-[#52616a]">
                  Although legal protections exist to address industrial
                  pollution, questions may arise about the effectiveness
                  of their implementation and enforcement in particular
                  regions. This research proposes to examine selected
                  enforcement challenges, the role of relevant
                  institutions and the factors that may affect the
                  practical implementation of environmental protections
                  in the chosen region.
                </p>
              </div>

              <p className="mb-5 mt-7 leading-8 text-[#52616a]">
                A useful preliminary problem statement generally identifies:
              </p>

              <ul className="space-y-3 text-sm leading-7 text-[#66737b]">
                <li>
                  <strong className="text-[#172b3a]">The context:</strong>{" "}
                  What area or situation is being examined?
                </li>
                <li>
                  <strong className="text-[#172b3a]">The issue:</strong>{" "}
                  What specific difficulty or uncertainty exists?
                </li>
                <li>
                  <strong className="text-[#172b3a]">The gap or concern:</strong>{" "}
                  What needs further investigation?
                </li>
                <li>
                  <strong className="text-[#172b3a]">The direction:</strong>{" "}
                  What will the research examine?
                </li>
              </ul>

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Do not confuse the problem statement with the title.
                </p>
                <p className="mt-2 text-sm leading-7 text-[#66737b]">
                  A title names the subject of the project. A problem
                  statement explains the issue that makes the project
                  worth conducting.
                </p>
              </div>
            </section>

            <section id="mistakes" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                08 · What to avoid
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Common mistakes
              </h2>

              <div className="space-y-5">
                {[
                  {
                    title: "Choosing a topic instead of a problem",
                    description:
                      "A broad subject does not explain what you intend to investigate. Identify the specific issue within it.",
                  },
                  {
                    title: "Making unsupported claims about research gaps",
                    description:
                      "Do not claim that no research exists without reviewing relevant literature and checking the scope of your claim.",
                  },
                  {
                    title: "Choosing an overly ambitious problem",
                    description:
                      "A project that attempts to examine an entire legal system or several unrelated issues is unlikely to achieve sufficient depth.",
                  },
                  {
                    title: "Selecting a problem only because it is fashionable",
                    description:
                      "A trending issue may be interesting, but it still needs a clear research purpose, available sources and a workable scope.",
                  },
                  {
                    title: "Ignoring feasibility",
                    description:
                      "A problem that requires inaccessible records, extensive fieldwork or resources beyond your reach may need to be redesigned.",
                  },
                  {
                    title: "Writing a vague problem statement",
                    description:
                      "Use precise language to identify the issue, context and direction of investigation.",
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

            <section id="exercise" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                09 · Put it into practice
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Practical exercise
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Consider the following broad topic:
              </p>

              <div className="rounded-xl bg-[#172b3a] p-6 text-[#f6f3eb]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#c5ad7f]">
                  Starting topic
                </p>
                <p className="mt-3 font-serif text-2xl">
                  Cybercrime and the Law
                </p>
              </div>

              <div className="mt-7 space-y-6">
                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 1: Narrow the topic
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Choose one specific aspect of cybercrime, such as
                    online financial fraud, identity theft, digital
                    evidence or victim protection.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 2: Identify a problem
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Ask what remains difficult, uncertain or insufficiently
                    understood about the selected aspect.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 3: Define the scope
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Select an appropriate jurisdiction, institution,
                    population or period, depending on your research
                    approach.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 4: Write a preliminary problem statement
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    In three to five sentences, explain the context,
                    the specific issue and what your research intends
                    to investigate.
                  </p>
                </div>
              </div>

              <details className="mt-7 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                <summary className="cursor-pointer font-semibold text-[#172b3a]">
                  Reveal one possible research direction
                </summary>

                <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                  <p className="font-semibold text-[#947746]">
                    Illustrative topic:
                  </p>
                  <p className="mt-2 font-serif text-lg text-[#172b3a]">
                    Challenges in obtaining remedies for victims of
                    online financial fraud in India.
                  </p>

                  <p className="mt-3">
                    Possible research problem: Victims of online financial
                    fraud may face practical difficulties in reporting
                    incidents, navigating complaint mechanisms and
                    obtaining effective remedies. A study could examine
                    the relevant legal framework and selected
                    implementation challenges.
                  </p>

                  <p className="mt-3">
                    This is only a starting direction. A researcher
                    would still need to review existing work, verify
                    the relevant legal framework and define a manageable
                    scope.
                  </p>
                </div>
              </details>
            </section>

            <section id="knowledge-check" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                10 · Check your understanding
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Test your understanding
              </h2>

              <p className="mb-7 leading-7 text-[#66737b]">
                Attempt each question before revealing the explanation.
              </p>

              <div className="space-y-5">
                <details className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <summary className="cursor-pointer font-semibold leading-7 text-[#172b3a]">
                    1. What is a research problem?
                  </summary>
                  <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                    <p className="font-semibold text-[#947746]">
                      Answer: A specific issue or question that requires
                      systematic investigation.
                    </p>
                    <p className="mt-2">
                      It gives the research project a purpose and helps
                      determine its direction, scope and approach.
                    </p>
                  </div>
                </details>

                <details className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <summary className="cursor-pointer font-semibold leading-7 text-[#172b3a]">
                    2. What is the difference between a topic and a
                    research problem?
                  </summary>
                  <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                    <p className="font-semibold text-[#947746]">
                      Answer: A topic identifies the broad subject,
                      while a problem identifies the specific issue
                      to be investigated.
                    </p>
                  </div>
                </details>

                <details className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <summary className="cursor-pointer font-semibold leading-7 text-[#172b3a]">
                    3. What is a research gap?
                  </summary>
                  <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                    <p className="font-semibold text-[#947746]">
                      Answer: An area where existing knowledge or
                      investigation is limited in relation to a
                      particular question.
                    </p>
                    <p className="mt-2">
                      A researcher should establish the gap through
                      a review of relevant literature rather than
                      simply assuming it exists.
                    </p>
                  </div>
                </details>

                <details className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <summary className="cursor-pointer font-semibold leading-7 text-[#172b3a]">
                    4. Why is feasibility important when selecting
                    a research problem?
                  </summary>
                  <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                    <p className="font-semibold text-[#947746]">
                      Answer: It helps establish whether the problem
                      can realistically be investigated.
                    </p>
                    <p className="mt-2">
                      Researchers must consider time, access to sources,
                      available resources, research skills and ethical
                      requirements.
                    </p>
                  </div>
                </details>

                <details className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <summary className="cursor-pointer font-semibold leading-7 text-[#172b3a]">
                    5. Does a research problem always need to address
                    an entirely unexplored subject?
                  </summary>
                  <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                    <p className="font-semibold text-[#947746]">
                      Answer: No.
                    </p>
                    <p className="mt-2">
                      Research can make a contribution by examining
                      an existing issue in a different context,
                      evaluating new evidence, reconsidering an
                      interpretation or addressing a specific limitation
                      in earlier work.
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
                From a research problem to research questions
              </h2>

              <p className="mt-3 leading-7 text-[#66737b]">
                Once you have identified a research problem, the next
                step is to translate it into clear research questions,
                aims and objectives. These will define what your
                research intends to achieve.
              </p>

              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/legal-research-hub/understanding-legal-research"
                  className="inline-flex items-center rounded-full border border-[#cfc5b3] px-5 py-3 text-sm text-[#53616a] transition hover:border-[#a0844f] hover:text-[#947746]"
                >
                  ← Previous topic
                </Link>

                <Link
                  href="/legal-research-hub/research-questions-aims-and-objectives"
                  className="inline-flex items-center rounded-full bg-[#172b3a] px-5 py-3 text-sm text-white transition hover:bg-[#263e50]"
                >
                  Next topic →
                </Link>
              </div>
            </section>

            <p className="mt-8 text-xs leading-6 text-[#92938c]">
              Editorial note: This is an introductory educational resource.
              Examples are illustrative and do not establish legal
              conclusions. Research gaps must be supported by a review
              of relevant literature. Formal academic and editorial
              review is required before publication.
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
