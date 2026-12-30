
import Link from "next/link";

export const metadata = {
  title: "Research Questions, Aims and Objectives | JurisGuide",
  description:
    "Learn how to formulate legal research questions, establish research aims and develop clear, achievable objectives.",
};

const sections = [
  { id: "meaning", title: "Understanding the three concepts" },
  { id: "questions", title: "Formulating research questions" },
  { id: "types", title: "Types of research questions" },
  { id: "aims", title: "Developing research aims" },
  { id: "objectives", title: "Writing research objectives" },
  { id: "alignment", title: "Aligning questions, aims and objectives" },
  { id: "framework", title: "Using SMART objectives" },
  { id: "mistakes", title: "Common mistakes" },
  { id: "exercise", title: "Practical exercise" },
  { id: "knowledge-check", title: "Test your understanding" },
];

export default function ResearchQuestionsAimsObjectivesPage() {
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
            Research Questions, Aims and Objectives
          </span>
        </div>

        <section className="mb-16 max-w-4xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#a0844f]">
            Topic 03 · Research Design
          </p>

          <h1 className="mb-6 font-serif text-4xl leading-tight text-[#172b3a] md:text-6xl">
            Research Questions, Aims and Objectives
          </h1>

          <p className="max-w-3xl text-lg leading-8 text-[#64717a]">
            A research problem identifies what needs investigation.
            Research questions define what you want to find out, the
            research aim establishes the overall purpose, and objectives
            identify the specific steps needed to achieve it.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Research Design
            </span>
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Question Formulation
            </span>
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Research Planning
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
                <li>Understand the difference between research questions, aims and objectives.</li>
                <li>Formulate clear and focused legal research questions.</li>
                <li>Recognise different types of research questions.</li>
                <li>Write a meaningful overall research aim.</li>
                <li>Develop specific and achievable research objectives.</li>
                <li>Understand how questions, aims and objectives connect.</li>
                <li>Evaluate research objectives for clarity and feasibility.</li>
              </ul>
            </section>

            <section id="meaning" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                01 · The foundation
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Understanding the three concepts
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Research questions, aims and objectives are connected,
                but they perform different functions. Confusing them
                can make a research proposal unclear and difficult
                to evaluate.
              </p>

              <div className="space-y-5">
                <div className="border-l-2 border-[#b69a65] pl-5">
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Research questions
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    The specific questions that the research intends
                    to answer.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Think: What do I want to find out?
                  </p>
                </div>

                <div className="border-l-2 border-[#b69a65] pl-5">
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Research aim
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    The overall purpose or central intention of the
                    research project.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Think: What is this research trying to achieve?
                  </p>
                </div>

                <div className="border-l-2 border-[#b69a65] pl-5">
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Research objectives
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    The specific tasks or steps through which the
                    overall aim will be pursued.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Think: What do I need to do to achieve the aim?
                  </p>
                </div>
              </div>

              <div className="mt-7 overflow-hidden rounded-xl border border-[#e5dfd3]">
                <div className="grid bg-[#172b3a] text-sm font-semibold text-[#f6f3eb] sm:grid-cols-3">
                  <div className="p-4">Questions</div>
                  <div className="p-4">Aim</div>
                  <div className="p-4">Objectives</div>
                </div>
                <div className="grid bg-[#fbf9f4] sm:grid-cols-3">
                  <div className="border-b border-[#e5dfd3] p-4 text-sm leading-7 text-[#66737b] sm:border-b-0 sm:border-r">
                    What needs to be answered?
                  </div>
                  <div className="border-b border-[#e5dfd3] p-4 text-sm leading-7 text-[#66737b] sm:border-b-0 sm:border-r">
                    What is the overall purpose?
                  </div>
                  <div className="p-4 text-sm leading-7 text-[#66737b]">
                    What steps will be taken?
                  </div>
                </div>
              </div>
            </section>

            <section id="questions" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                02 · Defining what to investigate
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Formulating research questions
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                A research question converts a research problem into
                something specific that can be investigated. It provides
                direction and helps determine which sources, evidence
                and methods are relevant.
              </p>

              <p className="mb-5 leading-8 text-[#52616a]">
                A useful research question should be clear, focused,
                relevant to the problem and answerable through an
                appropriate research approach.
              </p>

              <h3 className="mb-4 font-semibold text-[#172b3a]">
                Example: Moving from a broad topic to a question
              </h3>

              <div className="space-y-3">
                <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    Broad topic
                  </p>
                  <p className="mt-2 font-serif text-xl text-[#172b3a]">
                    Access to legal aid in India
                  </p>
                </div>

                <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    Research problem
                  </p>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Questions about the practical accessibility and
                    effectiveness of legal aid services for a selected
                    group or geographical area.
                  </p>
                </div>

                <div className="rounded-xl border border-[#d8cbb1] bg-[#f0ece2] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    Possible research question
                  </p>
                  <p className="mt-2 font-serif text-xl leading-8 text-[#172b3a]">
                    What practical barriers affect access to legal aid
                    services among eligible individuals in a selected
                    district?
                  </p>
                </div>
              </div>

              <h3 className="mb-3 mt-8 font-semibold text-[#172b3a]">
                Questions to ask when drafting
              </h3>

              <ul className="space-y-3 text-sm leading-7 text-[#66737b]">
                <li>Does the question address the identified research problem?</li>
                <li>Is it specific enough to guide the investigation?</li>
                <li>Can it be answered using available sources or evidence?</li>
                <li>Does it fit the time and scope of the project?</li>
                <li>Does it avoid assuming a conclusion before research begins?</li>
              </ul>
            </section>

            <section id="types" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                03 · Different forms of inquiry
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Types of research questions
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Research questions can serve different purposes.
                Their form should reflect what the researcher wants
                to investigate.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Descriptive questions
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Seek to describe or explain the existing position,
                    framework or situation.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Example: What legal remedies are available to
                    consumers under the applicable Indian legal framework?
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Analytical questions
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Examine relationships, reasoning, interpretations
                    or implications.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Example: How have courts interpreted a particular
                    legal protection in selected decisions?
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Evaluative questions
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Assess the effectiveness, adequacy or consequences
                    of a law, institution or policy using appropriate
                    criteria.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Example: How effectively does a selected legal
                    framework address a particular regulatory problem?
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Comparative questions
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Examine similarities and differences between
                    jurisdictions, rules or institutions.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Example: How do selected approaches to data
                    protection regulation differ between India
                    and the European Union?
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Empirical questions
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Investigate observable patterns, experiences
                    or behaviour using collected or existing data.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Example: What difficulties do selected groups
                    report when accessing legal aid services?
                  </p>
                </div>
              </div>

              <p className="mt-6 leading-8 text-[#52616a]">
                These categories can overlap. A single research project
                may contain descriptive, analytical and evaluative
                questions, provided they serve a coherent purpose.
              </p>
            </section>

            <section id="aims" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                04 · Establishing the purpose
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Developing research aims
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                The research aim describes the central purpose of
                the project. It explains what the researcher intends
                to accomplish through the investigation.
              </p>

              <p className="mb-5 leading-8 text-[#52616a]">
                Most focused research projects have one overarching
                aim. Larger projects may have more than one, depending
                on their structure and institutional requirements.
              </p>

              <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                  Example research aim
                </p>
                <p className="mt-3 font-serif text-xl leading-8 text-[#172b3a]">
                  To examine the practical barriers affecting access
                  to legal aid services among eligible individuals
                  in a selected district.
                </p>
              </div>

              <h3 className="mb-4 mt-8 font-semibold text-[#172b3a]">
                Choosing suitable action verbs
              </h3>

              <p className="mb-5 leading-7 text-[#66737b]">
                A research aim should communicate the intended purpose
                clearly. The verb you choose can indicate the nature
                of the investigation.
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Examine", "Investigate an issue in detail."],
                  ["Analyse", "Study components and relationships."],
                  ["Evaluate", "Assess against defined criteria."],
                  ["Compare", "Identify similarities and differences."],
                  ["Explore", "Investigate an area requiring further understanding."],
                  ["Assess", "Judge significance or effectiveness using evidence."],
                ].map(([verb, description]) => (
                  <div
                    key={verb}
                    className="rounded-lg border border-[#e5dfd3] bg-[#fbf9f4] p-4"
                  >
                    <p className="font-semibold text-[#172b3a]">{verb}</p>
                    <p className="mt-2 text-sm leading-6 text-[#66737b]">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-6 leading-8 text-[#52616a]">
                Avoid selecting impressive-sounding verbs without
                considering what your project can actually establish.
                For example, claiming to prove that a law is effective
                may require evidence beyond the scope of a doctrinal
                analysis.
              </p>
            </section>

            <section id="objectives" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                05 · Turning purpose into action
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Writing research objectives
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Research objectives break the overall aim into
                specific tasks. They explain what the researcher
                needs to examine, identify, compare or evaluate
                during the project.
              </p>

              <p className="mb-6 leading-8 text-[#52616a]">
                Objectives should be logically connected to the aim.
                They should also be clear enough that you can determine
                whether each one has been addressed in the final work.
              </p>

              <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                  Example research objectives
                </p>

                <ol className="space-y-4 text-sm leading-7 text-[#66737b]">
                  <li>
                    <span className="mr-2 font-semibold text-[#947746]">
                      01.
                    </span>
                    To examine the legal and institutional framework
                    governing access to legal aid in India.
                  </li>
                  <li>
                    <span className="mr-2 font-semibold text-[#947746]">
                      02.
                    </span>
                    To identify the eligibility requirements and
                    procedures relevant to accessing legal aid services.
                  </li>
                  <li>
                    <span className="mr-2 font-semibold text-[#947746]">
                      03.
                    </span>
                    To investigate practical barriers affecting
                    access to legal aid in the selected district.
                  </li>
                  <li>
                    <span className="mr-2 font-semibold text-[#947746]">
                      04.
                    </span>
                    To evaluate possible measures for improving
                    accessibility based on the findings.
                  </li>
                </ol>
              </div>

              <h3 className="mb-4 mt-8 font-semibold text-[#172b3a]">
                Common verbs for research objectives
              </h3>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Identify", "Recognise relevant issues or factors."],
                  ["Examine", "Investigate a subject or framework."],
                  ["Describe", "Explain the relevant features."],
                  ["Analyse", "Interpret evidence or legal material."],
                  ["Compare", "Examine differences and similarities."],
                  ["Evaluate", "Assess effectiveness or adequacy."],
                  ["Investigate", "Conduct a structured inquiry."],
                  ["Recommend", "Suggest measures supported by findings."],
                ].map(([verb, description]) => (
                  <div
                    key={verb}
                    className="border-b border-[#e5dfd3] pb-3"
                  >
                    <p className="font-semibold text-[#172b3a]">{verb}</p>
                    <p className="mt-1 text-sm leading-6 text-[#66737b]">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-xl bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  How many objectives should you write?
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  There is no universal number. The appropriate number
                  depends on the complexity of the project, its scope
                  and institutional requirements. A small project may
                  need only a few focused objectives. Adding more
                  objectives does not automatically make research better.
                </p>
              </div>
            </section>

            <section id="alignment" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                06 · Keeping the research coherent
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Aligning questions, aims and objectives
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                The three elements should work together. The research
                questions identify what needs answering, the aim
                describes the overall purpose and the objectives
                establish the tasks required to pursue that purpose.
              </p>

              <div className="space-y-4">
                <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    Research question
                  </p>
                  <p className="mt-3 font-serif text-lg leading-7 text-[#172b3a]">
                    What practical barriers affect access to legal aid
                    services among eligible individuals in a selected
                    district?
                  </p>
                </div>

                <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    Research aim
                  </p>
                  <p className="mt-3 font-serif text-lg leading-7 text-[#172b3a]">
                    To examine practical barriers affecting access
                    to legal aid services in the selected district.
                  </p>
                </div>

                <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    Research objectives
                  </p>
                  <ol className="mt-3 space-y-3 text-sm leading-7 text-[#66737b]">
                    <li>1. Examine the relevant legal and institutional framework.</li>
                    <li>2. Identify the applicable eligibility and access procedures.</li>
                    <li>3. Investigate barriers experienced by the selected group.</li>
                    <li>4. Evaluate possible improvements based on the findings.</li>
                  </ol>
                </div>
              </div>

              <p className="mt-6 leading-8 text-[#52616a]">
                Each objective should contribute to the aim, and
                together the objectives should help answer the
                research question. If an objective does not contribute
                to either, reconsider whether it belongs in the project.
              </p>
            </section>

            <section id="framework" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                07 · Checking quality
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Using SMART objectives
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                SMART is a commonly used planning framework for checking
                whether objectives are appropriately defined. It is
                not a universal legal research requirement, but it can
                help improve clarity and feasibility.
              </p>

              <div className="space-y-4">
                {[
                  {
                    letter: "S",
                    title: "Specific",
                    description:
                      "The objective should clearly identify what will be examined.",
                  },
                  {
                    letter: "M",
                    title: "Measurable or assessable",
                    description:
                      "There should be a reasonable way to determine whether the objective has been addressed.",
                  },
                  {
                    letter: "A",
                    title: "Achievable",
                    description:
                      "The objective should be realistic given the available resources and skills.",
                  },
                  {
                    letter: "R",
                    title: "Relevant",
                    description:
                      "It should contribute directly to the research aim and problem.",
                  },
                  {
                    letter: "T",
                    title: "Time-bound",
                    description:
                      "It should be possible to complete the objective within the project timeline.",
                  },
                ].map((item) => (
                  <div
                    key={item.letter}
                    className="flex gap-4 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#172b3a] font-serif text-lg text-[#f6f3eb]">
                      {item.letter}
                    </span>
                    <div>
                      <h3 className="font-semibold text-[#172b3a]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[#66737b]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-xl bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Before finalising your objectives
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  Check whether each objective is understandable,
                  relevant, realistic and capable of being addressed
                  through your proposed methodology. An objective
                  should not promise more than the research can deliver.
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
                    title: "Writing vague research questions",
                    description:
                      "Questions such as 'What is the law?' may be too broad to guide a focused investigation.",
                  },
                  {
                    title: "Confusing aims with objectives",
                    description:
                      "The aim describes the overall purpose. Objectives identify the specific tasks needed to pursue it.",
                  },
                  {
                    title: "Writing objectives that repeat each other",
                    description:
                      "Each objective should contribute a distinct part of the research rather than restating the same activity.",
                  },
                  {
                    title: "Including too many objectives",
                    description:
                      "An excessive number of objectives can expand the project beyond its available time and resources.",
                  },
                  {
                    title: "Choosing objectives unrelated to the aim",
                    description:
                      "Every objective should contribute to the overall purpose and help answer the research question.",
                  },
                  {
                    title: "Assuming the conclusion in the question",
                    description:
                      "A research question should allow investigation rather than presupposing that a particular argument is correct.",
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
                Use the following research problem to practise
                developing questions, an aim and objectives.
              </p>

              <div className="rounded-xl bg-[#172b3a] p-6 text-[#f6f3eb]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#c5ad7f]">
                  Research problem
                </p>
                <p className="mt-3 font-serif text-2xl leading-9">
                  Practical difficulties in accessing legal aid services
                  among eligible individuals in a selected district.
                </p>
              </div>

              <div className="mt-7 space-y-6">
                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 1: Write a main research question
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Frame one clear question that directly addresses
                    the problem.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 2: Write the research aim
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Express the overall purpose of investigating
                    the identified problem in one sentence.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 3: Develop three or four objectives
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Identify the specific tasks needed to pursue
                    the aim. Use clear action verbs.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 4: Check alignment
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Confirm that every objective contributes to
                    the aim and that the aim addresses the
                    research question.
                  </p>
                </div>
              </div>

              <details className="mt-7 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                <summary className="cursor-pointer font-semibold text-[#172b3a]">
                  Reveal one possible answer
                </summary>

                <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                  <p className="font-semibold text-[#947746]">
                    Possible research question
                  </p>
                  <p className="mt-2">
                    What practical barriers affect access to legal aid
                    services among eligible individuals in the selected
                    district?
                  </p>

                  <p className="mt-5 font-semibold text-[#947746]">
                    Possible research aim
                  </p>
                  <p className="mt-2">
                    To examine the practical barriers affecting access
                    to legal aid services among eligible individuals
                    in the selected district.
                  </p>

                  <p className="mt-5 font-semibold text-[#947746]">
                    Possible objectives
                  </p>
                  <ol className="mt-2 space-y-2">
                    <li>1. Examine the relevant legal and institutional framework.</li>
                    <li>2. Identify applicable eligibility and application procedures.</li>
                    <li>3. Investigate practical barriers experienced by eligible individuals.</li>
                    <li>4. Evaluate possible measures to improve accessibility.</li>
                  </ol>

                  <p className="mt-5">
                    This is one possible formulation. A real project
                    would need to define its geographical scope,
                    research approach and available evidence more
                    precisely.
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
                    1. What does a research question identify?
                  </summary>
                  <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                    <p className="font-semibold text-[#947746]">
                      Answer: What the researcher intends to find out.
                    </p>
                    <p className="mt-2">
                      It directs the investigation and helps determine
                      which evidence and methods are relevant.
                    </p>
                  </div>
                </details>

                <details className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <summary className="cursor-pointer font-semibold leading-7 text-[#172b3a]">
                    2. What is the main difference between a research
                    aim and research objectives?
                  </summary>
                  <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                    <p className="font-semibold text-[#947746]">
                      Answer: The aim states the overall purpose,
                      while objectives identify the specific tasks.
                    </p>
                  </div>
                </details>

                <details className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <summary className="cursor-pointer font-semibold leading-7 text-[#172b3a]">
                    3. Which verb is generally suitable for an objective
                    that examines similarities and differences?
                  </summary>
                  <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                    <p className="font-semibold text-[#947746]">
                      Answer: Compare.
                    </p>
                    <p className="mt-2">
                      It communicates that the research will examine
                      similarities and differences between selected
                      subjects.
                    </p>
                  </div>
                </details>

                <details className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <summary className="cursor-pointer font-semibold leading-7 text-[#172b3a]">
                    4. Should research objectives be connected to the
                    research aim?
                  </summary>
                  <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                    <p className="font-semibold text-[#947746]">
                      Answer: Yes.
                    </p>
                    <p className="mt-2">
                      Each objective should contribute to the overall
                      purpose. Together, they should help address
                      the research question.
                    </p>
                  </div>
                </details>

                <details className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <summary className="cursor-pointer font-semibold leading-7 text-[#172b3a]">
                    5. Is SMART a compulsory legal research framework?
                  </summary>
                  <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                    <p className="font-semibold text-[#947746]">
                      Answer: No.
                    </p>
                    <p className="mt-2">
                      SMART is a commonly used planning framework.
                      It can help improve objectives, but it is not
                      a universal requirement for every legal research
                      project.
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
                From research planning to research approaches
              </h2>

              <p className="mt-3 leading-7 text-[#66737b]">
                You have now learned how to define what your research
                intends to investigate. The next step is understanding
                doctrinal legal research, one of the central approaches
                used to study legal rules, principles and authorities.
              </p>

              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/legal-research-hub/identifying-a-research-problem"
                  className="inline-flex items-center rounded-full border border-[#cfc5b3] px-5 py-3 text-sm text-[#53616a] transition hover:border-[#a0844f] hover:text-[#947746]"
                >
                  ← Previous topic
                </Link>

                <Link
                  href="/legal-research-hub/doctrinal-legal-research"
                  className="inline-flex items-center rounded-full bg-[#172b3a] px-5 py-3 text-sm text-white transition hover:bg-[#263e50]"
                >
                  Next topic →
                </Link>
              </div>
            </section>

            <p className="mt-8 text-xs leading-6 text-[#92938c]">
              Editorial note: This is an introductory educational resource.
              Research design terminology and institutional requirements
              may vary. Examples are illustrative and should be adapted
              to the actual research context. Formal academic and
              editorial review is required before publication.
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
