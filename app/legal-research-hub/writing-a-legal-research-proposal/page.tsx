
import Link from "next/link";

export const metadata = {
  title: "Writing a Legal Research Proposal | JurisGuide",
  description:
    "Learn how to plan, structure and write a legal research proposal, including research problems, questions, objectives, methodology and timelines.",
};

const sections = [
  { id: "understanding-proposals", title: "Understanding a research proposal" },
  { id: "purpose", title: "Purpose and importance" },
  { id: "choosing-topic", title: "Choosing and narrowing a topic" },
  { id: "problem-statement", title: "Research problem and problem statement" },
  { id: "questions-objectives", title: "Research questions, aims and objectives" },
  { id: "literature-review", title: "Preliminary literature review" },
  { id: "methodology", title: "Research methodology and design" },
  { id: "scope-significance", title: "Scope, limitations and significance" },
  { id: "structure", title: "Structure of a research proposal" },
  { id: "timeline-budget", title: "Timeline and budget" },
  { id: "common-mistakes", title: "Common mistakes" },
  { id: "practical-exercise", title: "Practical exercise" },
  { id: "knowledge-check", title: "Test your understanding" },
];

const questions = [
  {
    question: "What is the primary purpose of a legal research proposal?",
    options: [
      "To present the final findings of completed research",
      "To explain what will be researched and how the study will be conducted",
      "To reproduce existing legal literature",
      "To provide a list of legal cases without analysis",
    ],
    answer: 1,
    explanation:
      "A research proposal sets out the proposed study, including its problem, questions, objectives, literature, methodology, scope and feasibility. It explains the research plan rather than presenting completed findings.",
  },
  {
    question: "Which statement best describes the relationship between a research question and research objectives?",
    options: [
      "They are unrelated parts of a proposal",
      "Objectives should address the research question through specific tasks",
      "Research questions must always be written as objectives",
      "Objectives should introduce unrelated topics",
    ],
    answer: 1,
    explanation:
      "The research question identifies what the study seeks to answer. Objectives translate that purpose into specific tasks that guide the research process.",
  },
  {
    question: "What should a methodology section explain?",
    options: [
      "Only the title of the research",
      "Only the researcher's personal opinion",
      "The research approach, methods, sources and how the material will be analysed",
      "Only the bibliography",
    ],
    answer: 2,
    explanation:
      "The methodology should explain and justify the proposed approach, research design, sources or participants, methods of data collection and analysis, and relevant ethical considerations.",
  },
  {
    question: "Why is a preliminary literature review included in a proposal?",
    options: [
      "To prove that no one has ever researched the subject",
      "To demonstrate awareness of existing scholarship and identify the proposed study's context",
      "To avoid conducting further research",
      "To replace the methodology section",
    ],
    answer: 1,
    explanation:
      "A preliminary literature review shows what is already known, identifies relevant debates and helps explain how the proposed research may contribute. It does not prove that a research gap exists merely because the researcher has not found earlier work.",
  },
  {
    question: "What makes a research proposal feasible?",
    options: [
      "A very broad topic with no defined limits",
      "A topic that requires unlimited time and resources",
      "A research plan that can reasonably be completed with available time, access and resources",
      "A proposal that avoids discussing limitations",
    ],
    answer: 2,
    explanation:
      "Feasibility depends on whether the study can realistically be completed. Researchers should consider time, access to sources or participants, skills, costs, permissions and ethical requirements.",
  },
];

export default function WritingALegalResearchProposalPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10 bg-[#fbf9f4]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-serif text-2xl font-semibold tracking-tight">
            JurisGuide
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-[#172b3a]/70 md:flex">
            <Link href="/academic-writing" className="transition hover:text-[#b69a65]">
              Academic Writing
            </Link>
            <Link href="/citation-and-referencing" className="transition hover:text-[#b69a65]">
              Citation and Referencing
            </Link>
            <Link href="/legal-research-hub" className="text-[#172b3a]">
              Legal Research Hub
            </Link>
          </nav>
          <Link
            href="/legal-research-hub"
            className="text-sm font-medium text-[#8d7449] transition hover:text-[#172b3a]"
          >
            All topics <span aria-hidden="true">→</span>
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6">
        <div className="py-7 text-sm text-[#172b3a]/55">
          <Link href="/" className="hover:text-[#b69a65]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/legal-research-hub" className="hover:text-[#b69a65]">
            Legal Research Hub
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#172b3a]/80">Writing a Legal Research Proposal</span>
        </div>

        <section className="border-b border-[#172b3a]/10 pb-14 pt-8 md:pb-20 md:pt-12">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#9a8052]">
              Legal Research Hub · Topic 10
            </p>
            <h1 className="font-serif text-4xl leading-tight tracking-tight md:text-6xl">
              Writing a Legal Research Proposal
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#172b3a]/70">
              A research proposal turns an initial idea into a structured and
              workable research plan. Learn how to define a research problem,
              formulate questions, review existing scholarship and explain
              how the proposed study will be conducted.
            </p>
            <div className="mt-9 flex flex-wrap gap-3 text-sm">
              <span className="rounded-full border border-[#172b3a]/15 px-4 py-2 text-[#172b3a]/70">
                Research planning
              </span>
              <span className="rounded-full border border-[#172b3a]/15 px-4 py-2 text-[#172b3a]/70">
                Proposal structure
              </span>
              <span className="rounded-full border border-[#172b3a]/15 px-4 py-2 text-[#172b3a]/70">
                Practical application
              </span>
            </div>
          </div>
        </section>

        <div className="grid gap-14 py-12 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-20">
          <aside className="h-fit lg:sticky lg:top-8">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#9a8052]">
              On this page
            </p>
            <nav className="space-y-3 border-l border-[#172b3a]/15 pl-4">
              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block text-sm leading-5 text-[#172b3a]/65 transition hover:text-[#9a8052]"
                >
                  <span className="mr-2 text-xs text-[#b69a65]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.title}
                </a>
              ))}
            </nav>
            <div className="mt-9 border-t border-[#172b3a]/10 pt-5">
              <p className="text-xs leading-5 text-[#172b3a]/55">
                Part of the Legal Research Hub learning series.
              </p>
              <Link
                href="/legal-research-hub"
                className="mt-3 inline-block text-sm font-medium text-[#8d7449] hover:text-[#172b3a]"
              >
                View all research topics →
              </Link>
            </div>
          </aside>

          <article className="min-w-0 max-w-3xl">
            <section id="understanding-proposals" className="scroll-mt-8">
              <SectionHeading number="01" title="Understanding a research proposal" />
              <p>
                A legal research proposal is a structured document that
                explains a research project before the main research is
                undertaken. It outlines the subject, problem, questions,
                objectives, existing scholarship and proposed methodology.
              </p>
              <p>
                It communicates what the researcher intends to investigate,
                why the subject deserves attention and how the investigation
                will be carried out.
              </p>
              <div className="my-7 rounded-xl border border-[#b69a65]/30 bg-[#eee8da] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8d7449]">
                  The central idea
                </p>
                <p className="mt-3 font-serif text-xl leading-8">
                  A proposal is not the research itself. It is the reasoned
                  plan that explains what the research will investigate and
                  how it intends to do so.
                </p>
              </div>
              <h3 className="mt-8 font-serif text-xl">Research proposal vs research paper</h3>
              <div className="my-6 overflow-x-auto rounded-xl border border-[#172b3a]/10">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead className="bg-[#eae5da]">
                    <tr>
                      <th className="px-5 py-4 font-semibold">Research proposal</th>
                      <th className="px-5 py-4 font-semibold">Research paper</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#172b3a]/10">
                    <tr>
                      <td className="px-5 py-4">Explains the planned study.</td>
                      <td className="px-5 py-4">Reports the completed or developed study.</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-4">Sets out proposed methods.</td>
                      <td className="px-5 py-4">Explains the methods actually used.</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-4">Identifies expected contribution.</td>
                      <td className="px-5 py-4">Presents findings and conclusions.</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-4">May include a proposed timeline and budget.</td>
                      <td className="px-5 py-4">Discusses completed work and its limitations.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="purpose" className="mt-16 scroll-mt-8">
              <SectionHeading number="02" title="Purpose and importance" />
              <p>
                A proposal serves as a planning and evaluation document. It
                helps the researcher develop a coherent project and allows a
                supervisor, institution or funding body to assess its quality
                and feasibility.
              </p>
              <h3 className="mt-8 font-serif text-xl">Why a proposal matters</h3>
              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>Clarifies the research problem and its boundaries.</li>
                <li>Establishes focused questions and achievable objectives.</li>
                <li>Shows awareness of existing legal and academic literature.</li>
                <li>Explains the suitability of the proposed research approach.</li>
                <li>Identifies ethical issues, practical constraints and required resources.</li>
                <li>Provides a basis for discussion with supervisors or evaluators.</li>
              </ul>
              <p className="mt-5">
                A proposal should be sufficiently detailed to demonstrate
                that the project has been thought through, but it should not
                pretend that the researcher already knows what the findings
                will be.
              </p>
            </section>

            <section id="choosing-topic" className="mt-16 scroll-mt-8">
              <SectionHeading number="03" title="Choosing and narrowing a topic" />
              <p>
                A good research topic is relevant, researchable and capable
                of being examined within the available time and resources.
                Choosing a broad subject is only the starting point.
              </p>
              <h3 className="mt-8 font-serif text-xl">Factors to consider</h3>
              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li><strong>Interest:</strong> Is the subject meaningful enough to sustain your research?</li>
                <li><strong>Relevance:</strong> Does it address a legal, institutional or social issue worth examining?</li>
                <li><strong>Researchability:</strong> Are relevant legal authorities, literature or data accessible?</li>
                <li><strong>Scope:</strong> Can the subject be examined within the available word limit and timeframe?</li>
                <li><strong>Originality:</strong> Is there a defensible angle, question or contribution?</li>
                <li><strong>Feasibility:</strong> Can the proposed work realistically be completed?</li>
              </ul>
              <h3 className="mt-8 font-serif text-xl">From broad subject to focused topic</h3>
              <div className="my-6 space-y-3">
                <TopicLevel label="Broad subject" value="Access to justice" />
                <TopicLevel label="Narrower subject" value="Access to legal aid in India" />
                <TopicLevel label="Focused topic" value="Barriers to accessing legal aid in rural communities in a selected district" />
                <TopicLevel label="Possible research focus" value="The role of awareness, distance and procedural difficulties in accessing legal aid services." />
              </div>
              <p>
                The final topic is more manageable because it identifies a
                particular issue and a defined context. The researcher must
                still establish whether the necessary sources and data can
                realistically be obtained.
              </p>
            </section>

            <section id="problem-statement" className="mt-16 scroll-mt-8">
              <SectionHeading number="04" title="Research problem and problem statement" />
              <p>
                The research problem identifies the issue or uncertainty that
                the study intends to investigate. It explains what needs to
                be understood, evaluated or examined.
              </p>
              <p className="mt-4">
                A problem statement presents this issue in a clear and
                focused form. It should provide enough context for readers
                to understand why the research is being proposed.
              </p>
              <h3 className="mt-8 font-serif text-xl">A useful way to develop a problem statement</h3>
              <ol className="mt-4 list-decimal space-y-2 pl-6">
                <li>Introduce the broader legal or social context.</li>
                <li>Identify the specific issue requiring investigation.</li>
                <li>Explain what is unclear, contested or insufficiently understood.</li>
                <li>Establish why examining the issue matters.</li>
                <li>Connect the problem to the proposed research.</li>
              </ol>
              <div className="my-7 rounded-xl border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9a8052]">
                  Illustrative problem statement
                </p>
                <p className="mt-3 leading-7 text-[#172b3a]/75">
                  Legal aid is intended to improve access to justice for
                  individuals who may face financial or other barriers in
                  obtaining legal assistance. However, the practical
                  accessibility of legal aid may depend on factors such as
                  awareness, geographical access and the ability to navigate
                  application procedures. This proposed study will examine
                  selected barriers affecting access to legal aid in a
                  defined rural area and consider their implications for
                  access to justice.
                </p>
              </div>
              <p>
                This is a hypothetical example. A real proposal must support
                claims about existing barriers or research gaps with
                appropriate literature, evidence and verified sources.
              </p>
            </section>

            <section id="questions-objectives" className="mt-16 scroll-mt-8">
              <SectionHeading number="05" title="Research questions, aims and objectives" />
              <p>
                Research questions, aims and objectives give direction to
                the proposed study. They should be connected rather than
                developed as separate, unrelated statements.
              </p>
              <div className="my-6 space-y-4">
                <Definition
                  term="Research question"
                  description="The central question or questions that the study seeks to answer."
                />
                <Definition
                  term="Research aim"
                  description="The overall purpose the researcher intends to achieve."
                />
                <Definition
                  term="Research objectives"
                  description="Specific tasks or steps that help achieve the overall aim."
                />
              </div>
              <h3 className="mt-8 font-serif text-xl">Illustrative example</h3>
              <div className="my-6 rounded-xl border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9a8052]">
                  Research question
                </p>
                <p className="mt-2 font-serif text-lg">
                  What barriers affect access to legal aid in selected rural
                  communities?
                </p>
                <div className="my-5 border-t border-[#172b3a]/10" />
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9a8052]">
                  Research aim
                </p>
                <p className="mt-2 text-sm leading-6">
                  To examine selected barriers affecting access to legal aid
                  in the chosen research area.
                </p>
                <div className="my-5 border-t border-[#172b3a]/10" />
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9a8052]">
                  Research objectives
                </p>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6">
                  <li>To examine the legal and institutional framework governing legal aid.</li>
                  <li>To identify relevant geographical, informational and procedural barriers.</li>
                  <li>To investigate how selected participants experience access to legal aid, if an empirical method is adopted.</li>
                  <li>To evaluate the implications of the findings for access to justice.</li>
                </ol>
              </div>
              <p>
                The third objective would require an appropriate empirical
                design and ethical arrangements. It should not be included
                if the project is intended to be entirely doctrinal.
              </p>
              <h3 className="mt-8 font-serif text-xl">Choosing effective objective verbs</h3>
              <p className="mt-3">
                Use verbs that describe an identifiable research activity.
                Examples include:
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Examine", "Analyse", "Evaluate", "Compare", "Identify", "Assess", "Investigate", "Interpret", "Explore"].map((verb) => (
                  <span key={verb} className="rounded-full border border-[#172b3a]/15 px-4 py-2 text-sm text-[#172b3a]/75">
                    {verb}
                  </span>
                ))}
              </div>
            </section>

            <section id="literature-review" className="mt-16 scroll-mt-8">
              <SectionHeading number="06" title="Preliminary literature review" />
              <p>
                A preliminary literature review examines existing scholarship
                and relevant legal materials connected with the proposed
                topic. It helps establish what has already been discussed and
                where further investigation may be useful.
              </p>
              <h3 className="mt-8 font-serif text-xl">What to examine</h3>
              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>Relevant legislation, constitutional provisions and regulations.</li>
                <li>Judicial decisions and established legal principles.</li>
                <li>Books, journal articles and academic research.</li>
                <li>Government reports, institutional publications and policy documents.</li>
                <li>Earlier studies addressing similar research questions.</li>
              </ul>
              <h3 className="mt-8 font-serif text-xl">What the review should demonstrate</h3>
              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>Awareness of important existing debates.</li>
                <li>Understanding of the legal and academic context.</li>
                <li>Critical engagement rather than a list of summaries.</li>
                <li>A reasoned explanation of the proposed research contribution.</li>
              </ul>
              <p className="mt-5">
                A proposal&apos;s literature review is usually preliminary. It
                develops as the researcher discovers additional material.
                Claims that a topic has never been researched should be
                avoided unless a sufficiently systematic search supports
                that conclusion.
              </p>
            </section>

            <section id="methodology" className="mt-16 scroll-mt-8">
              <SectionHeading number="07" title="Research methodology and design" />
              <p>
                The methodology section explains how the proposed study will
                answer its research questions. It should justify the
                selected approach instead of simply naming a method.
              </p>
              <h3 className="mt-8 font-serif text-xl">Common legal research approaches</h3>
              <div className="my-6 space-y-4">
                <Definition
                  term="Doctrinal research"
                  description="Examines legal rules, legislation, judicial decisions and recognised legal authorities to understand and analyse the law."
                />
                <Definition
                  term="Empirical research"
                  description="Uses collected observations or data to investigate questions about experiences, behaviour or the operation of institutions."
                />
                <Definition
                  term="Socio-legal research"
                  description="Examines the relationship between law and society, often combining legal analysis with social research methods."
                />
                <Definition
                  term="Comparative research"
                  description="Examines legal systems, rules or institutions across jurisdictions or other defined contexts."
                />
              </div>
              <h3 className="mt-8 font-serif text-xl">What the methodology section should explain</h3>
              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>The research approach and why it is suitable.</li>
                <li>The legal sources, documents or participants to be examined.</li>
                <li>How information or data will be collected.</li>
                <li>How the collected material will be analysed.</li>
                <li>The sampling strategy, if participants or datasets are involved.</li>
                <li>Ethical considerations and any required approvals.</li>
                <li>Potential methodological limitations.</li>
              </ul>
              <div className="my-7 rounded-xl border border-[#b69a65]/30 bg-[#eee8da] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8d7449]">
                  Important distinction
                </p>
                <p className="mt-3 leading-7">
                  A doctrinal proposal may rely primarily on legislation,
                  judgments and scholarly literature. An empirical proposal
                  may require participant recruitment, consent, data
                  collection and ethical approval. These are different
                  research designs and should not be combined without a
                  clear reason.
                </p>
              </div>
            </section>

            <section id="scope-significance" className="mt-16 scroll-mt-8">
              <SectionHeading number="08" title="Scope, limitations and significance" />
              <h3 className="font-serif text-xl">Scope of the study</h3>
              <p className="mt-3">
                Scope defines the boundaries of the research. It may specify
                the legal subject, jurisdiction, geographical area, time
                period, institutions or population being examined.
              </p>
              <p className="mt-4">
                A clear scope prevents the proposal from becoming too broad
                and helps readers understand what the project will and will
                not cover.
              </p>
              <h3 className="mt-8 font-serif text-xl">Research limitations</h3>
              <p className="mt-3">
                Limitations are constraints that may affect the research
                process or the conclusions that can be drawn. Examples
                include:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>Limited access to certain documents or participants.</li>
                <li>Time and financial constraints.</li>
                <li>A small or geographically restricted sample.</li>
                <li>Incomplete or inconsistent records.</li>
                <li>Language or translation challenges.</li>
                <li>Restrictions on the generalisability of findings.</li>
              </ul>
              <h3 className="mt-8 font-serif text-xl">Significance of the study</h3>
              <p className="mt-3">
                Significance explains why the proposed research may matter.
                It could contribute to academic discussion, legal
                understanding, policy analysis or institutional practice.
              </p>
              <p className="mt-4">
                Be realistic. A student project should not promise to solve a
                large social or legal problem. Explain the specific
                contribution the research could reasonably make.
              </p>
            </section>

            <section id="structure" className="mt-16 scroll-mt-8">
              <SectionHeading number="09" title="Structure of a research proposal" />
              <p>
                Institutions and programmes may prescribe different
                structures, headings and word limits. Always follow the
                applicable guidelines. The following is a common general
                structure.
              </p>
              <div className="my-6 overflow-x-auto rounded-xl border border-[#172b3a]/10">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead className="bg-[#eae5da]">
                    <tr>
                      <th className="px-5 py-4 font-semibold">Section</th>
                      <th className="px-5 py-4 font-semibold">What it contains</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#172b3a]/10">
                    {[
                      ["Title", "A clear and focused description of the proposed study."],
                      ["Introduction", "Background and context of the research topic."],
                      ["Research problem", "The issue or uncertainty the study will examine."],
                      ["Questions and objectives", "The questions, overall aim and specific objectives."],
                      ["Literature review", "Relevant existing legal and academic scholarship."],
                      ["Methodology", "Research approach, sources, methods and analysis plan."],
                      ["Scope and limitations", "The boundaries and constraints of the project."],
                      ["Significance", "The expected academic or practical contribution."],
                      ["Timeline", "A realistic schedule of research activities."],
                      ["References", "The sources cited in the proposal."],
                    ].map(([section, description]) => (
                      <tr key={section}>
                        <td className="px-5 py-4 font-medium">{section}</td>
                        <td className="px-5 py-4 text-[#172b3a]/70">{description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                Some proposals also require an abstract, hypothesis,
                theoretical framework, chapter outline, budget or appendices.
                Include these only where relevant or required by the
                institution.
              </p>
            </section>

            <section id="timeline-budget" className="mt-16 scroll-mt-8">
              <SectionHeading number="10" title="Timeline and budget" />
              <p>
                A timeline demonstrates how the researcher intends to
                complete the project within the available period. A budget
                identifies anticipated expenses where the research requires
                financial resources.
              </p>
              <h3 className="mt-8 font-serif text-xl">Illustrative research timeline</h3>
              <p className="mt-3">
                The following example uses a six-month project. Actual
                timelines should reflect the complexity of the study and
                institutional deadlines.
              </p>
              <div className="my-6 overflow-x-auto rounded-xl border border-[#172b3a]/10">
                <table className="w-full min-w-[500px] text-left text-sm">
                  <thead className="bg-[#eae5da]">
                    <tr>
                      <th className="px-5 py-4 font-semibold">Activity</th>
                      <th className="px-5 py-4 font-semibold">Proposed period</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#172b3a]/10">
                    <tr><td className="px-5 py-3">Topic refinement and proposal approval</td><td className="px-5 py-3">Month 1</td></tr>
                    <tr><td className="px-5 py-3">Literature review and source collection</td><td className="px-5 py-3">Months 1–2</td></tr>
                    <tr><td className="px-5 py-3">Research and data collection</td><td className="px-5 py-3">Months 2–3</td></tr>
                    <tr><td className="px-5 py-3">Analysis and interpretation</td><td className="px-5 py-3">Months 3–4</td></tr>
                    <tr><td className="px-5 py-3">Drafting chapters</td><td className="px-5 py-3">Months 4–5</td></tr>
                    <tr><td className="px-5 py-3">Editing, verification and submission</td><td className="px-5 py-3">Month 6</td></tr>
                  </tbody>
                </table>
              </div>
              <h3 className="mt-8 font-serif text-xl">Budget considerations</h3>
              <p className="mt-3">
                Depending on the project, possible costs may include travel,
                printing, document access, transcription, software or
                communication. A doctrinal project using freely available
                legal sources may require little or no direct expenditure.
              </p>
              <p className="mt-4">
                Do not invent expenses to make a proposal look more
                substantial. Include a budget only where the project or
                institution requires one.
              </p>
            </section>

            <section id="common-mistakes" className="mt-16 scroll-mt-8">
              <SectionHeading number="11" title="Common mistakes" />
              <div className="space-y-4">
                <Mistake
                  title="Choosing an overly broad topic"
                  correction="Narrow the topic by subject, jurisdiction, period, population or issue."
                />
                <Mistake
                  title="Writing an unclear research problem"
                  correction="Explain the specific issue and support the context with relevant literature or evidence."
                />
                <Mistake
                  title="Unfocused research questions"
                  correction="Make sure the questions are answerable and aligned with the research aim."
                />
                <Mistake
                  title="Objectives that do not match the methodology"
                  correction="Check that the proposed methods can realistically achieve each objective."
                />
                <Mistake
                  title="A descriptive literature review"
                  correction="Compare and evaluate existing scholarship instead of listing summaries."
                />
                <Mistake
                  title="Naming methods without justification"
                  correction="Explain why the selected approach and methods are appropriate for the research questions."
                />
                <Mistake
                  title="Ignoring feasibility and ethics"
                  correction="Consider access, time, cost, participant protection and institutional requirements."
                />
                <Mistake
                  title="Promising findings before conducting research"
                  correction="Describe the intended contribution without presenting expected outcomes as established facts."
                />
              </div>
            </section>

            <section id="practical-exercise" className="mt-16 scroll-mt-8">
              <SectionHeading number="12" title="Practical exercise" />
              <p>
                Use the hypothetical topic below to practise developing the
                main elements of a legal research proposal.
              </p>
              <div className="my-6 rounded-xl border border-[#b69a65]/30 bg-[#eee8da] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8d7449]">
                  Practice topic
                </p>
                <h3 className="mt-2 font-serif text-xl">
                  Access to Legal Aid in Rural Communities
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/75">
                  Imagine that you want to examine whether people in a
                  selected rural district face difficulties in accessing
                  legal aid services.
                </p>
              </div>

              <div className="space-y-4">
                <Exercise
                  title="Exercise 1: Narrow the topic"
                  prompt="What details could you add to make this research topic more focused?"
                  answer="You could specify the district, a defined group of participants, a particular period or a specific barrier such as awareness or geographical accessibility. The final scope should reflect what can realistically be researched."
                />
                <Exercise
                  title="Exercise 2: Formulate a research question"
                  prompt="Write one focused question that could guide this study."
                  answer="One possible question is: What informational and geographical barriers affect access to legal aid services among selected rural communities in the chosen district? This is illustrative and should be refined after reviewing relevant literature."
                />
                <Exercise
                  title="Exercise 3: Choose a methodology"
                  prompt="Would doctrinal or empirical research be more appropriate if you want to understand participants' experiences?"
                  answer="An empirical or socio-legal approach would be appropriate because the question concerns people's experiences. The study could use interviews or surveys, subject to a suitable sampling plan, informed consent and applicable ethics approval. A doctrinal component could also examine the legal framework."
                />
                <Exercise
                  title="Exercise 4: Identify limitations"
                  prompt="Name two limitations that could affect this proposed study."
                  answer="Possible limitations include restricted access to participants, limited time, a small sample, language differences or difficulties accessing reliable institutional records. The actual limitations depend on the research design."
                />
                <Exercise
                  title="Exercise 5: Plan the project"
                  prompt="Identify three major stages that should appear in the research timeline."
                  answer="A reasonable sequence could include literature review and research design, data collection or legal source analysis, and analysis followed by drafting and revision. The schedule should also account for approvals and practical delays."
                />
              </div>
            </section>

            <section id="knowledge-check" className="mt-16 scroll-mt-8">
              <SectionHeading number="13" title="Test your understanding" />
              <p className="mb-7">
                Review each question and reveal the explanation when ready.
              </p>
              <div className="space-y-5">
                {questions.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-[#172b3a]/10 bg-[#fbf9f4] p-6"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9a8052]">
                      Question {index + 1}
                    </p>
                    <h3 className="mt-3 font-serif text-lg leading-7">
                      {item.question}
                    </h3>
                    <ol className="mt-4 space-y-2">
                      {item.options.map((option, optionIndex) => (
                        <li key={optionIndex} className="flex gap-3 text-sm leading-6 text-[#172b3a]/75">
                          <span className="font-semibold text-[#9a8052]">
                            {String.fromCharCode(65 + optionIndex)}.
                          </span>
                          <span>{option}</span>
                        </li>
                      ))}
                    </ol>
                    <details className="mt-5 border-t border-[#172b3a]/10 pt-4">
                      <summary className="cursor-pointer text-sm font-semibold text-[#8d7449]">
                        Reveal answer and explanation
                      </summary>
                      <div className="mt-4 rounded-lg bg-[#eee8da] p-4 text-sm leading-6">
                        <p className="font-semibold">
                          Correct answer: {String.fromCharCode(65 + item.answer)}
                        </p>
                        <p className="mt-2 text-[#172b3a]/75">{item.explanation}</p>
                      </div>
                    </details>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-16 border-t border-[#172b3a]/15 pt-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a8052]">
                Key takeaways
              </p>
              <h2 className="mt-3 font-serif text-2xl">
                From research idea to a workable proposal
              </h2>
              <ul className="mt-6 space-y-3">
                {[
                  "A proposal explains what the researcher intends to investigate and how.",
                  "A focused research problem provides direction to the entire project.",
                  "Research questions, aims and objectives must be aligned.",
                  "The literature review establishes the existing academic and legal context.",
                  "The methodology should be justified by the research questions.",
                  "Scope, limitations, ethics, time and resources determine feasibility.",
                  "Institutional proposal guidelines should always be followed.",
                ].map((point, index) => (
                  <li key={index} className="flex gap-3 text-sm leading-6 text-[#172b3a]/75">
                    <span className="mt-0.5 text-[#b69a65]">✓</span>
                    {point}
                  </li>
                ))}
              </ul>
            </section>

            <div className="mt-12 rounded-xl border border-[#b69a65]/30 bg-[#eee8da] p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8d7449]">
                Editorial note
              </p>
              <p className="mt-3 text-sm leading-7 text-[#172b3a]/75">
                This is an introductory educational resource. Proposal
                structures, formatting requirements, word limits and
                approval procedures vary across universities, research
                programmes and funding bodies. Researchers should follow
                the applicable institutional guidelines. Legal and academic
                sources, research methods and ethical requirements should
                be verified before use. This draft requires academic and
                editorial review before publication as a verified reference
                resource.
              </p>
            </div>

            <div className="mt-12 grid gap-4 border-t border-[#172b3a]/15 pt-8 sm:grid-cols-2">
              <Link
                href="/legal-research-hub/data-analysis-and-interpretation"
                className="rounded-xl border border-[#172b3a]/15 p-5 transition hover:border-[#b69a65]"
              >
                <span className="text-xs uppercase tracking-wider text-[#9a8052]">
                  Previous topic
                </span>
                <span className="mt-2 block font-serif text-lg">
                  ← Data Analysis and Interpretation
                </span>
              </Link>
              <Link
                href="/legal-research-hub"
                className="rounded-xl border border-[#172b3a]/15 p-5 transition hover:border-[#b69a65]"
              >
                <span className="text-xs uppercase tracking-wider text-[#9a8052]">
                  Section complete
                </span>
                <span className="mt-2 block font-serif text-lg">
                  Return to Legal Research Hub →
                </span>
              </Link>
            </div>
            <div className="mt-8 text-center">
              <Link
                href="/legal-research-hub"
                className="text-sm font-medium text-[#8d7449] hover:text-[#172b3a]"
              >
                Explore all research topics
              </Link>
            </div>
          </article>
        </div>
      </div>

      <footer className="mt-10 border-t border-[#172b3a]/10 bg-[#fbf9f4]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-[#172b3a]/55 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-serif text-lg font-semibold text-[#172b3a]">JurisGuide</span>
          <span>Legal writing, research and learning.</span>
        </div>
      </footer>
    </main>
  );
}

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="mb-6">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#9a8052]">
        {number}
      </p>
      <h2 className="font-serif text-2xl leading-tight tracking-tight md:text-3xl">
        {title}
      </h2>
      <div className="mt-5 h-px w-16 bg-[#b69a65]" />
    </div>
  );
}

function TopicLevel({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#9a8052]">
        {label}
      </p>
      <p className="mt-2 font-medium leading-6">{value}</p>
    </div>
  );
}

function Definition({ term, description }: { term: string; description: string }) {
  return (
    <div className="border-l-2 border-[#b69a65] pl-5">
      <h4 className="font-semibold">{term}</h4>
      <p className="mt-1 text-sm leading-7 text-[#172b3a]/70">{description}</p>
    </div>
  );
}

function Mistake({ title, correction }: { title: string; correction: string }) {
  return (
    <div className="rounded-lg border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
      <h4 className="font-semibold">{title}</h4>
      <p className="mt-2 text-sm leading-6 text-[#172b3a]/70">
        <span className="font-semibold text-[#8d7449]">Improve it: </span>
        {correction}
      </p>
    </div>
  );
}

function Exercise({
  title,
  prompt,
  answer,
}: {
  title: string;
  prompt: string;
  answer: string;
}) {
  return (
    <div className="rounded-xl border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#172b3a]/75">{prompt}</p>
      <details className="mt-4 border-t border-[#172b3a]/10 pt-3">
        <summary className="cursor-pointer text-sm font-semibold text-[#8d7449]">
          Reveal suggested answer
        </summary>
        <p className="mt-3 rounded-lg bg-[#eee8da] p-4 text-sm leading-6 text-[#172b3a]/80">
          {answer}
        </p>
      </details>
    </div>
  );
}
