
"use client";

/* eslint-disable react/no-unescaped-entities */
import React from "react";
import Link from "next/link";

const contents = [
  ["01", "What is legal research for moot court?", "what-is-legal-research"],
  ["02", "Understanding the research objectives", "research-objectives"],
  ["03", "Identifying relevant legal sources", "legal-sources"],
  ["04", "Finding legislation and statutory provisions", "finding-legislation"],
  ["05", "Finding and analysing case law", "case-law"],
  ["06", "Using secondary legal sources", "secondary-sources"],
  ["07", "Evaluating the authority of sources", "evaluating-sources"],
  ["08", "Applying legal research to moot issues", "applying-research"],
  ["09", "Organising research and recording authorities", "organising-research"],
  ["10", "Practical research example", "practical-example"],
  ["11", "Practice exercise", "practice-exercise"],
  ["12", "Test your understanding", "knowledge-check"],
];

const questions = [
  {
    question: "What should guide legal research for a moot competition?",
    options: [
      "The number of sources collected",
      "The legal issues and questions arising from the proposition",
      "Only the arguments used by previous teams",
      "The personal opinions of participants",
    ],
    answer: 1,
    explanation:
      "Research should be driven by the issues in the proposition. This keeps the research focused on the law that can actually support or challenge the arguments.",
  },
  {
    question: "Which source generally contains the enacted text of a statute?",
    options: [
      "A newspaper article",
      "A social media post",
      "The official legislation or an authoritative legislative publication",
      "An informal student summary",
    ],
    answer: 2,
    explanation:
      "The enacted text should be checked against an official or authoritative legislative source, including amendments and commencement information where relevant.",
  },
  {
    question: "What is the purpose of checking whether a judgment has been overruled?",
    options: [
      "To make the research longer",
      "To determine whether the legal authority remains reliable and applicable",
      "To avoid reading the judgment",
      "To replace statutory research",
    ],
    answer: 1,
    explanation:
      "A decision may have been overruled, distinguished or affected by later authority. Its current legal status matters when relying on it.",
  },
  {
    question: "What is the main role of a secondary legal source?",
    options: [
      "To automatically replace legislation",
      "To provide explanation, commentary or analysis of the law",
      "To determine the final result of the moot",
      "To establish facts that are missing from the proposition",
    ],
    answer: 1,
    explanation:
      "Secondary sources such as textbooks and journal articles help explain legal concepts and identify relevant primary authorities.",
  },
  {
    question: "Why should a researcher maintain a record of legal authorities?",
    options: [
      "To avoid checking the original sources",
      "To make the memorial appear longer",
      "To track citations, propositions and the relevance of each authority",
      "To collect cases without analysing them",
    ],
    answer: 2,
    explanation:
      "A research record helps verify citations, remember what each authority establishes and organise material for written and oral submissions.",
  },
];

export default function LegalResearchForMootCourtPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <div className="border-b border-[#172b3a]/10">
        <div className="mx-auto max-w-7xl px-6 py-5 md:px-10">
          <Link href="/" className="text-sm text-[#172b3a]/60 hover:text-[#b69a65]">
            JurisGuide
          </Link>
          <span className="mx-3 text-[#b69a65]">/</span>
          <Link href="/moot-court" className="text-sm text-[#172b3a]/60 hover:text-[#b69a65]">
            Moot Court
          </Link>
          <span className="mx-3 text-[#b69a65]">/</span>
          <span className="text-sm">Legal Research for Moot Court</span>
        </div>
      </div>

      <section className="bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c9ad78]">
            Moot Court · Topic 04
          </p>
          <h1 className="mt-6 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            Legal Research for Moot Court
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-8 text-[#f6f3eb]/75 md:text-lg">
            Learn how to research legal issues, locate authoritative sources,
            analyse legislation and judgments, and use legal authorities
            effectively in written and oral submissions.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 text-xs text-[#f6f3eb]/65">
            <span className="border border-[#f6f3eb]/20 px-4 py-2">12 learning sections</span>
            <span className="border border-[#f6f3eb]/20 px-4 py-2">Practical example</span>
            <span className="border border-[#f6f3eb]/20 px-4 py-2">Knowledge check</span>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:grid-cols-[250px_1fr] md:px-10 md:py-20">
        <aside className="h-fit md:sticky md:top-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
            On this page
          </p>
          <nav className="mt-5 space-y-1">
            {contents.map(([number, title, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="flex gap-3 border-l border-[#172b3a]/10 py-2 pl-3 text-sm text-[#172b3a]/65 transition hover:border-[#b69a65] hover:text-[#172b3a]"
              >
                <span className="text-xs text-[#b69a65]">{number}</span>
                {title}
              </a>
            ))}
          </nav>
          <div className="mt-8 border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
            <p className="font-serif text-lg">Research principle</p>
            <p className="mt-2 text-sm leading-6 text-[#172b3a]/60">
              Research the legal question, verify the authority and explain
              how it applies to the facts.
            </p>
          </div>
        </aside>

        <article className="min-w-0 space-y-16">
          <section id="what-is-legal-research" className="scroll-mt-8">
            <SectionLabel number="01" />
            <h2 className="section-heading">What is legal research for moot court?</h2>
            <p className="body-copy">
              Legal research for moot court is the systematic process of
              identifying, locating, examining and applying legal sources
              to the issues raised in a moot proposition.
            </p>
            <p className="body-copy">
              It helps participants understand the applicable law, identify
              relevant judicial decisions, examine competing interpretations
              and construct arguments supported by legal authority.
            </p>

            <div className="my-7 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-relaxed">
                The objective is not to collect the largest number of cases.
                It is to find the right authorities and use them accurately.
              </p>
            </div>

            <h3 className="mt-7 font-serif text-xl">What does moot court research involve?</h3>
            <div className="my-6 grid gap-4 sm:grid-cols-2">
              {[
                ["Issue-based research", "Identifying the legal questions that require investigation."],
                ["Legislative research", "Locating statutes, constitutional provisions, rules and regulations."],
                ["Judicial research", "Finding judgments that interpret or apply relevant legal principles."],
                ["Doctrinal analysis", "Understanding how legal principles operate and relate to each other."],
                ["Comparative examination", "Examining competing interpretations and relevant persuasive authorities."],
                ["Application", "Connecting the authorities to the facts and arguments in the proposition."],
              ].map(([title, description]) => (
                <div key={title} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-serif text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#172b3a]/65">{description}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="research-objectives" className="scroll-mt-8">
            <SectionLabel number="02" />
            <h2 className="section-heading">Understanding the research objectives</h2>
            <p className="body-copy">
              Before searching for legal materials, establish what you need
              to discover. Research without a defined objective often leads
              to irrelevant cases, repeated searches and poorly organised
              notes.
            </p>

            <div className="my-7 space-y-5">
              {[
                ["Determine the governing law", "Identify the constitutional provisions, statutes, rules or regulations relevant to the dispute."],
                ["Understand the legal test", "Find the legal requirements, elements or standards that must be satisfied."],
                ["Locate judicial interpretation", "Examine how courts have interpreted and applied the relevant provisions."],
                ["Identify supporting and opposing authorities", "Find decisions and arguments that support your side as well as those that may challenge it."],
                ["Establish the available relief", "Research the remedies or orders that may legally be granted in the circumstances."],
              ].map(([title, description], index) => (
                <div key={title} className="flex gap-4 border-b border-[#172b3a]/10 pb-5">
                  <span className="font-serif text-2xl text-[#b69a65]">0{index + 1}</span>
                  <div>
                    <h3 className="font-serif text-xl">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#eae5d9] p-6">
              <p className="font-semibold">Research question example</p>
              <p className="mt-2 text-sm leading-7 text-[#172b3a]/70">
                Instead of searching broadly for "administrative law cases",
                define the question: "What legal principles govern the
                requirement to provide a hearing before an adverse
                administrative decision?"
              </p>
            </div>
          </section>

          <section id="legal-sources" className="scroll-mt-8">
            <SectionLabel number="03" />
            <h2 className="section-heading">Identifying relevant legal sources</h2>
            <p className="body-copy">
              Legal sources are the materials from which legal rules,
              principles and interpretations are identified. They are
              commonly divided into primary and secondary sources.
            </p>

            <div className="my-7 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a48750]">
                  Primary sources
                </p>
                <h3 className="mt-3 font-serif text-2xl">Direct legal authority</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[#172b3a]/65">
                  <li>Constitutions</li>
                  <li>Statutes and Acts</li>
                  <li>Rules and regulations</li>
                  <li>Judicial decisions</li>
                  <li>Binding legal instruments, where applicable</li>
                </ul>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a48750]">
                  Secondary sources
                </p>
                <h3 className="mt-3 font-serif text-2xl">Legal explanation</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[#172b3a]/65">
                  <li>Textbooks and commentaries</li>
                  <li>Academic journal articles</li>
                  <li>Legal encyclopaedias</li>
                  <li>Research papers</li>
                  <li>Case notes and scholarly analysis</li>
                </ul>
              </div>
            </div>

            <p className="body-copy">
              Primary sources should generally form the foundation of your
              legal submissions. Secondary sources are valuable for
              understanding complex issues, locating authorities and
              developing context. Their persuasive value depends on the
              source and the competition's rules.
            </p>

            <h3 className="mt-7 font-serif text-xl">Useful Indian legal research resources</h3>
            <div className="my-6 space-y-4">
              {[
                ["Supreme Court of India", "Official information, judgments and court-related resources.", "https://www.sci.gov.in/"],
                ["eCourts Services", "Court information and available case-related services.", "https://ecourts.gov.in/"],
                ["India Code", "Central and state legislation available through the legislative database.", "https://www.indiacode.nic.in/"],
                ["Legislative Department", "Official legislative and constitutional resources.", "https://legislative.gov.in/"],
                ["e-Gazette of India", "Official Gazette notifications and publications.", "https://egazette.gov.in/"],
                ["SCC Online", "Commercial legal research database containing legislation, judgments and legal commentary.", "https://www.scconline.com/"],
                ["Manupatra", "Commercial legal research platform for case law, legislation and related materials.", "https://www.manupatra.com/"],
              ].map(([name, description, url]) => (
                <div key={name} className="flex flex-col gap-2 border-b border-[#172b3a]/10 pb-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-serif text-lg">{name}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#172b3a]/65">{description}</p>
                  </div>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-sm font-semibold text-[#9a7c45] hover:underline"
                  >
                    Visit resource ↗
                  </a>
                </div>
              ))}
            </div>

            <p className="text-xs leading-6 text-[#172b3a]/55">
              Some research platforms require registration or paid access.
              Always verify a document against an official or authoritative
              source before relying on it.
            </p>
          </section>

          <section id="finding-legislation" className="scroll-mt-8">
            <SectionLabel number="04" />
            <h2 className="section-heading">Finding legislation and statutory provisions</h2>
            <p className="body-copy">
              Legislation often provides the starting point for legal
              research. It may establish rights, duties, powers, procedures,
              offences, remedies or institutional responsibilities.
            </p>
            <p className="body-copy">
              A researcher must locate the correct provision and examine
              it in context. Reading a single section without checking
              its definitions, exceptions, related provisions or amendments
              can lead to an incorrect interpretation.
            </p>

            <h3 className="mt-7 font-serif text-xl">A practical legislative research method</h3>
            <div className="my-6 space-y-5">
              {[
                ["Identify the legislation", "Use the legal issue to identify the Act, constitutional provision, rules or regulations that may govern the dispute."],
                ["Locate the exact provision", "Find the relevant section, article, clause, rule or schedule."],
                ["Read surrounding provisions", "Examine definitions, exceptions, provisos, explanations and connected sections."],
                ["Check amendments", "Determine whether the text has been amended, substituted or repealed."],
                ["Check commencement and applicability", "Confirm when the provision came into force and whether it applies to the relevant facts."],
                ["Record the citation", "Record the full title, provision, version and source details needed for accurate citation."],
              ].map(([title, description], index) => (
                <div key={title} className="flex gap-4 border-b border-[#172b3a]/10 pb-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#172b3a] font-serif text-sm text-[#c9ad78]">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg">{title}</h3>
                    <p className="mt-1 text-sm leading-7 text-[#172b3a]/65">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="my-6 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-semibold">Do not rely on an outdated provision</p>
              <p className="mt-2 text-sm leading-7 text-[#172b3a]/70">
                A provision may have changed after the events in a moot
                problem. Check the relevant date and the applicable version
                of the law rather than automatically relying on the latest
                consolidated text.
              </p>
            </div>
          </section>

          <section id="case-law" className="scroll-mt-8">
            <SectionLabel number="05" />
            <h2 className="section-heading">Finding and analysing case law</h2>
            <p className="body-copy">
              Judicial decisions explain how courts interpret legal
              provisions and apply legal principles to particular
              circumstances. Case law is especially important when
              a moot problem involves constitutional interpretation,
              statutory construction, procedural requirements or
              established legal doctrines.
            </p>

            <h3 className="mt-7 font-serif text-xl">How to find relevant judgments</h3>
            <ol className="my-5 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
              <li>Start with the legal issue, provision or principle.</li>
              <li>Search using relevant legal terms and alternative expressions.</li>
              <li>Locate decisions from the relevant court or jurisdiction.</li>
              <li>Read the judgment itself rather than relying only on a headnote or summary.</li>
              <li>Identify the legal principle and the facts that influenced the decision.</li>
              <li>Check how later decisions have treated the authority.</li>
            </ol>

            <h3 className="mt-7 font-serif text-xl">How to read a judgment</h3>
            <div className="my-6 grid gap-4 sm:grid-cols-2">
              {[
                ["Facts", "Understand the circumstances that led to the dispute."],
                ["Issues", "Identify the legal questions considered by the court."],
                ["Arguments", "Examine the positions advanced by the parties."],
                ["Reasoning", "Understand how the court interpreted and applied the law."],
                ["Decision", "Identify the conclusion and relief granted or refused."],
                ["Ratio decidendi", "Identify the legal principle necessary to the decision."],
              ].map(([title, description]) => (
                <div key={title} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-serif text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#172b3a]/65">{description}</p>
                </div>
              ))}
            </div>

            <p className="body-copy">
              Distinguish the ratio decidendi from obiter dicta. The ratio
              is the legal reasoning necessary to the decision, while
              obiter dicta refers to observations that are not essential
              to deciding the case. The legal significance of each depends
              on the court, context and applicable doctrine.
            </p>

            <h3 className="mt-7 font-serif text-xl">Check the status of a judgment</h3>
            <p className="body-copy">
              A decision should not be treated as automatically reliable
              simply because it appears relevant. Check whether it has
              been followed, distinguished, doubted, overruled or reversed.
              Also examine whether it comes from a court whose decisions
              bind the moot court under the applicable legal hierarchy.
            </p>
          </section>

          <section id="secondary-sources" className="scroll-mt-8">
            <SectionLabel number="06" />
            <h2 className="section-heading">Using secondary legal sources</h2>
            <p className="body-copy">
              Secondary sources explain, analyse and critique the law.
              They can help participants understand unfamiliar doctrines,
              identify important judgments and locate different academic
              interpretations.
            </p>

            <div className="my-7 space-y-4">
              {[
                ["Textbooks", "Useful for understanding the structure of a legal subject and its established principles."],
                ["Commentaries", "Provide detailed discussion of legislation, provisions and judicial interpretation."],
                ["Academic journals", "Offer scholarly analysis, research findings and competing legal arguments."],
                ["Legal encyclopaedias", "Provide organised overviews of legal topics and references to primary sources."],
                ["Case notes", "Discuss the significance, reasoning and implications of particular judgments."],
                ["Research papers", "Explore focused legal questions, developments and unresolved debates."],
              ].map(([title, description]) => (
                <div key={title} className="border-b border-[#172b3a]/10 pb-4">
                  <h3 className="font-serif text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">{description}</p>
                </div>
              ))}
            </div>

            <p className="body-copy">
              Use secondary material as a guide, not a substitute for
              primary legal authority. If a textbook states that a
              particular rule applies, locate the statute or judgment
              supporting that statement before relying on it in a
              submission.
            </p>

            <div className="bg-[#eae5d9] p-6">
              <p className="font-semibold">Research discipline</p>
              <p className="mt-2 text-sm leading-7 text-[#172b3a]/70">
                A commentary may be persuasive and informative, but it
                cannot change the wording of an Act or replace the
                binding effect of a relevant judicial decision.
              </p>
            </div>
          </section>

          <section id="evaluating-sources" className="scroll-mt-8">
            <SectionLabel number="07" />
            <h2 className="section-heading">Evaluating the authority of sources</h2>
            <p className="body-copy">
              Finding a source is only the beginning. You must determine
              whether it is authentic, current, relevant and legally
              authoritative for the issue being argued.
            </p>

            <h3 className="mt-7 font-serif text-xl">Questions for evaluating a source</h3>
            <div className="my-6 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#172b3a] text-[#f6f3eb]">
                    <th className="p-4 font-semibold">Check</th>
                    <th className="p-4 font-semibold">Question</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Authenticity", "Is this the official text or a reliable copy of the source?"],
                    ["Jurisdiction", "Does the source belong to the relevant legal jurisdiction?"],
                    ["Court hierarchy", "Is the decision binding or merely persuasive?"],
                    ["Current status", "Has the source been amended, repealed, overruled or otherwise affected?"],
                    ["Relevance", "Does it address the legal issue under consideration?"],
                    ["Context", "Are the facts and legal questions sufficiently comparable?"],
                    ["Citation accuracy", "Can the source and relevant passage be located and verified?"],
                  ].map(([check, question]) => (
                    <tr key={check} className="border-b border-[#172b3a]/10">
                      <td className="p-4 font-semibold">{check}</td>
                      <td className="p-4 text-[#172b3a]/70">{question}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-7 font-serif text-xl">Binding and persuasive authority</h3>
            <p className="body-copy">
              A binding authority is one that a court is legally required
              to follow under the applicable hierarchy and doctrine of
              precedent. A persuasive authority may influence the court
              but does not have the same binding force.
            </p>
            <p className="body-copy">
              The status of an authority depends on the jurisdiction,
              court hierarchy, procedural context and applicable rules.
              Do not assume that every judgment from a higher-profile
              court is binding in every legal system or proceeding.
            </p>
          </section>

          <section id="applying-research" className="scroll-mt-8">
            <SectionLabel number="08" />
            <h2 className="section-heading">Applying legal research to moot issues</h2>
            <p className="body-copy">
              Research becomes useful when it helps answer the legal
              questions in the proposition. A list of judgments without
              analysis does not establish a persuasive argument.
            </p>

            <h3 className="mt-7 font-serif text-xl">Connect authority to argument</h3>
            <div className="my-6 space-y-4">
              {[
                ["State the proposition", "Identify the legal point you want to establish."],
                ["Cite the authority", "Refer to the relevant statute, judgment or legal principle."],
                ["Explain its significance", "Describe what the authority establishes and why it matters."],
                ["Apply it to the facts", "Explain how the authority supports your interpretation of the moot problem."],
                ["Address contrary authority", "Acknowledge and distinguish or respond to opposing legal material where appropriate."],
              ].map(([title, description], index) => (
                <div key={title} className="flex gap-4 border-b border-[#172b3a]/10 pb-4">
                  <span className="font-serif text-2xl text-[#b69a65]">0{index + 1}</span>
                  <div>
                    <h3 className="font-serif text-lg">{title}</h3>
                    <p className="mt-1 text-sm leading-7 text-[#172b3a]/65">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="my-6 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a48750]">
                Weak use of authority
              </p>
              <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                "The Supreme Court has discussed procedural fairness in
                several cases. Therefore, the university acted illegally."
              </p>
              <div className="mt-5 border-t border-[#172b3a]/10 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a48750]">
                  Stronger approach
                </p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                  Identify the relevant judgment, explain the legal
                  principle it establishes, examine the circumstances
                  in which that principle applies and connect those
                  circumstances to the facts of the moot problem.
                </p>
              </div>
            </div>
          </section>

          <section id="organising-research" className="scroll-mt-8">
            <SectionLabel number="09" />
            <h2 className="section-heading">Organising research and recording authorities</h2>
            <p className="body-copy">
              Moot preparation involves handling multiple statutes,
              judgments, articles and arguments. Without a consistent
              record, important authorities can be lost, misquoted or
              cited incorrectly.
            </p>

            <h3 className="mt-7 font-serif text-xl">Maintain an authority table</h3>
            <div className="my-6 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#172b3a] text-[#f6f3eb]">
                    <th className="p-4 font-semibold">Field</th>
                    <th className="p-4 font-semibold">What to record</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Authority", "Full name of the case, Act or other source."],
                    ["Citation", "Accurate legal citation and relevant pinpoint reference."],
                    ["Court or source", "Court, legislature, institution or publication."],
                    ["Legal proposition", "The precise legal point supported by the authority."],
                    ["Relevant passage", "Paragraph, section or page reference."],
                    ["Status", "Binding, persuasive, amended, overruled or other relevant status."],
                    ["Moot issue", "The issue or argument for which the source is useful."],
                  ].map(([field, detail]) => (
                    <tr key={field} className="border-b border-[#172b3a]/10">
                      <td className="p-4 font-semibold">{field}</td>
                      <td className="p-4 text-[#172b3a]/70">{detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-7 font-serif text-xl">Practical organisation methods</h3>
            <ul className="my-5 space-y-3">
              {[
                "Create separate folders for each moot issue.",
                "Keep primary and secondary sources distinguishable.",
                "Record complete citations when you first locate an authority.",
                "Save or bookmark official versions of important sources.",
                "Maintain notes explaining how each authority supports or challenges an argument.",
                "Keep track of unresolved research questions and missing authorities.",
                "Verify citations and legal status before finalising submissions.",
              ].map((item) => (
                <li key={item} className="flex gap-3 border-b border-[#172b3a]/10 pb-3">
                  <span className="text-[#b69a65]">◆</span>
                  <span className="text-sm leading-6 text-[#172b3a]/70">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="practical-example" className="scroll-mt-8">
            <SectionLabel number="10" />
            <h2 className="section-heading">Practical research example</h2>
            <p className="body-copy">
              Consider a fictional dispute in which a public authority
              rejects an application without giving the applicant an
              opportunity to respond.
            </p>

            <div className="my-7 border border-[#172b3a]/10 bg-[#fbf9f4] p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
                Research problem
              </p>
              <h3 className="mt-4 font-serif text-2xl">The Administrative Decision</h3>
              <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                A public authority rejects an applicant's request on the
                basis of information received from a third party. The
                applicant is not informed of the adverse information
                before the decision is made.
              </p>
              <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                The applicant challenges the decision, arguing that the
                authority should have provided an opportunity to respond.
                The authority argues that it acted under its statutory
                powers.
              </p>
            </div>

            <h3 className="font-serif text-xl">Step 1: Formulate the research question</h3>
            <p className="body-copy">
              What legal principles govern the requirement to provide
              a person an opportunity to respond before an adverse
              administrative decision is made?
            </p>

            <h3 className="mt-7 font-serif text-xl">Step 2: Identify relevant sources</h3>
            <ul className="my-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[#172b3a]/70">
              <li>The statute granting powers to the authority.</li>
              <li>Rules governing the decision-making procedure.</li>
              <li>Relevant constitutional or administrative law principles.</li>
              <li>Judgments addressing the right to be heard and procedural fairness.</li>
              <li>Authoritative commentary explaining recognised exceptions.</li>
            </ul>

            <h3 className="mt-7 font-serif text-xl">Step 3: Examine the authorities</h3>
            <p className="body-copy">
              Read the relevant statutory provisions and judgments.
              Identify the legal test, the circumstances in which it
              applies and any recognised exceptions. Check whether
              the authorities are binding in the relevant jurisdiction.
            </p>

            <h3 className="mt-7 font-serif text-xl">Step 4: Apply the research</h3>
            <div className="my-6 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                <p className="font-semibold">Applicant's research direction</p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/65">
                  Examine whether the applicable law required disclosure
                  of adverse material and an opportunity to respond
                  before the decision.
                </p>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                <p className="font-semibold">Authority's research direction</p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/65">
                  Examine the statutory power, the nature of the decision
                  and whether any lawful exception or alternative
                  procedure applied.
                </p>
              </div>
            </div>

            <h3 className="mt-7 font-serif text-xl">Step 5: Record the result</h3>
            <p className="body-copy">
              Prepare an authority table containing the exact citations,
              legal propositions, relevant passages and the arguments
              each source may support. This material can then be used
              in the memorial and oral submissions.
            </p>

            <div className="mt-7 bg-[#eae5d9] p-6">
              <p className="font-semibold">Key learning point</p>
              <p className="mt-2 text-sm leading-7 text-[#172b3a]/70">
                The research process should test both sides of the legal
                question. Finding one judgment that supports your side
                is not enough if other relevant authorities qualify
                or challenge that principle.
              </p>
            </div>
          </section>

          <section id="practice-exercise" className="scroll-mt-8">
            <SectionLabel number="11" />
            <h2 className="section-heading">Practice exercise</h2>
            <p className="body-copy">
              Apply the research method to this fictional problem.
            </p>

            <div className="my-7 bg-[#172b3a] p-6 text-[#f6f3eb] md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c9ad78]">
                Practice problem
              </p>
              <h3 className="mt-4 font-serif text-2xl">The Public Notice Dispute</h3>
              <p className="mt-4 text-sm leading-7 text-[#f6f3eb]/75">
                A local authority issues a notice requiring a business
                to suspend an activity. The notice refers to a statutory
                provision but does not explain the factual basis for
                the decision. The business challenges the notice,
                claiming that the authority exceeded its legal powers
                and failed to provide adequate reasons.
              </p>
              <div className="mt-6 border-t border-[#f6f3eb]/15 pt-6">
                <p className="font-semibold">Your tasks</p>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-[#f6f3eb]/75">
                  <li>Frame two legal research questions.</li>
                  <li>Identify three primary legal sources to examine.</li>
                  <li>Identify two useful secondary sources.</li>
                  <li>Explain how you would verify the statutory provision.</li>
                  <li>Describe how you would check the status of relevant judgments.</li>
                  <li>Prepare one possible argument for each party.</li>
                </ol>

                <details className="mt-6 border border-[#f6f3eb]/20 p-5">
                  <summary className="cursor-pointer text-sm font-semibold text-[#c9ad78]">
                    Reveal suggested research plan
                  </summary>
                  <div className="mt-4 space-y-4 text-sm leading-7 text-[#f6f3eb]/75">
                    <div>
                      <p className="font-semibold text-[#c9ad78]">Possible research questions</p>
                      <p className="mt-1">
                        Whether the authority acted within the powers granted
                        by the relevant statute, and whether the applicable
                        law required the authority to provide reasons or
                        follow a particular procedure.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#c9ad78]">Primary sources</p>
                      <p className="mt-1">
                        The relevant enabling Act, applicable rules or
                        regulations, and judicial decisions interpreting
                        the authority's powers and procedural duties.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#c9ad78]">Secondary sources</p>
                      <p className="mt-1">
                        A recognised administrative law textbook and
                        relevant academic commentary.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#c9ad78]">Verification</p>
                      <p className="mt-1">
                        Locate the official legislative text, check
                        amendments and commencement, and examine the
                        relevant provision in context.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#c9ad78]">Judgment status</p>
                      <p className="mt-1">
                        Check the court hierarchy, later treatment,
                        subsequent appeals and whether the decision
                        remains good law.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#c9ad78]">Possible arguments</p>
                      <p className="mt-1">
                        The business may challenge the legal authority
                        or procedure. The authority may rely on its
                        statutory powers and any applicable procedural
                        provisions.
                      </p>
                    </div>
                    <p className="text-[#c9ad78]">
                      The final legal analysis depends on the actual
                      legislation, jurisdiction and complete facts.
                    </p>
                  </div>
                </details>
              </div>
            </div>
          </section>

          <section id="knowledge-check" className="scroll-mt-8">
            <SectionLabel number="12" />
            <h2 className="section-heading">Test your understanding</h2>
            <p className="body-copy">
              Answer all five questions to check your understanding of
              legal research for moot court.
            </p>
            <KnowledgeCheck />
          </section>

          <div className="border-t border-[#172b3a]/15 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
              Topic 04 complete
            </p>
            <h3 className="mt-3 font-serif text-2xl">
              Ready to prepare your moot memorial?
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#172b3a]/65">
              The next topic explains how to prepare a moot court memorial,
              organise its components, present legal arguments and support
              written submissions with properly verified authorities.
            </p>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/moot-court/identifying-issues-and-framing-arguments"
                className="text-sm text-[#172b3a]/65 hover:text-[#b69a65]"
              >
                ← Previous: Identifying Issues
              </Link>
              <Link
                href="/moot-court/preparing-moot-court-memorials"
                className="inline-flex items-center justify-center bg-[#172b3a] px-6 py-3 text-sm font-semibold text-[#f6f3eb] transition hover:bg-[#29465a]"
              >
                Next: Preparing Moot Court Memorials
                <span className="ml-3">→</span>
              </Link>
            </div>
          </div>
        </article>
      </div>

      <footer className="bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <p className="font-serif text-xl">JurisGuide</p>
            <p className="mt-1 text-xs text-[#f6f3eb]/50">
              Structured learning for legal writing, research and advocacy.
            </p>
          </div>
          <p className="text-xs text-[#f6f3eb]/50">
            Educational resource · Verify applicable laws and competition rules.
          </p>
        </div>
      </footer>
    </main>
  );
}

function SectionLabel({ number }: { number: string }) {
  return (
    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
      Section {number}
    </p>
  );
}

function KnowledgeCheck() {
  const [answers, setAnswers] = React.useState<number[]>([]);
  const [submitted, setSubmitted] = React.useState(false);

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  return (
    <div className="mt-8 space-y-7">
      {questions.map((question, index) => (
        <div key={index} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#b69a65]">
            Question {index + 1} of {questions.length}
          </p>
          <h3 className="mt-3 font-serif text-lg leading-relaxed">
            {question.question}
          </h3>

          <div className="mt-5 space-y-3">
            {question.options.map((option, optionIndex) => {
              const selected = answers[index] === optionIndex;
              const correct = question.answer === optionIndex;

              let style = "border-[#172b3a]/10 hover:border-[#b69a65]/60";

              if (selected) {
                style = "border-[#b69a65] bg-[#eae5d9]";
              }

              if (submitted && correct) {
                style = "border-[#52765d] bg-[#e8efe7]";
              } else if (submitted && selected && !correct) {
                style = "border-[#a45e53] bg-[#f3e8e5]";
              }

              return (
                <button
                  key={optionIndex}
                  type="button"
                  disabled={submitted}
                  onClick={() => {
                    setAnswers((previous) => {
                      const updated = [...previous];
                      updated[index] = optionIndex;
                      return updated;
                    });
                  }}
                  className={`flex w-full items-start gap-3 border p-4 text-left text-sm leading-6 transition ${style} ${
                    submitted ? "cursor-default" : "cursor-pointer"
                  }`}
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-current text-xs">
                    {String.fromCharCode(65 + optionIndex)}
                  </span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          {submitted && (
            <div className="mt-4 border-t border-[#172b3a]/10 pt-4">
              <p className="text-sm font-semibold text-[#52765d]">
                {answers[index] === question.answer
                  ? "Correct answer"
                  : "Review this answer"}
              </p>
              <p className="mt-2 text-sm leading-6 text-[#172b3a]/65">
                {question.explanation}
              </p>
            </div>
          )}
        </div>
      ))}

      {submitted ? (
        <div className="border border-[#172b3a]/10 bg-[#eae5d9] p-6">
          <p className="font-serif text-2xl">
            Your score: {score} / {questions.length}
          </p>
          <p className="mt-2 text-sm text-[#172b3a]/70">
            {score === questions.length
              ? "Excellent. You have understood the key concepts."
              : score >= 3
                ? "Good progress. Review the explanations for the questions you missed."
                : "Review the topic and try the questions again."}
          </p>
          <button
            type="button"
            onClick={() => {
              setAnswers([]);
              setSubmitted(false);
            }}
            className="mt-5 border border-[#172b3a] px-5 py-2.5 text-sm font-semibold transition hover:bg-[#172b3a] hover:text-[#f6f3eb]"
          >
            Try again
          </button>
        </div>
      ) : (
        <div>
          <button
            type="button"
            disabled={answers.length !== questions.length || answers.some((answer) => answer === undefined)}
            onClick={() => setSubmitted(true)}
            className="bg-[#172b3a] px-7 py-3 text-sm font-semibold text-[#f6f3eb] transition hover:bg-[#29465a] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Submit answers
          </button>
          <p className="mt-3 text-xs text-[#172b3a]/50">
            Answer all five questions before submitting.
          </p>
        </div>
      )}
    </div>
  );
}
