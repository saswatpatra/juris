
"use client";

/* eslint-disable react/no-unescaped-entities */
import React from "react";
import Link from "next/link";

const contents = [
  ["01", "What is a moot proposition?", "what-is-a-moot-proposition"],
  ["02", "How to read a moot problem", "how-to-read"],
  ["03", "Identifying parties and their positions", "identifying-parties"],
  ["04", "Understanding material facts", "material-facts"],
  ["05", "Distinguishing relevant and irrelevant facts", "relevant-and-irrelevant-facts"],
  ["06", "Building a factual chronology", "factual-chronology"],
  ["07", "Identifying disputed and undisputed facts", "disputed-and-undisputed-facts"],
  ["08", "Recognising assumptions and missing information", "assumptions-and-missing-information"],
  ["09", "Converting facts into legal issues", "facts-into-legal-issues"],
  ["10", "Practical example", "practical-example"],
  ["11", "Practice exercise", "practice-exercise"],
  ["12", "Test your understanding", "knowledge-check"],
];

const questions = [
  {
    question: "What is the primary purpose of a moot proposition?",
    options: [
      "To provide the final legal arguments for both parties",
      "To establish the factual and legal background of a simulated dispute",
      "To announce the result of the competition",
      "To provide a complete judgment on the dispute",
    ],
    answer: 1,
    explanation:
      "A moot proposition provides the background, facts and context from which participants identify legal issues and develop arguments.",
  },
  {
    question: "What is a material fact?",
    options: [
      "Any detail mentioned in the proposition",
      "A fact that has no connection with the dispute",
      "A fact that may affect the legal analysis or outcome",
      "A fact invented by a participant",
    ],
    answer: 2,
    explanation:
      "Material facts are facts that matter to the legal questions. Their significance depends on the applicable law and the issues involved.",
  },
  {
    question: "Why should a participant prepare a factual chronology?",
    options: [
      "To replace legal research",
      "To arrange important events in chronological order",
      "To create additional facts",
      "To avoid reading the proposition again",
    ],
    answer: 1,
    explanation:
      "A chronology helps participants understand the sequence of events, identify important dates and notice possible inconsistencies.",
  },
  {
    question: "What should a participant do when the proposition does not provide a necessary fact?",
    options: [
      "Invent a fact that supports their side",
      "Ignore the problem entirely",
      "Recognise the gap and examine the applicable competition rules",
      "Change the facts already provided",
    ],
    answer: 2,
    explanation:
      "Participants should not invent facts. They should identify the gap, consider whether the rules permit clarification and build arguments using the available record.",
  },
  {
    question: "Which is the best way to frame a preliminary legal issue?",
    options: [
      "The university is clearly wrong",
      "Whether the university's decision violates an applicable legal requirement",
      "The student should automatically win",
      "The dispute is unfair",
    ],
    answer: 1,
    explanation:
      "A legal issue should identify the legal question that needs examination without assuming the conclusion.",
  },
];

export default function UnderstandingMootProblemsPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <div className="border-b border-[#172b3a]/10">
        <div className="mx-auto max-w-7xl px-6 py-5 md:px-10">
          <Link
            href="/"
            className="text-sm text-[#172b3a]/60 hover:text-[#b69a65]"
          >
            JurisGuide
          </Link>
          <span className="mx-3 text-[#b69a65]">/</span>
          <Link
            href="/moot-court"
            className="text-sm text-[#172b3a]/60 hover:text-[#b69a65]"
          >
            Moot Court
          </Link>
          <span className="mx-3 text-[#b69a65]">/</span>
          <span className="text-sm">
            Understanding Moot Problems and Facts
          </span>
        </div>
      </div>

      <section className="bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c9ad78]">
            Moot Court · Topic 02
          </p>
          <h1 className="mt-6 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            Understanding Moot Problems and Facts
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-8 text-[#f6f3eb]/75 md:text-lg">
            Learn how to examine a moot proposition, understand the parties,
            identify important facts and organise the factual background
            before beginning legal research.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 text-xs text-[#f6f3eb]/65">
            <span className="border border-[#f6f3eb]/20 px-4 py-2">
              12 learning sections
            </span>
            <span className="border border-[#f6f3eb]/20 px-4 py-2">
              Practical example
            </span>
            <span className="border border-[#f6f3eb]/20 px-4 py-2">
              Knowledge check
            </span>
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
            <p className="font-serif text-lg">Learning approach</p>
            <p className="mt-2 text-sm leading-6 text-[#172b3a]/60">
              Read carefully, organise the facts, identify the dispute and
              only then begin developing legal arguments.
            </p>
          </div>
        </aside>

        <article className="min-w-0 space-y-16">
          <section id="what-is-a-moot-proposition" className="scroll-mt-8">
            <SectionLabel number="01" />
            <h2 className="section-heading">What is a moot proposition?</h2>
            <p className="body-copy">
              A moot proposition is a specially prepared legal problem used
              in a moot court exercise or competition. It presents a set of
              facts, identifies the parties involved and establishes the
              circumstances that give rise to a legal dispute.
            </p>
            <p className="body-copy">
              The proposition is the starting point for the entire exercise.
              Participants use it to understand what happened, determine
              which legal questions arise and prepare arguments for the
              parties they are assigned to represent.
            </p>

            <div className="my-7 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-relaxed">
                A moot proposition is not simply a story. It is a structured
                factual problem designed to raise questions of law.
              </p>
            </div>

            <h3 className="mt-7 font-serif text-xl">
              What does a proposition usually contain?
            </h3>
            <div className="my-6 grid gap-4 sm:grid-cols-2">
              {[
                ["Background", "The general circumstances and context of the dispute."],
                ["Parties", "The individuals, organisations or authorities involved."],
                ["Events", "The actions, decisions and incidents that led to the dispute."],
                ["Legal context", "Relevant legislation, constitutional provisions or legal principles, where supplied."],
                ["Procedural history", "Earlier proceedings, decisions, appeals or other procedural developments."],
                ["Questions or issues", "The legal questions that participants may be required to address."],
              ].map(([title, description]) => (
                <div
                  key={title}
                  className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5"
                >
                  <h3 className="font-serif text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#172b3a]/65">
                    {description}
                  </p>
                </div>
              ))}
            </div>

            <p className="body-copy">
              Not every proposition follows the same format. Some provide
              extensive background and procedural history, while others
              present a shorter problem. Participants must work with the
              actual document supplied by the organisers.
            </p>
          </section>

          <section id="how-to-read" className="scroll-mt-8">
            <SectionLabel number="02" />
            <h2 className="section-heading">How to read a moot problem</h2>
            <p className="body-copy">
              Reading a proposition once and immediately starting legal
              research is a common mistake. A better approach is to read it
              in stages, with a different objective each time.
            </p>

            <div className="my-8 space-y-6">
              {[
                ["First reading: Understand the story", "Read the entire proposition without stopping to research every unfamiliar legal term. Identify the general dispute and understand what has happened."],
                ["Second reading: Identify the important details", "Mark the names of parties, dates, decisions, actions, legal provisions and events that may affect the dispute."],
                ["Third reading: Examine the legal questions", "Consider what each party wants, why the dispute arose and which legal questions appear to require an answer."],
                ["Final review: Check the complete record", "Read the proposition again to confirm that your understanding is consistent with all the facts and instructions. Check annexures and competition rules where supplied."],
              ].map(([title, description], index) => (
                <div key={title} className="grid grid-cols-[42px_1fr] gap-4">
                  <div className="flex flex-col items-center">
                    <span className="flex h-10 w-10 items-center justify-center bg-[#172b3a] font-serif text-sm text-[#c9ad78]">
                      0{index + 1}
                    </span>
                    {index !== 3 && (
                      <span className="my-1 min-h-8 w-px bg-[#b69a65]/50" />
                    )}
                  </div>
                  <div className="pb-3">
                    <h3 className="font-serif text-xl">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#eae5d9] p-6">
              <p className="font-semibold">Practical reading technique</p>
              <p className="mt-2 text-sm leading-7 text-[#172b3a]/70">
                Keep a separate document for facts, dates, parties and
                questions. Do not turn every sentence into a legal argument.
                First understand the record; analysis comes afterwards.
              </p>
            </div>
          </section>

          <section id="identifying-parties" className="scroll-mt-8">
            <SectionLabel number="03" />
            <h2 className="section-heading">
              Identifying parties and their positions
            </h2>
            <p className="body-copy">
              Before analysing the law, understand who is involved in the
              dispute. Identify each party, their role and the outcome they
              are seeking.
            </p>

            <div className="my-7 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
                  Claimant or appellant
                </p>
                <h3 className="mt-3 font-serif text-2xl">
                  The challenging party
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/65">
                  This party brings a claim, appeal or challenge and generally
                  seeks a particular form of relief from the relevant court
                  or tribunal.
                </p>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
                  Respondent
                </p>
                <h3 className="mt-3 font-serif text-2xl">
                  The opposing party
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/65">
                  This party responds to the challenge and generally seeks
                  to defend the decision, action or position being questioned.
                </p>
              </div>
            </div>

            <p className="body-copy">
              The terminology depends on the type of proceeding. A problem
              may refer to a petitioner and respondent, plaintiff and
              defendant, appellant and respondent, or applicant and authority.
              Do not assume that the same labels apply in every moot.
            </p>

            <h3 className="mt-7 font-serif text-xl">
              Prepare a party identification table
            </h3>
            <div className="my-6 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#172b3a] text-[#f6f3eb]">
                    <th className="p-4 font-semibold">Question</th>
                    <th className="p-4 font-semibold">What to identify</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Who are the parties?", "Names and legal identities of the parties."],
                    ["What is their role?", "Applicant, respondent, appellant, defendant or another designation."],
                    ["What happened to them?", "The action, decision or event affecting each party."],
                    ["What do they want?", "The relief or outcome each party seeks."],
                    ["What is their position?", "The main factual and legal basis of their respective arguments."],
                  ].map(([question, answer]) => (
                    <tr key={question} className="border-b border-[#172b3a]/10">
                      <td className="p-4 font-semibold">{question}</td>
                      <td className="p-4 text-[#172b3a]/70">{answer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="material-facts" className="scroll-mt-8">
            <SectionLabel number="04" />
            <h2 className="section-heading">Understanding material facts</h2>
            <p className="body-copy">
              A material fact is a fact that may affect the legal analysis
              or the outcome of a dispute. It is important because it helps
              determine which legal rules apply and how they should be
              applied to the circumstances.
            </p>
            <p className="body-copy">
              Not every fact in a proposition has equal significance. A date,
              communication, official decision or specific action may become
              important because a legal rule makes it relevant.
            </p>

            <div className="my-7 border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
                Illustrative example
              </p>
              <h3 className="mt-3 font-serif text-2xl">A delayed application</h3>
              <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                A student submits an application for a university scholarship
                after the published deadline. The student argues that the
                online application portal was unavailable during the final
                hours. The university rejects the application under its
                published deadline policy.
              </p>
              <div className="mt-5 border-t border-[#172b3a]/10 pt-5">
                <p className="font-semibold">Potentially material facts</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#172b3a]/70">
                  <li>The published application deadline.</li>
                  <li>The time the student attempted to submit the application.</li>
                  <li>Whether the portal was actually unavailable.</li>
                  <li>Whether alternative submission methods existed.</li>
                  <li>The university's rules on late applications.</li>
                </ul>
              </div>
            </div>

            <p className="body-copy">
              These facts may matter because they could affect whether the
              rejection was consistent with the applicable rules or whether
              an exception or other legal question arises. Their legal
              significance must still be established through research.
            </p>
          </section>

          <section id="relevant-and-irrelevant-facts" className="scroll-mt-8">
            <SectionLabel number="05" />
            <h2 className="section-heading">
              Distinguishing relevant and irrelevant facts
            </h2>
            <p className="body-copy">
              A proposition may contain many details. Some directly affect
              the legal dispute, while others provide background or context.
              Learning to distinguish them prevents unnecessary research
              and weak arguments.
            </p>

            <div className="my-7 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#172b3a] text-[#f6f3eb]">
                    <th className="p-4 font-semibold">Type of detail</th>
                    <th className="p-4 font-semibold">Example</th>
                    <th className="p-4 font-semibold">How to treat it</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Directly relevant", "The date a challenged decision was issued.", "Examine its legal significance."],
                    ["Potentially relevant", "A communication exchanged before the decision.", "Investigate whether it affects the dispute."],
                    ["Background information", "General institutional history.", "Use only where it helps explain the context."],
                    ["Apparently irrelevant", "A personal preference unrelated to the dispute.", "Do not give it unnecessary attention."],
                  ].map(([type, example, treatment]) => (
                    <tr key={type} className="border-b border-[#172b3a]/10">
                      <td className="p-4 font-semibold">{type}</td>
                      <td className="p-4 text-[#172b3a]/70">{example}</td>
                      <td className="p-4 text-[#172b3a]/70">{treatment}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="body-copy">
              Be careful when calling something irrelevant. A detail that
              initially appears unimportant may become significant after
              identifying the applicable legal rule. Relevance is not
              determined by personal preference; it is assessed in relation
              to the issues and the law.
            </p>
          </section>

          <section id="factual-chronology" className="scroll-mt-8">
            <SectionLabel number="06" />
            <h2 className="section-heading">Building a factual chronology</h2>
            <p className="body-copy">
              A factual chronology is a structured list of events arranged
              in the order in which they occurred. It helps participants
              understand the sequence of events and identify important
              developments in the dispute.
            </p>
            <p className="body-copy">
              Chronologies are especially useful when a proposition contains
              multiple decisions, communications, applications, hearings
              or appeals.
            </p>

            <div className="my-7 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#172b3a] text-[#f6f3eb]">
                    <th className="p-4 font-semibold">Date</th>
                    <th className="p-4 font-semibold">Event</th>
                    <th className="p-4 font-semibold">Possible significance</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["1 March", "Scholarship applications open.", "Beginning of the application process."],
                    ["20 March", "Published deadline for applications.", "Relevant date for assessing timely submission."],
                    ["20 March", "Student reports a technical problem.", "May be relevant to the reason for delay."],
                    ["21 March", "Student submits the application.", "Application is submitted after the published deadline."],
                    ["25 March", "University rejects the application.", "The decision being challenged."],
                    ["30 March", "Student files a formal representation.", "May affect procedural history and available remedies."],
                  ].map(([date, event, significance]) => (
                    <tr
                      key={date + event}
                      className="border-b border-[#172b3a]/10"
                    >
                      <td className="p-4 font-semibold whitespace-nowrap">{date}</td>
                      <td className="p-4 text-[#172b3a]/70">{event}</td>
                      <td className="p-4 text-[#172b3a]/70">{significance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs leading-6 text-[#172b3a]/55">
              The chronology above is fictional and intended only to
              demonstrate how events can be organised.
            </p>

            <h3 className="mt-7 font-serif text-xl">
              What should a useful chronology include?
            </h3>
            <ul className="my-5 space-y-3">
              {[
                "Dates and times where provided.",
                "Important actions taken by each party.",
                "Official decisions and communications.",
                "Applications, objections, appeals or other proceedings.",
                "Events that may affect rights, obligations or procedural requirements.",
              ].map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-b border-[#172b3a]/10 pb-3"
                >
                  <span className="text-[#b69a65]">◆</span>
                  <span className="text-sm leading-6 text-[#172b3a]/70">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section id="disputed-and-undisputed-facts" className="scroll-mt-8">
            <SectionLabel number="07" />
            <h2 className="section-heading">
              Identifying disputed and undisputed facts
            </h2>
            <p className="body-copy">
              Not every fact in a legal dispute is necessarily contested.
              Some facts may be accepted by both sides, while others may
              form the basis of disagreement.
            </p>

            <div className="my-7 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <h3 className="font-serif text-xl">Undisputed facts</h3>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/65">
                  Facts that the parties accept or that the proposition
                  expressly treats as established.
                </p>
                <p className="mt-4 text-sm font-semibold">Example</p>
                <p className="mt-2 text-sm leading-6 text-[#172b3a]/65">
                  Both parties accept that the university issued a rejection
                  letter on a particular date.
                </p>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <h3 className="font-serif text-xl">Disputed facts</h3>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/65">
                  Facts about which the parties disagree or which are
                  presented differently in their respective positions.
                </p>
                <p className="mt-4 text-sm font-semibold">Example</p>
                <p className="mt-2 text-sm leading-6 text-[#172b3a]/65">
                  The student claims the portal was unavailable, while the
                  university disputes that claim.
                </p>
              </div>
            </div>

            <p className="body-copy">
              In a moot competition, participants generally work with the
              facts and procedural assumptions established by the proposition
              and the rules. They should not treat every disagreement as an
              opportunity to introduce new evidence or rewrite the record.
            </p>

            <div className="bg-[#eae5d9] p-6">
              <p className="font-semibold">Important distinction</p>
              <p className="mt-2 text-sm leading-7 text-[#172b3a]/70">
                A fact may be disputed in the hypothetical problem but still
                be treated as fixed for the purpose of the competition if
                the proposition or its instructions expressly require it.
                Always follow the prescribed record.
              </p>
            </div>
          </section>

          <section id="assumptions-and-missing-information" className="scroll-mt-8">
            <SectionLabel number="08" />
            <h2 className="section-heading">
              Recognising assumptions and missing information
            </h2>
            <p className="body-copy">
              Moot propositions do not always provide every detail a
              participant might want. Some facts may be deliberately omitted
              because the competition is designed to test legal reasoning
              within a defined record.
            </p>
            <p className="body-copy">
              The absence of information does not give participants permission
              to invent it. Instead, they must identify what is known, what
              is not established and what the competition rules permit them
              to do.
            </p>

            <div className="my-7 space-y-4">
              {[
                ["Established facts", "Details expressly stated or treated as established in the proposition."],
                ["Permitted assumptions", "Assumptions expressly authorised by the proposition or competition rules."],
                ["Missing information", "Details that the proposition does not establish and that may affect the analysis."],
                ["Unsupported assumptions", "Facts introduced by participants without support from the proposition or rules."],
              ].map(([title, description]) => (
                <div
                  key={title}
                  className="border-b border-[#172b3a]/10 pb-4"
                >
                  <h3 className="font-serif text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                    {description}
                  </p>
                </div>
              ))}
            </div>

            <h3 className="mt-7 font-serif text-xl">
              How should you handle missing information?
            </h3>
            <ol className="my-5 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
              <li>Identify exactly which information is missing.</li>
              <li>Determine whether that information is relevant to a legal issue.</li>
              <li>Check whether the competition provides a clarification procedure.</li>
              <li>Consider arguments that can be made using the established facts.</li>
              <li>Avoid presenting unsupported assumptions as established facts.</li>
            </ol>
          </section>

          <section id="facts-into-legal-issues" className="scroll-mt-8">
            <SectionLabel number="09" />
            <h2 className="section-heading">Converting facts into legal issues</h2>
            <p className="body-copy">
              Once the facts are organised, the next step is to identify
              the legal questions they raise. This process connects the
              factual record with the applicable legal principles.
            </p>
            <p className="body-copy">
              A factual statement describes what happened. A legal issue
              asks whether those circumstances satisfy, violate or engage
              a legal rule.
            </p>

            <div className="my-7 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#172b3a] text-[#f6f3eb]">
                    <th className="p-4 font-semibold">Factual statement</th>
                    <th className="p-4 font-semibold">Possible legal question</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["A university changes its admission policy.", "Does the university have legal authority to make the change?"],
                    ["An applicant is denied admission under the revised policy.", "Was the decision consistent with applicable legal requirements?"],
                    ["The policy is applied differently to two applicants.", "Does the difference in treatment raise a question of unlawful discrimination or arbitrariness?"],
                    ["The university does not provide a hearing.", "Was a hearing or other procedural safeguard legally required?"],
                  ].map(([fact, issue]) => (
                    <tr key={fact} className="border-b border-[#172b3a]/10">
                      <td className="p-4 text-[#172b3a]/70">{fact}</td>
                      <td className="p-4 text-[#172b3a]/70">{issue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-7 font-serif text-xl">
              A useful method for framing issues
            </h3>
            <div className="my-6 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
                Issue-framing structure
              </p>
              <p className="mt-4 font-serif text-xl leading-relaxed">
                Whether [the relevant action or decision] is legally valid
                under [the applicable legal rule] in light of [the important
                facts].
              </p>
            </div>
            <p className="body-copy">
              This is a drafting aid, not a mandatory formula. A well-framed
              issue should be clear, legally focused and connected to the
              actual dispute. Avoid writing an issue that assumes the answer
              before the law has been examined.
            </p>
          </section>

          <section id="practical-example" className="scroll-mt-8">
            <SectionLabel number="10" />
            <h2 className="section-heading">
              Practical example: analysing a moot problem
            </h2>
            <p className="body-copy">
              Consider the following fictional problem. The objective is to
              organise its facts before attempting to research the law.
            </p>

            <div className="my-7 border border-[#172b3a]/10 bg-[#fbf9f4] p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
                Illustrative moot proposition
              </p>
              <h3 className="mt-4 font-serif text-2xl">
                The Scholarship Decision
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                A public university introduces a scholarship programme for
                students from economically disadvantaged backgrounds. The
                published rules require applicants to submit their documents
                before a specified deadline.
              </p>
              <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                An applicant submits the required documents after the deadline.
                The applicant claims that the university's online portal was
                inaccessible on the final day. The university rejects the
                application, stating that the deadline was clearly published
                and applied equally to all applicants.
              </p>
              <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                The applicant challenges the rejection before the appropriate
                forum, arguing that the decision was unfair and that the
                university should have considered the technical difficulty.
              </p>
            </div>

            <h3 className="font-serif text-xl">Step 1: Identify the parties</h3>
            <ul className="my-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[#172b3a]/70">
              <li>Applicant: the student whose scholarship application was rejected.</li>
              <li>Respondent: the public university that rejected the application.</li>
            </ul>

            <h3 className="mt-7 font-serif text-xl">
              Step 2: Extract the material facts
            </h3>
            <ul className="my-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[#172b3a]/70">
              <li>The university established a scholarship programme.</li>
              <li>The rules prescribed a submission deadline.</li>
              <li>The applicant submitted documents after the deadline.</li>
              <li>The applicant alleges that the online portal was inaccessible.</li>
              <li>The university rejected the application.</li>
              <li>The applicant challenged the rejection.</li>
            </ul>

            <h3 className="mt-7 font-serif text-xl">
              Step 3: Identify the factual dispute
            </h3>
            <p className="body-copy">
              The central factual disagreement concerns whether the online
              portal was inaccessible and whether that circumstance explains
              the late submission. The proposition does not establish every
              technical detail, so participants should not invent them.
            </p>

            <h3 className="mt-7 font-serif text-xl">
              Step 4: Frame possible legal issues
            </h3>
            <ol className="my-4 list-decimal space-y-2 pl-5 text-sm leading-7 text-[#172b3a]/70">
              <li>Whether the university applied its scholarship deadline policy consistently with applicable legal requirements.</li>
              <li>Whether the alleged technical failure has legal significance in assessing the rejection.</li>
              <li>Whether the applicant is entitled to any remedy under the applicable rules and law.</li>
            </ol>

            <h3 className="mt-7 font-serif text-xl">
              Step 5: Identify what requires research
            </h3>
            <ul className="my-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[#172b3a]/70">
              <li>The university's legal authority and scholarship regulations.</li>
              <li>Any applicable rules governing deadlines and exceptions.</li>
              <li>Relevant principles of fairness and procedural decision-making.</li>
              <li>Applicable judicial decisions and available remedies.</li>
            </ul>

            <div className="mt-7 border-l-2 border-[#b69a65] bg-[#eae5d9] p-6">
              <p className="font-semibold">What should you notice?</p>
              <p className="mt-2 text-sm leading-7 text-[#172b3a]/70">
                The facts do not automatically establish that the applicant
                or university is legally correct. A moot participant must
                research the applicable law and construct arguments for
                both sides before reaching a reasoned position.
              </p>
            </div>
          </section>

          <section id="practice-exercise" className="scroll-mt-8">
            <SectionLabel number="11" />
            <h2 className="section-heading">Practice exercise</h2>
            <p className="body-copy">
              Work through this short problem. Try to organise the facts
              yourself before revealing the guidance.
            </p>

            <div className="my-7 bg-[#172b3a] p-6 text-[#f6f3eb] md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c9ad78]">
                Your practice problem
              </p>
              <h3 className="mt-4 font-serif text-2xl">
                The Public Examination Dispute
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#f6f3eb]/75">
                A state examination authority publishes a recruitment
                notification stating that applicants must satisfy a
                particular eligibility requirement. A candidate submits
                an application and is initially permitted to take the
                examination.
              </p>
              <p className="mt-3 text-sm leading-7 text-[#f6f3eb]/75">
                After the examination, the authority rejects the candidate's
                application during document verification, stating that the
                eligibility requirement was not satisfied. The candidate
                argues that the requirement was unclear in the notification
                and challenges the rejection.
              </p>

              <div className="mt-6 space-y-5 border-t border-[#f6f3eb]/15 pt-6">
                <div>
                  <p className="font-semibold">Your tasks</p>
                  <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-[#f6f3eb]/75">
                    <li>Identify the parties and their respective positions.</li>
                    <li>List at least five material facts.</li>
                    <li>Identify the central factual disagreement.</li>
                    <li>Write two possible legal issues.</li>
                    <li>Identify three documents or legal materials you would examine.</li>
                  </ol>
                </div>

                <details className="border border-[#f6f3eb]/20 p-5">
                  <summary className="cursor-pointer text-sm font-semibold text-[#c9ad78]">
                    Reveal guidance for the exercise
                  </summary>
                  <div className="mt-4 space-y-3 text-sm leading-7 text-[#f6f3eb]/75">
                    <p>
                      <strong>Parties:</strong> The candidate challenging the
                      rejection and the state examination authority defending
                      its decision.
                    </p>
                    <p>
                      <strong>Material facts:</strong> The published
                      notification, the eligibility requirement, submission
                      of the application, permission to take the examination,
                      rejection during verification and the candidate's
                      challenge.
                    </p>
                    <p>
                      <strong>Possible factual disagreement:</strong> Whether
                      the eligibility requirement was sufficiently clear in
                      the notification and whether the candidate satisfied it.
                    </p>
                    <p>
                      <strong>Possible legal issues:</strong> Whether the
                      rejection was consistent with the published recruitment
                      conditions and whether the authority followed applicable
                      legal and procedural requirements.
                    </p>
                    <p>
                      <strong>Materials to examine:</strong> The recruitment
                      notification, applicable recruitment rules, relevant
                      examination instructions and judicial decisions
                      concerning eligibility and administrative decision-making.
                    </p>
                    <p className="text-[#c9ad78]">
                      This guidance identifies possible starting points.
                      The correct analysis depends on the complete facts
                      and applicable law.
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
              moot propositions and factual analysis.
            </p>
            <KnowledgeCheck />
          </section>

          <div className="border-t border-[#172b3a]/15 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
              Topic 02 complete
            </p>
            <h3 className="mt-3 font-serif text-2xl">
              Ready to identify legal issues?
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#172b3a]/65">
              The next topic explains how to identify legal issues from
              the facts, frame precise questions and develop arguments
              for both sides of a moot problem.
            </p>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/moot-court/introduction-to-moot-court"
                className="text-sm text-[#172b3a]/65 hover:text-[#b69a65]"
              >
                ← Previous: Introduction to Moot Court
              </Link>
              <Link
                href="/moot-court/identifying-issues-and-framing-arguments"
                className="inline-flex items-center justify-center bg-[#172b3a] px-6 py-3 text-sm font-semibold text-[#f6f3eb] transition hover:bg-[#29465a]"
              >
                Next: Identifying Issues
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
        <div
          key={index}
          className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6"
        >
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
