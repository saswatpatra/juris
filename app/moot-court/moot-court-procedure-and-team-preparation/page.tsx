"use client";

/* eslint-disable react/no-unescaped-entities */

import React, { useState } from "react";
import Link from "next/link";

const contents = [
  ["01", "Understanding moot court procedure"],
  ["02", "Stages of a moot court competition"],
  ["03", "Understanding competition rules"],
  ["04", "Team composition and responsibilities"],
  ["05", "Allocating speakers and issues"],
  ["06", "Memorial preparation and coordination"],
  ["07", "Research and preparation schedules"],
  ["08", "Preparing for the oral rounds"],
  ["09", "Courtroom procedure and hearing protocols"],
  ["10", "Team communication and coordination"],
  ["11", "Common organisational mistakes"],
  ["12", "Mock rounds and final preparation"],
];

const questions = [
  {
    question: "Why should a team study the competition handbook before participating?",
    options: [
      "Only to learn the competition's prize structure.",
      "To understand eligibility, deadlines, procedures and restrictions.",
      "To avoid preparing a memorial.",
      "Only to identify the judges.",
    ],
    answer: 1,
    explanation:
      "The competition handbook establishes important procedural and administrative requirements. Ignoring it can lead to disqualification or avoidable procedural mistakes.",
  },
  {
    question: "What is the main purpose of allocating issues between speakers?",
    options: [
      "To ensure that both speakers prepare exactly the same arguments.",
      "To divide responsibilities clearly and ensure that all issues are covered.",
      "To allow one speaker to avoid legal research.",
      "To eliminate the need for team coordination.",
    ],
    answer: 1,
    explanation:
      "Clear allocation avoids unnecessary overlap and helps ensure that each issue receives sufficient research and oral preparation.",
  },
  {
    question: "Which document should guide the team's preparation of its submissions?",
    options: [
      "An unrelated previous team's memorial.",
      "The team's interpretation of the competition rules and moot proposition.",
      "An informal social media discussion.",
      "An unverified online template.",
    ],
    answer: 1,
    explanation:
      "The proposition and official competition rules provide the framework for preparing arguments, memorials and oral submissions.",
  },
  {
    question: "What is the purpose of conducting a mock round?",
    options: [
      "To memorise the entire memorial word for word.",
      "To practise under realistic hearing conditions and identify weaknesses.",
      "To avoid receiving feedback.",
      "To replace all legal research.",
    ],
    answer: 1,
    explanation:
      "Mock rounds help teams test their arguments, timing, responses to questions, coordination and courtroom conduct.",
  },
  {
    question: "What should a team do if competition rules prohibit communication during a hearing?",
    options: [
      "Communicate secretly during submissions.",
      "Ignore the restriction if the issue is important.",
      "Prepare in advance and comply with the communication restrictions.",
      "Ask another team to communicate on its behalf.",
    ],
    answer: 2,
    explanation:
      "Teams must follow the competition's communication rules. Preparation should account for restrictions that apply during the hearing.",
  },
];

export default function MootCourtProcedurePage() {
  const [answers, setAnswers] = useState<number[]>(
    Array(questions.length).fill(-1)
  );
  const [submitted, setSubmitted] = useState(false);

  const score = answers.reduce(
    (total, answer, index) =>
      total + (answer === questions[index].answer ? 1 : 0),
    0
  );

  const selectAnswer = (questionIndex: number, optionIndex: number) => {
    if (submitted) return;

    setAnswers((previous) =>
      previous.map((answer, index) =>
        index === questionIndex ? optionIndex : answer
      )
    );
  };

  const resetQuiz = () => {
    setAnswers(Array(questions.length).fill(-1));
    setSubmitted(false);
  };

  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10 bg-[#fbf9f4]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="font-serif text-2xl font-bold tracking-tight">
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>

          <Link
            href="/moot-court"
            className="text-sm font-medium text-[#52616a] transition hover:text-[#b18e50]"
          >
            ← Moot Court
          </Link>
        </div>
      </header>

      <section className="border-b border-[#172b3a]/10 bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#c5aa78]">
            Section 05 · Practical Legal Skills
          </p>

          <p className="mb-4 text-sm text-[#c5aa78]">Topic 10</p>

          <h1 className="max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            Moot Court Procedure and Team Preparation
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#d3d9d9] md:text-lg">
            Understand how moot court competitions are organised, how teams
            divide responsibilities and how to prepare for written and oral
            rounds through systematic planning and coordinated practice.
          </p>

          <div className="mt-10 flex flex-wrap gap-3 text-xs text-[#d3d9d9]">
            <span className="border border-white/20 px-4 py-2">Understand</span>
            <span className="border border-white/20 px-4 py-2">Develop</span>
            <span className="border border-white/20 px-4 py-2">Apply</span>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-10">
        <aside className="h-fit lg:sticky lg:top-8">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#9b8152]">
            On this page
          </p>

          <nav className="space-y-3">
            {contents.map(([number, title]) => (
              <a
                key={number}
                href={`#section-${number}`}
                className="flex gap-3 text-sm leading-5 text-[#52616a] transition hover:text-[#a0834f]"
              >
                <span className="font-semibold text-[#b69a65]">
                  {number}
                </span>
                {title}
              </a>
            ))}

            <a
              href="#knowledge-check"
              className="block border-t border-[#172b3a]/10 pt-4 text-sm font-semibold text-[#9b8152]"
            >
              Knowledge check
            </a>
          </nav>
        </aside>

        <article className="min-w-0 max-w-3xl">
          <div className="mb-12 border-l-2 border-[#b69a65] bg-[#eee9dc] px-6 py-5">
            <p className="font-serif text-xl leading-8">
              A successful moot court team needs more than strong legal
              arguments. It needs preparation, organisation, coordination
              and a clear understanding of the competition procedure.
            </p>
          </div>

          <section id="section-01" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              01 · FOUNDATION
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Understanding moot court procedure
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                A moot court competition is a structured academic exercise
                in which participants argue a hypothetical legal dispute
                before a panel acting in the role of judges. It generally
                involves written submissions, oral arguments and an
                assessment of legal research, reasoning and advocacy.
              </p>

              <p>
                Each competition has its own procedure. Some are conducted
                within a single institution, while others involve multiple
                universities, regional rounds or national and international
                stages.
              </p>

              <p>
                Participants must understand both the legal problem and the
                administrative framework governing the competition.
                Preparing strong arguments is not enough if a team fails
                to comply with registration requirements, submission
                deadlines or hearing procedures.
              </p>

              <p>
                The competition handbook, official announcements and
                instructions from organisers should therefore be treated
                as essential preparation materials.
              </p>
            </div>
          </section>

          <section id="section-02" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              02 · COMPETITION STRUCTURE
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Stages of a moot court competition
            </h2>

            <p className="mb-6 leading-8 text-[#465660]">
              Although the exact format varies, many competitions follow
              a sequence of stages similar to the following.
            </p>

            <div className="space-y-4">
              {[
                [
                  "Registration and team formation",
                  "Teams register through the prescribed process, provide participant details and complete eligibility requirements.",
                ],
                [
                  "Release of the moot proposition",
                  "Organisers publish the hypothetical dispute, relevant facts, issues or procedural instructions.",
                ],
                [
                  "Research and memorial preparation",
                  "Teams research the applicable law, develop arguments and prepare written submissions for the parties they represent.",
                ],
                [
                  "Memorial submission",
                  "Written submissions are uploaded or delivered before the prescribed deadline and in the required format.",
                ],
                [
                  "Preliminary oral rounds",
                  "Teams present arguments before judges or evaluators. The format may involve multiple rounds and different opposing teams.",
                ],
                [
                  "Advanced rounds",
                  "Qualifying teams progress through elimination or other competitive stages, depending on the format.",
                ],
                [
                  "Final round and results",
                  "The final teams present their arguments, after which results and awards are announced.",
                ],
              ].map(([heading, description], index) => (
                <div
                  key={heading}
                  className="flex gap-4 border-b border-[#172b3a]/10 pb-5"
                >
                  <span className="font-serif text-2xl text-[#b69a65]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <h3 className="mb-2 font-semibold">{heading}</h3>
                    <p className="text-sm leading-7 text-[#52616a]">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm leading-7 text-[#7b7569]">
              Not every competition follows this exact sequence. Some may
              omit memorials, use different round structures or introduce
              additional qualifying stages.
            </p>
          </section>

          <section id="section-03" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              03 · RULES AND COMPLIANCE
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Understanding competition rules
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                The competition handbook establishes the conditions under
                which the moot will be conducted. It should be read before
                research and memorial preparation begin.
              </p>

              <p>
                Teams should identify the rules concerning eligibility,
                registration, team size, memorial formatting, submission
                deadlines, oral rounds, time allocation and scoring.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Eligibility and registration
              </h3>

              <p>
                Check the permitted academic year, institutional
                requirements, number of participants and registration
                process. Confirm that all team members satisfy the
                eligibility conditions.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Memorial requirements
              </h3>

              <p>
                Note the page limits, font, spacing, citation style,
                anonymity requirements, file format and submission method.
                Small formatting errors may carry penalties.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Oral round procedure
              </h3>

              <p>
                Understand the speaking time, division between speakers,
                rebuttal and sur-rebuttal provisions, time signals and
                rules governing communication during hearings.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Scoring and penalties
              </h3>

              <p>
                Identify how memorials and oral performances are evaluated.
                Check whether penalties apply for late submission,
                formatting errors, exceeding time limits or violating
                procedural restrictions.
              </p>
            </div>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#eee9dc] p-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#9b8152]">
                Important principle
              </p>
              <p className="leading-8 text-[#465660]">
                Never rely on the rules of a previous competition.
                Even competitions organised by the same institution may
                change their requirements between editions.
              </p>
            </div>
          </section>

          <section id="section-04" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              04 · TEAM ORGANISATION
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Team composition and responsibilities
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                A moot court team generally consists of participants who
                share responsibility for research, written submissions
                and oral advocacy. The exact number of members and
                permitted roles depend on the competition rules.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Oral speakers
              </h3>

              <p>
                Speakers present the arguments before the bench, answer
                questions and make submissions within the permitted time.
                They should understand the entire case, even when individual
                issues are divided between them.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Research responsibility
              </h3>

              <p>
                Team members may divide research areas, identify authorities,
                verify citations and prepare legal propositions. Research
                should be shared and reviewed rather than kept in isolated
                individual documents.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Memorial coordination
              </h3>

              <p>
                Members contributing to written submissions should follow
                a consistent structure, citation system and editorial
                standard. One person may coordinate the final document
                where the team agrees.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Faculty guidance and coaching
              </h3>

              <p>
                Where permitted, a faculty coach or mentor may help the
                team understand the problem, identify weaknesses and
                practise oral arguments. The extent of permitted external
                assistance must be checked against the rules.
              </p>
            </div>
          </section>

          <section id="section-05" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              05 · SPEAKER ALLOCATION
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Allocating speakers and issues
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                When two or more speakers represent a party, the team
                must decide how the issues and speaking responsibilities
                will be divided.
              </p>

              <p>
                Allocation should consider the complexity of each issue,
                the strengths of the speakers, the competition's time
                restrictions and the need for continuity between arguments.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Divide issues logically
              </h3>

              <p>
                Related issues should generally be grouped where doing so
                creates a coherent presentation. Avoid dividing the case
                in a way that causes repeated explanations or contradictory
                arguments.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Establish speaking time
              </h3>

              <p>
                Allocate time according to the number and complexity of
                issues. Reserve time for rebuttal where the rules permit
                it and where the team intends to exercise that opportunity.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Prepare for substitutions
              </h3>

              <p>
                Speakers should understand the overall case sufficiently
                to handle changes if permitted. Do not assume that one
                participant will always be available to argue a particular
                issue.
              </p>
            </div>

            <div className="mt-7 overflow-hidden border border-[#172b3a]/10">
              <div className="bg-[#172b3a] px-5 py-4 text-[#f6f3eb]">
                <p className="font-serif text-lg">Illustrative speaker allocation</p>
                <p className="mt-1 text-xs text-[#c4cdce]">
                  Example only. Adapt to the actual team and competition rules.
                </p>
              </div>

              <div className="grid grid-cols-[1fr_1.5fr] border-b border-[#172b3a]/10 bg-[#eee9dc] p-4 text-xs font-bold uppercase tracking-wider">
                <span>Role</span>
                <span>Responsibility</span>
              </div>

              {[
                ["Speaker 1", "Opening, Issue 1 and related submissions."],
                ["Speaker 2", "Issue 2, remaining submissions and closing."],
                ["Team member", "Research coordination and memorial review, where permitted."],
              ].map(([role, responsibility]) => (
                <div
                  key={role}
                  className="grid grid-cols-[1fr_1.5fr] gap-3 border-b border-[#172b3a]/10 bg-[#fbf9f4] p-4 text-sm"
                >
                  <span className="font-semibold">{role}</span>
                  <span className="leading-6 text-[#52616a]">
                    {responsibility}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section id="section-06" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              06 · WRITTEN SUBMISSIONS
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Memorial preparation and coordination
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Memorial preparation is a collective process. Each member
                may contribute research or drafting, but the final
                submission must read as one coherent legal document.
              </p>

              <p>
                Before drafting begins, the team should agree on the
                interpretation of the facts, issues, applicable law
                and broad structure of the arguments.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Maintain a common research record
              </h3>

              <p>
                Record authorities, citations, relevant paragraphs,
                legal propositions and research notes in a shared format.
                Verify each source before using it in the memorial.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Maintain consistency
              </h3>

              <p>
                Use consistent terminology, party descriptions, headings,
                citation formatting and argument structure across all
                sections.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Conduct a complete review
              </h3>

              <p>
                Check the document for legal accuracy, factual consistency,
                citation errors, formatting requirements and compliance
                with page limits before submission.
              </p>
            </div>
          </section>

          <section id="section-07" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              07 · TIME MANAGEMENT
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Research and preparation schedules
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Moot preparation involves several tasks that compete for
                time. A realistic schedule helps the team avoid completing
                research, memorial drafting and oral practice at the last
                moment.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Start with the deadlines
              </h3>

              <p>
                Work backwards from the registration, memorial and hearing
                dates. Set internal deadlines earlier than the official
                submission deadlines so that the team has time to review
                its work.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Divide work into stages
              </h3>

              <p>
                Separate proposition analysis, research, argument
                development, drafting, editing and oral preparation.
                Give every task a responsible team member and a completion
                date.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Review progress regularly
              </h3>

              <p>
                Conduct short progress meetings. Identify incomplete
                research, unresolved legal issues and drafting delays
                before they affect the overall preparation.
              </p>
            </div>

            <div className="mt-7 border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#9b8152]">
                Illustrative preparation timeline
              </p>

              <div className="space-y-5">
                {[
                  ["Stage 1", "Understand the proposition and competition rules."],
                  ["Stage 2", "Conduct legal research and develop arguments."],
                  ["Stage 3", "Prepare, review and finalise memorials."],
                  ["Stage 4", "Practise oral submissions and judicial questions."],
                  ["Stage 5", "Complete final checks and prepare for the hearing."],
                ].map(([stage, description], index) => (
                  <div key={stage} className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#b69a65] text-xs font-semibold text-[#9b8152]">
                      {index + 1}
                    </div>

                    <div>
                      <p className="font-semibold">{stage}</p>
                      <p className="mt-1 text-sm leading-6 text-[#52616a]">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="section-08" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              08 · ORAL PREPARATION
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Preparing for the oral rounds
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Oral preparation should be based on a thorough understanding
                of the memorial, not simply the memorisation of a speech.
                Judges may ask questions at any point, and speakers must
                be prepared to explain the reasoning behind their arguments.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Develop oral submissions
              </h3>

              <p>
                Prepare a clear opening, organised arguments, supporting
                authorities and a concise conclusion. Identify the main
                points that must be communicated within the available time.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Prepare likely questions
              </h3>

              <p>
                Identify difficult facts, adverse authorities, possible
                alternative interpretations and weaknesses in your own
                position. Practise answering questions without relying
                on a written script.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Practise timing
              </h3>

              <p>
                Deliver submissions within the permitted time. Learn to
                prioritise important arguments rather than speaking too
                quickly or attempting to include every research point.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Prepare hearing materials
              </h3>

              <p>
                Organise memorials, authorities, notes and permitted
                reference materials. Ensure that you can locate important
                provisions and judgments efficiently.
              </p>
            </div>
          </section>

          <section id="section-09" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              09 · HEARING PROCEDURE
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Courtroom procedure and hearing protocols
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                A moot hearing follows a prescribed procedure. Participants
                should understand how the hearing begins, how speakers
                address the bench, how time is managed and how the
                proceedings conclude.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Before the hearing
              </h3>

              <p>
                Arrive at the designated venue on time. Check the room,
                seating arrangements, team identification and materials.
                Follow the organisers' instructions about reporting and
                attendance.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Opening the submission
              </h3>

              <p>
                Address the bench according to the prescribed convention.
                Introduce yourself and your side, identify the issues
                assigned to you and begin the submission in an organised
                manner.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                During the hearing
              </h3>

              <p>
                Listen to judicial questions, respect speaking order,
                observe time signals and comply with instructions from
                the bench. Do not interrupt or disregard procedural
                directions.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Closing the submission
              </h3>

              <p>
                Conclude by summarising the requested relief and thanking
                the bench where appropriate. Follow the prescribed
                procedure when handing over the floor or concluding
                the team's participation.
              </p>
            </div>
          </section>

          <section id="section-10" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              10 · TEAMWORK
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Team communication and coordination
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Good team coordination requires clear responsibilities,
                shared information and mutual accountability. A team
                should not depend entirely on one participant's research
                or preparation.
              </p>

              <p>
                All members should understand the central legal issues,
                the arguments advanced by each side and the authorities
                supporting the team's position.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Maintain shared documentation
              </h3>

              <p>
                Keep research notes, memorial drafts, important citations,
                preparation schedules and practice feedback organised
                in a common location accessible to the team.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Resolve disagreements constructively
              </h3>

              <p>
                Team members may disagree about the interpretation of a
                provision or the strength of an argument. Discuss the
                issue through legal reasoning and verified authorities.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Respect communication restrictions
              </h3>

              <p>
                Some competitions restrict communication between team
                members during oral rounds. Understand these restrictions
                in advance and do not assume that ordinary team
                communication will be permitted during the hearing.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Support each other
              </h3>

              <p>
                Share feedback, identify gaps and help each other improve.
                Preparation should be collaborative rather than based
                on competition within the team.
              </p>
            </div>
          </section>

          <section id="section-11" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              11 · ORGANISATIONAL ERRORS
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Common organisational mistakes
            </h2>

            <div className="overflow-hidden border border-[#172b3a]/10">
              {[
                [
                  "Ignoring the handbook",
                  "Read the current competition rules and maintain a checklist of mandatory requirements.",
                ],
                [
                  "Starting research too late",
                  "Begin with proposition analysis and divide research responsibilities early.",
                ],
                [
                  "Unclear speaker allocation",
                  "Assign issues, responsibilities and time limits before oral practice begins.",
                ],
                [
                  "Inconsistent memorial drafting",
                  "Use a common structure, terminology and citation format, followed by a complete editorial review.",
                ],
                [
                  "Poor deadline management",
                  "Set internal deadlines earlier than official deadlines and monitor progress.",
                ],
                [
                  "Insufficient oral practice",
                  "Conduct timed mock rounds and practise difficult questions.",
                ],
                [
                  "Unprepared hearing materials",
                  "Organise all permitted documents and verify that important authorities are accessible.",
                ],
                [
                  "Ignoring communication restrictions",
                  "Understand the rules governing team communication during each stage of the competition.",
                ],
              ].map(([mistake, correction], index) => (
                <div
                  key={mistake}
                  className={`grid gap-3 p-5 md:grid-cols-[1fr_1.5fr] ${
                    index % 2 === 0 ? "bg-[#fbf9f4]" : "bg-[#eee9dc]"
                  }`}
                >
                  <p className="font-semibold text-[#172b3a]">{mistake}</p>
                  <p className="text-sm leading-7 text-[#52616a]">
                    {correction}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="section-12" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              12 · FINAL PREPARATION
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Mock rounds and final preparation
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                A mock round is a practice hearing designed to reproduce
                the conditions of an actual moot competition. It helps
                the team identify weaknesses before the official hearing.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Simulate the actual hearing
              </h3>

              <p>
                Use the prescribed time limits, speaker allocation and
                courtroom format. Ask evaluators or teammates to act
                as judges and raise questions throughout the submissions.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Test legal knowledge
              </h3>

              <p>
                Ask difficult questions about the statutory provisions,
                authorities, factual assumptions and remedies relied
                upon by the team.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Evaluate delivery
              </h3>

              <p>
                Assess clarity, pace, organisation, courtroom etiquette,
                confidence and the ability to answer questions directly.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Conduct final checks
              </h3>

              <p>
                Verify registration, reporting time, venue, memorial
                requirements, permitted materials and any instructions
                issued by the organisers. Avoid making unnecessary
                last-minute changes to arguments that have not been
                reviewed.
              </p>

              <p>
                The purpose of final preparation is to make the team
                ready to perform consistently, not to achieve a perfect
                script that cannot adapt to the hearing.
              </p>
            </div>
          </section>

          <section className="mb-14 border border-[#b69a65]/40 bg-[#eee9dc] p-7">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#9b8152]">
              Practical exercise
            </p>

            <h2 className="mb-4 font-serif text-2xl">
              Organise a moot court team
            </h2>

            <p className="mb-5 leading-8 text-[#465660]">
              Imagine that your university has selected a three-member
              team to participate in an inter-university moot court
              competition. The organisers have released the proposition
              and the competition handbook. The memorial deadline is
              approaching, and oral rounds will take place later.
            </p>

            <p className="mb-4 text-sm font-semibold text-[#172b3a]">
              Develop a preparation plan by addressing:
            </p>

            <ol className="mb-5 list-decimal space-y-2 pl-5 text-sm leading-7 text-[#52616a]">
              <li>How will you divide research responsibilities?</li>
              <li>Who will prepare and review the memorial?</li>
              <li>How will oral issues and speaking time be allocated?</li>
              <li>What internal deadlines will you establish?</li>
              <li>How will you conduct mock rounds and evaluate performance?</li>
              <li>What final procedural checks must be completed?</li>
            </ol>

            <p className="mb-3 text-sm font-semibold text-[#172b3a]">
              Suggested approach
            </p>

            <p className="text-sm leading-7 text-[#52616a]">
              Begin by reviewing the handbook and proposition together.
              Assign research areas, create a shared authority register,
              agree on the memorial structure and establish internal
              deadlines. Allocate oral issues based on the competition
              rules, conduct timed mock hearings and complete a final
              compliance review before the official deadlines.
            </p>
          </section>

          <section
            id="knowledge-check"
            className="scroll-mt-8 border-t border-[#172b3a]/15 pt-12"
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#a0834f]">
              Test your understanding
            </p>

            <h2 className="mb-3 font-serif text-3xl">Knowledge check</h2>

            <p className="mb-8 leading-7 text-[#52616a]">
              Answer all five questions to review your understanding of
              moot court procedure and team preparation.
            </p>

            <div className="space-y-8">
              {questions.map((item, questionIndex) => (
                <div
                  key={questionIndex}
                  className="border-b border-[#172b3a]/10 pb-7"
                >
                  <p className="mb-4 font-semibold leading-7">
                    <span className="mr-2 text-[#a0834f]">
                      {String(questionIndex + 1).padStart(2, "0")}.
                    </span>
                    {item.question}
                  </p>

                  <div className="space-y-3">
                    {item.options.map((option, optionIndex) => {
                      const selected = answers[questionIndex] === optionIndex;
                      const correct = item.answer === optionIndex;

                      let optionStyle =
                        "border-[#172b3a]/15 bg-[#fbf9f4] hover:border-[#b69a65]";

                      if (submitted && correct) {
                        optionStyle = "border-green-700 bg-green-50";
                      } else if (submitted && selected && !correct) {
                        optionStyle = "border-red-600 bg-red-50";
                      } else if (selected) {
                        optionStyle = "border-[#b69a65] bg-[#eee9dc]";
                      }

                      return (
                        <button
                          type="button"
                          key={optionIndex}
                          onClick={() =>
                            selectAnswer(questionIndex, optionIndex)
                          }
                          disabled={submitted}
                          className={`flex w-full items-start gap-3 border p-4 text-left text-sm leading-6 transition ${optionStyle} disabled:cursor-default`}
                        >
                          <span className="font-semibold text-[#a0834f]">
                            {String.fromCharCode(65 + optionIndex)}.
                          </span>

                          <span>{option}</span>
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="mt-4 bg-[#eee9dc] p-4 text-sm leading-7 text-[#52616a]">
                      <p className="mb-1 font-semibold text-[#172b3a]">
                        {answers[questionIndex] === item.answer
                          ? "Correct"
                          : "Not quite"}
                      </p>

                      {item.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!submitted ? (
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setSubmitted(true)}
                  disabled={answers.some((answer) => answer === -1)}
                  className="bg-[#172b3a] px-7 py-3 text-sm font-semibold text-[#f6f3eb] transition hover:bg-[#294354] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Submit answers
                </button>

                {answers.some((answer) => answer === -1) && (
                  <p className="mt-3 text-xs text-[#7b7569]">
                    Answer all five questions to submit.
                  </p>
                )}
              </div>
            ) : (
              <div className="mt-8 border border-[#b69a65]/40 bg-[#eee9dc] p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#9b8152]">
                  Your result
                </p>

                <p className="my-2 font-serif text-4xl">
                  {score} / {questions.length}
                </p>

                <p className="mb-5 text-sm text-[#52616a]">
                  {score === 5
                    ? "Excellent. You have understood the key principles covered in this lesson."
                    : score >= 3
                      ? "Good attempt. Review the explanations and revisit the relevant sections."
                      : "Review the lesson and try again to strengthen your understanding."}
                </p>

                <button
                  type="button"
                  onClick={resetQuiz}
                  className="border border-[#172b3a] px-6 py-3 text-sm font-semibold transition hover:bg-[#172b3a] hover:text-[#f6f3eb]"
                >
                  Try again
                </button>
              </div>
            )}
          </section>

          <section className="mt-14 border-t border-[#172b3a]/15 pt-10">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#a0834f]">
              Further reading and preparation
            </p>

            <ul className="space-y-3 text-sm leading-7 text-[#52616a]">
              <li>
                <a
                  href="https://www.indiacode.nic.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#9b8152] underline underline-offset-4"
                >
                  India Code
                </a>
                {" "}— consult official Central legislation relevant to your moot.
              </li>

              <li>
                <a
                  href="https://www.sci.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#9b8152] underline underline-offset-4"
                >
                  Supreme Court of India
                </a>
                {" "}— explore judgments and official court resources.
              </li>

              <li>
                <a
                  href="https://www.barcouncilofindia.org/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#9b8152] underline underline-offset-4"
                >
                  Bar Council of India
                </a>
                {" "}— consult official professional and legal education resources.
              </li>
            </ul>

            <p className="mt-6 text-xs leading-6 text-[#7b7569]">
              Competition structures, eligibility, memorial rules, speaking
              arrangements and hearing procedures vary. Always follow the
              current official handbook and instructions issued by the
              organisers.
            </p>
          </section>

          <nav className="mt-14 grid gap-4 border-t border-[#172b3a]/15 pt-8 sm:grid-cols-2">
            <Link
              href="/moot-court/rebuttals-and-sur-rebuttals"
              className="border border-[#172b3a]/15 p-5 transition hover:border-[#b69a65]"
            >
              <span className="mb-2 block text-xs uppercase tracking-wider text-[#9b8152]">
                Previous topic
              </span>

              <span className="font-serif text-lg">
                Rebuttals and Sur-rebuttals
              </span>
            </Link>

            <Link
              href="/moot-court/practice-moot-court-exercises"
              className="border border-[#172b3a]/15 p-5 text-right transition hover:border-[#b69a65]"
            >
              <span className="mb-2 block text-xs uppercase tracking-wider text-[#9b8152]">
                Next topic
              </span>

              <span className="font-serif text-lg">
                Practice Moot Court Exercises →
              </span>
            </Link>
          </nav>
        </article>
      </div>

      <footer className="border-t border-white/10 bg-[#172b3a] px-6 py-8 text-center text-sm text-[#c4cdce]">
        <p className="font-serif text-xl text-[#f6f3eb]">
          JurisGuide<span className="text-[#b69a65]">.</span>
        </p>

        <p className="mt-2">
          A learning resource for legal writing, research and advocacy.
        </p>
      </footer>
    </main>
  );
}
