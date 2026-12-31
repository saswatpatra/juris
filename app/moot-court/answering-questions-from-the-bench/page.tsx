
"use client";

/* eslint-disable react/no-unescaped-entities */

import React, { useState } from "react";
import Link from "next/link";

const contents = [
  ["01", "Why questions from the bench matter"],
  ["02", "Understanding the purpose of judicial questions"],
  ["03", "Listening carefully before answering"],
  ["04", "Identifying the type of question"],
  ["05", "Structuring a clear response"],
  ["06", "Answering difficult and unexpected questions"],
  ["07", "Handling questions that challenge your argument"],
  ["08", "Responding when you do not know the answer"],
  ["09", "Using authorities and the moot proposition"],
  ["10", "Maintaining courtroom composure"],
  ["11", "Common mistakes and how to avoid them"],
  ["12", "Practical preparation and self-evaluation"],
];

const questions = [
  {
    question:
      "What should a mooter generally do immediately after a judge asks a question?",
    options: [
      "Begin speaking immediately, even if the question is unclear.",
      "Listen carefully and understand what the judge is asking.",
      "Ignore the question and continue the prepared submission.",
      "Repeat the entire argument from the beginning.",
    ],
    answer: 1,
    explanation:
      "Careful listening helps identify the actual concern behind the question. Answering before understanding it can lead to irrelevant or incomplete responses.",
  },
  {
    question:
      "A judge asks about an authority that appears to go against your argument. What is the best approach?",
    options: [
      "Pretend the authority does not exist.",
      "Criticise the judge for relying on it.",
      "Acknowledge the authority and explain any relevant distinction or limitation.",
      "Immediately abandon your entire argument.",
    ],
    answer: 2,
    explanation:
      "A reasoned response demonstrates preparation. You may distinguish the authority on its facts, legal principle, jurisdiction or applicability, but should not misrepresent it.",
  },
  {
    question:
      "What should you do when you genuinely do not know the answer to a question?",
    options: [
      "Invent a legal authority.",
      "Give an unrelated answer to avoid admitting uncertainty.",
      "Acknowledge the limitation honestly and respond to the extent you can.",
      "Argue with the judge.",
    ],
    answer: 2,
    explanation:
      "Honesty is essential. You can acknowledge that you cannot recall the precise authority or answer while offering a carefully qualified response if possible.",
  },
  {
    question:
      "Which response structure is generally most effective for a difficult judicial question?",
    options: [
      "Conclusion, relevant reason, supporting authority or application.",
      "A lengthy background explanation before addressing the question.",
      "Several unrelated legal principles.",
      "A repeated version of your written memorial.",
    ],
    answer: 0,
    explanation:
      "A direct answer followed by reasoning and supporting authority makes your response easier to follow and allows the bench to understand your position.",
  },
  {
    question:
      "If a judge interrupts your prepared submission with a relevant question, you should:",
    options: [
      "Ask the judge not to interrupt.",
      "Continue reading your prepared speech.",
      "Stop, address the question respectfully and return to your submission when appropriate.",
      "Refuse to answer because it was not in your preparation.",
    ],
    answer: 2,
    explanation:
      "Mooting is interactive advocacy. Responding to the bench is part of the exercise, not a distraction from it.",
  },
];

export default function AnsweringQuestionsFromTheBenchPage() {
  const [answers, setAnswers] = useState<number[]>(Array(questions.length).fill(-1));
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
          <p className="mb-4 text-sm text-[#c5aa78]">Topic 08</p>
          <h1 className="max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            Answering Questions from the Bench
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-[#d3d9d9] md:text-lg">
            Learn how to listen, think and respond effectively when judges
            challenge your submissions. Develop the ability to handle
            unexpected questions with clarity, legal reasoning and composure.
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
                <span className="font-semibold text-[#b69a65]">{number}</span>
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
              A strong mooter does not simply deliver a prepared argument.
              A strong mooter can explain, defend and sometimes reconsider
              that argument when the bench asks difficult questions.
            </p>
          </div>

          <section id="section-01" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">01 · FOUNDATION</p>
            <h2 className="mb-5 font-serif text-3xl">Why questions from the bench matter</h2>
            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Questions from the bench are a central part of oral advocacy.
                During a moot court hearing, judges may interrupt a speaker,
                ask for clarification, test a legal proposition or present a
                hypothetical situation. These questions help the bench examine
                the strength and limits of the arguments being advanced.
              </p>
              <p>
                A memorial may contain carefully researched submissions, but
                oral advocacy requires the speaker to explain those submissions
                in response to a live discussion. The ability to answer
                questions demonstrates whether the speaker understands the
                legal principles and can apply them to the facts.
              </p>
              <p>
                Questions are not necessarily signs that the bench disagrees
                with you. A judge may ask about an issue because it is important
                to the decision, because the proposition is unclear or because
                the judge wants to explore an alternative interpretation.
              </p>
              <p>
                The objective is not to predict every possible question. It is
                to develop a method of thinking that helps you respond
                logically even when the exact question is unexpected.
              </p>
            </div>
          </section>

          <section id="section-02" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">02 · JUDICIAL PERSPECTIVE</p>
            <h2 className="mb-5 font-serif text-3xl">Understanding the purpose of judicial questions</h2>
            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Judges may ask questions for different reasons. Recognising
                the likely purpose helps you decide what kind of answer is
                required.
              </p>
              <h3 className="pt-3 font-semibold text-[#172b3a]">Clarification</h3>
              <p>
                The judge may want you to explain a term, factual statement,
                legal provision or part of your submission. The best response
                is usually a precise explanation rather than a new argument.
              </p>
              <h3 className="pt-3 font-semibold text-[#172b3a]">Testing legal reasoning</h3>
              <p>
                A judge may ask why a particular rule applies, whether an
                exception is relevant or how your interpretation follows from
                the authority you have cited. This requires you to explain the
                reasoning connecting the law to the facts.
              </p>
              <h3 className="pt-3 font-semibold text-[#172b3a]">Exploring weaknesses</h3>
              <p>
                The bench may identify a gap, contradiction or difficult fact
                in your argument. You should acknowledge the issue and explain
                why your position remains sustainable, if it does.
              </p>
              <h3 className="pt-3 font-semibold text-[#172b3a]">Testing consequences</h3>
              <p>
                A hypothetical question may ask what would happen if one fact
                changed or if your proposed legal rule were applied more
                broadly. The judge may be testing the practical consequences
                and limits of your position.
              </p>
            </div>
          </section>

          <section id="section-03" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">03 · ACTIVE LISTENING</p>
            <h2 className="mb-5 font-serif text-3xl">Listening carefully before answering</h2>
            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                A frequent mistake in mooting is preparing an answer while
                the judge is still speaking. This can cause the speaker to
                miss an important qualification or misunderstand the actual
                concern.
              </p>
              <p>
                Listen to the complete question. Identify its central issue
                and note any important words such as "why", "how", "whether",
                "what if" or "under which provision". These words often reveal
                the type of response expected.
              </p>
              <p>
                If the question is unclear or contains several parts, it is
                appropriate to seek clarification respectfully. For example:
              </p>
              <blockquote className="border-l-2 border-[#b69a65] bg-[#eee9dc] px-5 py-4 font-serif text-lg leading-8">
                "May I clarify whether Your Lordship is asking about the
                applicability of the provision or its interpretation?"
              </blockquote>
              <p>
                Do not ask for clarification merely to gain thinking time.
                Use it when it genuinely helps you understand the question.
                A short pause before answering is also acceptable.
              </p>
            </div>
          </section>

          <section id="section-04" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">04 · QUESTION TYPES</p>
            <h2 className="mb-5 font-serif text-3xl">Identifying the type of question</h2>
            <p className="mb-6 leading-8 text-[#465660]">
              Different questions require different responses. Before
              answering, identify what the judge wants you to establish.
            </p>
            <div className="space-y-4">
              {[
                ["Questions about facts", "These ask you to identify, explain or interpret facts in the moot proposition. Refer to the relevant paragraph or factual detail instead of assuming facts that are not provided."],
                ["Questions about law", "These concern a statutory provision, legal test, precedent or principle. State the applicable rule and explain its relevance."],
                ["Questions about application", "These ask how a legal principle applies to the specific facts. Connect the rule to the material facts and explain the result."],
                ["Hypothetical questions", "These introduce a changed or additional situation. Identify what has changed and explain whether that change affects your legal position."],
                ["Questions about remedies", "These concern the relief sought, the authority of the court and whether the requested remedy follows from the legal position advanced."],
                ["Questions challenging an assumption", "These test whether your argument depends on an unsupported factual or legal assumption. Re-examine the assumption before defending it."]
              ].map(([heading, description]) => (
                <div key={heading} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="mb-2 font-semibold">{heading}</h3>
                  <p className="text-sm leading-7 text-[#52616a]">{description}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="section-05" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">05 · RESPONSE STRUCTURE</p>
            <h2 className="mb-5 font-serif text-3xl">Structuring a clear response</h2>
            <p className="mb-5 leading-8 text-[#465660]">
              A useful response structure is: answer directly, explain the
              reason and support it with the relevant law or facts. Not every
              question needs all three parts, but the structure prevents
              unnecessary detours.
            </p>
            <div className="space-y-3">
              {[
                ["1. Direct answer", "Begin with your actual response. If the answer is yes, no or qualified, state that clearly."],
                ["2. Legal or factual reasoning", "Explain why that answer follows from the relevant rule, principle or facts."],
                ["3. Supporting authority", "Refer to the applicable statutory provision, precedent or paragraph of the proposition where relevant."],
                ["4. Connect to your submission", "Explain how the response supports your position or affects the issue before the court."]
              ].map(([heading, description]) => (
                <div key={heading} className="flex gap-4 border-b border-[#172b3a]/10 pb-4">
                  <div className="min-w-0">
                    <h3 className="mb-1 font-semibold">{heading}</h3>
                    <p className="text-sm leading-7 text-[#52616a]">{description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-7 bg-[#172b3a] p-6 text-[#f6f3eb]">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#c5aa78]">Illustrative example</p>
              <p className="mb-3 text-sm leading-7 text-[#d3d9d9]">
                Judge: "Counsel, why should this provision apply to the
                present facts?"
              </p>
              <p className="font-serif text-lg leading-8">
                "My Lord, the provision applies because the relevant statutory
                conditions are satisfied. In particular, the facts stated in
                paragraph [X] establish the required element. Therefore, the
                provision is applicable to the present dispute."
              </p>
              <p className="mt-4 text-xs leading-6 text-[#b9c3c6]">
                This is a structural illustration, not a statement of any
                particular legal rule. Replace the placeholder with the
                applicable provision and verified facts.
              </p>
            </div>
          </section>

          <section id="section-06" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">06 · DIFFICULT QUESTIONS</p>
            <h2 className="mb-5 font-serif text-3xl">Answering difficult and unexpected questions</h2>
            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Some questions are difficult because they expose a weakness
                in your argument. Others are difficult because they introduce
                an unfamiliar situation. Neither requires panic or an
                unnecessarily defensive response.
              </p>
              <p>
                First, isolate the legal issue in the question. Then identify
                the governing principle, the relevant facts and any limits
                on what can reasonably be concluded.
              </p>
              <p>
                If the question contains a hypothetical change, do not
                automatically repeat your original answer. Consider whether
                the changed fact affects an element of the legal test.
              </p>
              <p>
                If the question has several parts, answer them separately.
                You may say, "My Lord, there are two aspects to that question,"
                and then address each aspect in order.
              </p>
              <p>
                Avoid long, speculative answers. If the question cannot be
                answered confidently on the information provided, explain
                the limitation instead of inventing facts or law.
              </p>
            </div>
          </section>

          <section id="section-07" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">07 · CHALLENGES</p>
            <h2 className="mb-5 font-serif text-3xl">Handling questions that challenge your argument</h2>
            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                A judge may identify a precedent that appears inconsistent
                with your position, point out an adverse fact or suggest an
                alternative interpretation. Your response should demonstrate
                that you have considered the difficulty.
              </p>
              <p>
                One possible method is to acknowledge the point, examine its
                relevance and explain whether a distinction is legally
                sustainable. A precedent may be distinguishable because of
                materially different facts, a different legal issue or a
                limitation in its scope. Do not claim a distinction without
                explaining it.
              </p>
              <p>
                If the authority genuinely weakens your argument, do not
                misrepresent it. Consider whether another applicable authority,
                a narrower interpretation or a different submission can
                address the issue.
              </p>
              <p>
                You should also be willing to refine an argument when the
                bench identifies a valid weakness. Advocacy is not about
                defending every sentence at any cost. It is about presenting
                the strongest legally supportable position.
              </p>
            </div>
          </section>

          <section id="section-08" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">08 · HONESTY</p>
            <h2 className="mb-5 font-serif text-3xl">Responding when you do not know the answer</h2>
            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                No mooter can know every authority, interpretation or
                possible consequence. The important issue is how you handle
                the limits of your knowledge.
              </p>
              <p>
                Never invent a case, statutory provision, quotation or legal
                proposition. An incorrect confident answer can damage your
                credibility more than a carefully acknowledged gap.
              </p>
              <p>
                If you cannot recall the exact authority, say so respectfully.
                You may still explain the legal principle if you understand it
                and can do so accurately.
              </p>
              <blockquote className="border-l-2 border-[#b69a65] bg-[#eee9dc] px-5 py-4 font-serif text-lg leading-8">
                "My Lord, I am unable to recall the precise authority at this
                moment. However, the principle relevant to my submission is..."
              </blockquote>
              <p>
                If you genuinely cannot answer, acknowledge that limitation
                briefly. Do not turn uncertainty into an elaborate explanation
                that creates further inaccuracies.
              </p>
            </div>
          </section>

          <section id="section-09" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">09 · LEGAL SUPPORT</p>
            <h2 className="mb-5 font-serif text-3xl">Using authorities and the moot proposition</h2>
            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                A convincing response should be grounded in the materials
                permitted by the competition. These may include the moot
                proposition, applicable legislation, judicial decisions and
                other relevant legal sources.
              </p>
              <p>
                When referring to the proposition, identify the relevant
                paragraph or factual detail accurately. Do not introduce
                additional facts unless the competition rules permit it or
                the bench expressly asks you to consider a hypothetical.
              </p>
              <p>
                When relying on a case, understand the actual holding,
                material facts and legal reasoning. A case name alone does
                not establish that the authority supports your argument.
              </p>
              <p>
                Be prepared to explain whether an authority is binding,
                persuasive or distinguishable within the legal framework
                applicable to the moot. Verify citations and the relevant
                legal position before the hearing.
              </p>
              <p>
                Follow the competition's rules on permitted materials,
                authorities, additional research and communication with
                teammates during oral rounds.
              </p>
            </div>
          </section>

          <section id="section-10" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">10 · PROFESSIONAL CONDUCT</p>
            <h2 className="mb-5 font-serif text-3xl">Maintaining courtroom composure</h2>
            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Composure does not mean pretending that every question is easy.
                It means remaining respectful, attentive and controlled even
                when a question exposes a difficult issue.
              </p>
              <p>
                Address the bench according to the forms of address prescribed
                by the competition. In many Indian moot court settings,
                participants use forms such as "My Lord", "Your Lordship" or
                other forms specified in the rules. Do not assume one form is
                universally required.
              </p>
              <p>
                Maintain an appropriate speaking pace and volume. Avoid
                interrupting a judge, arguing over the question or displaying
                frustration through facial expressions or gestures.
              </p>
              <p>
                If you need a moment to organise your thoughts, pause briefly.
                A measured response is generally more effective than a rushed
                answer filled with unnecessary words.
              </p>
              <p>
                Respectful disagreement is possible. Explain why you
                respectfully maintain a different interpretation, supported
                by law and reasoning, rather than challenging the judge
                personally.
              </p>
            </div>
          </section>

          <section id="section-11" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">11 · COMMON ERRORS</p>
            <h2 className="mb-5 font-serif text-3xl">Common mistakes and how to avoid them</h2>
            <div className="overflow-hidden border border-[#172b3a]/10">
              {[
                ["Ignoring the question", "Listen to the complete question and address its central concern before returning to your prepared argument."],
                ["Giving unnecessarily long answers", "Lead with the conclusion and include only the reasoning needed to answer the question."],
                ["Becoming defensive", "Treat a challenge as an opportunity to explain your legal position, not as a personal criticism."],
                ["Inventing authorities", "Use only verified legal sources. Acknowledge uncertainty where necessary."],
                ["Repeating memorised submissions", "Adapt your response to the question rather than delivering an unrelated prepared passage."],
                ["Introducing unsupported facts", "Stay within the proposition and the competition's permitted assumptions."],
                ["Failing to answer every part", "Separate multi-part questions and address each component clearly."]
              ].map(([mistake, correction], index) => (
                <div key={mistake} className={`grid gap-3 p-5 md:grid-cols-[1fr_1.5fr] ${index % 2 === 0 ? "bg-[#fbf9f4]" : "bg-[#eee9dc]"}`}>
                  <p className="font-semibold text-[#172b3a]">{mistake}</p>
                  <p className="text-sm leading-7 text-[#52616a]">{correction}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="section-12" className="mb-14 scroll-mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a0834f]">12 · PREPARATION</p>
            <h2 className="mb-5 font-serif text-3xl">Practical preparation and self-evaluation</h2>
            <div className="space-y-4 leading-8 text-[#465660]">
              <p>
                Effective responses are developed through preparation and
                repeated practice. Do not prepare only the speech you intend
                to deliver. Prepare for the questions that could test the
                reasoning behind it.
              </p>
              <h3 className="pt-3 font-semibold text-[#172b3a]">Build a question bank</h3>
              <p>
                For every major submission, write down possible questions
                about the legal rule, its application, adverse authorities,
                difficult facts, exceptions and remedies.
              </p>
              <h3 className="pt-3 font-semibold text-[#172b3a]">Conduct question-based practice</h3>
              <p>
                Ask a teammate to interrupt your submissions with questions.
                Practise answering without reading a prepared response.
                Include hypothetical questions and challenges to your
                strongest arguments.
              </p>
              <h3 className="pt-3 font-semibold text-[#172b3a]">Review your performance</h3>
              <p>
                After each practice round, assess whether you understood the
                question, answered directly, supported your response and
                maintained composure. Identify recurring gaps in your legal
                knowledge and revise them.
              </p>
              <h3 className="pt-3 font-semibold text-[#172b3a]">Practise under realistic conditions</h3>
              <p>
                Simulate time limits, interruptions and formal courtroom
                settings. Where possible, record practice rounds and review
                the clarity, accuracy and relevance of your answers.
              </p>
            </div>
          </section>

          <section className="mb-14 border border-[#b69a65]/40 bg-[#eee9dc] p-7">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#9b8152]">
              Practical exercise
            </p>
            <h2 className="mb-4 font-serif text-2xl">Responding to a difficult question</h2>
            <p className="mb-4 leading-8 text-[#465660]">
              Imagine you are representing the petitioner. Your submission
              relies on a particular interpretation of a statutory provision.
              A judge asks:
            </p>
            <blockquote className="mb-5 border-l-2 border-[#b69a65] pl-5 font-serif text-xl leading-8">
              "Counsel, if your interpretation is accepted, would it not
              create an unreasonable result in a different factual situation?"
            </blockquote>
            <p className="mb-4 text-sm font-semibold text-[#172b3a]">Prepare your response by considering:</p>
            <ol className="mb-5 list-decimal space-y-2 pl-5 text-sm leading-7 text-[#52616a]">
              <li>What concern is the judge raising?</li>
              <li>What legal principle governs the interpretation?</li>
              <li>Can you explain the limits of your proposed interpretation?</li>
              <li>Would a different factual situation change the result?</li>
              <li>Can you answer without making unsupported assumptions?</li>
            </ol>
            <p className="mb-3 text-sm font-semibold text-[#172b3a]">A possible response structure</p>
            <p className="mb-5 text-sm leading-7 text-[#52616a]">
              Acknowledge the concern, explain the principle supporting your
              interpretation, identify any relevant limits and distinguish
              the hypothetical situation if the facts or legal elements
              materially differ. Your answer must be based on the actual
              provision and proposition used in your moot.
            </p>
            <p className="text-xs text-[#7b7569]">
              This exercise is illustrative. It does not prescribe a legal
              conclusion for any particular dispute.
            </p>
          </section>

          <section id="knowledge-check" className="scroll-mt-8 border-t border-[#172b3a]/15 pt-12">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#a0834f]">
              Test your understanding
            </p>
            <h2 className="mb-3 font-serif text-3xl">Knowledge check</h2>
            <p className="mb-8 leading-7 text-[#52616a]">
              Answer all five questions to review your understanding of
              responding to questions from the bench.
            </p>

            <div className="space-y-8">
              {questions.map((item, questionIndex) => (
                <div key={questionIndex} className="border-b border-[#172b3a]/10 pb-7">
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
                          onClick={() => selectAnswer(questionIndex, optionIndex)}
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
                    ? "Good attempt. Review the explanations and revisit the sections where needed."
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
                {" "}— consult the official text of relevant Central legislation.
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
                  href="https://www.legislation.gov.uk/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#9b8152] underline underline-offset-4"
                >
                  UK Legislation
                </a>
                {" "}— an official source for UK legislation, useful for comparative research where relevant.
              </li>
            </ul>
            <p className="mt-6 text-xs leading-6 text-[#7b7569]">
              Always check the applicable moot proposition, competition
              handbook, jurisdiction and current legal authorities. Forms of
              address, time limits, permitted materials and hearing procedures
              may differ between competitions and institutions.
            </p>
          </section>

          <nav className="mt-14 grid gap-4 border-t border-[#172b3a]/15 pt-8 sm:grid-cols-2">
            <Link
              href="/moot-court/oral-advocacy-and-courtroom-etiquette"
              className="border border-[#172b3a]/15 p-5 transition hover:border-[#b69a65]"
            >
              <span className="mb-2 block text-xs uppercase tracking-wider text-[#9b8152]">
                Previous topic
              </span>
              <span className="font-serif text-lg">Oral Advocacy and Courtroom Etiquette</span>
            </Link>
            <Link
              href="/moot-court/rebuttals-and-sur-rebuttals"
              className="border border-[#172b3a]/15 p-5 text-right transition hover:border-[#b69a65]"
            >
              <span className="mb-2 block text-xs uppercase tracking-wider text-[#9b8152]">
                Next topic
              </span>
              <span className="font-serif text-lg">Rebuttals and Sur-rebuttals →</span>
            </Link>
          </nav>
        </article>
      </div>

      <footer className="border-t border-white/10 bg-[#172b3a] px-6 py-8 text-center text-sm text-[#c4cdce]">
        <p className="font-serif text-xl text-[#f6f3eb]">JurisGuide<span className="text-[#b69a65]">.</span></p>
        <p className="mt-2">A learning resource for legal writing, research and advocacy.</p>
      </footer>
    </main>
  );
}
