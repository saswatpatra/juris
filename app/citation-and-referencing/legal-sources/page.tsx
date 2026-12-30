
import Link from "next/link";

export const metadata = {
  title: "Understanding Legal Sources | JurisGuide",
  description:
    "Learn about primary and secondary legal sources, legislation, judicial decisions, academic materials and reliable legal research.",
};

const contents = [
  { id: "introduction", title: "What are legal sources?" },
  { id: "primary", title: "Primary legal sources" },
  { id: "secondary", title: "Secondary legal sources" },
  { id: "legislation", title: "Legislation and statutory materials" },
  { id: "judgments", title: "Judicial decisions" },
  { id: "academic", title: "Academic and scholarly sources" },
  { id: "online", title: "Online legal sources and databases" },
  { id: "reliability", title: "Evaluating source reliability" },
  { id: "mistakes", title: "Common research mistakes" },
  { id: "knowledge-check", title: "Test your understanding" },
];

const questions = [
  {
    question: "Which of the following is generally a primary legal source?",
    options: [
      "A textbook explaining constitutional law",
      "A journal article discussing a judgment",
      "The text of an enacted statute",
      "A blog post summarising a court decision",
    ],
    answer: 2,
    explanation:
      "An enacted statute is a primary legal source because it is an original source of law.",
  },
  {
    question: "What is the main purpose of a secondary legal source?",
    options: [
      "To replace legislation",
      "To explain, analyse or comment on legal materials",
      "To issue binding judicial decisions",
      "To enact new laws",
    ],
    answer: 1,
    explanation:
      "Secondary sources interpret, explain and critically examine primary legal materials.",
  },
  {
    question: "Why should a researcher check the original judgment?",
    options: [
      "Because summaries are always incorrect",
      "Because the original judgment provides the court's actual reasoning and decision",
      "Because textbooks cannot be cited",
      "Because all judgments have identical legal effects",
    ],
    answer: 1,
    explanation:
      "The original judgment allows researchers to examine the court's reasoning, the actual decision and the context of its observations.",
  },
  {
    question: "Which factor is important when evaluating an online legal source?",
    options: [
      "How attractive its website looks",
      "Whether it appears near the top of search results",
      "Its authority, accuracy, currency and traceability",
      "Whether it has a large number of advertisements",
    ],
    answer: 2,
    explanation:
      "A reliable source should have identifiable authority, accurate information, appropriate currency and details that allow verification.",
  },
];

const sourceTypes = [
  {
    title: "Legislation",
    description:
      "Constitutions, Acts, statutes, regulations and delegated legislation.",
    example:
      "Example: The Constitution of India and the Indian Contract Act, 1872.",
  },
  {
    title: "Judicial decisions",
    description:
      "Judgments and orders delivered by courts and other adjudicatory bodies.",
    example:
      "Example: A reported decision of the Supreme Court of India.",
  },
  {
    title: "Books and textbooks",
    description:
      "Published works explaining legal principles, doctrines and areas of law.",
    example:
      "Example: A constitutional law textbook examining fundamental rights.",
  },
  {
    title: "Journal articles",
    description:
      "Academic publications examining legal questions, developments and debates.",
    example:
      "Example: A peer-reviewed article analysing judicial interpretation.",
  },
  {
    title: "Government and institutional materials",
    description:
      "Reports, committee recommendations, policy papers and official publications.",
    example:
      "Example: A Law Commission of India report.",
  },
  {
    title: "Online legal materials",
    description:
      "Digital versions of legislation, judgments, reports and academic publications.",
    example:
      "Example: A judgment published on an official court website.",
  },
];

export default function LegalSourcesPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-semibold tracking-tight">
            JurisGuide
          </Link>

          <nav className="flex items-center gap-6 text-sm">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <Link
              href="/citation-and-referencing"
              className="hover:underline"
            >
              Citation and Referencing
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-10 text-sm text-[#64727a]">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link
            href="/citation-and-referencing"
            className="hover:underline"
          >
            Citation and Referencing
          </Link>
          <span className="mx-2">/</span>
          Understanding Legal Sources
        </div>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_270px]">
          <article className="min-w-0">
            <div className="border-b border-[#172b3a]/15 pb-10">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
                Topic 02 · Foundations
              </p>

              <h1 className="font-serif text-4xl leading-tight md:text-5xl">
                Understanding Legal Sources
              </h1>

              <p className="mt-6 max-w-3xl text-lg leading-8 text-[#53636d]">
                Legal research depends on finding and using the right
                materials. Learn how to distinguish original legal
                authorities from academic commentary, identify different
                source categories and evaluate whether a source is
                suitable for your research.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="bg-[#ebe7dc] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    What you will learn
                  </p>
                  <p className="mt-3 leading-7 text-[#53636d]">
                    Primary and secondary sources, legislation,
                    judgments, academic publications and online
                    legal research materials.
                  </p>
                </div>

                <div className="bg-[#ebe7dc] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                    Learning outcome
                  </p>
                  <p className="mt-3 leading-7 text-[#53636d]">
                    Identify different legal sources and make
                    informed decisions about their authority,
                    relevance and reliability.
                  </p>
                </div>
              </div>
            </div>

            <section id="introduction" className="scroll-mt-8 py-10">
              <h2 className="font-serif text-3xl">
                1. What are legal sources?
              </h2>

              <p className="mt-5 leading-8 text-[#53636d]">
                Legal sources are materials used to identify, understand,
                interpret and analyse the law. They provide the foundation
                for legal arguments, academic research and professional
                legal work.
              </p>

              <p className="mt-4 leading-8 text-[#53636d]">
                These materials include constitutional provisions,
                legislation, judicial decisions, books, journal articles,
                government reports and other relevant publications.
              </p>

              <p className="mt-4 leading-8 text-[#53636d]">
                Not every source has the same legal authority. A statute
                and a textbook may both help explain a legal issue, but
                they do not have the same status. Understanding that
                distinction is essential to responsible legal research.
              </p>

              <div className="mt-6 border-l-4 border-[#b69a65] bg-[#ebe7dc] p-5">
                <p className="font-semibold">Think about the difference</p>
                <p className="mt-2 leading-7 text-[#53636d]">
                  If you are researching the right to equality, you
                  might consult Article 14 of the Constitution of India,
                  judgments interpreting that provision and academic
                  articles discussing its development.
                </p>
                <p className="mt-3 text-sm text-[#64727a]">
                  These materials contribute different kinds of
                  authority and analysis.
                </p>
              </div>
            </section>

            <section
              id="primary"
              className="scroll-mt-8 border-t border-[#172b3a]/10 py-10"
            >
              <h2 className="font-serif text-3xl">
                2. Primary legal sources
              </h2>

              <p className="mt-5 leading-8 text-[#53636d]">
                Primary legal sources are original legal materials
                through which law is created, expressed or authoritatively
                applied. They are central to identifying the applicable
                legal position.
              </p>

              <div className="mt-6 space-y-5">
                <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-semibold text-lg">A. Constitutions</h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    A constitution establishes the fundamental legal
                    framework of a state, including governmental
                    institutions, powers and constitutional rights.
                  </p>
                  <p className="mt-3 text-sm text-[#9b8050]">
                    Example: Constitution of India.
                  </p>
                </div>

                <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-semibold text-lg">B. Legislation</h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    Legislation includes laws enacted by the competent
                    legislative authority, as well as relevant delegated
                    legislation.
                  </p>
                  <p className="mt-3 text-sm text-[#9b8050]">
                    Example: Indian Contract Act, 1872.
                  </p>
                </div>

                <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-semibold text-lg">
                    C. Judicial decisions
                  </h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    Court judgments provide authoritative interpretations
                    of legal rules and resolve disputes. Their precedential
                    effect depends on the court, jurisdiction and applicable
                    legal principles.
                  </p>
                  <p className="mt-3 text-sm text-[#9b8050]">
                    Example: A Supreme Court of India judgment.
                  </p>
                </div>

                <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-semibold text-lg">
                    D. Rules, regulations and notifications
                  </h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    These materials may be made by authorised bodies
                    under powers granted by legislation. They help
                    implement and administer statutory provisions.
                  </p>
                  <p className="mt-3 text-sm text-[#9b8050]">
                    Example: Rules made under an enabling Act.
                  </p>
                </div>
              </div>

              <div className="mt-6 border-l-4 border-[#b69a65] bg-[#ebe7dc] p-5">
                <p className="font-semibold">Important distinction</p>
                <p className="mt-2 leading-7 text-[#53636d]">
                  A primary source is not automatically binding in
                  every context. Its authority depends on the legal
                  system, jurisdiction, status of the issuing body
                  and the nature of the material.
                </p>
              </div>
            </section>

            <section
              id="secondary"
              className="scroll-mt-8 border-t border-[#172b3a]/10 py-10"
            >
              <h2 className="font-serif text-3xl">
                3. Secondary legal sources
              </h2>

              <p className="mt-5 leading-8 text-[#53636d]">
                Secondary legal sources explain, interpret, analyse
                or comment on primary legal materials. They are
                particularly useful when developing an understanding
                of a legal subject or identifying different academic
                perspectives.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    title: "Textbooks",
                    description:
                      "Introduce legal subjects, explain doctrines and organise legal principles.",
                  },
                  {
                    title: "Journal articles",
                    description:
                      "Present academic arguments, research findings and critical analysis.",
                  },
                  {
                    title: "Commentaries",
                    description:
                      "Explain legislation, judgments and the development of legal principles.",
                  },
                  {
                    title: "Legal encyclopaedias",
                    description:
                      "Provide organised summaries and starting points for further research.",
                  },
                  {
                    title: "Research reports",
                    description:
                      "Examine legal or policy questions through structured research and analysis.",
                  },
                  {
                    title: "Academic theses",
                    description:
                      "Present extended research on a particular legal question or subject.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5"
                  >
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#53636d]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-6 leading-8 text-[#53636d]">
                Secondary sources can be valuable, but they should not
                replace the primary authority when your argument depends
                on the actual wording of a statute or the reasoning
                of a court.
              </p>
            </section>

            <section
              id="legislation"
              className="scroll-mt-8 border-t border-[#172b3a]/10 py-10"
            >
              <h2 className="font-serif text-3xl">
                4. Legislation and statutory materials
              </h2>

              <p className="mt-5 leading-8 text-[#53636d]">
                Legislation is a major source of law. Legal researchers
                must be able to identify the correct Act, provision
                and version relevant to the question being examined.
              </p>

              <p className="mt-4 leading-8 text-[#53636d]">
                When researching legislation, pay attention to:
              </p>

              <ul className="mt-5 space-y-3 leading-7 text-[#53636d]">
                <li>
                  <strong>Title and year:</strong> Identify the correct
                  legislation.
                </li>
                <li>
                  <strong>Section or article:</strong> Locate the
                  precise provision relevant to your argument.
                </li>
                <li>
                  <strong>Amendments:</strong> Check whether the
                  provision has been amended.
                </li>
                <li>
                  <strong>Commencement:</strong> Verify when the
                  relevant provision came into force.
                </li>
                <li>
                  <strong>Current status:</strong> Check whether the
                  legislation remains in force or has been repealed
                  or replaced.
                </li>
              </ul>

              <div className="mt-6 border-l-4 border-[#b69a65] bg-[#ebe7dc] p-5">
                <p className="font-semibold">Research example</p>
                <p className="mt-2 leading-7 text-[#53636d]">
                  A researcher examining criminal law should not
                  automatically rely on an older textbook or an
                  outdated statutory provision. They must verify
                  the legislation and amendments applicable to
                  the period under examination.
                </p>
              </div>
            </section>

            <section
              id="judgments"
              className="scroll-mt-8 border-t border-[#172b3a]/10 py-10"
            >
              <h2 className="font-serif text-3xl">
                5. Judicial decisions
              </h2>

              <p className="mt-5 leading-8 text-[#53636d]">
                Judicial decisions are important sources for
                understanding how courts interpret and apply law.
                However, a researcher must read beyond the case
                name or a short summary.
              </p>

              <p className="mt-4 leading-8 text-[#53636d]">
                When examining a judgment, identify:
              </p>

              <div className="mt-6 space-y-5">
                {[
                  {
                    title: "Facts",
                    description:
                      "The relevant circumstances that led to the dispute.",
                  },
                  {
                    title: "Issues",
                    description:
                      "The legal questions the court was required to decide.",
                  },
                  {
                    title: "Arguments",
                    description:
                      "The principal submissions made by the parties.",
                  },
                  {
                    title: "Reasoning",
                    description:
                      "The legal principles and reasoning used by the court.",
                  },
                  {
                    title: "Decision",
                    description:
                      "The outcome and the legal conclusions reached.",
                  },
                ].map((item, index) => (
                  <div key={item.title} className="flex gap-4">
                    <span className="font-serif text-xl text-[#b69a65]">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="mt-1 leading-7 text-[#53636d]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-6 leading-8 text-[#53636d]">
                Also check whether the decision has been followed,
                distinguished, overruled or otherwise affected by
                later judicial developments. A case summary alone
                may not reveal its present legal status.
              </p>
            </section>

            <section
              id="academic"
              className="scroll-mt-8 border-t border-[#172b3a]/10 py-10"
            >
              <h2 className="font-serif text-3xl">
                6. Academic and scholarly sources
              </h2>

              <p className="mt-5 leading-8 text-[#53636d]">
                Academic sources help researchers understand legal
                debates, compare interpretations and develop
                independent arguments.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <h3 className="font-semibold text-lg">
                    Books and textbooks
                  </h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    Useful for building foundational knowledge,
                    understanding established doctrines and exploring
                    the broader structure of a subject.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    Peer-reviewed journal articles
                  </h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    Often provide focused analysis, original research
                    and critical engagement with legal questions.
                    Peer review is a useful quality indicator, but
                    it does not guarantee that every argument is
                    correct.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    Dissertations and theses
                  </h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    Can provide detailed research, literature reviews
                    and bibliographies that help identify further
                    materials.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    Conference papers and working papers
                  </h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    May offer emerging ideas and research that has
                    not yet appeared in a final journal publication.
                    Their publication and review status should be
                    checked carefully.
                  </p>
                </div>
              </div>
            </section>

            <section
              id="online"
              className="scroll-mt-8 border-t border-[#172b3a]/10 py-10"
            >
              <h2 className="font-serif text-3xl">
                7. Online legal sources and databases
              </h2>

              <p className="mt-5 leading-8 text-[#53636d]">
                Legal research increasingly takes place through
                online repositories, court websites, academic
                databases and digital libraries.
              </p>

              <p className="mt-4 leading-8 text-[#53636d]">
                For Indian legal research, useful starting points
                include:
              </p>

              <div className="mt-6 space-y-4">
                <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-semibold">India Code</h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    An official government resource for accessing
                    central legislation and related statutory
                    materials.
                  </p>
                  <a
                    href="https://www.indiacode.nic.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-sm font-semibold text-[#9b8050] hover:underline"
                  >
                    Visit India Code →
                  </a>
                </div>

                <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-semibold">
                    Supreme Court of India
                  </h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    The official website provides access to court
                    information, judgments and institutional
                    materials.
                  </p>
                  <a
                    href="https://www.sci.gov.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-sm font-semibold text-[#9b8050] hover:underline"
                  >
                    Visit Supreme Court of India →
                  </a>
                </div>

                <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-semibold">
                    e-Gazette of India
                  </h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    An official source for accessing published
                    government gazette notifications and other
                    notified materials.
                  </p>
                  <a
                    href="https://egazette.gov.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-sm font-semibold text-[#9b8050] hover:underline"
                  >
                    Visit e-Gazette →
                  </a>
                </div>

                <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-semibold">Indian Kanoon</h3>
                  <p className="mt-2 leading-7 text-[#53636d]">
                    A searchable legal research platform useful
                    for discovering judgments and legal materials.
                    Verify important authorities against official
                    or authoritative sources.
                  </p>
                  <a
                    href="https://indiankanoon.org/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-sm font-semibold text-[#9b8050] hover:underline"
                  >
                    Visit Indian Kanoon →
                  </a>
                </div>
              </div>

              <div className="mt-6 border-l-4 border-[#b69a65] bg-[#ebe7dc] p-5">
                <p className="font-semibold">Do not confuse access with authority</p>
                <p className="mt-2 leading-7 text-[#53636d]">
                  A website may help you locate a judgment without
                  itself being the official source of that judgment.
                  Check the original document, publication details
                  and current legal status before relying on it.
                </p>
              </div>
            </section>

            <section
              id="reliability"
              className="scroll-mt-8 border-t border-[#172b3a]/10 py-10"
            >
              <h2 className="font-serif text-3xl">
                8. Evaluating source reliability
              </h2>

              <p className="mt-5 leading-8 text-[#53636d]">
                Finding a source does not automatically make it
                suitable for academic legal research. You must
                evaluate whether it is authoritative, relevant
                and dependable.
              </p>

              <div className="mt-6 space-y-5">
                {[
                  {
                    title: "Authority",
                    description:
                      "Who created or published the material? Is it an official institution, recognised publisher, court or qualified academic author?",
                  },
                  {
                    title: "Accuracy",
                    description:
                      "Can the information be checked against the original legal or academic material?",
                  },
                  {
                    title: "Currency",
                    description:
                      "Is the material sufficiently current for your research question? Has the law changed since publication?",
                  },
                  {
                    title: "Relevance",
                    description:
                      "Does the material directly address your legal issue, jurisdiction and period of study?",
                  },
                  {
                    title: "Purpose and perspective",
                    description:
                      "Was the material written to inform, analyse, persuade, advocate or promote a particular position?",
                  },
                  {
                    title: "Traceability",
                    description:
                      "Does the source provide enough information for readers to locate and verify the underlying material?",
                  },
                ].map((item, index) => (
                  <div key={item.title} className="border-b border-[#172b3a]/10 pb-5">
                    <h3 className="font-semibold text-lg">
                      {index + 1}. {item.title}
                    </h3>
                    <p className="mt-2 leading-7 text-[#53636d]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-6 leading-8 text-[#53636d]">
                Reliability is not the same as agreement. A scholarly
                article may present a strong argument that you disagree
                with. It can still be a useful source if its reasoning,
                evidence and limitations are properly evaluated.
              </p>
            </section>

            <section
              id="mistakes"
              className="scroll-mt-8 border-t border-[#172b3a]/10 py-10"
            >
              <h2 className="font-serif text-3xl">
                9. Common research mistakes
              </h2>

              <div className="mt-6 space-y-4">
                {[
                  "Treating textbooks and statutes as if they have the same legal authority.",
                  "Relying entirely on summaries instead of reading important judgments.",
                  "Using outdated legislation without checking amendments.",
                  "Assuming that every online source is accurate or authoritative.",
                  "Ignoring the jurisdiction and date relevant to the research question.",
                  "Using academic commentary without examining the primary authority it discusses.",
                  "Citing a source without verifying that it actually supports the proposition.",
                ].map((mistake, index) => (
                  <div key={mistake} className="flex gap-4">
                    <span className="font-serif text-xl text-[#b69a65]">
                      0{index + 1}
                    </span>
                    <p className="leading-7 text-[#53636d]">{mistake}</p>
                  </div>
                ))}
              </div>
            </section>

            <section
              id="knowledge-check"
              className="scroll-mt-8 border-t border-[#172b3a]/10 py-10"
            >
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#9b8050]">
                Check your understanding
              </p>

              <h2 className="font-serif text-3xl">
                Test what you have learned.
              </h2>

              <p className="mt-4 leading-7 text-[#53636d]">
                Try answering these questions before revealing
                the explanations.
              </p>

              <div className="mt-8 space-y-6">
                {questions.map((item, index) => (
                  <div
                    key={item.question}
                    className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6"
                  >
                    <p className="font-semibold leading-7">
                      {index + 1}. {item.question}
                    </p>

                    <div className="mt-4 space-y-3">
                      {item.options.map((option, optionIndex) => (
                        <div
                          key={option}
                          className="flex gap-3 text-sm leading-6 text-[#53636d]"
                        >
                          <span className="font-semibold text-[#9b8050]">
                            {String.fromCharCode(65 + optionIndex)}.
                          </span>
                          <span>{option}</span>
                        </div>
                      ))}
                    </div>

                    <details className="mt-5 border-t border-[#172b3a]/10 pt-4">
                      <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                        Reveal answer
                      </summary>

                      <div className="mt-4">
                        <p className="text-sm font-semibold">
                          Correct answer:{" "}
                          {String.fromCharCode(65 + item.answer)}
                        </p>
                        <p className="mt-2 text-sm leading-7 text-[#53636d]">
                          {item.explanation}
                        </p>
                      </div>
                    </details>
                  </div>
                ))}
              </div>
            </section>

            <section className="border-t border-[#172b3a]/10 py-10">
              <h2 className="font-serif text-3xl">
                Key takeaways
              </h2>

              <ul className="mt-5 space-y-3 leading-7 text-[#53636d]">
                <li>
                  Legal sources provide the materials needed to
                  identify, interpret and analyse the law.
                </li>
                <li>
                  Primary sources contain original legal materials,
                  while secondary sources explain and analyse them.
                </li>
                <li>
                  Legislation and judicial decisions require careful
                  examination of their wording, context and status.
                </li>
                <li>
                  Academic publications help develop critical
                  understanding and independent arguments.
                </li>
                <li>
                  Online availability does not automatically
                  establish legal authority or reliability.
                </li>
                <li>
                  Every important source should be checked for
                  authority, accuracy, currency and relevance.
                </li>
              </ul>
            </section>

            <div className="border-t border-[#172b3a]/15 py-8">
              <p className="text-sm leading-7 text-[#64727a]">
                Editorial note: This is an introductory educational
                resource. The classification and authority of legal
                materials may differ across jurisdictions. Specific
                legal propositions, statutory status and source details
                should be verified against original materials before
                publication.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#172b3a]/15 pt-8">
              <Link
                href="/citation-and-referencing/understanding-citations"
                className="text-sm font-semibold text-[#9b8050] hover:underline"
              >
                ← Previous: Understanding Citations
              </Link>

              <Link
                href="/citation-and-referencing/indian-citation-practices"
                className="bg-[#172b3a] px-5 py-3 text-sm font-medium text-white hover:bg-[#263f50]"
              >
                Next: Indian Citation Practices →
              </Link>
            </div>
          </article>

          <aside className="h-fit lg:sticky lg:top-8">
            <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9b8050]">
                On this page
              </p>

              <nav className="mt-5 space-y-4">
                {contents.map((item, index) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="flex gap-3 text-sm leading-6 text-[#53636d] transition hover:text-[#9b8050]"
                  >
                    <span className="text-[#b69a65]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      </div>

      <footer className="border-t border-[#172b3a]/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-7 text-sm text-[#64727a]">
          <Link href="/" className="font-semibold text-[#172b3a]">
            JurisGuide
          </Link>
          <span>Citation and Referencing</span>
          <Link href="/" className="hover:underline">
            Back to homepage
          </Link>
        </div>
      </footer>
    </main>
  );
}
