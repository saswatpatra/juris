"use client";

/* eslint-disable react/no-unescaped-entities */

import React, { useState } from "react";
import Link from "next/link";

const contents = [
  ["01", "Understanding ethics in moot court"],
  ["02", "Honesty and integrity in legal research"],
  ["03", "Accurate use of legal authorities"],
  ["04", "Avoiding plagiarism and academic misconduct"],
  ["05", "Professional courtroom behaviour"],
  ["06", "Respectful communication with the bench"],
  ["07", "Fairness towards opposing teams"],
  ["08", "Confidentiality and responsible information handling"],
  ["09", "Conflicts of interest and impartiality"],
  ["10", "Ethical teamwork and competition compliance"],
  ["11", "Common ethical violations and consequences"],
  ["12", "Developing an ethical advocacy practice"],
];

const questions = [
  {
    question: "What should a participant do if an authority contradicts their argument?",
    options: [
      "Hide the authority from the judges.",
      "Misrepresent the authority as supporting their position.",
      "Address the authority honestly and explain why it may be distinguished or interpreted differently.",
      "Delete the authority from the research record.",
    ],
    answer: 2,
    explanation:
      "Ethical advocacy requires honest treatment of relevant authorities. A participant may explain why an authority is distinguishable, but should not misrepresent or conceal it where disclosure is required.",
  },
  {
    question: "Which of the following is an example of plagiarism?",
    options: [
      "Paraphrasing a source and acknowledging it properly.",
      "Copying another person's argument without appropriate attribution.",
      "Using an official judgment with a correct citation.",
      "Developing an original argument based on legal research.",
    ],
    answer: 1,
    explanation:
      "Presenting another person's work or ideas as your own without appropriate acknowledgement constitutes plagiarism and may violate academic and competition rules.",
  },
  {
    question: "How should a participant respond when a judge asks a difficult question?",
    options: [
      "Interrupt the judge and avoid the question.",
      "Give an answer that sounds convincing even if it is unsupported.",
      "Listen carefully and provide an honest, reasoned response.",
      "Criticise the question.",
    ],
    answer: 2,
    explanation:
      "Professional advocacy requires respectful listening and honest responses. If a point is uncertain, the speaker should avoid inventing an answer.",
  },
  {
    question: "What should a team do if it discovers an error in its submitted memorial?",
    options: [
      "Secretly alter the submitted document after the deadline.",
      "Ignore the error regardless of its importance.",
      "Follow the competition's official procedure for reporting or correcting the error.",
      "Blame another team member publicly.",
    ],
    answer: 2,
    explanation:
      "Teams must follow the official rules and communicate through permitted channels. Unauthorised changes or concealment may create further misconduct.",
  },
  {
    question: "What is the foundation of ethical moot court advocacy?",
    options: [
      "Winning regardless of the methods used.",
      "Using aggressive language to intimidate opponents.",
      "Honesty, fairness, respect and compliance with applicable rules.",
      "Concealing weaknesses in every possible circumstance.",
    ],
    answer: 2,
    explanation:
      "Ethical advocacy combines persuasive representation with honesty, professional conduct, fairness and respect for the rules governing the competition.",
  },
];

export default function MootCourtEthicsPage() {
  const [answers, setAnswers] = useState<number[]>(
    Array(questions.length).fill(-1)
  );
  const [submitted, setSubmitted] = useState(false);
  const [revealed, setRevealed] = useState<number[]>([]);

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

  const toggleReveal = (number: number) => {
    setRevealed((previous) =>
      previous.includes(number)
        ? previous.filter((item) => item !== number)
        : [...previous, number]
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

          <p className="mb-4 text-sm text-[#c5aa78]">Topic 12</p>

          <h1 className="max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            Moot Court Ethics and Professional Conduct
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#d3d9d9] md:text-lg">
            Understand the ethical responsibilities of a moot court
            participant. Learn how honesty, integrity, fairness,
            confidentiality and professional courtroom behaviour
            contribute to responsible legal advocacy.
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
              Persuasive advocacy should never come at the cost of honesty.
              A strong legal argument is valuable only when it is presented
              with integrity and respect for the legal process.
            </p>
          </div>

          <section id="section-01" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              01 · FOUNDATIONS
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Understanding ethics in moot court
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Moot court competitions are academic exercises that
                simulate aspects of legal proceedings. Participants
                research legal problems, prepare written submissions
                and present arguments before a panel acting as judges.
              </p>

              <p>
                Although a moot court is not an actual judicial proceeding,
                it involves responsibilities that reflect important
                professional values associated with the legal field.
                Participants are expected to conduct themselves honestly,
                respectfully and responsibly.
              </p>

              <p>
                Ethics in mooting concerns both the substance of legal
                submissions and the manner in which participants prepare
                and present them. It includes accurate research, proper
                attribution, fair treatment of authorities, respectful
                advocacy and compliance with competition rules.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Core ethical principles
              </h3>

              <ul className="list-disc space-y-2 pl-6">
                <li>Honesty in research and presentation.</li>
                <li>Integrity in written and oral submissions.</li>
                <li>Respect for judges, opponents and organisers.</li>
                <li>Fairness in competition.</li>
                <li>Confidentiality where applicable.</li>
                <li>Accountability for individual and team conduct.</li>
                <li>Compliance with the current competition rules.</li>
              </ul>
            </div>
          </section>

          <section id="section-02" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              02 · HONESTY
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Honesty and integrity in legal research
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Legal research forms the foundation of written and oral
                submissions. Participants must ensure that their research
                is conducted honestly and that the information presented
                accurately reflects the sources consulted.
              </p>

              <p>
                A participant should not invent judgments, statutory
                provisions, quotations, citations or factual material.
                Presenting fabricated legal authorities as genuine
                undermines the credibility of the entire submission.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Verify every important source
              </h3>

              <p>
                Check the original judgment, legislation or other
                authoritative material whenever possible. Do not rely
                entirely on summaries, search snippets or unverified
                secondary commentary.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Represent research accurately
              </h3>

              <p>
                Do not claim that a judgment establishes a proposition
                unless its reasoning actually supports that proposition.
                Read the relevant passages in context and distinguish
                the court's actual findings from your interpretation.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Acknowledge uncertainty
              </h3>

              <p>
                If the legal position is unsettled or authorities
                conflict, explain the uncertainty honestly. A persuasive
                argument does not require pretending that every legal
                question has a simple or settled answer.
              </p>
            </div>
          </section>

          <section id="section-03" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              03 · AUTHORITIES
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Accurate use of legal authorities
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Legal authorities must be used fairly and accurately.
                A participant should not manipulate a judgment or
                statutory provision to make it appear to support
                an argument that it does not actually establish.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Do not misquote judgments
              </h3>

              <p>
                Quotations must reproduce the source accurately.
                Any omissions, alterations or emphasis should follow
                the relevant citation and competition requirements.
                Never change the meaning of a passage through selective
                quotation.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Understand the context
              </h3>

              <p>
                A sentence taken from a judgment may not represent
                the court's final reasoning. Consider the facts,
                legal issue, reasoning and outcome before relying
                on a particular passage.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Address adverse authorities honestly
              </h3>

              <p>
                An adverse authority is a legal source that may weaken
                your position. Where the competition rules or applicable
                advocacy standards require disclosure, do not conceal
                relevant adverse authorities. Explain why the authority
                may be distinguished, limited or interpreted differently.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Check legal status
              </h3>

              <p>
                Verify whether a judgment has been reversed, overruled,
                distinguished or otherwise affected by later decisions.
                Also check whether statutory provisions have been
                amended or replaced.
              </p>
            </div>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#eee9dc] p-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#9b8152]">
                Practical principle
              </p>

              <p className="leading-8 text-[#465660]">
                Your credibility depends not only on the authorities
                you cite but also on whether you describe them honestly.
              </p>
            </div>
          </section>

          <section id="section-04" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              04 · ACADEMIC INTEGRITY
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Avoiding plagiarism and academic misconduct
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Plagiarism involves presenting another person's work
                or ideas as one's own without appropriate acknowledgement.
                It can occur in memorials, research notes, oral submissions
                and other competition materials.
              </p>

              <p>
                Academic integrity requires participants to acknowledge
                sources, respect authorship and follow the rules governing
                collaboration and assistance.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Common forms of plagiarism
              </h3>

              <ul className="list-disc space-y-2 pl-6">
                <li>Copying passages without quotation or attribution.</li>
                <li>Paraphrasing another person's ideas without acknowledgement.</li>
                <li>Submitting another team's memorial as original work.</li>
                <li>Reusing previous work in violation of competition rules.</li>
                <li>Using another person's research without proper credit.</li>
              </ul>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Responsible use of research tools
              </h3>

              <p>
                Participants may use permitted research databases,
                reference managers and digital tools to organise
                their work. However, the source of every legal
                proposition must be verified.
              </p>

              <p>
                If a competition restricts artificial intelligence,
                external assistance or collaborative drafting, those
                restrictions must be followed. Participants should
                never present fabricated or unverified AI-generated
                citations as genuine authorities.
              </p>

              <p>
                Proper attribution does not automatically make every
                form of assistance permissible. Follow the specific
                rules governing the competition.
              </p>
            </div>
          </section>

          <section id="section-05" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              05 · PROFESSIONAL BEHAVIOUR
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Professional courtroom behaviour
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Participants should maintain professional conduct
                throughout the competition, including preparation,
                hearings, interactions with organisers and communication
                with other teams.
              </p>

              <p>
                A moot court hearing is an academic simulation, but
                it should be approached with seriousness and respect
                for the procedure established by the organisers.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Respectful courtroom conduct
              </h3>

              <ul className="list-disc space-y-2 pl-6">
                <li>Arrive on time and follow reporting instructions.</li>
                <li>Address judges according to the prescribed convention.</li>
                <li>Listen when another participant is speaking.</li>
                <li>Avoid unnecessary interruptions.</li>
                <li>Use respectful and professional language.</li>
                <li>Follow directions from the bench and organisers.</li>
                <li>Maintain appropriate behaviour outside the hearing room.</li>
              </ul>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Avoid personal attacks
              </h3>

              <p>
                Criticise arguments through legal reasoning, not
                personal remarks about the opposing speaker, their
                institution or their background.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Accept decisions professionally
              </h3>

              <p>
                Participants may disagree with a score, evaluation
                or procedural decision. Any permitted objection or
                clarification should be raised through the official
                process and communicated respectfully.
              </p>
            </div>
          </section>

          <section id="section-06" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              06 · COMMUNICATION
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Respectful communication with the bench
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Ethical oral advocacy requires respectful and honest
                communication with the judges. Participants should
                answer questions directly, avoid misleading statements
                and acknowledge limitations in their submissions.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Listen before responding
              </h3>

              <p>
                Allow the judge to complete the question. Identify
                the legal or factual concern and respond to that concern
                rather than delivering an unrelated prepared argument.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Do not mislead the bench
              </h3>

              <p>
                Never knowingly provide an incorrect citation,
                misstate a legal provision or invent a factual
                assertion to strengthen your position.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Admit limitations
              </h3>

              <p>
                If you do not know the answer, do not fabricate one.
                Acknowledge the limitation and, where possible,
                explain what can responsibly be said based on the
                available legal material.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Maintain professional language
              </h3>

              <p>
                Disagreement is part of legal argument. Express it
                through reasoned submissions rather than aggressive,
                dismissive or disrespectful language.
              </p>
            </div>
          </section>

          <section id="section-07" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              07 · FAIRNESS
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Fairness towards opposing teams
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Moot court competitions involve opposing teams that
                represent different sides of a hypothetical dispute.
                Competition should remain fair and focused on the
                quality of legal reasoning.
              </p>

              <p>
                Participants should respect the opposing team's
                preparation, work and right to participate under
                the competition rules.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Compete through legal reasoning
              </h3>

              <p>
                Challenge the opposing side's interpretation, evidence
                and authorities. Do not use intimidation, harassment
                or personal attacks to gain an advantage.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Respect confidential materials
              </h3>

              <p>
                Do not obtain or circulate another team's confidential
                preparation materials through unauthorised means.
                Follow restrictions on memorial exchange, communication
                and access to competition documents.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Avoid unfair assistance
              </h3>

              <p>
                Do not seek unauthorised access to judges' evaluation
                criteria, confidential information or another team's
                strategy. Follow the rules governing coaching,
                collaboration and external assistance.
              </p>
            </div>
          </section>

          <section id="section-08" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              08 · CONFIDENTIALITY
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Confidentiality and responsible information handling
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Participants may receive information that is subject
                to competition-specific confidentiality requirements.
                This may include internal communications, evaluation
                material, unpublished documents or restricted information
                shared by organisers.
              </p>

              <p>
                Teams should understand what information may be shared,
                stored, reproduced or published.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Respect competition restrictions
              </h3>

              <p>
                Follow instructions concerning confidential problem
                materials, judge feedback, scoring records and
                communication between participants.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Handle personal information responsibly
              </h3>

              <p>
                Do not unnecessarily disclose another participant's
                contact details, private communications or personal
                information. Use shared documents and digital platforms
                responsibly.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Be careful with public communication
              </h3>

              <p>
                Avoid publishing confidential competition material
                or making misleading claims about another team.
                Obtain permission where required before sharing
                photographs, recordings or private communications.
              </p>

              <p>
                Confidentiality obligations depend on the applicable
                rules, agreements and legal requirements. They should
                not be assumed to apply identically to every competition.
              </p>
            </div>
          </section>

          <section id="section-09" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              09 · IMPARTIALITY
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Conflicts of interest and impartiality
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                A conflict of interest may arise when a personal,
                institutional or other relationship could affect
                the fairness or perceived impartiality of a competition.
              </p>

              <p>
                Participants should follow the organiser's rules
                concerning conflicts involving judges, coaches,
                evaluators, participants or institutions.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Recognise possible conflicts
              </h3>

              <p>
                Examples may include a close personal relationship
                between a judge and a participant, an undisclosed
                coaching arrangement or a prohibited connection
                with an evaluating institution.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Disclose through proper channels
              </h3>

              <p>
                Where the competition requires disclosure, communicate
                the relevant information to the organisers through
                the prescribed process. Do not attempt to conceal
                a material conflict.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Respect impartial evaluation
              </h3>

              <p>
                Judges and evaluators should assess participants
                according to the competition's stated criteria.
                Participants should not attempt to influence
                evaluations through improper personal approaches
                or unauthorised communication.
              </p>
            </div>
          </section>

          <section id="section-10" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              10 · TEAM RESPONSIBILITY
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Ethical teamwork and competition compliance
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Ethical responsibility extends beyond individual
                speakers. Every team member contributes to the
                integrity of the team's research, written submissions
                and competition conduct.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Share responsibilities honestly
              </h3>

              <p>
                Assign research, drafting and review responsibilities
                fairly. Do not claim credit for work that another
                participant completed without appropriate acknowledgement.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Follow team and competition rules
              </h3>

              <p>
                Ensure that every team member understands the rules
                governing eligibility, external assistance, memorial
                preparation, oral rounds and communication.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Address internal misconduct
              </h3>

              <p>
                If a team member discovers fabricated citations,
                copied material or another serious concern, the
                team should address it promptly and follow the
                appropriate institutional or competition process.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Do not conceal violations
              </h3>

              <p>
                Covering up misconduct can worsen the situation.
                Teams should correct errors through permitted
                procedures and take responsibility for their actions.
              </p>
            </div>
          </section>

          <section id="section-11" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              11 · MISCONDUCT
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Common ethical violations and consequences
            </h2>

            <p className="mb-6 leading-8 text-[#465660]">
              Ethical violations can affect the credibility of
              participants and the fairness of the competition.
              The consequences depend on the nature of the conduct
              and the applicable rules.
            </p>

            <div className="overflow-hidden border border-[#172b3a]/10">
              {[
                [
                  "Fabricated authorities",
                  "Inventing judgments, citations or legal provisions.",
                  "Verify sources against official or reliable legal records.",
                ],
                [
                  "Plagiarism",
                  "Using another person's work without proper attribution.",
                  "Maintain accurate source records and follow citation requirements.",
                ],
                [
                  "Misrepresentation",
                  "Knowingly presenting a judgment or legal rule inaccurately.",
                  "Read authorities in context and acknowledge limitations.",
                ],
                [
                  "Unauthorised assistance",
                  "Receiving prohibited help during research or competition rounds.",
                  "Check rules governing coaching, collaboration and external support.",
                ],
                [
                  "Disrespectful conduct",
                  "Harassing, intimidating or personally attacking participants.",
                  "Maintain professional communication and challenge arguments, not individuals.",
                ],
                [
                  "Confidentiality breaches",
                  "Sharing restricted information without permission.",
                  "Follow the organiser's information-handling requirements.",
                ],
                [
                  "Procedural violations",
                  "Ignoring deadlines, restrictions or official instructions.",
                  "Maintain a compliance checklist and follow the current handbook.",
                ],
              ].map(([heading, description, prevention], index) => (
                <div
                  key={heading}
                  className={`p-5 ${
                    index % 2 === 0 ? "bg-[#fbf9f4]" : "bg-[#eee9dc]"
                  }`}
                >
                  <p className="mb-2 font-semibold text-[#172b3a]">
                    {heading}
                  </p>

                  <p className="mb-2 text-sm leading-7 text-[#52616a]">
                    {description}
                  </p>

                  <p className="text-sm leading-7 text-[#52616a]">
                    <span className="font-semibold text-[#9b8152]">
                      Prevention:
                    </span>{" "}
                    {prevention}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm leading-7 text-[#7b7569]">
              Possible consequences may include warnings, score
              adjustments, disqualification or institutional action.
              No particular consequence should be assumed without
              checking the applicable rules and procedures.
            </p>
          </section>

          <section id="section-12" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">
              12 · PROFESSIONAL DEVELOPMENT
            </p>

            <h2 className="mb-5 font-serif text-3xl">
              Developing an ethical advocacy practice
            </h2>

            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Moot court participation can help students develop
                professional habits that remain important beyond
                competitions. Ethical advocacy should become part
                of the participant's approach to legal education,
                research and professional development.
              </p>

              <p>
                Participants should practise verifying sources,
                acknowledging contributions, presenting arguments
                honestly and treating others with respect.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Build habits of accuracy
              </h3>

              <p>
                Verify legal propositions, check citations and
                maintain reliable research records. Never sacrifice
                accuracy merely to make an argument appear stronger.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Develop professional judgement
              </h3>

              <p>
                Recognise the difference between persuasive advocacy
                and misleading presentation. Learn to identify
                weaknesses in your position and respond to them
                responsibly.
              </p>

              <h3 className="pt-3 font-semibold text-[#172b3a]">
                Learn from mistakes
              </h3>

              <p>
                Accept feedback, correct errors and reflect on
                the consequences of poor decisions. Ethical
                development requires continuous self-assessment.
              </p>

              <p>
                Ultimately, a good advocate is not simply someone
                who can argue persuasively. It is someone who can
                do so responsibly, honestly and with respect for
                the legal process.
              </p>
            </div>
          </section>

          <section className="mb-14 border border-[#b69a65]/40 bg-[#eee9dc] p-7">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#9b8152]">
              Practical ethics exercise
            </p>

            <h2 className="mb-4 font-serif text-2xl">
              The difficult authority
            </h2>

            <p className="mb-5 text-sm leading-7 text-[#52616a]">
              Imagine that your team has prepared a memorial arguing
              that a particular legal rule supports your client's
              position. During final review, you discover a recent
              judgment that appears to contradict your interpretation.
              The opposing team has not referred to this judgment
              in its submissions.
            </p>

            <p className="mb-4 text-sm font-semibold text-[#172b3a]">
              Consider the following questions:
            </p>

            <ol className="mb-5 list-decimal space-y-2 pl-5 text-sm leading-7 text-[#52616a]">
              <li>Should your team ignore the judgment because the opposing side has not cited it?</li>
              <li>How should you verify the judgment and understand its legal effect?</li>
              <li>Can the judgment be distinguished on its facts or legal reasoning?</li>
              <li>What should you do if it materially affects your argument?</li>
              <li>How should the team communicate the issue within the applicable rules?</li>
            </ol>

            <button
              type="button"
              onClick={() => toggleReveal(1)}
              className="border border-[#172b3a] px-5 py-3 text-sm font-semibold transition hover:bg-[#172b3a] hover:text-[#f6f3eb]"
            >
              {revealed.includes(1) ? "Hide suggested approach" : "Reveal suggested approach"}
            </button>

            {revealed.includes(1) && (
              <div className="mt-4 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-5 text-sm leading-7 text-[#52616a]">
                <p className="mb-2 font-semibold text-[#172b3a]">
                  Suggested approach
                </p>

                <p>
                  Verify the judgment using a reliable source and
                  examine its reasoning, facts, legal status and
                  relevance. Discuss its impact with the team.
                  Do not misrepresent or conceal an authority where
                  disclosure is required. If the judgment can be
                  distinguished, explain the legal and factual
                  differences accurately. Follow the competition's
                  rules for any permitted correction or clarification.
                </p>
              </div>
            )}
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
              Answer all five questions to review the ethical
              responsibilities discussed in this lesson.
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
                    ? "Excellent. You have understood the ethical principles covered in this lesson."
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
              Further reading and official resources
            </p>

            <ul className="space-y-3 text-sm leading-7 text-[#52616a]">
              <li>
                <a
                  href="https://www.barcouncilofindia.org/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#9b8152] underline underline-offset-4"
                >
                  Bar Council of India
                </a>
                {" "}— consult official resources concerning legal education and professional regulation.
              </li>

              <li>
                <a
                  href="https://www.indiacode.nic.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#9b8152] underline underline-offset-4"
                >
                  India Code
                </a>
                {" "}— access official Central legislation.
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
                {" "}— consult official judgments and court resources.
              </li>
            </ul>

            <p className="mt-6 text-xs leading-6 text-[#7b7569]">
              This lesson is an educational introduction to ethical
              conduct in moot court competitions. It is not a complete
              statement of professional conduct rules or legal duties.
              Participants must follow the applicable competition
              handbook, institutional policies and relevant professional
              and legal requirements.
            </p>
          </section>

          <div className="mt-14 border-t border-[#172b3a]/15 pt-10">
            <div className="border border-[#b69a65]/40 bg-[#eee9dc] p-7">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#9b8152]">
                Section 05 completed
              </p>

              <h2 className="mb-4 font-serif text-2xl">
                You have reached the end of Moot Court.
              </h2>

              <p className="mb-6 text-sm leading-7 text-[#52616a]">
                You have explored the foundations of mooting, problem
                analysis, legal research, memorial preparation, oral
                advocacy, judicial questions, rebuttals, competition
                procedure, practical exercises and professional ethics.
                The next step is to apply these skills through regular
                practice and participation.
              </p>

              <Link
                href="/moot-court"
                className="inline-block bg-[#172b3a] px-6 py-3 text-sm font-semibold text-[#f6f3eb] transition hover:bg-[#294354]"
              >
                Return to Moot Court overview →
              </Link>
            </div>
          </div>

          <nav className="mt-10 border-t border-[#172b3a]/15 pt-8">
            <Link
              href="/moot-court/practice-moot-court-exercises"
              className="block border border-[#172b3a]/15 p-5 transition hover:border-[#b69a65]"
            >
              <span className="mb-2 block text-xs uppercase tracking-wider text-[#9b8152]">
                Previous topic
              </span>

              <span className="font-serif text-lg">
                Practice Moot Court Exercises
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
