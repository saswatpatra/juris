
import Link from "next/link";

export const metadata = {
  title: "Legal Research Methodology | JurisGuide",
  description:
    "Learn how to design, plan and conduct legal research using appropriate methodologies, methods and research designs.",
};

const sections = [
  { id: "meaning", title: "Understanding research methodology" },
  { id: "methodology-methods", title: "Methodology and methods" },
  { id: "approaches", title: "Major research approaches" },
  { id: "design", title: "Developing a research design" },
  { id: "doctrinal", title: "Doctrinal research methodology" },
  { id: "empirical", title: "Empirical research methodology" },
  { id: "comparative", title: "Comparative research methodology" },
  { id: "data", title: "Data collection and analysis" },
  { id: "ethics", title: "Ethical considerations" },
  { id: "mistakes", title: "Common methodological mistakes" },
  { id: "exercise", title: "Practical exercise" },
  { id: "knowledge-check", title: "Test your understanding" },
];

export default function LegalResearchMethodologyPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#263746]">
      <header className="border-b border-[#e5dfd3] bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-serif text-2xl tracking-wide">
            JurisGuide
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-[#d9d5ca] md:flex">
            <Link href="/" className="transition hover:text-white">Home</Link>
            <Link href="/academic-writing" className="transition hover:text-white">
              Academic Writing
            </Link>
            <Link href="/citation-and-referencing" className="transition hover:text-white">
              Citation &amp; Referencing
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 pb-20 pt-8">
        <div className="mb-10 text-sm text-[#7b817f]">
          <Link href="/" className="hover:text-[#a0844f]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/legal-research-hub" className="hover:text-[#a0844f]">
            Legal Research Hub
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#9b8050]">Legal Research Methodology</span>
        </div>

        <section className="mb-16 max-w-4xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#a0844f]">
            Topic 08 · Research Methodology
          </p>

          <h1 className="mb-6 font-serif text-4xl leading-tight text-[#172b3a] md:text-6xl">
            Legal Research Methodology
          </h1>

          <p className="max-w-3xl text-lg leading-8 text-[#64717a]">
            A research methodology provides the reasoning and structure
            behind a research project. Learn how to select an appropriate
            approach, design a research process, choose suitable methods
            and explain how your research will be conducted.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Research Design
            </span>
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Research Methods
            </span>
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Methodological Choices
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
                <li>Understand the meaning and purpose of research methodology.</li>
                <li>Distinguish methodology, methods and research design.</li>
                <li>Identify major approaches to legal research.</li>
                <li>Select a methodology that fits a research problem.</li>
                <li>Understand doctrinal, empirical and comparative designs.</li>
                <li>Choose appropriate data collection and analysis methods.</li>
                <li>Recognise ethical responsibilities in legal research.</li>
                <li>Explain and justify methodological decisions.</li>
              </ul>
            </section>

            <section id="meaning" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                01 · The foundation
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Understanding research methodology
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Research methodology refers to the overall reasoning,
                principles and framework guiding how a research project
                is conducted. It explains how a researcher approaches
                a problem, why particular methods are appropriate and
                how evidence will be collected, examined and interpreted.
              </p>

              <p className="mb-5 leading-8 text-[#52616a]">
                In legal research, methodology depends on the nature
                of the research question. A study examining the
                interpretation of a statutory provision may require
                a different approach from a study investigating how
                people experience access to justice.
              </p>

              <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                  Central idea
                </p>
                <p className="mt-3 font-serif text-xl leading-8 text-[#172b3a]">
                  Your methodology should follow your research problem,
                  not the other way around.
                </p>
              </div>

              <h3 className="mb-3 mt-8 font-semibold text-[#172b3a]">
                Why methodology matters
              </h3>

              <ul className="space-y-3 text-sm leading-7 text-[#66737b]">
                <li>Provides a clear plan for conducting research.</li>
                <li>Helps select appropriate sources and evidence.</li>
                <li>Explains why particular research methods are used.</li>
                <li>Improves transparency and consistency.</li>
                <li>Allows readers to assess the strengths and limitations of the study.</li>
                <li>Helps prevent conclusions that the available evidence cannot support.</li>
              </ul>
            </section>

            <section id="methodology-methods" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                02 · Important distinctions
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Methodology and methods
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Methodology and methods are related, but they do
                not mean the same thing. Confusing them can lead
                to vague or incomplete research proposals.
              </p>

              <div className="space-y-5">
                <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Research methodology
                  </h3>
                  <p className="mt-3 leading-7 text-[#66737b]">
                    The broader framework and reasoning that explain
                    the approach taken to investigate a research problem.
                  </p>
                  <p className="mt-3 text-sm text-[#947746]">
                    Example: Choosing a doctrinal approach to examine
                    the interpretation of a legal provision.
                  </p>
                </div>

                <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Research methods
                  </h3>
                  <p className="mt-3 leading-7 text-[#66737b]">
                    The specific techniques or procedures used
                    to collect and analyse information.
                  </p>
                  <p className="mt-3 text-sm text-[#947746]">
                    Example: Examining legislation, analysing judgments
                    and reviewing academic literature.
                  </p>
                </div>

                <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Research design
                  </h3>
                  <p className="mt-3 leading-7 text-[#66737b]">
                    The practical structure of the study, including
                    what will be investigated, which materials or
                    participants will be involved and how the
                    investigation will proceed.
                  </p>
                  <p className="mt-3 text-sm text-[#947746]">
                    Example: A study of legal aid access in two
                    selected districts using interviews and
                    institutional records.
                  </p>
                </div>
              </div>

              <div className="mt-7 rounded-xl bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Remember the distinction
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  Methodology explains the reasoning behind your
                  approach. Methods describe the techniques you use.
                  Research design organises the actual investigation.
                </p>
              </div>
            </section>

            <section id="approaches" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                03 · Choosing an approach
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Major research approaches
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Legal research may use different approaches depending
                on what the researcher wants to understand or establish.
                The following approaches are commonly used in legal
                academic research.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Doctrinal legal research
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Examines legal rules, principles, legislation,
                    judicial decisions and authoritative legal
                    materials to understand and analyse the law.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Suitable for questions about legal interpretation,
                    statutory provisions and judicial reasoning.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Empirical legal research
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Uses observations or collected data to investigate
                    legal institutions, behaviour, experiences or
                    the operation of legal processes.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Suitable for questions about how a legal process
                    operates in practice.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Socio-legal research
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Examines the relationship between law and society,
                    including how social, economic and institutional
                    factors influence legal experiences and outcomes.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Suitable for investigating access to justice,
                    legal awareness and the social impact of law.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Comparative legal research
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Examines similarities and differences between
                    legal systems, jurisdictions, institutions
                    or legal approaches.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Suitable for studying how different jurisdictions
                    regulate or address a similar legal issue.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Historical legal research
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Studies the development of legal rules,
                    institutions and doctrines over time using
                    historical legal materials and relevant context.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Suitable for examining the historical development
                    of a legal principle or institution.
                  </p>
                </div>
              </div>

              <div className="mt-8 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                <p className="font-semibold text-[#172b3a]">
                  More than one approach can be used
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  A research project may combine approaches when
                  the research questions justify doing so. For example,
                  a study may examine statutory provisions and also
                  investigate how those provisions operate in practice.
                  This should be explained clearly rather than
                  describing a project as mixed-methods without
                  specifying what is being combined.
                </p>
              </div>
            </section>

            <section id="design" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                04 · Planning the investigation
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Developing a research design
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                A research design translates the research problem
                into a workable investigation. It connects the
                research questions with the materials, methods
                and analysis needed to answer them.
              </p>

              <div className="space-y-6">
                {[
                  {
                    number: "01",
                    title: "Define the research problem",
                    description:
                      "Establish what issue you want to investigate and why it matters.",
                  },
                  {
                    number: "02",
                    title: "Formulate research questions",
                    description:
                      "Develop focused questions that can be addressed through the proposed research.",
                  },
                  {
                    number: "03",
                    title: "Set aims and objectives",
                    description:
                      "Specify the overall purpose and the tasks needed to achieve it.",
                  },
                  {
                    number: "04",
                    title: "Select the research approach",
                    description:
                      "Choose doctrinal, empirical, comparative or another suitable approach based on the problem.",
                  },
                  {
                    number: "05",
                    title: "Identify sources and evidence",
                    description:
                      "Determine which legal materials, documents, participants or datasets are necessary.",
                  },
                  {
                    number: "06",
                    title: "Choose methods",
                    description:
                      "Decide how the relevant material will be collected, examined and analysed.",
                  },
                  {
                    number: "07",
                    title: "Consider feasibility and ethics",
                    description:
                      "Assess time, access, resources, permissions and potential risks.",
                  },
                  {
                    number: "08",
                    title: "Plan the analysis",
                    description:
                      "Explain how the evidence will be used to address the research questions.",
                  },
                ].map((step) => (
                  <div key={step.number} className="flex gap-5">
                    <span className="font-serif text-2xl text-[#b69a65]">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-semibold text-[#172b3a]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[#66737b]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-xl bg-[#172b3a] p-6 text-[#f6f3eb]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#c5ad7f]">
                  Research design example
                </p>
                <p className="mt-3 font-serif text-2xl leading-9">
                  Research problem: Understanding barriers to access
                  to legal aid in selected districts of India.
                </p>
                <div className="mt-5 space-y-3 text-sm leading-7 text-[#d2d7d8]">
                  <p>
                    <strong className="text-white">Approach:</strong>{" "}
                    Socio-legal and empirical.
                  </p>
                  <p>
                    <strong className="text-white">Sources:</strong>{" "}
                    Relevant legislation, institutional materials
                    and information from participants.
                  </p>
                  <p>
                    <strong className="text-white">Methods:</strong>{" "}
                    Review of documents and appropriately designed
                    interviews, subject to necessary approvals.
                  </p>
                  <p>
                    <strong className="text-white">Analysis:</strong>{" "}
                    Examination of legal provisions alongside
                    themes emerging from collected evidence.
                  </p>
                </div>
              </div>
            </section>

            <section id="doctrinal" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                05 · Legal materials
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Doctrinal research methodology
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Doctrinal research focuses on identifying, interpreting
                and analysing legal rules and principles. It generally
                relies on legal texts and authorities rather than
                collecting primary data from human participants.
              </p>

              <h3 className="mb-4 font-semibold text-[#172b3a]">
                Typical research materials
              </h3>

              <ul className="space-y-3 text-sm leading-7 text-[#66737b]">
                <li>Constitutional provisions and amendments.</li>
                <li>Legislation, rules and regulations.</li>
                <li>Judicial decisions and relevant precedent.</li>
                <li>Authoritative legal commentaries and textbooks.</li>
                <li>Academic journal articles and research publications.</li>
              </ul>

              <h3 className="mb-4 mt-8 font-semibold text-[#172b3a]">
                A possible doctrinal research process
              </h3>

              <ol className="list-decimal space-y-3 pl-5 text-sm leading-7 text-[#66737b]">
                <li>Identify the legal issue and relevant jurisdiction.</li>
                <li>Locate applicable legislation and legal provisions.</li>
                <li>Identify relevant judicial decisions.</li>
                <li>Examine the interpretation and application of legal rules.</li>
                <li>Review academic commentary and competing interpretations.</li>
                <li>Develop a reasoned legal analysis and conclusion.</li>
              </ol>

              <div className="mt-8 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Example
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  A study examining the interpretation of Article 21
                  of the Constitution of India through legislation
                  and judicial decisions would ordinarily use
                  doctrinal legal research.
                </p>
              </div>
            </section>

            <section id="empirical" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                06 · Evidence and experience
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Empirical research methodology
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Empirical legal research uses observations or collected
                evidence to investigate questions about legal
                institutions, behaviour and the operation of law.
                It may involve qualitative, quantitative or mixed
                methods.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Qualitative research
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Examines experiences, meanings, perceptions and
                    processes through methods such as interviews,
                    focus groups, observation and document analysis.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Quantitative research
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Uses numerical information and statistical
                    techniques to identify patterns, distributions
                    or relationships.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Mixed-methods research
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Combines qualitative and quantitative approaches
                    where their integration helps address the
                    research questions.
                  </p>
                </div>
              </div>

              <h3 className="mb-4 mt-8 font-semibold text-[#172b3a]">
                Selecting an appropriate method
              </h3>

              <p className="mb-5 leading-7 text-[#66737b]">
                The choice depends on what evidence is required.
                Interviews may help understand personal experiences,
                while surveys may help collect structured responses
                from a larger group. Neither method is automatically
                better; each has limitations.
              </p>

              <div className="rounded-xl bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Important
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  Do not claim that interviews or surveys establish
                  the legal position. They can provide evidence
                  about experiences and practices, while the legal
                  framework must be examined through appropriate
                  legal sources.
                </p>
              </div>
            </section>

            <section id="comparative" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                07 · Studying different systems
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Comparative research methodology
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Comparative legal research examines legal systems,
                jurisdictions, rules or institutions to identify
                similarities, differences and possible explanations.
              </p>

              <h3 className="mb-4 font-semibold text-[#172b3a]">
                Main considerations
              </h3>

              <ul className="space-y-3 text-sm leading-7 text-[#66737b]">
                <li>Select jurisdictions that are relevant to the research question.</li>
                <li>Define the legal issue or function being compared.</li>
                <li>Identify equivalent or comparable legal materials.</li>
                <li>Understand each jurisdiction&apos;s legal and institutional context.</li>
                <li>Apply consistent criteria when comparing the materials.</li>
                <li>Explain differences without ignoring contextual factors.</li>
              </ul>

              <div className="mt-7 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Example
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  A researcher comparing data protection frameworks
                  in India and the United Kingdom would need to
                  examine the relevant legislation, regulatory
                  institutions, enforcement mechanisms and
                  differences in legal context.
                </p>
              </div>

              <p className="mt-6 leading-7 text-[#66737b]">
                Comparing the wording of two laws alone may be
                insufficient. A meaningful comparison should
                consider how the relevant rules operate within
                their respective legal systems.
              </p>
            </section>

            <section id="data" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                08 · Evidence handling
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Data collection and analysis
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Data collection and analysis should be consistent
                with the research design. The researcher must
                identify what information is needed, how it will
                be obtained and how it will be used to answer
                the research questions.
              </p>

              <h3 className="mb-4 font-semibold text-[#172b3a]">
                Common collection methods
              </h3>

              <div className="space-y-5">
                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Document analysis
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Examining legislation, judgments, reports,
                    institutional records and other documents.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Interviews
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Collecting detailed responses from participants
                    through structured, semi-structured or
                    unstructured interviews.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Surveys and questionnaires
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Collecting standardised responses to examine
                    patterns or views across a defined group.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Observation
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Systematically observing relevant activities
                    or processes, where appropriate and ethically
                    permitted.
                  </p>
                </div>
              </div>

              <h3 className="mb-4 mt-8 font-semibold text-[#172b3a]">
                Common approaches to analysis
              </h3>

              <ul className="space-y-3 text-sm leading-7 text-[#66737b]">
                <li>
                  <strong className="text-[#172b3a]">Doctrinal analysis:</strong>{" "}
                  interpreting and evaluating legal rules and authorities.
                </li>
                <li>
                  <strong className="text-[#172b3a]">Thematic analysis:</strong>{" "}
                  identifying and interpreting recurring patterns in qualitative data.
                </li>
                <li>
                  <strong className="text-[#172b3a]">Statistical analysis:</strong>{" "}
                  examining numerical data using appropriate techniques.
                </li>
                <li>
                  <strong className="text-[#172b3a]">Comparative analysis:</strong>{" "}
                  examining similarities and differences using defined criteria.
                </li>
                <li>
                  <strong className="text-[#172b3a]">Content analysis:</strong>{" "}
                  systematically examining the content of documents or other materials.
                </li>
              </ul>

              <div className="mt-7 rounded-xl bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Keep evidence and interpretation distinct
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  Report what the collected material actually shows
                  before explaining what it may mean. Avoid presenting
                  assumptions as research findings or making claims
                  beyond the available evidence.
                </p>
              </div>
            </section>

            <section id="ethics" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                09 · Responsible research
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Ethical considerations
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Research ethics concerns the responsible treatment
                of participants, information, evidence and academic
                work. Ethical requirements become particularly
                important when research involves people, personal
                information or sensitive institutional records.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Informed consent
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Participants should receive appropriate information
                    about the research and voluntarily agree to
                    participate where consent is required.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Privacy and confidentiality
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Personal information should be handled responsibly.
                    Confidentiality commitments and applicable data
                    protection requirements must be respected.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Avoiding harm
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Consider whether participation or disclosure
                    could create physical, psychological, social
                    or legal risks.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Academic integrity
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Acknowledge sources, represent findings honestly
                    and avoid fabrication, falsification or plagiarism.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Research approval
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Obtain institutional or ethics committee approval
                    where required before beginning research involving
                    human participants or sensitive information.
                  </p>
                </div>
              </div>

              <div className="mt-8 rounded-xl border border-[#d8cbb1] bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Ethical responsibility is not optional
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  Requirements vary by institution, jurisdiction
                  and research design. Researchers must check
                  the applicable institutional policies and
                  legal obligations before collecting data.
                </p>
              </div>
            </section>

            <section id="mistakes" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                10 · What to avoid
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Common methodological mistakes
              </h2>

              <div className="space-y-5">
                {[
                  {
                    title: "Choosing a method before defining the problem",
                    description:
                      "Research methods should be selected because they help answer the research question, not simply because they are familiar.",
                  },
                  {
                    title: "Confusing methodology with methods",
                    description:
                      "Listing interviews or case analysis does not fully explain the methodological reasoning behind a project.",
                  },
                  {
                    title: "Using unsuitable research methods",
                    description:
                      "A survey may not answer a question that requires detailed statutory interpretation.",
                  },
                  {
                    title: "Failing to justify methodological choices",
                    description:
                      "Explain why the selected approach and methods are appropriate for the research objectives.",
                  },
                  {
                    title: "Ignoring limitations",
                    description:
                      "Every research design has constraints. Identify them honestly rather than presenting the approach as perfect.",
                  },
                  {
                    title: "Collecting unnecessary data",
                    description:
                      "Information should be relevant to the research questions and collected for a clear purpose.",
                  },
                  {
                    title: "Ignoring ethical requirements",
                    description:
                      "Participant consent, privacy and institutional approval must be considered where applicable.",
                  },
                  {
                    title: "Drawing unsupported conclusions",
                    description:
                      "Conclusions should remain within the limits of the material and evidence examined.",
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
                11 · Put it into practice
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Practical exercise
              </h2>

              <div className="rounded-xl bg-[#172b3a] p-6 text-[#f6f3eb]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#c5ad7f]">
                  Research scenario
                </p>
                <p className="mt-3 font-serif text-2xl leading-9">
                  A researcher wants to investigate whether people
                  in selected districts face practical barriers
                  when accessing legal aid services.
                </p>
              </div>

              <div className="mt-7 space-y-6">
                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 1: Identify the research approach
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Would doctrinal, empirical or socio-legal
                    research be suitable? Explain your choice.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 2: Select research methods
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Identify two possible methods of collecting
                    relevant information and explain what each
                    could contribute.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 3: Identify relevant sources
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    List the legislation, judicial decisions,
                    institutional documents and academic materials
                    that may be useful.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 4: Consider ethics
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Identify possible risks involving participants,
                    personal information and confidentiality.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 5: Explain the limitations
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Consider how the selected districts, sample size,
                    available records and research period may affect
                    the findings.
                  </p>
                </div>
              </div>

              <details className="mt-7 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                <summary className="cursor-pointer font-semibold text-[#172b3a]">
                  Reveal one possible research design
                </summary>

                <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                  <p>
                    <strong className="text-[#947746]">Approach:</strong>{" "}
                    A socio-legal study using empirical methods
                    alongside examination of the legal framework.
                  </p>

                  <p className="mt-4">
                    <strong className="text-[#947746]">Legal materials:</strong>{" "}
                    Relevant legislation, judgments and official
                    legal services publications.
                  </p>

                  <p className="mt-4">
                    <strong className="text-[#947746]">Collection methods:</strong>{" "}
                    Document analysis and appropriately designed
                    interviews or surveys, depending on access,
                    feasibility and ethical approval.
                  </p>

                  <p className="mt-4">
                    <strong className="text-[#947746]">Analysis:</strong>{" "}
                    Legal analysis of the framework and thematic
                    or statistical analysis of collected evidence,
                    as appropriate.
                  </p>

                  <p className="mt-4">
                    <strong className="text-[#947746]">Ethics:</strong>{" "}
                    Consider informed consent, confidentiality,
                    privacy and institutional requirements.
                  </p>

                  <p className="mt-4">
                    This is an illustrative design. Actual methods
                    and sampling decisions must be justified
                    according to the final research questions
                    and available resources.
                  </p>
                </div>
              </details>
            </section>

            <section id="knowledge-check" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                12 · Check your understanding
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Test your understanding
              </h2>

              <p className="mb-7 leading-7 text-[#66737b]">
                Attempt each question before revealing the explanation.
              </p>

              <div className="space-y-5">
                {[
                  {
                    question:
                      "1. What does research methodology primarily explain?",
                    answer:
                      "The overall reasoning and framework guiding the research.",
                    explanation:
                      "Methodology explains the approach and justification behind the investigation, not merely a list of techniques.",
                  },
                  {
                    question:
                      "2. Which approach is generally suitable for examining the interpretation of legislation?",
                    answer: "Doctrinal legal research.",
                    explanation:
                      "Doctrinal research examines legal texts, rules, principles and judicial decisions.",
                  },
                  {
                    question:
                      "3. What is the main difference between methodology and methods?",
                    answer:
                      "Methodology explains the overall reasoning, while methods are the specific techniques used.",
                    explanation:
                      "For example, a researcher may adopt an empirical methodology and use interviews as one research method.",
                  },
                  {
                    question:
                      "4. What is mixed-methods research?",
                    answer:
                      "Research that combines qualitative and quantitative approaches.",
                    explanation:
                      "The approaches should be integrated meaningfully to address the research questions.",
                  },
                  {
                    question:
                      "5. Why should a researcher consider ethics before collecting data?",
                    answer:
                      "To protect participants, handle information responsibly and comply with applicable requirements.",
                    explanation:
                      "Ethical planning should occur before data collection, especially when people or sensitive information are involved.",
                  },
                  {
                    question:
                      "6. Why should a methodology be justified?",
                    answer:
                      "To explain why the selected approach and methods are appropriate for the research problem.",
                    explanation:
                      "A methodology should demonstrate a logical connection between the research questions, evidence and analysis.",
                  },
                ].map((item) => (
                  <details
                    key={item.question}
                    className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5"
                  >
                    <summary className="cursor-pointer font-semibold leading-7 text-[#172b3a]">
                      {item.question}
                    </summary>

                    <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                      <p className="font-semibold text-[#947746]">
                        {item.answer}
                      </p>
                      <p className="mt-2">{item.explanation}</p>
                    </div>
                  </details>
                ))}
              </div>
            </section>

            <section className="mt-14 border-y border-[#e5dfd3] py-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                Topic completed
              </p>

              <h2 className="font-serif text-2xl text-[#172b3a]">
                From methodology to data analysis
              </h2>

              <p className="mt-3 leading-7 text-[#66737b]">
                You have explored how to plan and justify a legal
                research methodology. The next topic examines how
                collected information is analysed and interpreted
                to develop meaningful research findings.
              </p>

              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/legal-research-hub/finding-and-evaluating-research-sources"
                  className="inline-flex items-center rounded-full border border-[#cfc5b3] px-5 py-3 text-sm text-[#53616a] transition hover:border-[#a0844f] hover:text-[#947746]"
                >
                  ← Previous topic
                </Link>

                <Link
                  href="/legal-research-hub/data-analysis-and-interpretation"
                  className="inline-flex items-center rounded-full bg-[#172b3a] px-5 py-3 text-sm text-white transition hover:bg-[#263e50]"
                >
                  Next topic →
                </Link>
              </div>
            </section>

            <p className="mt-8 text-xs leading-6 text-[#92938c]">
              Editorial note: This is an introductory educational resource.
              Methodological requirements vary according to the research
              question, institution and discipline. Ethical approval
              and participant protections must be checked where applicable.
              Academic and editorial review is required before publication.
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
