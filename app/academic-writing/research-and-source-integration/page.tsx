
import Link from "next/link";

export const metadata = {
  title: "Research and Source Integration | JurisGuide",
  description:
    "Learn how to find, evaluate and integrate legal sources into academic writing.",
};

const sections = [
  { id: "research", title: "Understanding legal research" },
  { id: "sources", title: "Types of legal sources" },
  { id: "primary-secondary", title: "Primary and secondary sources" },
  { id: "finding", title: "Finding reliable sources" },
  { id: "evaluating", title: "Evaluating sources" },
  { id: "integration", title: "Integrating research into writing" },
  { id: "paraphrasing", title: "Quoting, paraphrasing and summarising" },
  { id: "plagiarism", title: "Understanding plagiarism" },
  { id: "mistakes", title: "Common research mistakes" },
  { id: "knowledge-check", title: "Test your understanding" },
];

export default function ResearchAndSourceIntegration() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10 bg-[#fbf9f4]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-serif text-2xl font-semibold">
            JurisGuide
          </Link>

          <nav className="flex items-center gap-6 text-sm text-[#52616a]">
            <Link href="/" className="transition hover:text-[#b69a65]">
              Home
            </Link>
            <Link
              href="/academic-writing"
              className="transition hover:text-[#b69a65]"
            >
              Academic Legal Writing
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-10 flex flex-wrap items-center gap-2 text-sm text-[#77838a]">
          <Link href="/" className="hover:text-[#b69a65]">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/academic-writing"
            className="hover:text-[#b69a65]"
          >
            Academic Legal Writing
          </Link>
          <span>/</span>
          <span className="text-[#172b3a]">
            Research and Source Integration
          </span>
        </div>

        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_280px]">
          <article className="min-w-0">
            <div className="mb-12 border-b border-[#172b3a]/15 pb-10">
              <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8150]">
                <span>Module 04</span>
                <span className="h-1 w-1 rounded-full bg-[#b69a65]" />
                <span>Foundations</span>
                <span className="h-1 w-1 rounded-full bg-[#b69a65]" />
                <span>Beginner to Intermediate</span>
              </div>

              <h1 className="max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
                Research and Source Integration
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#64727a]">
                Good legal writing does not rely on unsupported statements.
                It is built on careful research, reliable authorities and the
                ability to connect evidence with your own reasoning.
              </p>

              <div className="mt-8 grid gap-5 border-t border-[#172b3a]/10 pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                    What you will learn
                  </p>
                  <p className="mt-2 leading-7 text-[#52616a]">
                    How to find, assess, understand and use legal sources
                    effectively.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                    Estimated learning time
                  </p>
                  <p className="mt-2 leading-7 text-[#52616a]">
                    25–35 minutes
                  </p>
                </div>
              </div>
            </div>

            <section className="mb-12">
              <h2 className="font-serif text-2xl">Learning outcomes</h2>
              <p className="mt-3 leading-7 text-[#64727a]">
                By the end of this module, you should be able to:
              </p>
              <ul className="mt-5 space-y-3">
                {[
                  "Explain the role of research in academic legal writing.",
                  "Distinguish between primary and secondary legal sources.",
                  "Identify suitable places to search for legal materials.",
                  "Evaluate the relevance and reliability of a source.",
                  "Integrate legal authorities into your own arguments.",
                  "Understand the difference between quoting, paraphrasing and summarising.",
                  "Recognise plagiarism and the importance of proper attribution.",
                ].map((item) => (
                  <li key={item} className="flex gap-3 leading-7 text-[#52616a]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b69a65]" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section id="research" className="mb-14 scroll-mt-8">
              <h2 className="font-serif text-2xl">
                1. Understanding legal research
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                Legal research is the systematic process of identifying,
                locating, reading and analysing legal materials relevant to a
                particular question or issue. It helps a writer understand
                what the law says, how courts have interpreted it and how
                different legal perspectives relate to one another.
              </p>
              <p className="mt-4 leading-8 text-[#52616a]">
                In academic writing, research is not simply about collecting
                as many references as possible. It is about finding material
                that actually helps answer the question being discussed.
              </p>

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="font-serif text-lg">Consider an example</p>
                <p className="mt-3 leading-7 text-[#52616a]">
                  Suppose you are writing an essay on freedom of speech in
                  India. You may need to examine the constitutional provision,
                  relevant judicial decisions, legislation where applicable,
                  scholarly commentary and debates about the limits of
                  expression.
                </p>
                <p className="mt-3 leading-7 text-[#52616a]">
                  Each source contributes a different kind of information.
                  Your task is to connect those materials to the argument
                  developed in your essay.
                </p>
              </div>

              <h3 className="mt-8 font-serif text-xl">
                Research should begin with a question
              </h3>
              <p className="mt-3 leading-8 text-[#52616a]">
                Before searching for materials, identify what you need to
                investigate. A broad topic may produce too much irrelevant
                information. A focused research question gives your search
                direction.
              </p>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                    Broad topic
                  </p>
                  <p className="mt-3 font-serif text-lg">
                    Freedom of speech
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#64727a]">
                    Too wide to guide a focused research process on its own.
                  </p>
                </div>
                <div className="border border-[#b69a65]/50 bg-[#eee9dd] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                    Focused question
                  </p>
                  <p className="mt-3 font-serif text-lg">
                    How does Indian constitutional law regulate restrictions
                    on freedom of speech?
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#64727a]">
                    Gives the research a clearer direction.
                  </p>
                </div>
              </div>
            </section>

            <section id="sources" className="mb-14 scroll-mt-8">
              <h2 className="font-serif text-2xl">
                2. Types of legal sources
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                Legal writing draws on different kinds of materials. Each
                source has a particular purpose, and understanding that
                purpose helps you decide when it is appropriate to use it.
              </p>

              <div className="mt-7 space-y-4">
                {[
                  {
                    title: "Legislation",
                    description:
                      "Acts, statutes, rules, regulations and other legislative instruments. They provide the legal text enacted or made by an authorised law-making body.",
                  },
                  {
                    title: "Judicial decisions",
                    description:
                      "Judgments and orders of courts and tribunals. They can explain, interpret and apply legal principles to particular disputes.",
                  },
                  {
                    title: "Books and textbooks",
                    description:
                      "Structured explanations of legal subjects, principles and developments. They are often useful for building foundational understanding.",
                  },
                  {
                    title: "Journal articles",
                    description:
                      "Academic discussions that may analyse legal questions, evaluate judicial approaches or present original arguments.",
                  },
                  {
                    title: "Government and institutional publications",
                    description:
                      "Reports, committee materials, official notifications, policy documents and other publications produced by public institutions.",
                  },
                  {
                    title: "Research reports and working papers",
                    description:
                      "Materials that present research findings, emerging arguments or preliminary analysis. Their publication and review status should be checked.",
                  },
                ].map((source) => (
                  <div
                    key={source.title}
                    className="border-b border-[#172b3a]/10 pb-5"
                  >
                    <h3 className="font-serif text-xl">{source.title}</h3>
                    <p className="mt-2 leading-7 text-[#64727a]">
                      {source.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="primary-secondary" className="mb-14 scroll-mt-8">
              <h2 className="font-serif text-2xl">
                3. Primary and secondary sources
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                One of the most important distinctions in legal research is
                the difference between primary and secondary sources.
              </p>

              <div className="mt-7 grid gap-5 md:grid-cols-2">
                <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                    Primary sources
                  </p>
                  <h3 className="mt-3 font-serif text-xl">
                    Original legal materials
                  </h3>
                  <p className="mt-3 leading-7 text-[#64727a]">
                    These are materials that establish, record or directly
                    express the law or an official legal act.
                  </p>
                  <ul className="mt-4 space-y-2 text-sm leading-6 text-[#52616a]">
                    <li>• Constitutions and legislation</li>
                    <li>• Judicial decisions</li>
                    <li>• Rules and regulations</li>
                    <li>• Official legal notifications</li>
                  </ul>
                </div>

                <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                    Secondary sources
                  </p>
                  <h3 className="mt-3 font-serif text-xl">
                    Analysis and commentary
                  </h3>
                  <p className="mt-3 leading-7 text-[#64727a]">
                    These materials explain, interpret, discuss or critique
                    primary legal materials.
                  </p>
                  <ul className="mt-4 space-y-2 text-sm leading-6 text-[#52616a]">
                    <li>• Textbooks and legal commentaries</li>
                    <li>• Academic journal articles</li>
                    <li>• Research papers</li>
                    <li>• Legal encyclopaedias</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 bg-[#eee9dd] p-6">
                <p className="font-serif text-lg">Why does the distinction matter?</p>
                <p className="mt-3 leading-7 text-[#52616a]">
                  A textbook may explain what a judgment means, but it is not
                  a substitute for reading the judgment itself when your
                  argument depends on what the court actually decided.
                  Secondary sources can guide your understanding, but
                  important legal claims should be checked against the
                  relevant primary materials.
                </p>
              </div>

              <p className="mt-5 leading-8 text-[#52616a]">
                The distinction is about the nature of the material, not
                simply whether it is available online or in print. The
                authority and legal effect of a source must also be assessed
                in its jurisdiction and context.
              </p>
            </section>

            <section id="finding" className="mb-14 scroll-mt-8">
              <h2 className="font-serif text-2xl">
                4. Finding reliable sources
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                Finding legal materials requires more than entering a topic
                into a search engine. You should know where to search and
                what kind of material you are looking for.
              </p>

              <h3 className="mt-7 font-serif text-xl">
                Useful research platforms
              </h3>

              <div className="mt-5 space-y-5">
                <div className="border-b border-[#172b3a]/10 pb-5">
                  <h4 className="font-semibold">Official legal sources</h4>
                  <p className="mt-2 leading-7 text-[#64727a]">
                    For Indian legislation, judgments and official legal
                    information, begin with relevant government and court
                    websites. Examples include India Code, the Supreme Court
                    of India website and official High Court websites.
                  </p>
                </div>

                <div className="border-b border-[#172b3a]/10 pb-5">
                  <h4 className="font-semibold">Academic databases</h4>
                  <p className="mt-2 leading-7 text-[#64727a]">
                    Academic databases and journal platforms can help locate
                    scholarly articles, books and research publications.
                    Access may depend on your institution or subscription.
                  </p>
                </div>

                <div className="border-b border-[#172b3a]/10 pb-5">
                  <h4 className="font-semibold">Legal research databases</h4>
                  <p className="mt-2 leading-7 text-[#64727a]">
                    Legal databases can assist with searching judgments,
                    legislation, citations and commentary. Check the
                    underlying source and the current status of legal
                    materials rather than relying only on a database summary.
                  </p>
                </div>

                <div className="border-b border-[#172b3a]/10 pb-5">
                  <h4 className="font-semibold">Library catalogues and repositories</h4>
                  <p className="mt-2 leading-7 text-[#64727a]">
                    University libraries, institutional repositories and
                    recognised research archives can provide access to
                    dissertations, reports, books and academic papers.
                  </p>
                </div>
              </div>

              <h3 className="mt-8 font-serif text-xl">
                Use focused search terms
              </h3>
              <p className="mt-3 leading-8 text-[#52616a]">
                Instead of searching only for a broad subject, combine the
                topic with relevant legal terms, jurisdiction, provisions,
                case names or research questions.
              </p>

              <div className="mt-5 space-y-3 bg-[#eee9dd] p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                    Broad search
                  </p>
                  <p className="mt-2 font-medium">
                    Right to privacy
                  </p>
                </div>
                <div className="border-t border-[#172b3a]/10 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                    More focused searches
                  </p>
                  <ul className="mt-2 space-y-2 leading-7 text-[#52616a]">
                    <li>• Right to privacy under the Indian Constitution</li>
                    <li>• Indian Supreme Court privacy judgments</li>
                    <li>• Constitutional limits on informational privacy</li>
                    <li>• Academic analysis of privacy and fundamental rights in India</li>
                  </ul>
                </div>
              </div>
            </section>

            <section id="evaluating" className="mb-14 scroll-mt-8">
              <h2 className="font-serif text-2xl">
                5. Evaluating sources
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                Not every source you find is suitable for academic legal
                writing. A source may be relevant but unreliable, accurate
                but outdated, or authoritative but unrelated to your
                particular question.
              </p>

              <p className="mt-5 leading-8 text-[#52616a]">
                Before relying on a source, consider the following factors:
              </p>

              <div className="mt-6 space-y-5">
                {[
                  {
                    title: "Authority",
                    description:
                      "Who created or published the material? Is it an official legal source, a recognised academic publication or an individual opinion?",
                  },
                  {
                    title: "Accuracy",
                    description:
                      "Does the material provide verifiable information? Can important claims be checked against original documents or other reliable sources?",
                  },
                  {
                    title: "Relevance",
                    description:
                      "Does the source directly help answer your research question, or is it only loosely connected to your topic?",
                  },
                  {
                    title: "Currency",
                    description:
                      "Is the material current enough for your purpose? Has the relevant legislation been amended, or has a judgment been reconsidered, distinguished or overruled?",
                  },
                  {
                    title: "Purpose and perspective",
                    description:
                      "Was the material prepared to inform, analyse, persuade, advocate or promote a particular position? Consider possible limitations or bias.",
                  },
                  {
                    title: "Jurisdiction",
                    description:
                      "Does the source relate to the legal system you are studying? A decision from another jurisdiction may be useful for comparison but may not have the same legal status.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#b69a65]" />
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="mt-2 leading-7 text-[#64727a]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="font-serif text-lg">A practical reminder</p>
                <p className="mt-3 leading-7 text-[#52616a]">
                  A judgment appearing in a search result does not
                  automatically mean it is still good law. Check its
                  subsequent treatment, relevant appeals and later legal
                  developments before relying on it.
                </p>
              </div>
            </section>

            <section id="integration" className="mb-14 scroll-mt-8">
              <h2 className="font-serif text-2xl">
                6. Integrating research into writing
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                Finding a useful source is only the beginning. You must
                explain why it matters and how it supports, challenges or
                develops the point you are making.
              </p>

              <p className="mt-4 leading-8 text-[#52616a]">
                Source integration means connecting external material with
                your own explanation and analysis. A strong paragraph
                should not become a collection of quotations or case
                summaries.
              </p>

              <h3 className="mt-7 font-serif text-xl">
                A simple way to integrate a source
              </h3>

              <div className="mt-5 space-y-3">
                {[
                  {
                    number: "01",
                    title: "Make your point",
                    description:
                      "State the argument or idea you want the reader to understand.",
                  },
                  {
                    number: "02",
                    title: "Introduce the source",
                    description:
                      "Identify the relevant legislation, judgment, scholar or research material.",
                  },
                  {
                    number: "03",
                    title: "Explain the evidence",
                    description:
                      "Describe what the source establishes or contributes to the discussion.",
                  },
                  {
                    number: "04",
                    title: "Analyse its significance",
                    description:
                      "Explain how the source supports, limits, challenges or develops your argument.",
                  },
                  {
                    number: "05",
                    title: "Connect to your discussion",
                    description:
                      "Show how the point advances the overall argument of your essay or paper.",
                  },
                ].map((item) => (
                  <div
                    key={item.number}
                    className="grid gap-3 border-b border-[#172b3a]/10 py-4 sm:grid-cols-[42px_1fr]"
                  >
                    <span className="text-sm font-semibold text-[#b69a65]">
                      {item.number}
                    </span>
                    <div>
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="mt-2 leading-7 text-[#64727a]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <h3 className="mt-8 font-serif text-xl">
                Example: using a judicial decision
              </h3>
              <p className="mt-3 leading-8 text-[#52616a]">
                Imagine you are discussing the importance of judicial
                interpretation in constitutional law. You locate a relevant
                Supreme Court judgment.
              </p>

              <div className="mt-5 space-y-4">
                <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                    Weak integration
                  </p>
                  <p className="mt-3 leading-7 text-[#64727a]">
                    The Supreme Court delivered an important judgment on
                    constitutional interpretation. The judgment discussed
                    fundamental rights.
                  </p>
                  <p className="mt-3 text-sm text-[#8b7770]">
                    Problem: The writing tells the reader that a judgment
                    exists but does not explain its relevance.
                  </p>
                </div>

                <div className="border border-[#b69a65]/50 bg-[#eee9dd] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                    Stronger integration
                  </p>
                  <p className="mt-3 leading-7 text-[#52616a]">
                    The judgment can be used to examine how constitutional
                    provisions are interpreted by the judiciary. Its
                    reasoning is relevant because it demonstrates how
                    general constitutional language may be applied to
                    specific legal questions. This interpretation can then
                    be evaluated in light of the purpose and limits of the
                    relevant constitutional protection.
                  </p>
                  <p className="mt-3 text-sm text-[#64727a]">
                    This is an illustrative writing pattern, not a quotation
                    or a claim about a particular judgment. A real submission
                    must identify and cite the actual authority.
                  </p>
                </div>
              </div>
            </section>

            <section id="paraphrasing" className="mb-14 scroll-mt-8">
              <h2 className="font-serif text-2xl">
                7. Quoting, paraphrasing and summarising
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                Academic writers use sources in different ways. Three common
                methods are direct quotation, paraphrasing and summarising.
                Each serves a different purpose, and each requires
                appropriate attribution.
              </p>

              <div className="mt-7 space-y-6">
                <div className="border-b border-[#172b3a]/10 pb-6">
                  <h3 className="font-serif text-xl">Direct quotation</h3>
                  <p className="mt-3 leading-7 text-[#64727a]">
                    A direct quotation reproduces the exact words of a
                    source. Quotation marks and the appropriate citation
                    should be used. The wording must not be changed while
                    presenting it as an exact quotation.
                  </p>
                  <div className="mt-4 bg-[#eee9dd] p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                      When to use it
                    </p>
                    <p className="mt-2 leading-7 text-[#52616a]">
                      When the exact language is important, such as a
                      statutory phrase, judicial statement or particularly
                      significant passage.
                    </p>
                  </div>
                </div>

                <div className="border-b border-[#172b3a]/10 pb-6">
                  <h3 className="font-serif text-xl">Paraphrasing</h3>
                  <p className="mt-3 leading-7 text-[#64727a]">
                    Paraphrasing means expressing a specific idea or passage
                    from a source in your own words and sentence structure
                    while preserving its original meaning.
                  </p>
                  <div className="mt-4 bg-[#eee9dd] p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                      When to use it
                    </p>
                    <p className="mt-2 leading-7 text-[#52616a]">
                      When you need to explain a particular legal principle
                      or scholarly argument in a way that fits your own
                      discussion.
                    </p>
                  </div>
                </div>

                <div className="pb-2">
                  <h3 className="font-serif text-xl">Summarising</h3>
                  <p className="mt-3 leading-7 text-[#64727a]">
                    Summarising presents the main idea or central points of
                    a longer source in a shorter form. It focuses on what is
                    most relevant to your discussion rather than reproducing
                    every detail.
                  </p>
                  <div className="mt-4 bg-[#eee9dd] p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                      When to use it
                    </p>
                    <p className="mt-2 leading-7 text-[#52616a]">
                      When discussing the overall argument of a research
                      paper, the central reasoning of a judgment or the main
                      findings of a report.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="font-serif text-lg">Remember</p>
                <p className="mt-3 leading-7 text-[#52616a]">
                  Paraphrasing does not remove the need for a citation.
                  Even when the words are entirely your own, the underlying
                  idea or information still comes from another source.
                </p>
              </div>
            </section>

            <section id="plagiarism" className="mb-14 scroll-mt-8">
              <h2 className="font-serif text-2xl">
                8. Understanding plagiarism
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                Plagiarism involves presenting another person&apos;s words,
                ideas or work as your own without appropriate
                acknowledgement. It undermines academic integrity and can
                affect the credibility of a research paper or essay.
              </p>

              <h3 className="mt-7 font-serif text-xl">
                Common forms of plagiarism
              </h3>

              <div className="mt-5 space-y-4">
                {[
                  {
                    title: "Direct copying",
                    description:
                      "Using another person&apos;s exact words without quotation marks or proper attribution.",
                  },
                  {
                    title: "Improper paraphrasing",
                    description:
                      "Changing only a few words or rearranging sentences while retaining another author&apos;s expression without proper acknowledgement.",
                  },
                  {
                    title: "Using ideas without attribution",
                    description:
                      "Presenting another researcher&apos;s original argument or insight as if it were your own.",
                  },
                  {
                    title: "Reusing previous work improperly",
                    description:
                      "Submitting substantially reused work without disclosure or permission where institutional rules require it.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="border-b border-[#172b3a]/10 pb-4"
                  >
                    <h4 className="font-semibold">{item.title}</h4>
                    <p
                      className="mt-2 leading-7 text-[#64727a]"
                      dangerouslySetInnerHTML={{ __html: item.description }}
                    />
                  </div>
                ))}
              </div>

              <h3 className="mt-8 font-serif text-xl">
                How to avoid plagiarism
              </h3>
              <ul className="mt-4 space-y-3">
                {[
                  "Keep a record of every source you consult.",
                  "Clearly distinguish your own ideas from information taken from sources.",
                  "Use quotation marks for exact wording.",
                  "Provide citations for borrowed ideas, arguments and information.",
                  "Paraphrase by genuinely understanding and rewriting the material.",
                  "Follow the required citation style and your institution&apos;s academic integrity rules.",
                ].map((item) => (
                  <li key={item} className="flex gap-3 leading-7 text-[#52616a]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b69a65]" />
                    <span>{item.replace(/&apos;/g, "'")}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="mistakes" className="mb-14 scroll-mt-8">
              <h2 className="font-serif text-2xl">
                9. Common research mistakes
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                Beginners often make avoidable mistakes while collecting
                and using research materials. Recognising these problems
                early can improve both the quality and credibility of your
                writing.
              </p>

              <div className="mt-6 space-y-5">
                {[
                  {
                    mistake: "Relying only on search engine results",
                    correction:
                      "Use search engines to discover materials, but verify important claims against the original source.",
                  },
                  {
                    mistake: "Using outdated legal information",
                    correction:
                      "Check amendments, subsequent judgments and the current legal position before relying on a source.",
                  },
                  {
                    mistake: "Collecting sources without a research question",
                    correction:
                      "Keep your research focused on the issue your paper is actually examining.",
                  },
                  {
                    mistake: "Using quotations instead of analysis",
                    correction:
                      "Explain the significance of the source and connect it to your argument.",
                  },
                  {
                    mistake: "Treating every source as equally authoritative",
                    correction:
                      "Consider the source&apos;s legal status, jurisdiction, publication quality and relevance.",
                  },
                  {
                    mistake: "Forgetting citation details",
                    correction:
                      "Record authors, titles, dates, page numbers, case details and links while researching.",
                  },
                ].map((item) => (
                  <div
                    key={item.mistake}
                    className="grid gap-3 border-b border-[#172b3a]/10 pb-5 md:grid-cols-2"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                        Mistake
                      </p>
                      <p className="mt-2 font-medium">{item.mistake}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                        Better approach
                      </p>
                      <p
                        className="mt-2 leading-7 text-[#64727a]"
                        dangerouslySetInnerHTML={{ __html: item.correction }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section
              id="knowledge-check"
              className="mb-14 scroll-mt-8 border-t border-[#172b3a]/15 pt-10"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8150]">
                Knowledge check
              </p>
              <h2 className="mt-3 font-serif text-3xl">
                Test your understanding
              </h2>
              <p className="mt-4 leading-7 text-[#64727a]">
                Try answering these questions before opening the explanations.
                The purpose is to check your understanding, not to memorise
                definitions.
              </p>

              <div className="mt-8 space-y-6">
                <div className="border-b border-[#172b3a]/10 pb-6">
                  <h3 className="font-semibold">
                    1. Which of the following is generally a primary legal
                    source?
                  </h3>
                  <div className="mt-4 space-y-2 text-[#64727a]">
                    <p>A. A textbook explaining constitutional law</p>
                    <p>B. An academic journal article</p>
                    <p>C. A judicial judgment</p>
                    <p>D. A commentary written by a scholar</p>
                  </div>
                  <details className="mt-4 group">
                    <summary className="cursor-pointer text-sm font-semibold text-[#9b8150]">
                      Reveal answer
                    </summary>
                    <p className="mt-3 leading-7 text-[#52616a]">
                      Correct answer: C. A judicial judgment is a primary
                      legal source because it is an original record of a
                      court&apos;s decision and reasoning.
                    </p>
                  </details>
                </div>

                <div className="border-b border-[#172b3a]/10 pb-6">
                  <h3 className="font-semibold">
                    2. Why should a researcher check whether a judgment has
                    been overruled or reconsidered?
                  </h3>
                  <div className="mt-4 space-y-2 text-[#64727a]">
                    <p>A. To make the essay longer</p>
                    <p>B. To confirm whether the judgment remains reliable authority</p>
                    <p>C. To avoid reading the original judgment</p>
                    <p>D. To replace all primary sources with articles</p>
                  </div>
                  <details className="mt-4">
                    <summary className="cursor-pointer text-sm font-semibold text-[#9b8150]">
                      Reveal answer
                    </summary>
                    <p className="mt-3 leading-7 text-[#52616a]">
                      Correct answer: B. Later legal developments may affect
                      the status or relevance of an earlier judgment.
                    </p>
                  </details>
                </div>

                <div className="border-b border-[#172b3a]/10 pb-6">
                  <h3 className="font-semibold">
                    3. Does paraphrasing another author&apos;s argument remove
                    the need for a citation?
                  </h3>
                  <div className="mt-4 space-y-2 text-[#64727a]">
                    <p>A. Yes, because the words have changed</p>
                    <p>B. Only when the source is a book</p>
                    <p>C. No, the original idea still needs acknowledgement</p>
                    <p>D. Only when the paraphrase is longer than the original</p>
                  </div>
                  <details className="mt-4">
                    <summary className="cursor-pointer text-sm font-semibold text-[#9b8150]">
                      Reveal answer
                    </summary>
                    <p className="mt-3 leading-7 text-[#52616a]">
                      Correct answer: C. Paraphrasing changes the expression,
                      not the ownership of the underlying idea.
                    </p>
                  </details>
                </div>

                <div className="pb-2">
                  <h3 className="font-semibold">
                    4. What is the main purpose of integrating a source into
                    an academic argument?
                  </h3>
                  <div className="mt-4 space-y-2 text-[#64727a]">
                    <p>A. To increase the number of references</p>
                    <p>B. To fill space in a paragraph</p>
                    <p>C. To replace the writer&apos;s own analysis</p>
                    <p>D. To support, develop or challenge the writer&apos;s argument</p>
                  </div>
                  <details className="mt-4">
                    <summary className="cursor-pointer text-sm font-semibold text-[#9b8150]">
                      Reveal answer
                    </summary>
                    <p className="mt-3 leading-7 text-[#52616a]">
                      Correct answer: D. Research should contribute to the
                      reasoning of the paper rather than simply appear as a
                      list of references.
                    </p>
                  </details>
                </div>
              </div>
            </section>

            <section className="mb-12 border-y border-[#172b3a]/15 py-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8150]">
                Module summary
              </p>
              <h2 className="mt-3 font-serif text-2xl">
                Research gives your argument a foundation.
              </h2>
              <p className="mt-5 leading-8 text-[#52616a]">
                Effective academic legal writing depends on more than finding
                information. You must identify suitable sources, assess
                their reliability, understand their legal or academic value
                and connect them meaningfully to your own reasoning.
              </p>
              <p className="mt-4 leading-8 text-[#52616a]">
                Remember: research supports your argument, but it does not
                replace your responsibility to analyse and explain it.
              </p>
            </section>

            <div className="flex flex-col gap-4 border-t border-[#172b3a]/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/academic-writing/legal-reasoning-and-analysis"
                className="text-sm font-semibold text-[#9b8150] transition hover:text-[#172b3a]"
              >
                ← Previous: Legal Reasoning and Analysis
              </Link>

              <Link
                href="/academic-writing"
                className="text-sm font-semibold text-[#9b8150] transition hover:text-[#172b3a]"
              >
                Back to Academic Legal Writing →
              </Link>
            </div>

            <div className="mt-10 bg-[#eee9dd] p-5 text-sm leading-7 text-[#64727a]">
              <strong className="text-[#172b3a]">Editorial note:</strong>{" "}
              This is an introductory educational draft. Specific legal
              authorities, source links, citation examples and academic
              references must be verified and added during editorial review
              before publication as a reviewed resource.
            </div>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8150]">
                In this module
              </p>
              <nav className="mt-5 space-y-1">
                {sections.map((section, index) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block border-l border-[#172b3a]/10 py-2 pl-4 text-sm leading-5 text-[#64727a] transition hover:border-[#b69a65] hover:text-[#172b3a]"
                  >
                    <span className="mr-2 text-xs text-[#b69a65]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.title}
                  </a>
                ))}
              </nav>

              <div className="mt-10 border-t border-[#172b3a]/10 pt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8150]">
                  Your learning journey
                </p>
                <p className="mt-3 font-serif text-lg">04 / 05</p>
                <p className="mt-2 text-sm leading-6 text-[#64727a]">
                  Building the research skills behind effective legal
                  writing.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <footer className="mt-16 border-t border-[#172b3a]/10 bg-[#172b3a] px-6 py-10 text-center text-sm text-[#d0d7d9]">
        <p className="font-serif text-xl text-[#f6f3eb]">JurisGuide</p>
        <p className="mt-2">
          Building confidence in legal writing and research.
        </p>
        <p className="mt-5 text-xs text-[#aebbc0]">
          Educational resource. Verify applicable legal requirements and
          institutional guidelines independently.
        </p>
      </footer>
    </main>
  );
}
