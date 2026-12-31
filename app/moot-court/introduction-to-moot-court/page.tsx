"use client";

import React from "react";
/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";

export const metadata = {
  title: "Introduction to Moot Court | JurisGuide",
  description:
    "Understand moot court competitions, their purpose, structure, participants, stages and the practical skills developed through mooting.",
};

const contents = [
  ["01", "What is moot court?", "what-is-moot-court"],
  ["02", "Purpose and importance", "purpose-and-importance"],
  ["03", "Moot court and real court proceedings", "moot-court-and-real-proceedings"],
  ["04", "How a moot court competition works", "how-a-moot-works"],
  ["05", "Roles and responsibilities", "roles-and-responsibilities"],
  ["06", "Stages of a moot court exercise", "stages-of-a-moot"],
  ["07", "Skills developed through mooting", "skills-developed"],
  ["08", "Common misconceptions", "common-misconceptions"],
  ["09", "Practical example", "practical-example"],
  ["10", "A beginner's preparation checklist", "preparation-checklist"],
  ["11", "Practice exercise", "practice-exercise"],
  ["12", "Test your understanding", "knowledge-check"],
];

const questions = [
  {
    question: "What is the primary purpose of a moot court exercise?",
    options: [
      "To decide an actual dispute between real parties",
      "To practise legal research, written submissions and oral advocacy",
      "To memorise legislation without applying it",
      "To replace formal legal education",
    ],
    answer: 1,
    explanation:
      "Moot court is an educational simulation. It helps participants apply legal knowledge through research, written arguments and oral submissions.",
  },
  {
    question: "What is a moot proposition?",
    options: [
      "A fictional or specially prepared legal problem used for the exercise",
      "A final judgment delivered by a real court",
      "A list of competition winners",
      "A document containing only the competition timetable",
    ],
    answer: 0,
    explanation:
      "A moot proposition sets out the facts and legal context from which participants identify issues and develop arguments.",
  },
  {
    question: "What is the role of a judge or adjudicator in a moot?",
    options: [
      "To prepare the team's memorial",
      "To act as a participant's research assistant",
      "To evaluate submissions and ask questions",
      "To guarantee that one side wins",
    ],
    answer: 2,
    explanation:
      "The moot bench evaluates the quality of legal reasoning, research, presentation and responses to questions, according to the competition's rules.",
  },
  {
    question: "What should a participant do when the bench asks a difficult question?",
    options: [
      "Ignore the question and continue reading",
      "Listen carefully and respond to the legal point raised",
      "Argue with the judge",
      "Change the facts of the proposition",
    ],
    answer: 1,
    explanation:
      "A good advocate listens, identifies the concern behind the question and gives a direct, reasoned response supported by authority where possible.",
  },
  {
    question: "Which statement about moot court rules is most accurate?",
    options: [
      "Every competition follows exactly the same format",
      "Memorials are always optional",
      "Competition rules and procedures can vary",
      "Time limits never apply",
    ],
    answer: 2,
    explanation:
      "Each competition may prescribe its own memorial format, speaking time, team composition, rebuttal rules and evaluation criteria. Participants must read the applicable rulebook.",
  },
];

export default function IntroductionToMootCourtPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <div className="border-b border-[#172b3a]/10">
        <div className="mx-auto max-w-7xl px-6 py-5 md:px-10">
          <Link href="/" className="text-sm text-[#172b3a]/60 hover:text-[#b69a65]">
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
          <span className="text-sm">Introduction to Moot Court</span>
        </div>
      </div>

      <section className="bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c9ad78]">
            Moot Court · Topic 01
          </p>
          <h1 className="mt-6 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            Introduction to Moot Court
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-8 text-[#f6f3eb]/75 md:text-lg">
            Understand how simulated court proceedings help law students
            develop legal research, written advocacy, oral argument and
            professional courtroom skills.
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
            <p className="font-serif text-lg">Learning approach</p>
            <p className="mt-2 text-sm leading-6 text-[#172b3a]/60">
              Understand the process first. Detailed research, memorial
              preparation and oral advocacy follow in the next topics.
            </p>
          </div>
        </aside>

        <article className="min-w-0 space-y-16">
          <section id="what-is-moot-court" className="scroll-mt-8">
            <SectionLabel number="01" />
            <h2 className="section-heading">What is moot court?</h2>
            <p className="body-copy">
              Moot court is an educational exercise that simulates the
              argument-based proceedings of a court or tribunal. Participants
              are given a legal problem, usually called a moot proposition,
              and are required to analyse the dispute, research the relevant
              law and present arguments on behalf of opposing parties.
            </p>
            <p className="body-copy">
              Unlike a classroom discussion that may focus mainly on explaining
              legal concepts, a moot requires participants to apply legal
              principles to a defined set of facts. They must identify legal
              issues, locate relevant authorities, develop arguments and
              respond to questions from a simulated bench.
            </p>
            <div className="my-7 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-relaxed">
                Mooting is the practice of presenting a legal position through
                structured research, written submissions and oral advocacy.
              </p>
            </div>
            <p className="body-copy">
              A moot may be organised as part of a law school's internal
              academic programme or as a competition involving teams from
              different institutions. Its precise format depends on the
              organiser's rules.
            </p>
          </section>

          <section id="purpose-and-importance" className="scroll-mt-8">
            <SectionLabel number="02" />
            <h2 className="section-heading">Purpose and importance of moot court</h2>
            <p className="body-copy">
              Legal education involves more than learning statutes and
              judgments. Students also need to understand how legal arguments
              are developed, tested and communicated. Moot court provides a
              structured environment in which they can practise these skills.
            </p>
            <div className="my-7 grid gap-4 sm:grid-cols-2">
              {[
                ["Applying legal knowledge", "Connect legal principles with facts and explain how the law may apply to a dispute."],
                ["Developing research skills", "Locate legislation, judicial decisions and other relevant legal authorities."],
                ["Improving communication", "Present complex legal arguments in a clear, organised and professional manner."],
                ["Building critical reasoning", "Consider opposing arguments, identify weaknesses and respond to judicial questions."],
                ["Working collaboratively", "Coordinate research, memorial preparation and oral submissions with teammates."],
                ["Understanding professional conduct", "Practise accuracy, preparation, respect and responsible representation of legal authorities."],
              ].map(([title, description]) => (
                <div key={title} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-serif text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#172b3a]/65">{description}</p>
                </div>
              ))}
            </div>
            <p className="body-copy">
              Mooting can also help students discover whether they enjoy
              research, written advocacy, public speaking or litigation-related
              work. However, participation alone does not establish
              professional competence. Skills improve through preparation,
              feedback and repeated practice.
            </p>
          </section>

          <section id="moot-court-and-real-proceedings" className="scroll-mt-8">
            <SectionLabel number="03" />
            <h2 className="section-heading">Moot court and real court proceedings</h2>
            <p className="body-copy">
              A moot resembles certain features of court proceedings, but it
              is not an actual judicial hearing. Understanding this distinction
              is important.
            </p>
            <div className="my-7 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#172b3a] text-[#f6f3eb]">
                    <th className="p-4 font-semibold">Aspect</th>
                    <th className="p-4 font-semibold">Moot court</th>
                    <th className="p-4 font-semibold">Real court proceedings</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Nature", "Educational simulation or competition", "Actual legal proceeding"],
                    ["Dispute", "Based on a prepared moot proposition", "Involves a real dispute or legal proceeding"],
                    ["Participants", "Student advocates or designated teams", "Advocates, parties and other authorised participants"],
                    ["Decision", "Usually an academic or competition outcome", "A judicial order, judgment or other legally recognised decision"],
                    ["Rules", "Competition-specific rules", "Applicable procedural and substantive law"],
                    ["Purpose", "Learning and evaluating advocacy skills", "Resolving disputes or exercising judicial functions"],
                  ].map(([aspect, moot, real]) => (
                    <tr key={aspect} className="border-b border-[#172b3a]/10">
                      <td className="p-4 font-semibold">{aspect}</td>
                      <td className="p-4 text-[#172b3a]/70">{moot}</td>
                      <td className="p-4 text-[#172b3a]/70">{real}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="body-copy">
              A moot bench may evaluate the strength of a team's arguments,
              but its assessment does not create a binding judicial precedent.
              The exercise should not be confused with an actual court case,
              internship or professional appearance.
            </p>
          </section>

          <section id="how-a-moot-works" className="scroll-mt-8">
            <SectionLabel number="04" />
            <h2 className="section-heading">How a moot court competition works</h2>
            <p className="body-copy">
              Although the details vary, most moot competitions follow a
              recognisable sequence.
            </p>
            <div className="my-8 space-y-0">
              {[
                ["01", "Release of the moot proposition", "The organisers publish a problem containing facts, legal questions and competition instructions."],
                ["02", "Registration and team formation", "Eligible participants register and organise their team according to the rules."],
                ["03", "Research and issue identification", "Teams analyse the facts, identify legal issues and research relevant authorities."],
                ["04", "Memorial preparation", "Teams prepare written submissions for the parties they are required to represent."],
                ["05", "Oral rounds", "Participants present arguments before a bench and respond to questions."],
                ["06", "Evaluation and results", "Judges assess performance according to the competition's criteria and determine the results."],
              ].map(([number, title, description], index) => (
                <div key={number} className="grid grid-cols-[42px_1fr] gap-4">
                  <div className="flex flex-col items-center">
                    <span className="flex h-10 w-10 items-center justify-center bg-[#172b3a] font-serif text-sm text-[#c9ad78]">
                      {number}
                    </span>
                    {index !== 5 && <span className="my-1 min-h-10 w-px bg-[#b69a65]/50" />}
                  </div>
                  <div className="pb-8">
                    <h3 className="font-serif text-xl">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">{description}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="body-copy">
              Some competitions include preliminary rounds, quarter-finals,
              semi-finals and a final. Others may use different structures.
              Always consult the official competition schedule and rulebook.
            </p>
          </section>

          <section id="roles-and-responsibilities" className="scroll-mt-8">
            <SectionLabel number="05" />
            <h2 className="section-heading">Roles and responsibilities</h2>
            <p className="body-copy">
              A moot involves several participants, each contributing to the
              exercise in a different way.
            </p>
            <div className="my-7 space-y-4">
              {[
                ["Mooters or student advocates", "Represent the assigned side, conduct research, prepare submissions and present arguments before the bench."],
                ["Judges or adjudicators", "Evaluate legal reasoning, research, written and oral submissions, and ask questions to test the arguments."],
                ["Researchers", "Assist with identifying legal issues, locating authorities and checking the accuracy of legal propositions. This role may be performed by the speakers themselves."],
                ["Organisers and coordinators", "Manage registrations, schedules, competition rules, rounds, logistics and communication."],
                ["Timekeepers or court officers", "Where assigned, help manage speaking time and follow the competition's prescribed procedure."],
              ].map(([title, description]) => (
                <div key={title} className="border-b border-[#172b3a]/10 pb-4">
                  <h3 className="font-serif text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">{description}</p>
                </div>
              ))}
            </div>
            <div className="bg-[#eae5d9] p-6">
              <p className="font-semibold">An important point about team roles</p>
              <p className="mt-2 text-sm leading-7 text-[#172b3a]/70">
                Team composition differs across competitions. Some allow two
                speakers and a researcher, while others prescribe different
                arrangements. Never assume that one team structure applies
                universally.
              </p>
            </div>
          </section>

          <section id="stages-of-a-moot" className="scroll-mt-8">
            <SectionLabel number="06" />
            <h2 className="section-heading">Stages of a moot court exercise</h2>
            <p className="body-copy">
              For a student, the actual work begins well before entering the
              courtroom. A useful way to understand the process is to divide
              it into four stages.
            </p>
            <div className="my-7 grid gap-4 sm:grid-cols-2">
              {[
                ["Understand", "Read the proposition carefully, identify parties, extract relevant facts and understand the dispute."],
                ["Research", "Frame legal issues, locate authorities, study relevant provisions and develop arguments for both sides."],
                ["Prepare", "Organise written submissions, divide responsibilities, prepare oral arguments and practise likely questions."],
                ["Present", "Make structured submissions, respond to the bench, address opposing arguments and follow competition procedure."],
              ].map(([title, description], index) => (
                <div key={title} className="border border-[#172b3a]/10 p-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b69a65]">
                    Stage 0{index + 1}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/65">{description}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="skills-developed" className="scroll-mt-8">
            <SectionLabel number="07" />
            <h2 className="section-heading">Skills developed through mooting</h2>
            <p className="body-copy">
              Moot court provides opportunities to practise several connected
              skills. These skills are useful beyond competitions, although
              their development depends on the quality of preparation and
              feedback.
            </p>
            <ul className="my-6 space-y-3">
              {[
                ["Legal research", "Finding, reading and evaluating relevant legal materials."],
                ["Legal reasoning", "Applying legal rules to facts and explaining the reasoning behind a position."],
                ["Written advocacy", "Organising arguments into clear, supported memorials."],
                ["Oral communication", "Presenting submissions in a structured and understandable manner."],
                ["Critical thinking", "Recognising weaknesses, counterarguments and unanswered questions."],
                ["Time management", "Prioritising research, drafting and speaking time."],
                ["Teamwork", "Coordinating responsibilities and maintaining consistency across submissions."],
                ["Professional conduct", "Communicating respectfully and representing authorities honestly."],
              ].map(([title, description]) => (
                <li key={title} className="flex gap-4 border-b border-[#172b3a]/10 pb-3">
                  <span className="mt-1 text-[#b69a65]">◆</span>
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-[#172b3a]/65">{description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section id="common-misconceptions" className="scroll-mt-8">
            <SectionLabel number="08" />
            <h2 className="section-heading">Common misconceptions about moot court</h2>
            <div className="my-7 space-y-5">
              {[
                ["You must be an excellent public speaker before participating.", "Not true. Moot court is also a place to develop speaking skills. Preparation, clarity and improvement matter more than starting with a polished delivery."],
                ["Mooting is only about speaking English fluently.", "Fluency can help, but legal accuracy, structured reasoning, listening and clear communication are more important than decorative language."],
                ["The longest argument is the strongest argument.", "A persuasive submission is relevant, organised and supported by authority. Unnecessary length can weaken an argument."],
                ["A good memorial guarantees a successful oral round.", "Written and oral advocacy are related but distinct skills. A strong memorial does not automatically translate into effective oral submissions."],
                ["The goal is to defeat the judge's questions.", "Questions are opportunities to clarify and test reasoning. The goal is to answer them accurately and respectfully."],
              ].map(([claim, correction]) => (
                <div key={claim} className="border-l-2 border-[#b69a65] pl-5">
                  <p className="font-serif text-lg">{claim}</p>
                  <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">{correction}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="practical-example" className="scroll-mt-8">
            <SectionLabel number="09" />
            <h2 className="section-heading">Practical example: understanding a moot problem</h2>
            <p className="body-copy">
              Consider a fictional dispute designed for an introductory moot
              exercise.
            </p>
            <div className="my-7 border border-[#172b3a]/10 bg-[#fbf9f4] p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
                Illustrative moot proposition
              </p>
              <h3 className="mt-4 font-serif text-2xl">The University Access Dispute</h3>
              <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                A public university introduces a new admission policy that
                restricts access to a particular academic programme. A group
                of applicants challenges the policy, arguing that it is
                arbitrary and violates their constitutional rights. The
                university argues that the policy is based on academic
                requirements and administrative considerations.
              </p>
              <div className="mt-6 border-t border-[#172b3a]/10 pt-5">
                <p className="font-semibold">Possible legal questions</p>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-[#172b3a]/70">
                  <li>What constitutional or statutory provisions may be relevant?</li>
                  <li>What standard should be used to examine the challenged policy?</li>
                  <li>What arguments can the applicants raise?</li>
                  <li>How might the university justify the policy?</li>
                  <li>What relief could the applicants seek if their challenge succeeds?</li>
                </ol>
              </div>
            </div>
            <p className="body-copy">
              A participant should not immediately assume that the policy is
              unlawful or valid. The task is to identify the legal questions,
              research the applicable law and develop reasoned arguments for
              both parties. The facts provided in the proposition should be
              treated as the starting point, not replaced with invented facts.
            </p>
          </section>

          <section id="preparation-checklist" className="scroll-mt-8">
            <SectionLabel number="10" />
            <h2 className="section-heading">A beginner's preparation checklist</h2>
            <p className="body-copy">
              Before taking part in a moot, make sure you understand the basic
              requirements of the exercise.
            </p>
            <div className="my-7 border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
              <ul className="space-y-4 text-sm leading-6 text-[#172b3a]/75">
                {[
                  "Read the official moot proposition more than once.",
                  "Understand the competition rules and eligibility requirements.",
                  "Identify the parties and the relevant factual background.",
                  "Make a preliminary list of legal issues.",
                  "Understand the difference between the sides you may represent.",
                  "Learn how to locate legislation and judicial decisions.",
                  "Understand the memorial format and submission deadline.",
                  "Check speaking time, rebuttal rules and team requirements.",
                  "Practise explaining an argument without simply reading it.",
                  "Prepare to answer questions respectfully and directly.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-[#b69a65]">□</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-xs leading-6 text-[#172b3a]/55">
              This is a general preparation aid, not a substitute for the
              official rules of a particular competition.
            </p>
          </section>

          <section id="practice-exercise" className="scroll-mt-8">
            <SectionLabel number="11" />
            <h2 className="section-heading">Practice exercise</h2>
            <p className="body-copy">
              Apply what you have learned to a short hypothetical situation.
            </p>
            <div className="my-7 bg-[#172b3a] p-6 text-[#f6f3eb] md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c9ad78]">
                Your first moot exercise
              </p>
              <h3 className="mt-4 font-serif text-2xl">A cancelled scholarship</h3>
              <p className="mt-4 text-sm leading-7 text-[#f6f3eb]/75">
                A university cancels a student's scholarship after changing
                its eligibility policy. The student argues that the change
                was unfair and was applied without adequate notice. The
                university claims that the revised policy applies to all
                students equally.
              </p>
              <div className="mt-6 space-y-4 border-t border-[#f6f3eb]/15 pt-6">
                <div>
                  <p className="font-semibold">Your tasks</p>
                  <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-[#f6f3eb]/75">
                    <li>Identify the parties in the dispute.</li>
                    <li>Write down three possible legal issues.</li>
                    <li>Identify two arguments the student could raise.</li>
                    <li>Identify two possible arguments for the university.</li>
                    <li>List the legal materials you would research before reaching a conclusion.</li>
                  </ol>
                </div>
                <details className="border border-[#f6f3eb]/20 p-5">
                  <summary className="cursor-pointer text-sm font-semibold text-[#c9ad78]">
                    Reveal guidance for the exercise
                  </summary>
                  <div className="mt-4 space-y-3 text-sm leading-7 text-[#f6f3eb]/75">
                    <p>
                      <strong>Parties:</strong> The student challenging the
                      cancellation and the university defending its policy.
                    </p>
                    <p>
                      <strong>Possible issues:</strong> Whether the university
                      had authority to change the policy, whether the change
                      was applied fairly, and whether any applicable rules
                      required notice or a hearing.
                    </p>
                    <p>
                      <strong>Student's arguments:</strong> The policy change
                      may have affected an existing entitlement or may have
                      been applied unfairly. The student may also question
                      whether the required procedure was followed.
                    </p>
                    <p>
                      <strong>University's arguments:</strong> The institution
                      may have authority to revise scholarship criteria and
                      may argue that the policy was applied consistently.
                    </p>
                    <p>
                      <strong>Research:</strong> Examine applicable legislation,
                      university regulations, scholarship terms, relevant
                      judicial decisions and any applicable procedural rules.
                    </p>
                    <p className="text-[#c9ad78]">
                      These are starting points, not conclusions. The correct
                      legal analysis depends on the complete facts and
                      applicable law.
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
              Answer the following questions to check your understanding of
              the basic concepts introduced in this topic.
            </p>
            <KnowledgeCheck />
          </section>

          <div className="border-t border-[#172b3a]/15 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a48750]">
              Topic 01 complete
            </p>
            <h3 className="mt-3 font-serif text-2xl">
              Ready to examine a moot proposition?
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#172b3a]/65">
              The next topic explains how to read moot problems, extract
              material facts and understand the dispute before beginning
              legal research.
            </p>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/moot-court"
                className="text-sm text-[#172b3a]/65 hover:text-[#b69a65]"
              >
                ← Moot Court overview
              </Link>
              <Link
                href="/moot-court/understanding-moot-problems-and-facts"
                className="inline-flex items-center justify-center bg-[#172b3a] px-6 py-3 text-sm font-semibold text-[#f6f3eb] transition hover:bg-[#29465a]"
              >
                Next: Understanding Moot Problems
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

              let style =
                "border-[#172b3a]/10 hover:border-[#b69a65]/60";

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
            disabled={answers.filter((answer) => answer !== undefined).length !== questions.length}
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
