
import Link from "next/link";

export const metadata = {
  title: "Doctrinal Legal Research | JurisGuide",
  description:
    "Understand doctrinal legal research, legal authorities, statutory interpretation, case-law analysis and legal reasoning.",
};

const sections = [
  { id: "meaning", title: "Understanding doctrinal research" },
  { id: "features", title: "Key characteristics" },
  { id: "sources", title: "Sources of doctrinal research" },
  { id: "process", title: "The research process" },
  { id: "legislation", title: "Researching legislation" },
  { id: "cases", title: "Researching case law" },
  { id: "interpretation", title: "Legal interpretation and analysis" },
  { id: "strengths", title: "Strengths and limitations" },
  { id: "mistakes", title: "Common mistakes" },
  { id: "exercise", title: "Practical exercise" },
  { id: "knowledge-check", title: "Test your understanding" },
];

export default function DoctrinalLegalResearchPage() {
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
          <span className="text-[#9b8050]">Doctrinal Legal Research</span>
        </div>

        <section className="mb-16 max-w-4xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#a0844f]">
            Topic 04 · Research Methodology
          </p>

          <h1 className="mb-6 font-serif text-4xl leading-tight text-[#172b3a] md:text-6xl">
            Doctrinal Legal Research
          </h1>

          <p className="max-w-3xl text-lg leading-8 text-[#64717a]">
            Doctrinal research examines law through legal rules, principles,
            legislation, judicial decisions and authoritative legal
            materials. It focuses on understanding, interpreting and
            analysing the law as expressed through recognised legal sources.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Legal Methodology
            </span>
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Legal Authorities
            </span>
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Legal Analysis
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
                <li>Understand the meaning and purpose of doctrinal legal research.</li>
                <li>Identify primary and secondary legal sources.</li>
                <li>Locate and evaluate legislation and judicial decisions.</li>
                <li>Understand the role of statutory interpretation.</li>
                <li>Analyse judicial reasoning and legal principles.</li>
                <li>Recognise the strengths and limitations of doctrinal research.</li>
                <li>Apply a structured approach to a legal research problem.</li>
              </ul>
            </section>

            <section id="meaning" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                01 · The foundation
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Understanding doctrinal research
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Doctrinal legal research is an approach that studies legal
                rules, principles and concepts by examining authoritative
                legal materials. It is often described as research about
                what the law is, how it operates within its legal framework
                and how different legal authorities relate to one another.
              </p>

              <p className="mb-5 leading-8 text-[#52616a]">
                The researcher identifies relevant legal issues, locates
                applicable authorities, interprets their meaning and
                develops a reasoned understanding of the legal position.
              </p>

              <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                  A simple example
                </p>
                <p className="mt-3 font-serif text-xl leading-8 text-[#172b3a]">
                  What legal protections are available against
                  discrimination in employment under Indian law?
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  A doctrinal researcher could examine constitutional
                  provisions, relevant legislation, judicial decisions
                  and scholarly commentary to analyse the legal framework.
                </p>
              </div>

              <h3 className="mb-3 mt-8 font-semibold text-[#172b3a]">
                What does doctrinal research investigate?
              </h3>

              <ul className="space-y-3 text-sm leading-7 text-[#66737b]">
                <li>The meaning and scope of legal rules.</li>
                <li>The relationship between legislation and judicial decisions.</li>
                <li>The development of legal principles through case law.</li>
                <li>Conflicts, gaps or inconsistencies within legal frameworks.</li>
                <li>The interpretation and application of legal provisions.</li>
              </ul>
            </section>

            <section id="features" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                02 · Understanding the approach
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Key characteristics
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Focus on legal materials
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    The central materials are legal authorities such as
                    statutes, regulations, judgments and other recognised
                    sources of law.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Interpretation of legal rules
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Researchers examine the meaning, scope and application
                    of legal provisions rather than merely reproducing
                    their wording.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Systematic legal analysis
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Relevant authorities are organised and examined
                    to establish how legal rules work together.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Critical evaluation
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Doctrinal research can identify ambiguity,
                    inconsistency, uncertainty and possible areas
                    for legal reform.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Reliance on authority
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    The legal effect and relevance of a source must
                    be evaluated in context, including its jurisdiction,
                    status and subsequent treatment.
                  </p>
                </div>
              </div>
            </section>

            <section id="sources" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                03 · Research materials
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Sources of doctrinal research
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Doctrinal research depends on identifying relevant legal
                authorities and supporting materials. A useful starting
                point is to distinguish primary sources from secondary
                sources.
              </p>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-xl border border-[#d8cbb1] bg-[#f0ece2] p-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#947746]">
                    Primary sources
                  </p>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Sources of law
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm leading-7 text-[#66737b]">
                    <li>Constitutional provisions</li>
                    <li>Acts and statutes</li>
                    <li>Rules and regulations</li>
                    <li>Judicial decisions</li>
                    <li>Other recognised legal instruments</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#947746]">
                    Secondary sources
                  </p>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Analysis of law
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm leading-7 text-[#66737b]">
                    <li>Textbooks and legal commentaries</li>
                    <li>Academic journal articles</li>
                    <li>Research papers and dissertations</li>
                    <li>Legal encyclopaedias</li>
                    <li>Expert analysis and scholarly publications</li>
                  </ul>
                </div>
              </div>

              <p className="mt-6 leading-8 text-[#52616a]">
                The distinction is important, but the authority of a source
                depends on the legal system and research question. Secondary
                materials can help locate and understand primary authorities,
                but they should not be treated as substitutes where the
                actual legal text or judgment needs to be examined.
              </p>

              <h3 className="mb-4 mt-8 font-semibold text-[#172b3a]">
                Useful Indian legal research portals
              </h3>

              <div className="space-y-4">
                <div className="rounded-lg border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <a
                    href="https://www.indiacode.nic.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#947746] hover:underline"
                  >
                    India Code →
                  </a>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    An official resource for accessing central legislation
                    and related legal materials.
                  </p>
                </div>

                <div className="rounded-lg border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <a
                    href="https://www.sci.gov.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#947746] hover:underline"
                  >
                    Supreme Court of India →
                  </a>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Official information, judgments and other court
                    resources.
                  </p>
                </div>

                <div className="rounded-lg border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <a
                    href="https://egazette.gov.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#947746] hover:underline"
                  >
                    e-Gazette of India →
                  </a>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Official Gazette publications and notifications.
                  </p>
                </div>

                <div className="rounded-lg border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                  <a
                    href="https://indiankanoon.org/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#947746] hover:underline"
                  >
                    Indian Kanoon →
                  </a>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    A searchable legal research resource. Verify important
                    authorities against official or authoritative sources.
                  </p>
                </div>
              </div>
            </section>

            <section id="process" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                04 · Conducting the research
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                The doctrinal research process
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Doctrinal research is not simply a process of collecting
                statutes and judgments. It requires a structured method
                of identifying, evaluating and analysing legal authorities.
              </p>

              <div className="space-y-4">
                {[
                  {
                    number: "01",
                    title: "Identify the legal issue",
                    description:
                      "Define the legal problem and the precise issue that requires investigation.",
                  },
                  {
                    number: "02",
                    title: "Define the scope",
                    description:
                      "Establish the relevant jurisdiction, time period, legal subject and boundaries.",
                  },
                  {
                    number: "03",
                    title: "Locate legal authorities",
                    description:
                      "Find relevant legislation, judicial decisions and other recognised legal materials.",
                  },
                  {
                    number: "04",
                    title: "Evaluate the authorities",
                    description:
                      "Check their legal status, jurisdiction, relevance, currency and subsequent treatment.",
                  },
                  {
                    number: "05",
                    title: "Interpret and analyse",
                    description:
                      "Examine the wording, reasoning, principles and relationship between authorities.",
                  },
                  {
                    number: "06",
                    title: "Develop a legal argument",
                    description:
                      "Organise the findings into a coherent and properly supported analysis.",
                  },
                  {
                    number: "07",
                    title: "Reach a reasoned conclusion",
                    description:
                      "Answer the research question based on the authorities and analysis.",
                  },
                ].map((step) => (
                  <div
                    key={step.number}
                    className="flex gap-4 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5"
                  >
                    <span className="font-serif text-xl text-[#a0844f]">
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
            </section>

            <section id="legislation" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                05 · Examining statutory law
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Researching legislation
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Legislation is a central source in many doctrinal research
                projects. Researchers must examine more than the title
                of an Act or an isolated section. They need to understand
                the provision within its wider statutory and legal context.
              </p>

              <h3 className="mb-4 font-semibold text-[#172b3a]">
                What should you examine?
              </h3>

              <ul className="space-y-3 text-sm leading-7 text-[#66737b]">
                <li>The purpose and scope of the legislation.</li>
                <li>The definitions used in the Act.</li>
                <li>The relevant sections and their wording.</li>
                <li>Conditions, exceptions and limitations.</li>
                <li>Related provisions and other applicable legislation.</li>
                <li>Amendments, commencement and current legal status.</li>
                <li>Judicial interpretation of the provisions.</li>
              </ul>

              <div className="mt-7 rounded-xl bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Example
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  A researcher studying contractual obligations may
                  examine relevant provisions of the Indian Contract
                  Act, 1872. The researcher should also consider relevant
                  judicial interpretations and verify the current
                  statutory text rather than relying on an outdated
                  reproduction.
                </p>
              </div>
            </section>

            <section id="cases" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                06 · Examining judicial decisions
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Researching case law
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Judicial decisions help researchers understand how courts
                interpret legislation, apply legal principles and resolve
                disputes. A doctrinal researcher must analyse the reasoning
                of a judgment rather than simply collect case names.
              </p>

              <h3 className="mb-4 font-semibold text-[#172b3a]">
                Important elements of a judgment
              </h3>

              <div className="space-y-4">
                {[
                  ["Facts", "The material circumstances relevant to the dispute."],
                  ["Issues", "The legal questions that the court must decide."],
                  ["Arguments", "The submissions made by the parties."],
                  ["Decision", "The outcome reached by the court."],
                  ["Ratio decidendi", "The legal principle necessary to the decision."],
                  ["Obiter dicta", "Observations that are not essential to the decision, though they may have persuasive value."],
                  ["Reasoning", "The explanation connecting the legal rules, facts and conclusion."],
                ].map(([term, description]) => (
                  <div key={term} className="border-b border-[#e5dfd3] pb-4">
                    <h3 className="font-semibold text-[#172b3a]">{term}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#66737b]">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-6 leading-8 text-[#52616a]">
                The binding or persuasive effect of a judgment depends
                on the jurisdiction, court hierarchy, applicable legal
                rules and the way the decision has been treated in
                subsequent cases. Do not assume that every observation
                in a judgment has the same precedential status.
              </p>
            </section>

            <section id="interpretation" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                07 · Moving beyond description
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Legal interpretation and analysis
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Finding a legal provision is only the starting point.
                The researcher must consider what it means, how it
                operates and how it relates to other legal authorities.
              </p>

              <h3 className="mb-4 font-semibold text-[#172b3a]">
                Areas of legal analysis
              </h3>

              <div className="space-y-5">
                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Statutory interpretation
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Examines the meaning of legislative language using
                    relevant interpretative principles, statutory context
                    and applicable judicial decisions.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Precedent analysis
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Examines the legal principle established by a decision,
                    its authority and its relationship with other judgments.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Identifying legal conflicts
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Investigates inconsistencies, competing interpretations
                    or tensions between legal rules and authorities.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Critical evaluation
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Considers whether the existing legal position is
                    coherent, adequate or in need of further development.
                  </p>
                </div>
              </div>

              <div className="mt-7 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                  Description versus analysis
                </p>
                <p className="text-sm font-semibold text-[#172b3a]">
                  Descriptive statement
                </p>
                <p className="mt-2 text-sm leading-7 text-[#66737b]">
                  The legislation contains a provision addressing
                  a particular legal issue.
                </p>

                <div className="my-5 border-t border-[#e5dfd3]" />

                <p className="text-sm font-semibold text-[#172b3a]">
                  Analytical statement
                </p>
                <p className="mt-2 text-sm leading-7 text-[#66737b]">
                  The provision must be examined alongside its definitions,
                  exceptions and judicial interpretation to determine
                  the scope of the legal protection it provides.
                </p>
              </div>
            </section>

            <section id="strengths" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                08 · Evaluating the method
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
                    <li>Provides systematic understanding of legal rules.</li>
                    <li>Helps clarify legal principles and their application.</li>
                    <li>Can identify gaps and inconsistencies in law.</li>
                    <li>Supports interpretation and development of legal arguments.</li>
                    <li>Can be conducted using accessible documentary sources.</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Limitations
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm leading-7 text-[#66737b]">
                    <li>May not reveal how law operates in everyday practice.</li>
                    <li>May not capture the experiences of affected individuals.</li>
                    <li>Can be limited by incomplete or conflicting authorities.</li>
                    <li>Requires careful interpretation and evaluation.</li>
                    <li>May need empirical evidence to answer practical questions.</li>
                  </ul>
                </div>
              </div>

              <p className="mt-6 leading-8 text-[#52616a]">
                These limitations do not make doctrinal research
                inferior. They indicate that the research method must
                match the question being investigated. If a project
                asks how people experience a legal system, doctrinal
                analysis alone may not provide a complete answer.
              </p>
            </section>

            <section id="mistakes" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                09 · What to avoid
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Common mistakes
              </h2>

              <div className="space-y-5">
                {[
                  {
                    title: "Relying only on textbooks",
                    description:
                      "Secondary sources are useful, but researchers should examine the relevant primary legal authorities.",
                  },
                  {
                    title: "Using outdated legislation",
                    description:
                      "Check amendments, commencement provisions and current legal status before relying on a statutory text.",
                  },
                  {
                    title: "Treating every judgment as binding",
                    description:
                      "The authority of a decision depends on the court, jurisdiction, legal issue and precedential rules.",
                  },
                  {
                    title: "Summarising without analysing",
                    description:
                      "A research paper should explain the significance and relationship of authorities, not merely list them.",
                  },
                  {
                    title: "Ignoring conflicting authorities",
                    description:
                      "Relevant differences, contrary decisions and later developments must be investigated.",
                  },
                  {
                    title: "Making unsupported conclusions",
                    description:
                      "Legal arguments should be supported by relevant authority and reasoned analysis.",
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
                10 · Put it into practice
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Practical exercise
              </h2>

              <div className="rounded-xl bg-[#172b3a] p-6 text-[#f6f3eb]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#c5ad7f]">
                  Research problem
                </p>
                <p className="mt-3 font-serif text-2xl leading-9">
                  Understanding the legal framework governing
                  consumer protection against misleading advertisements
                  in India.
                </p>
              </div>

              <div className="mt-7 space-y-6">
                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 1: Identify the primary sources
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Identify the legislation, rules and judicial
                    decisions that may be relevant to this issue.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 2: Locate authoritative materials
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Use an official legal portal to locate the
                    relevant statutory materials. Record their
                    exact titles and current status.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 3: Analyse a judicial decision
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Select a relevant judgment and identify its
                    material facts, legal issues, reasoning and
                    central legal principle.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 4: Develop an argument
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Explain how the selected statutory provisions
                    and judicial decisions work together to address
                    the research problem.
                  </p>
                </div>
              </div>

              <details className="mt-7 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                <summary className="cursor-pointer font-semibold text-[#172b3a]">
                  Reveal a possible research approach
                </summary>

                <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                  <p>
                    A researcher could begin by examining the Consumer
                    Protection Act, 2019 and relevant subordinate
                    legislation, then locate judicial decisions
                    addressing misleading advertisements and related
                    consumer protection issues.
                  </p>

                  <p className="mt-3">
                    The researcher should verify the current statutory
                    text, applicable rules, relevant provisions and
                    judicial treatment. Secondary literature may help
                    identify debates and interpretative questions.
                  </p>

                  <p className="mt-3">
                    The final analysis should explain the relationship
                    between the legal provisions and judicial reasoning,
                    identify any uncertainties and answer the research
                    question using verified authorities.
                  </p>
                </div>
              </details>
            </section>

            <section id="knowledge-check" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                11 · Check your understanding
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
                      "1. What is the central focus of doctrinal legal research?",
                    answer:
                      "The systematic study and analysis of legal rules, principles and authorities.",
                    explanation:
                      "It examines law through recognised legal materials such as legislation, judicial decisions and other relevant sources.",
                  },
                  {
                    question:
                      "2. Which of the following is a primary legal source?",
                    answer: "A statute or judicial decision.",
                    explanation:
                      "Primary sources contain legal materials that establish or express law. Textbooks and academic articles are generally secondary sources.",
                  },
                  {
                    question:
                      "3. Why should a researcher examine the ratio decidendi of a judgment?",
                    answer:
                      "To identify the legal principle necessary to the decision.",
                    explanation:
                      "It helps the researcher understand the central legal reasoning and precedential significance of the case.",
                  },
                  {
                    question:
                      "4. Is collecting and summarising judgments sufficient for strong doctrinal research?",
                    answer: "No.",
                    explanation:
                      "The researcher must interpret, compare and critically analyse relevant authorities to develop a reasoned legal argument.",
                  },
                  {
                    question:
                      "5. What is one important limitation of doctrinal research?",
                    answer:
                      "It may not reveal how law operates in actual social practice.",
                    explanation:
                      "Questions about lived experiences, behaviour or practical outcomes may require empirical or socio-legal methods.",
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
                From doctrinal to empirical research
              </h2>

              <p className="mt-3 leading-7 text-[#66737b]">
                You have explored how legal rules and authorities can
                be studied through doctrinal research. The next topic
                examines empirical and socio-legal research, which
                investigates law in practice and its relationship
                with society.
              </p>

              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/legal-research-hub/research-questions-aims-and-objectives"
                  className="inline-flex items-center rounded-full border border-[#cfc5b3] px-5 py-3 text-sm text-[#53616a] transition hover:border-[#a0844f] hover:text-[#947746]"
                >
                  ← Previous topic
                </Link>

                <Link
                  href="/legal-research-hub/empirical-and-socio-legal-research"
                  className="inline-flex items-center rounded-full bg-[#172b3a] px-5 py-3 text-sm text-white transition hover:bg-[#263e50]"
                >
                  Next topic →
                </Link>
              </div>
            </section>

            <p className="mt-8 text-xs leading-6 text-[#92938c]">
              Editorial note: This is an introductory educational resource.
              Legal authority, statutory status and jurisdiction-specific
              requirements must be verified before use. Examples are
              illustrative. Formal academic and editorial review is
              required before publication.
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
