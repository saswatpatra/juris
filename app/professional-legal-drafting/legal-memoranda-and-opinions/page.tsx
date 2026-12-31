
/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";

export const metadata = {
  title: "Drafting Legal Memoranda and Opinions | JurisGuide",
  description:
    "Learn how to research, structure and draft legal memoranda and opinions through clear legal analysis, application of law and reasoned conclusions.",
};

const sections = [
  { id: "understanding", title: "Understanding legal memoranda and opinions" },
  { id: "purpose", title: "Purpose and importance" },
  { id: "differences", title: "Memoranda, opinions and legal advice" },
  { id: "instructions", title: "Understanding instructions and issues" },
  { id: "research", title: "Legal research and authority" },
  { id: "structure", title: "Structure of a legal memorandum" },
  { id: "analysis", title: "Developing legal analysis" },
  { id: "opinions", title: "Drafting a legal opinion" },
  { id: "language", title: "Language, clarity and professional standards" },
  { id: "mistakes", title: "Common drafting mistakes" },
  { id: "exercise", title: "Practical drafting exercise" },
  { id: "test", title: "Test your understanding" },
];

export default function LegalMemorandaAndOpinionsPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="font-serif text-2xl font-semibold">
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-[#172b3a]/65 md:flex">
            <Link href="/" className="hover:text-[#b69a65]">Home</Link>
            <Link href="/academic-writing" className="hover:text-[#b69a65]">Academic Writing</Link>
            <Link href="/citation-and-referencing" className="hover:text-[#b69a65]">Citation</Link>
            <Link href="/legal-research-hub" className="hover:text-[#b69a65]">Legal Research</Link>
            <Link href="/professional-legal-drafting" className="text-[#9b8050]">Legal Drafting</Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 pt-8 lg:px-10">
        <div className="text-sm text-[#172b3a]/50">
          <Link href="/" className="hover:text-[#b69a65]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/professional-legal-drafting" className="hover:text-[#b69a65]">
            Professional Legal Drafting
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#172b3a]/80">Legal Memoranda and Opinions</span>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-14 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8050]">
              <span className="h-px w-9 bg-[#b69a65]" />
              Topic 08 · Professional Legal Drafting
            </div>

            <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-[1.13] tracking-tight sm:text-6xl">
              Drafting Legal Memoranda and Opinions
              <span className="text-[#b69a65]">.</span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-[#172b3a]/65">
              Legal memoranda and opinions communicate legal analysis
              to clients, colleagues, organisations and decision-makers.
              Learn how to identify legal issues, research relevant
              authorities, apply legal principles to facts and present
              conclusions in a clear and structured manner.
            </p>

            <div className="mt-10 flex flex-wrap gap-8 border-y border-[#172b3a]/10 py-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Section</p>
                <p className="mt-2 text-sm font-medium">Professional Skills</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Module</p>
                <p className="mt-2 text-sm font-medium">08 of 12</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Focus</p>
                <p className="mt-2 text-sm font-medium">Legal Analysis and Advice</p>
              </div>
            </div>
          </div>

          <aside className="h-fit border border-[#b69a65]/30 bg-[#fbf9f4] p-7">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              In this module
            </span>
            <h2 className="mt-4 font-serif text-2xl">What you will learn</h2>
            <ul className="mt-6 space-y-4 text-sm leading-6 text-[#172b3a]/65">
              {[
                "Understand legal memoranda and opinions",
                "Identify and frame legal issues",
                "Research relevant legal authorities",
                "Apply law to factual situations",
                "Present balanced legal analysis",
                "Communicate conclusions and recommendations",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-[#b69a65]">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 lg:grid-cols-[220px_1fr] lg:px-10">
        <aside className="h-fit lg:sticky lg:top-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
            On this page
          </p>
          <nav className="mt-5 space-y-1 border-l border-[#172b3a]/15">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="block py-2 pl-4 text-sm leading-5 text-[#172b3a]/55 transition hover:border-l-2 hover:border-[#b69a65] hover:text-[#172b3a]"
              >
                {section.title}
              </a>
            ))}
          </nav>
        </aside>

        <article className="min-w-0 max-w-3xl space-y-16">
          <section id="understanding" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">01 · Introduction</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Understanding legal memoranda and opinions
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A legal memorandum is a structured document that examines
              one or more legal questions. It generally identifies the
              relevant facts, states the legal issues, analyses applicable
              authorities and presents a reasoned conclusion.
            </p>

            <p className="mt-5 leading-8 text-[#172b3a]/70">
              A legal opinion is a professional assessment of a legal
              issue or situation. It may explain the legal position,
              evaluate risks, identify possible consequences and
              recommend a course of action within the scope of the
              instructions received.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#b69a65]/40 bg-[#fbf9f4] p-6">
                <h3 className="font-serif text-xl">Legal memorandum</h3>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                  Primarily examines legal questions through structured
                  research and analysis. It may be internal, advisory
                  or prepared for a particular assignment.
                </p>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <h3 className="font-serif text-xl">Legal opinion</h3>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                  Communicates a professional assessment of the legal
                  position, often including conclusions, risks and
                  recommendations.
                </p>
              </div>
            </div>

            <h3 className="mt-8 font-serif text-2xl">The role of legal analysis</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              These documents are not simply collections of legal
              provisions or case summaries. Their value lies in
              explaining how the law applies to a particular factual
              situation and what that means for the person seeking advice.
            </p>

            <div className="mt-8 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-8">
                The central task is to move from a legal question
                to a reasoned answer supported by facts, law and analysis.
              </p>
            </div>
          </section>

          <section id="purpose" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">02 · Purpose</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Purpose and importance
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Legal memoranda and opinions help individuals and
              organisations understand legal questions before making
              decisions. They also create a written record of the
              research, reasoning and advice provided.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  title: "Clarifying legal questions",
                  description:
                    "Defines the issue that needs to be examined and prevents research from becoming unfocused.",
                },
                {
                  title: "Supporting decision-making",
                  description:
                    "Explains the legal position and relevant risks so that informed decisions can be made.",
                },
                {
                  title: "Assessing legal exposure",
                  description:
                    "Identifies possible legal consequences, uncertainties and areas requiring further investigation.",
                },
                {
                  title: "Recording legal research",
                  description:
                    "Provides an organised account of the authorities considered and the reasoning followed.",
                },
                {
                  title: "Communicating professional advice",
                  description:
                    "Presents conclusions and recommendations in a form that the intended reader can understand.",
                },
              ].map((item, index) => (
                <div key={item.title} className="flex gap-5 border-b border-[#172b3a]/10 pb-5">
                  <span className="font-serif text-2xl text-[#b69a65]">0{index + 1}</span>
                  <div>
                    <h3 className="font-serif text-xl">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="differences" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">03 · Understanding document types</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Memoranda, opinions and legal advice
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              These terms are sometimes used differently across law
              firms, organisations and jurisdictions. Their exact
              meaning depends on the assignment, intended audience
              and professional context.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  title: "Legal memorandum",
                  description:
                    "A structured examination of legal issues, authorities and arguments. It may be written for internal use or to support a particular legal assignment.",
                },
                {
                  title: "Legal opinion",
                  description:
                    "A reasoned professional assessment of a legal question, often directed to a client or decision-maker.",
                },
                {
                  title: "Legal advice",
                  description:
                    "Guidance communicated to a person about their legal position, options, risks or possible next steps.",
                },
                {
                  title: "Research memorandum",
                  description:
                    "A document focused on researching and analysing a defined legal question, often for use by another legal professional.",
                },
                {
                  title: "Case memorandum",
                  description:
                    "A focused document analysing a particular case, its legal principles and its relevance to an issue.",
                },
              ].map((item, index) => (
                <div key={item.title} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                  <span className="text-xs font-semibold text-[#b69a65]">0{index + 1}</span>
                  <h3 className="mt-3 font-serif text-xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">{item.description}</p>
                </div>
              ))}
            </div>

            <p className="mt-7 text-sm leading-7 text-[#172b3a]/55">
              A memorandum does not automatically have to be neutral,
              nor does every opinion follow one universal format.
              The instructions and professional context determine
              the appropriate approach.
            </p>
          </section>

          <section id="instructions" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">04 · Defining the assignment</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Understanding instructions and issues
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Before researching or drafting, establish exactly what
              the reader needs to know. An unclear assignment can lead
              to unnecessary research, irrelevant discussion or
              conclusions that do not answer the actual question.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Identify the intended reader</h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Determine whether the document is intended for a client,
              supervising lawyer, organisation, internal department
              or another decision-maker. The reader's legal knowledge
              and practical needs influence the level of explanation.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Understand the factual background</h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Collect the relevant facts, dates, documents and
              communications. Separate confirmed facts from disputed
              information, assumptions and missing details.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Frame the legal issues</h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Convert the client's concern into specific legal
              questions. Each question should be capable of being
              researched and answered using relevant law and facts.
            </p>

            <div className="mt-8 border border-[#b69a65]/30 bg-[#fbf9f4] p-7">
              <h3 className="font-serif text-xl">Example: turning a concern into a legal question</h3>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                General concern
              </p>
              <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                "A supplier has failed to deliver goods after receiving an advance payment."
              </p>
              <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                More focused legal questions
              </p>
              <ul className="mt-3 space-y-3 text-sm leading-7 text-[#172b3a]/65">
                <li>• What obligations arise under the agreement?</li>
                <li>• Has the supplier breached an applicable contractual obligation?</li>
                <li>• What remedies may be available under the contract and applicable law?</li>
                <li>• What evidence is needed to assess the position?</li>
              </ul>
            </div>

            <h3 className="mt-8 font-serif text-2xl">Confirm the scope</h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Clarify the jurisdiction, relevant period, questions
              to be answered and any limitations on the assignment.
              If important facts are missing, identify them instead
              of silently making assumptions.
            </p>
          </section>

          <section id="research" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">05 · Legal research</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Legal research and authority
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A reliable memorandum or opinion depends on accurate
              research. Relevant legislation, judicial decisions,
              procedural rules and other authoritative materials
              must be identified and evaluated.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Identify relevant legal sources</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                ["Legislation", "Acts, statutory provisions, delegated legislation and applicable rules."],
                ["Judicial decisions", "Relevant judgments and the legal principles established by courts."],
                ["Constitutional provisions", "Applicable constitutional provisions and principles."],
                ["Procedural rules", "Rules, regulations and practice directions governing the process."],
                ["Secondary sources", "Textbooks, journal articles and commentary that assist legal understanding."],
                ["Official materials", "Government notifications, official reports and relevant institutional publications."],
              ].map(([title, description]) => (
                <div key={title} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-serif text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">{description}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-8 font-serif text-2xl">Verify legal authorities</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Confirm that the legislation or rule is current and applicable.</li>
              <li>• Check whether a judgment has been appealed, reversed, overruled or distinguished.</li>
              <li>• Identify the court and the authority of the decision.</li>
              <li>• Verify the relevant paragraph, section or page reference.</li>
              <li>• Check the territorial and subject-matter relevance of the authority.</li>
              <li>• Distinguish binding authority from persuasive material.</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">India-first research resources</h3>
            <div className="mt-5 space-y-3">
              {[
                ["India Code", "https://www.indiacode.nic.in/", "Central legislation and statutory materials."],
                ["Supreme Court of India", "https://www.sci.gov.in/", "Official court information and judgments."],
                ["e-Gazette of India", "https://egazette.gov.in/", "Official Gazette notifications and publications."],
                ["Indian Kanoon", "https://indiankanoon.org/", "A useful legal research search platform; verify authorities against official or authoritative sources."],
              ].map(([name, url, description]) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col gap-2 border border-[#172b3a]/10 bg-[#fbf9f4] p-5 transition hover:border-[#b69a65]/50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <h3 className="font-medium">{name}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#172b3a]/55">{description}</p>
                  </div>
                  <span className="text-sm text-[#9b8050]">Visit source ↗</span>
                </a>
              ))}
            </div>

            <div className="mt-8 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-8">
                Research should answer the legal question, not simply
                accumulate authorities. Every source included should
                contribute to the analysis.
              </p>
            </div>
          </section>

          <section id="structure" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">06 · Document structure</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Structure of a legal memorandum
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A legal memorandum should be organised so that the reader
              can understand the question, relevant facts, governing
              law, analysis and conclusion without unnecessary effort.
              The exact format depends on the organisation and assignment.
            </p>

            <div className="mt-8 space-y-3">
              {[
                ["01", "Heading", "Identifies the recipient, author, date and subject of the memorandum, where appropriate."],
                ["02", "Question presented", "States the specific legal question or questions being examined."],
                ["03", "Brief answer", "Provides a concise preliminary answer where the chosen format requires it."],
                ["04", "Facts", "Summarises the relevant factual background and identifies important assumptions or gaps."],
                ["05", "Applicable law", "Explains the relevant legislation, cases and legal principles."],
                ["06", "Analysis or discussion", "Applies the legal principles to the facts and evaluates relevant arguments."],
                ["07", "Conclusion", "Answers the question based on the analysis."],
                ["08", "Recommendations or next steps", "Identifies practical options or further action where the assignment calls for them."],
                ["09", "References or authorities", "Provides accurate citations and references in the required format."],
              ].map(([number, title, description]) => (
                <div key={number} className="flex gap-5 border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <span className="font-serif text-xl text-[#b69a65]">{number}</span>
                  <div>
                    <h3 className="font-medium">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="mt-8 font-serif text-2xl">A note on structure</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Some organisations use a question, rule, application
              and conclusion format. Others use a more detailed
              memorandum structure. Follow the required format rather
              than treating one model as compulsory for every assignment.
            </p>
          </section>

          <section id="analysis" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">07 · Legal reasoning</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Developing legal analysis
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Legal analysis connects legal principles to the facts
              of a particular situation. It explains why an authority
              matters, how a rule applies and what arguments may
              affect the conclusion.
            </p>

            <h3 className="mt-8 font-serif text-2xl">The IRAC framework</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              IRAC is a commonly used learning and analysis framework:
              Issue, Rule, Application and Conclusion. It can help
              organise reasoning, although it is not a mandatory
              format for every professional memorandum.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                ["I", "Issue", "What legal question must be answered?"],
                ["R", "Rule", "What legal principle or authority applies?"],
                ["A", "Application", "How does the rule operate on the facts?"],
                ["C", "Conclusion", "What answer follows from the analysis?"],
              ].map(([letter, title, description]) => (
                <div key={letter} className="border border-[#b69a65]/30 bg-[#fbf9f4] p-6">
                  <span className="font-serif text-4xl text-[#b69a65]">{letter}</span>
                  <h3 className="mt-3 font-serif text-xl">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">{description}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-8 font-serif text-2xl">Consider competing arguments</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Strong legal analysis considers arguments on both sides.
              Identify the strongest interpretation supporting the
              client's position, but also examine contrary authorities,
              factual weaknesses and possible responses from the other side.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Distinguish law from assumptions</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Do not present an uncertain factual claim as established.
              If the outcome depends on a missing document, disputed
              event or unsettled legal question, explain that limitation.
            </p>

            <div className="mt-8 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-8">
                A conclusion is only as reliable as the facts,
                authorities and reasoning supporting it.
              </p>
            </div>
          </section>

          <section id="opinions" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">08 · Professional opinion</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Drafting a legal opinion
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A legal opinion communicates an assessment of a legal
              situation. It should answer the questions within the
              agreed scope, explain the basis of the assessment and
              identify material uncertainties.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Typical components</h3>
            <div className="mt-6 space-y-4">
              {[
                ["Instructions and scope", "What questions were referred for consideration and what is outside the scope?"],
                ["Factual background", "What facts and documents have been provided or independently verified?"],
                ["Questions for opinion", "Which legal issues must be answered?"],
                ["Applicable law", "Which legal rules and authorities govern the questions?"],
                ["Analysis", "How does the law apply to the established facts?"],
                ["Opinion or conclusion", "What is the reasoned assessment of the legal position?"],
                ["Risks and qualifications", "What uncertainties, factual dependencies or limitations affect the assessment?"],
                ["Recommendations", "What practical options or further steps may be considered?"],
              ].map(([title, description], index) => (
                <div key={title} className="flex gap-4 border-b border-[#172b3a]/10 pb-4">
                  <span className="text-sm font-semibold text-[#b69a65]">0{index + 1}</span>
                  <div>
                    <h3 className="font-medium">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="mt-8 font-serif text-2xl">Express conclusions carefully</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              The strength of the conclusion should reflect the
              strength of the available facts and legal authorities.
              Avoid guaranteeing outcomes or presenting a contested
              interpretation as settled law.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#b69a65]/40 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Careful conclusion</p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                  "On the facts and documents currently available,
                  there appears to be a reasonable basis to consider
                  a contractual claim, subject to verification of
                  the relevant agreement and limitation period."
                </p>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#172b3a]/40">Overstated conclusion</p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                  "You will definitely win the case and recover
                  the entire amount."
                </p>
              </div>
            </div>
          </section>

          <section id="language" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">09 · Professional communication</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Language, clarity and professional standards
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A memorandum or opinion should communicate complex legal
              material without making the reader work through unnecessary
              language. Professional writing requires precision,
              logical organisation and appropriate explanation.
            </p>

            <div className="mt-7 space-y-5">
              {[
                ["Be precise", "Use exact dates, amounts, statutory provisions and case references where relevant."],
                ["Be concise", "Remove repetition and unrelated background without omitting material facts."],
                ["Explain technical terms", "Define unfamiliar legal terminology when the intended reader needs clarification."],
                ["Use headings effectively", "Organise the document around the questions and stages of analysis."],
                ["Acknowledge uncertainty", "Identify missing information, conflicting authorities and unsettled legal questions."],
                ["Maintain confidentiality", "Handle client information and sensitive documents in accordance with professional obligations."],
              ].map(([title, description]) => (
                <div key={title} className="border-b border-[#172b3a]/10 pb-5">
                  <h3 className="font-serif text-xl">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">{description}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-8 font-serif text-2xl">Final review checklist</h3>
            <div className="mt-5 border border-[#b69a65]/30 bg-[#fbf9f4] p-7">
              <ul className="space-y-3 text-sm leading-7 text-[#172b3a]/65">
                {[
                  "The document answers the actual questions asked.",
                  "The factual background is accurate and properly qualified.",
                  "The relevant legal authorities have been verified.",
                  "The analysis explains how the law applies to the facts.",
                  "Contrary arguments and material risks have been considered.",
                  "The conclusions follow from the analysis.",
                  "Recommendations are within the scope of the assignment.",
                  "Citations and references are accurate and consistent.",
                  "Confidentiality and professional obligations have been considered.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-[#b69a65]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="mistakes" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">10 · Common mistakes</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Common drafting mistakes
            </h2>

            <div className="mt-7 space-y-4">
              {[
                [
                  "Failing to answer the actual question",
                  "Define the assignment and frame the legal issues before beginning research.",
                ],
                [
                  "Describing law without applying it",
                  "Explain how the relevant legal principles operate on the facts.",
                ],
                [
                  "Ignoring contrary authorities",
                  "Research competing arguments and explain why they do or do not affect the conclusion.",
                ],
                [
                  "Using outdated or unverified sources",
                  "Check current legislation, judgments and applicable procedural rules.",
                ],
                [
                  "Making unsupported assumptions",
                  "Identify missing facts and state any assumptions expressly.",
                ],
                [
                  "Giving an absolute conclusion",
                  "Qualify conclusions where the facts, law or evidence remain uncertain.",
                ],
                [
                  "Writing for the wrong audience",
                  "Adjust the level of technical detail and explanation to the intended reader.",
                ],
                [
                  "Including unnecessary material",
                  "Keep the document focused on the questions within the assignment.",
                ],
              ].map(([mistake, correction]) => (
                <div key={mistake} className="border border-[#172b3a]/10 p-6">
                  <h3 className="font-medium">{mistake}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                    <span className="font-medium text-[#9b8050]">Better approach:</span>{" "}
                    {correction}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="exercise" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">11 · Practical application</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Practical legal memorandum exercise
            </h2>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#fbf9f4] p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Scenario</span>
              <h3 className="mt-4 font-serif text-2xl">
                Assessing a potential breach of contract
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A business enters into a written agreement with a
                supplier for the delivery of equipment. The business
                pays an advance of ₹75,000. The supplier does not
                deliver the equipment by the agreed date. The supplier
                later states that delivery was delayed because of
                an unexpected supply problem.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                The business asks for a legal memorandum explaining
                its possible contractual position and available options.
              </p>

              <h4 className="mt-7 font-medium">Information to examine</h4>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
                <li>• The written agreement and delivery terms.</li>
                <li>• The agreed delivery date and any extension.</li>
                <li>• The advance payment record.</li>
                <li>• Communications about the delay.</li>
                <li>• Any contractual clause addressing delay or unexpected events.</li>
                <li>• Applicable legislation and relevant judicial decisions.</li>
              </ul>

              <h4 className="mt-8 font-medium">Your task</h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>Identify the legal questions raised by the facts.</li>
                <li>List the relevant documents and missing information.</li>
                <li>Research the contractual obligations and applicable law.</li>
                <li>Consider the supplier's possible explanation or defence.</li>
                <li>Analyse the business's possible remedies and risks.</li>
                <li>Prepare a structured memorandum with a reasoned conclusion.</li>
              </ol>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal a suggested memorandum outline
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    <strong className="text-[#172b3a]">Question presented:</strong>{" "}
                    What contractual rights and remedies may be available
                    to the business following the supplier's failure
                    to deliver the equipment by the agreed date?
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Facts:</strong>{" "}
                    Summarise the agreement, advance payment, delivery
                    deadline and subsequent communications. Identify
                    any facts that remain unverified.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Applicable law:</strong>{" "}
                    Research the relevant contract terms, applicable
                    statutory provisions and authoritative decisions.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Analysis:</strong>{" "}
                    Examine whether the delivery obligation was breached,
                    whether the supplier has a legally relevant explanation
                    and what contractual terms affect the position.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Conclusion:</strong>{" "}
                    Explain the possible remedies and the factual or
                    legal issues that must be resolved before making
                    a final recommendation.
                  </p>
                  <p>
                    The scenario does not establish that a breach has
                    occurred or that a particular remedy is available.
                    Those conclusions require examination of the full
                    agreement, evidence and applicable law.
                  </p>
                </div>
              </details>
            </div>
          </section>

          <section id="test" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">12 · Knowledge check</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Test your understanding
            </h2>

            <p className="mt-5 leading-8 text-[#172b3a]/65">
              Review each question and reveal the answer with its explanation.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  question: "1. What is the primary purpose of a legal memorandum?",
                  options: [
                    "To reproduce legislation",
                    "To examine legal questions through structured research and analysis",
                    "To replace a court judgment",
                    "To list unrelated legal topics",
                  ],
                  answer: "To examine legal questions through structured research and analysis.",
                  explanation:
                    "A memorandum identifies legal issues, examines relevant authorities and applies the law to the relevant facts.",
                },
                {
                  question: "2. What should be established before legal research begins?",
                  options: [
                    "The document's page count",
                    "The intended font",
                    "The instructions, factual background and legal issues",
                    "The final conclusion",
                  ],
                  answer: "The instructions, factual background and legal issues.",
                  explanation:
                    "Understanding the assignment prevents irrelevant research and ensures that the memorandum answers the correct questions.",
                },
                {
                  question: "3. What does the application stage in IRAC involve?",
                  options: [
                    "Listing legal rules only",
                    "Applying legal principles to the facts",
                    "Writing the document heading",
                    "Preparing the bibliography only",
                  ],
                  answer: "Applying legal principles to the facts.",
                  explanation:
                    "Application explains how the relevant legal rules operate in the particular factual situation.",
                },
                {
                  question: "4. Why should contrary authorities be considered?",
                  options: [
                    "To make the document longer",
                    "To avoid reaching any conclusion",
                    "To evaluate competing arguments and legal risks",
                    "To replace the relevant legislation",
                  ],
                  answer: "To evaluate competing arguments and legal risks.",
                  explanation:
                    "Considering contrary authorities produces a more balanced and reliable assessment.",
                },
                {
                  question: "5. What makes a legal opinion reliable?",
                  options: [
                    "An absolute guarantee of success",
                    "A conclusion supported by verified facts, relevant law and reasoned analysis",
                    "A large number of quotations",
                    "The use of complex language",
                  ],
                  answer: "A conclusion supported by verified facts, relevant law and reasoned analysis.",
                  explanation:
                    "A reliable opinion explains its reasoning and acknowledges material uncertainties and limitations.",
                },
              ].map((item, index) => (
                <div key={index} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6 sm:p-7">
                  <h3 className="font-medium leading-7">{item.question}</h3>
                  <ol className="mt-5 space-y-3 text-sm leading-6 text-[#172b3a]/65">
                    {item.options.map((option, optionIndex) => (
                      <li key={option}>
                        <span className="mr-2 text-[#b69a65]">
                          {String.fromCharCode(65 + optionIndex)}.
                        </span>
                        {option}
                      </li>
                    ))}
                  </ol>
                  <details className="mt-6 border-t border-[#172b3a]/10 pt-4">
                    <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                      Show answer and explanation
                    </summary>
                    <div className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                      <p>
                        <strong className="text-[#172b3a]">Answer:</strong>{" "}
                        {item.answer}
                      </p>
                      <p className="mt-2">{item.explanation}</p>
                    </div>
                  </details>
                </div>
              ))}
            </div>
          </section>

          <section className="border border-[#b69a65]/30 bg-[#fbf9f4] p-7 sm:p-9">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Module summary
            </span>
            <h2 className="mt-4 font-serif text-3xl">What you should take away</h2>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-[#172b3a]/65">
              <li>• Legal memoranda examine legal questions through research and structured analysis.</li>
              <li>• Legal opinions communicate a professional assessment of a legal position.</li>
              <li>• Clear instructions and accurate facts are essential before drafting.</li>
              <li>• Legal authorities must be relevant, current and properly verified.</li>
              <li>• Effective analysis connects legal principles to the factual situation.</li>
              <li>• Conclusions should reflect the evidence, law and limitations of the assignment.</li>
            </ul>
          </section>

          <div className="border-t border-[#172b3a]/10 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Content and review note
            </p>
            <p className="mt-4 text-sm leading-7 text-[#172b3a]/55">
              This is an introductory educational resource, not legal
              advice or a substitute for professional legal services.
              Memorandum and opinion formats vary by organisation,
              jurisdiction and assignment. Legal authorities, facts
              and procedural requirements must be verified before
              relying on them. Actual legal opinions should be prepared
              within the professional's competence and the agreed scope
              of instructions, with appropriate consideration of
              confidentiality and professional obligations.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-5 border-t border-[#172b3a]/10 pt-8 sm:flex-row sm:items-center">
            <Link
              href="/professional-legal-drafting/written-statements-and-replies"
              className="text-sm text-[#172b3a]/60 transition hover:text-[#9b8050]"
            >
              ← Previous: Written Statements and Replies
            </Link>
            <Link
              href="/professional-legal-drafting/legislative-and-policy-drafting"
              className="inline-flex items-center justify-center bg-[#172b3a] px-6 py-4 text-sm font-medium text-[#f6f3eb] transition hover:bg-[#294456]"
            >
              Next: Legislative and Policy Drafting
              <span className="ml-3">→</span>
            </Link>
          </div>
        </article>
      </div>

      <footer className="border-t border-[#172b3a]/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-8 text-sm text-[#172b3a]/50 sm:flex-row lg:px-10">
          <Link href="/" className="font-serif text-lg font-semibold text-[#172b3a]">
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>
          <p>Learn. Research. Write. Draft.</p>
          <p>© 2026 JurisGuide</p>
        </div>
      </footer>
    </main>
  );
}
