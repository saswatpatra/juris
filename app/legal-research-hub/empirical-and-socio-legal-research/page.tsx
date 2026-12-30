
import Link from "next/link";

export const metadata = {
  title: "Empirical and Socio-Legal Research | JurisGuide",
  description:
    "Learn empirical and socio-legal research methods, qualitative and quantitative approaches, data collection, sampling and research ethics.",
};

const sections = [
  { id: "meaning", title: "Understanding empirical research" },
  { id: "socio-legal", title: "Understanding socio-legal research" },
  { id: "comparison", title: "Doctrinal and empirical research" },
  { id: "approaches", title: "Qualitative and quantitative approaches" },
  { id: "methods", title: "Methods of data collection" },
  { id: "sampling", title: "Sampling and participants" },
  { id: "ethics", title: "Research ethics" },
  { id: "analysis", title: "Analysing research data" },
  { id: "strengths", title: "Strengths and limitations" },
  { id: "mistakes", title: "Common mistakes" },
  { id: "exercise", title: "Practical exercise" },
  { id: "knowledge-check", title: "Test your understanding" },
];

export default function EmpiricalSocioLegalResearchPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#263746]">
      <header className="border-b border-[#e5dfd3] bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-serif text-2xl tracking-wide">
            JurisGuide
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-[#d9d5ca] md:flex">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <Link href="/academic-writing" className="transition hover:text-white">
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
          <Link href="/" className="hover:text-[#a0844f]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/legal-research-hub" className="hover:text-[#a0844f]">
            Legal Research Hub
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#9b8050]">
            Empirical and Socio-Legal Research
          </span>
        </div>

        <section className="mb-16 max-w-4xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#a0844f]">
            Topic 05 · Research Methodology
          </p>

          <h1 className="mb-6 font-serif text-4xl leading-tight text-[#172b3a] md:text-6xl">
            Empirical and Socio-Legal Research
          </h1>

          <p className="max-w-3xl text-lg leading-8 text-[#64717a]">
            Legal research does not always end with studying statutes and
            judgments. Sometimes, understanding law requires investigating
            how it operates in practice, how people experience legal
            institutions and what happens when legal rules interact
            with society.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Empirical Research
            </span>
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Socio-Legal Studies
            </span>
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Data Collection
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
                <li>Understand empirical and socio-legal research.</li>
                <li>Distinguish doctrinal research from empirical approaches.</li>
                <li>Understand qualitative and quantitative methods.</li>
                <li>Identify appropriate data collection techniques.</li>
                <li>Understand sampling and participant selection.</li>
                <li>Recognise ethical responsibilities in human-participant research.</li>
                <li>Understand basic approaches to analysing research data.</li>
                <li>Evaluate the strengths and limitations of empirical research.</li>
              </ul>
            </section>

            <section id="meaning" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                01 · The foundation
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Understanding empirical research
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Empirical research is an approach that investigates
                questions using observations, experiences or other
                systematically collected evidence. In legal research,
                it can help examine how laws, policies and institutions
                operate in real-world settings.
              </p>

              <p className="mb-5 leading-8 text-[#52616a]">
                Rather than relying exclusively on legal texts, the
                researcher collects or analyses data to investigate
                a question. The data may come from interviews, surveys,
                observations, institutional records or existing datasets.
              </p>

              <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                  Example research question
                </p>
                <p className="mt-3 font-serif text-xl leading-8 text-[#172b3a]">
                  What difficulties do eligible individuals experience
                  when attempting to access legal aid services in a
                  selected district?
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  A researcher might investigate this through interviews,
                  surveys or other appropriate evidence, rather than
                  relying only on the legal framework governing legal aid.
                </p>
              </div>

              <h3 className="mb-3 mt-8 font-semibold text-[#172b3a]">
                What can empirical legal research investigate?
              </h3>

              <ul className="space-y-3 text-sm leading-7 text-[#66737b]">
                <li>People&apos;s experiences of legal institutions.</li>
                <li>Awareness and understanding of legal rights.</li>
                <li>Patterns in access to justice.</li>
                <li>Implementation of laws and public policies.</li>
                <li>Institutional practices and administrative processes.</li>
                <li>Social consequences associated with legal rules.</li>
              </ul>
            </section>

            <section id="socio-legal" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                02 · Law and society
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Understanding socio-legal research
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Socio-legal research examines the relationship between
                law and society. It considers how legal rules interact
                with social behaviour, institutions, economic conditions,
                culture and everyday experiences.
              </p>

              <p className="mb-5 leading-8 text-[#52616a]">
                Socio-legal research often uses empirical methods, but
                the two terms are not identical. Socio-legal research
                describes a broader area of inquiry, while empirical
                research describes an evidence-based approach that may
                be used within it.
              </p>

              <div className="space-y-5">
                <div className="border-l-2 border-[#b69a65] pl-5">
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Law in books
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    The formal legal rules, legislation, judgments
                    and principles that define the legal framework.
                  </p>
                </div>

                <div className="border-l-2 border-[#b69a65] pl-5">
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Law in action
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    How those rules are implemented, understood,
                    accessed and experienced in practice.
                  </p>
                </div>
              </div>

              <div className="mt-7 rounded-xl bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Example
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  A study of the legal framework for workplace equality
                  might examine the relevant legislation and judicial
                  decisions. A socio-legal study could additionally
                  investigate workplace experiences, reporting practices
                  and barriers to seeking remedies.
                </p>
              </div>
            </section>

            <section id="comparison" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                03 · Choosing an approach
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Doctrinal and empirical research
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                These approaches ask different kinds of questions.
                Neither is automatically better. The choice depends
                on what the research is trying to establish.
              </p>

              <div className="overflow-x-auto rounded-xl border border-[#e5dfd3]">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead className="bg-[#172b3a] text-[#f6f3eb]">
                    <tr>
                      <th className="p-4 font-semibold">Aspect</th>
                      <th className="p-4 font-semibold">Doctrinal</th>
                      <th className="p-4 font-semibold">Empirical</th>
                    </tr>
                  </thead>
                  <tbody className="bg-[#fbf9f4] text-[#66737b]">
                    {[
                      ["Main focus", "Legal rules and authorities", "Observed evidence and experiences"],
                      ["Typical question", "What does the law provide?", "How does the law operate in practice?"],
                      ["Materials", "Statutes, judgments, legal commentary", "Interviews, surveys, observations and datasets"],
                      ["Analysis", "Legal interpretation and reasoning", "Qualitative or quantitative analysis"],
                      ["Participants", "Not necessarily required", "Often involved, depending on the design"],
                    ].map(([aspect, doctrinal, empirical]) => (
                      <tr key={aspect} className="border-t border-[#e5dfd3]">
                        <td className="p-4 font-semibold text-[#172b3a]">{aspect}</td>
                        <td className="p-4 leading-6">{doctrinal}</td>
                        <td className="p-4 leading-6">{empirical}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-6 leading-8 text-[#52616a]">
                A project may combine both approaches. For example,
                a researcher could analyse the legal framework governing
                legal aid and also collect evidence about how individuals
                experience access to those services. This is one form
                of combining doctrinal and empirical inquiry.
              </p>
            </section>

            <section id="approaches" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                04 · Understanding research data
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Qualitative and quantitative approaches
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Empirical research may use qualitative methods,
                quantitative methods or a combination of both.
                These approaches differ in the kind of evidence
                they collect and how they analyse it.
              </p>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-xl border border-[#d8cbb1] bg-[#f0ece2] p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#947746]">
                    Qualitative research
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-[#172b3a]">
                    Understanding experiences
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#66737b]">
                    Focuses on meanings, perspectives, experiences
                    and explanations.
                  </p>
                  <p className="mt-4 text-sm font-semibold text-[#172b3a]">
                    Common methods
                  </p>
                  <ul className="mt-2 space-y-2 text-sm leading-7 text-[#66737b]">
                    <li>In-depth interviews</li>
                    <li>Focus group discussions</li>
                    <li>Open-ended questionnaires</li>
                    <li>Observations</li>
                    <li>Document analysis</li>
                  </ul>
                  <p className="mt-4 text-sm text-[#947746]">
                    Typical question: How do people experience the
                    process of seeking legal assistance?
                  </p>
                </div>

                <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#947746]">
                    Quantitative research
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-[#172b3a]">
                    Measuring patterns
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#66737b]">
                    Focuses on numerical information, measurement,
                    distribution and statistical relationships.
                  </p>
                  <p className="mt-4 text-sm font-semibold text-[#172b3a]">
                    Common methods
                  </p>
                  <ul className="mt-2 space-y-2 text-sm leading-7 text-[#66737b]">
                    <li>Structured surveys</li>
                    <li>Closed-ended questionnaires</li>
                    <li>Statistical datasets</li>
                    <li>Administrative records</li>
                    <li>Structured observations</li>
                  </ul>
                  <p className="mt-4 text-sm text-[#947746]">
                    Typical question: What proportion of surveyed
                    individuals report difficulty accessing legal aid?
                  </p>
                </div>
              </div>

              <div className="mt-7 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Mixed-methods research
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  Mixed-methods research combines qualitative and
                  quantitative approaches within a planned research
                  design. For example, a survey may identify broad
                  patterns, while interviews help explain the experiences
                  behind those patterns.
                </p>
              </div>

              <p className="mt-6 leading-8 text-[#52616a]">
                Qualitative research is not simply informal research,
                and quantitative research is not automatically more
                reliable. Both require appropriate design, systematic
                procedures and careful interpretation.
              </p>
            </section>

            <section id="methods" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                05 · Collecting evidence
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Methods of data collection
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Data collection methods should be selected according
                to the research question, objectives, participants,
                available resources and ethical requirements.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Interviews
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Interviews involve asking participants questions
                    to understand their experiences, knowledge,
                    opinions or institutional practices.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Useful for: Exploring detailed personal or
                    professional experiences.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Surveys and questionnaires
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Surveys collect responses from participants
                    through structured or partly structured questions.
                    They may use closed-ended, rating-scale or
                    open-ended questions.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Useful for: Collecting comparable information
                    from a defined group.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Focus group discussions
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    A researcher facilitates a discussion among
                    a small group to explore shared or differing
                    perspectives on a particular issue.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Useful for: Understanding group perspectives
                    and areas of agreement or disagreement.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Observation
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Observation involves systematically recording
                    relevant behaviour, processes or activities
                    within a defined setting.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Useful for: Studying processes and institutional
                    practices where observation is appropriate.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Document and record analysis
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Researchers may examine administrative records,
                    reports, policy documents or other existing
                    documentary material.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Useful for: Studying documented patterns,
                    institutional processes and historical records.
                  </p>
                </div>
              </div>

              <div className="mt-7 rounded-xl bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Selecting the right method
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  Do not choose interviews or surveys simply because
                  they are familiar. Start with the research question.
                  Then select the method most likely to produce
                  relevant and credible evidence.
                </p>
              </div>
            </section>

            <section id="sampling" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                06 · Selecting participants
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Sampling and participants
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                A research population is the broader group or set of
                units relevant to the investigation. A sample is the
                smaller group selected for study when examining the
                entire population is impractical or unnecessary.
              </p>

              <p className="mb-6 leading-8 text-[#52616a]">
                Sampling decisions influence the conclusions that
                can reasonably be drawn from a study. Researchers
                should explain who is included, how participants
                are selected and what limitations follow.
              </p>

              <h3 className="mb-4 font-semibold text-[#172b3a]">
                Common sampling approaches
              </h3>

              <div className="space-y-5">
                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Random sampling
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Participants are selected through a random
                    procedure from a defined sampling frame.
                    It can help reduce selection bias when
                    properly implemented.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Stratified sampling
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    The population is divided into relevant groups,
                    and participants are selected from each group
                    according to the sampling design.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Purposive sampling
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Participants are selected because their knowledge,
                    role or experience is relevant to the research.
                    It is common in qualitative studies.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Convenience sampling
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Participants are selected based on accessibility.
                    It may be practical, but can introduce substantial
                    selection bias.
                  </p>
                </div>
              </div>

              <div className="mt-7 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Example
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  If a study investigates the experiences of legal aid
                  lawyers, purposive sampling might be used to recruit
                  participants with relevant professional experience.
                  The researcher should explain the selection criteria
                  and avoid claiming that a small purposive sample
                  represents every legal aid lawyer.
                </p>
              </div>
            </section>

            <section id="ethics" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                07 · Protecting participants
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Research ethics
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Research involving people creates responsibilities
                beyond collecting useful information. Participants
                must be treated fairly, their privacy respected and
                potential risks carefully considered.
              </p>

              <div className="space-y-5">
                {[
                  {
                    title: "Informed consent",
                    description:
                      "Participants should receive understandable information about the study, what participation involves and how their information will be used. Consent should be obtained through an appropriate process.",
                  },
                  {
                    title: "Voluntary participation",
                    description:
                      "Participation should be voluntary. Researchers should avoid coercion or undue pressure and explain any applicable withdrawal arrangements.",
                  },
                  {
                    title: "Confidentiality",
                    description:
                      "Researchers should protect information entrusted to them and limit access to identifiable participant data.",
                  },
                  {
                    title: "Anonymity",
                    description:
                      "Where possible, research reporting should avoid identifying participants. Anonymity and confidentiality are different: a researcher may know a participant's identity while keeping it confidential.",
                  },
                  {
                    title: "Minimising harm",
                    description:
                      "Researchers should consider physical, emotional, social, professional and legal risks that participation may create.",
                  },
                  {
                    title: "Ethical approval",
                    description:
                      "Where required by the institution or applicable rules, obtain ethics approval before recruitment or data collection begins.",
                  },
                  {
                    title: "Secure data handling",
                    description:
                      "Collect only necessary information, store it securely and follow applicable data protection and institutional requirements.",
                  },
                ].map((item) => (
                  <div key={item.title}>
                    <h3 className="font-semibold text-[#172b3a]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#66737b]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-xl border border-[#d8cbb1] bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Important ethical point
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  Do not begin interviews or surveys involving human
                  participants until you have checked the relevant
                  institutional ethics requirements. A consent form
                  alone does not replace ethical review where approval
                  is required.
                </p>
              </div>
            </section>

            <section id="analysis" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                08 · Making sense of evidence
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Analysing research data
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Data collection produces information. Analysis helps
                the researcher interpret that information and connect
                the findings to the research questions and objectives.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Qualitative analysis
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Qualitative data may be analysed by organising
                    responses, identifying recurring ideas and examining
                    patterns in participants&apos; experiences.
                  </p>
                  <p className="mt-3 text-sm text-[#947746]">
                    Example: Grouping interview responses into themes
                    such as awareness, cost, distance and procedural
                    difficulty.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3b]">
                    Quantitative analysis
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Quantitative data may be organised and analysed
                    using numerical summaries and suitable statistical
                    methods.
                  </p>
                  <p className="mt-3 text-sm text-[#947746]">
                    Example: Calculating the proportion of respondents
                    who report awareness of a particular legal service.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Interpreting findings
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Interpretation considers what the findings mean,
                    how they relate to existing research and what
                    conclusions can reasonably be supported.
                  </p>
                </div>
              </div>

              <div className="mt-7 rounded-xl bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Findings are not automatically conclusions
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  A numerical pattern or interview response does not
                  establish a legal conclusion by itself. Researchers
                  must consider the quality of the data, limitations
                  of the method and relationship between evidence
                  and the research question.
                </p>
              </div>
            </section>

            <section id="strengths" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                09 · Evaluating the approach
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Strengths and limitations
              </h2>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-xl border border-[#d8cbb1] bg-[#f0ece2] p-6">
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Strengths
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm leading-7 text-[#66737b]">
                    <li>Helps investigate law in practice.</li>
                    <li>Can capture experiences that legal texts do not show.</li>
                    <li>Provides evidence about institutional processes.</li>
                    <li>Can identify patterns and practical barriers.</li>
                    <li>Can complement doctrinal legal analysis.</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Limitations
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm leading-7 text-[#66737b]">
                    <li>May require time, funding and access to participants.</li>
                    <li>Can be affected by sampling and response bias.</li>
                    <li>Raises ethical and privacy responsibilities.</li>
                    <li>Findings may not be generalisable to wider populations.</li>
                    <li>Data collection and analysis require appropriate skills.</li>
                  </ul>
                </div>
              </div>

              <p className="mt-6 leading-8 text-[#52616a]">
                The quality of empirical research depends on the
                suitability of the design, reliability of the data
                collection process, transparency of analysis and
                honesty about limitations.
              </p>
            </section>

            <section id="mistakes" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                10 · What to avoid
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Common mistakes
              </h2>

              <div className="space-y-5">
                {[
                  {
                    title: "Choosing a method before defining the question",
                    description:
                      "The research question should guide the method, not the other way around.",
                  },
                  {
                    title: "Using an unsuitable sample",
                    description:
                      "Participant selection must match the study's purpose and support the conclusions being made.",
                  },
                  {
                    title: "Asking leading questions",
                    description:
                      "Questions should avoid pushing participants towards a preferred answer.",
                  },
                  {
                    title: "Ignoring ethical responsibilities",
                    description:
                      "Consent, confidentiality, risks and institutional approval must be considered before data collection.",
                  },
                  {
                    title: "Treating correlation as causation",
                    description:
                      "A relationship between two variables does not automatically establish that one caused the other.",
                  },
                  {
                    title: "Generalising beyond the evidence",
                    description:
                      "Conclusions must reflect the sample, method, setting and limitations of the research.",
                  },
                  {
                    title: "Collecting data without a clear analysis plan",
                    description:
                      "Researchers should know how collected information will help answer the research questions.",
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
                  Research problem
                </p>
                <p className="mt-3 font-serif text-2xl leading-9">
                  Understanding the experiences of individuals
                  attempting to access legal aid services in a
                  selected district.
                </p>
              </div>

              <div className="mt-7 space-y-6">
                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 1: Formulate a research question
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Write one question that focuses on the practical
                    experiences of individuals seeking legal aid.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 2: Choose a research approach
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Decide whether qualitative, quantitative or
                    mixed-methods research would best address
                    the question. Explain why.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 3: Select a data collection method
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Consider whether interviews, questionnaires
                    or another method would provide relevant evidence.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 4: Identify ethical issues
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Consider consent, confidentiality, participant
                    privacy and possible risks.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 5: Plan the analysis
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Explain how the collected information could be
                    organised and analysed to answer the question.
                  </p>
                </div>
              </div>

              <details className="mt-7 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                <summary className="cursor-pointer font-semibold text-[#172b3a]">
                  Reveal one possible research design
                </summary>

                <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                  <p className="font-semibold text-[#947746]">
                    Possible research question
                  </p>
                  <p className="mt-2">
                    What difficulties do individuals experience when
                    attempting to access legal aid services in the
                    selected district?
                  </p>

                  <p className="mt-5 font-semibold text-[#947746]">
                    Possible approach
                  </p>
                  <p className="mt-2">
                    A qualitative design using semi-structured
                    interviews could help explore participants&apos;
                    experiences in detail.
                  </p>

                  <p className="mt-5 font-semibold text-[#947746]">
                    Possible sampling approach
                  </p>
                  <p className="mt-2">
                    Purposive sampling could be used to recruit
                    individuals with relevant experience of attempting
                    to access legal aid services.
                  </p>

                  <p className="mt-5 font-semibold text-[#947746]">
                    Ethical considerations
                  </p>
                  <p className="mt-2">
                    Obtain appropriate ethical approval where required,
                    explain participation clearly, obtain informed
                    consent and protect identifying information.
                  </p>

                  <p className="mt-5 font-semibold text-[#947746]">
                    Possible analysis
                  </p>
                  <p className="mt-2">
                    Interview responses could be organised into themes
                    such as awareness, application procedures,
                    accessibility and communication difficulties.
                  </p>

                  <p className="mt-5">
                    This is an illustrative design. The actual
                    methodology would depend on the research scope,
                    participant access and institutional requirements.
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
                      "1. What is the central focus of empirical research?",
                    answer:
                      "Investigating questions using observations, experiences or systematically collected evidence.",
                    explanation:
                      "Empirical research uses evidence gathered or examined through a structured process.",
                  },
                  {
                    question:
                      "2. What is the main difference between qualitative and quantitative research?",
                    answer:
                      "Qualitative research explores meanings and experiences, while quantitative research examines numerical information and patterns.",
                    explanation:
                      "Both can be used in legal research, depending on the question and research design.",
                  },
                  {
                    question:
                      "3. Which sampling method selects participants because of their relevant knowledge or experience?",
                    answer: "Purposive sampling.",
                    explanation:
                      "It is commonly used in qualitative research when specific participant characteristics are relevant.",
                  },
                  {
                    question:
                      "4. Does informed consent automatically replace institutional ethical approval?",
                    answer: "No.",
                    explanation:
                      "Ethical approval may be separately required by the institution or applicable research rules.",
                  },
                  {
                    question:
                      "5. What does it mean to generalise beyond the evidence?",
                    answer:
                      "Making conclusions that the collected data and research design do not adequately support.",
                    explanation:
                      "Researchers must recognise sampling limitations and avoid claiming that findings represent groups they did not properly study.",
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
                From empirical to comparative research
              </h2>

              <p className="mt-3 leading-7 text-[#66737b]">
                You have explored how legal research can investigate
                law in practice through evidence and social experiences.
                The next topic examines comparative legal research
                and how legal systems, rules and institutions can
                be studied alongside one another.
              </p>

              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/legal-research-hub/doctrinal-legal-research"
                  className="inline-flex items-center rounded-full border border-[#cfc5b3] px-5 py-3 text-sm text-[#53616a] transition hover:border-[#a0844f] hover:text-[#947746]"
                >
                  ← Previous topic
                </Link>

                <Link
                  href="/legal-research-hub/comparative-legal-research"
                  className="inline-flex items-center rounded-full bg-[#172b3a] px-5 py-3 text-sm text-white transition hover:bg-[#263e50]"
                >
                  Next topic →
                </Link>
              </div>
            </section>

            <p className="mt-8 text-xs leading-6 text-[#92938c]">
              Editorial note: This is an introductory educational resource.
              Research involving human participants must follow applicable
              institutional and ethical requirements. Examples are
              illustrative and do not replace formal research ethics
              guidance. Academic and editorial review is required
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
