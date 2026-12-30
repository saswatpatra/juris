import Link from "next/link";

export const metadata = {
  title: "Literature Reviews | JurisGuide",
  description:
    "Learn how to plan, search, evaluate, organise and write a critical literature review for legal academic research.",
};

const sections = [
  { id: "understanding", title: "Understanding literature reviews" },
  { id: "purpose", title: "Purpose and importance" },
  { id: "scope", title: "Defining the scope" },
  { id: "searching", title: "Finding relevant literature" },
  { id: "evaluating", title: "Evaluating sources" },
  { id: "reading", title: "Reading and taking notes" },
  { id: "organising", title: "Organising the literature" },
  { id: "synthesis", title: "Synthesis and critical analysis" },
  { id: "structure", title: "Structuring the review" },
  { id: "mistakes", title: "Common mistakes" },
  { id: "exercise", title: "Practical exercise" },
  { id: "check", title: "Test your understanding" },
];

export default function LiteratureReviewsPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10 bg-[#fbf9f4]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-serif text-2xl font-semibold">
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>

          <nav className="flex items-center gap-6 text-sm">
            <Link href="/" className="transition hover:text-[#a58a58]">
              Home
            </Link>
            <Link
              href="/academic-writing"
              className="transition hover:text-[#a58a58]"
            >
              Academic Writing
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-10 text-sm text-[#687780]">
          <Link href="/" className="hover:text-[#b69a65]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link
            href="/academic-writing"
            className="hover:text-[#b69a65]"
          >
            Academic Legal Writing
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#172b3a]">Literature Reviews</span>
        </div>

        <section className="mb-16 max-w-4xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#a58a65]">
            Writing Formats · Intermediate
          </p>

          <h1 className="mb-7 font-serif text-5xl leading-tight md:text-6xl">
            Literature Reviews
          </h1>

          <p className="max-w-3xl text-lg leading-8 text-[#53636d]">
            Learn how to identify relevant academic literature, evaluate
            different arguments, recognise research gaps and develop a
            structured critical discussion of existing scholarship.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 text-sm text-[#53636d]">
            <span className="border border-[#172b3a]/15 px-4 py-2">
              Intermediate level
            </span>
            <span className="border border-[#172b3a]/15 px-4 py-2">
              Search · Evaluate · Synthesise
            </span>
          </div>
        </section>

        <section className="mb-16 grid gap-8 border-y border-[#172b3a]/15 py-9 md:grid-cols-3">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
              01 · Discover
            </p>
            <h2 className="mb-2 font-serif text-2xl">
              Find relevant research
            </h2>
            <p className="text-sm leading-7 text-[#687780]">
              Identify relevant books, journal articles, reports and other
              scholarly materials.
            </p>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
              02 · Evaluate
            </p>
            <h2 className="mb-2 font-serif text-2xl">
              Examine existing arguments
            </h2>
            <p className="text-sm leading-7 text-[#687780]">
              Assess the reliability, relevance, strengths and limitations
              of different sources.
            </p>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
              03 · Synthesise
            </p>
            <h2 className="mb-2 font-serif text-2xl">
              Develop a critical discussion
            </h2>
            <p className="text-sm leading-7 text-[#687780]">
              Connect ideas, compare perspectives and identify gaps in
              existing research.
            </p>
          </div>
        </section>

        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_270px]">
          <article className="max-w-3xl space-y-16">
            <section id="understanding" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 01
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Understanding literature reviews
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                A literature review is a structured examination of existing
                research and academic writing on a particular subject. It
                identifies what has already been discussed, examines
                different scholarly positions and evaluates how the
                available research relates to a particular research topic.
              </p>

              <p className="mb-5 leading-8 text-[#53636d]">
                In legal research, a literature review may examine books,
                journal articles, research reports, policy papers and other
                relevant academic materials. Depending on the research
                question, it may also consider judicial decisions,
                legislation and other legal authorities.
              </p>

              <p className="mb-5 leading-8 text-[#53636d]">
                The central purpose is not to list everything written on a
                subject. It is to organise and evaluate existing knowledge
                so that the reader understands the state of research and
                the issues that remain open.
              </p>

              <div className="border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="mb-2 font-semibold">The central distinction</p>
                <p className="leading-7 text-[#53636d]">
                  A bibliography lists sources. A literature review
                  discusses how those sources relate to one another and
                  what they collectively reveal about a research topic.
                </p>
              </div>

              <h3 className="mb-4 mt-8 font-serif text-xl">
                What does a literature review examine?
              </h3>

              <ul className="list-disc space-y-3 pl-5 leading-7 text-[#53636d]">
                <li>Existing knowledge and scholarship on a subject.</li>
                <li>Different academic arguments and interpretations.</li>
                <li>Areas of agreement and disagreement among researchers.</li>
                <li>Methods and approaches used in earlier research.</li>
                <li>Limitations in existing studies.</li>
                <li>Research gaps and unresolved questions.</li>
              </ul>
            </section>

            <section id="purpose" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 02
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Purpose and importance of a literature review
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                Before conducting original research, a researcher needs to
                understand what has already been written about the subject.
                A literature review provides this foundation and helps
                prevent unnecessary repetition of existing work.
              </p>

              <div className="space-y-5">
                {[
                  [
                    "Establishing existing knowledge",
                    "Shows what researchers have already discussed, explained or established.",
                  ],
                  [
                    "Identifying debates",
                    "Reveals where scholars agree, disagree or approach the same issue differently.",
                  ],
                  [
                    "Refining the research problem",
                    "Helps narrow a broad subject into a manageable and meaningful research question.",
                  ],
                  [
                    "Identifying research gaps",
                    "Highlights areas that have received limited attention or remain unresolved.",
                  ],
                  [
                    "Building an academic foundation",
                    "Places your own research within the wider body of existing scholarship.",
                  ],
                  [
                    "Selecting research methods",
                    "Helps identify how earlier researchers approached similar questions and what limitations they encountered.",
                  ],
                ].map(([heading, description]) => (
                  <div
                    key={heading}
                    className="border-b border-[#172b3a]/15 pb-4"
                  >
                    <h3 className="mb-2 font-semibold">{heading}</h3>
                    <p className="text-sm leading-7 text-[#687780]">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="scope" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 03
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Defining the scope of your review
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                A literature review needs a clear scope. Without one, the
                researcher may collect large amounts of unrelated material
                and struggle to organise the discussion.
              </p>

              <p className="mb-5 leading-8 text-[#53636d]">
                The scope defines what the review will examine and what it
                will leave outside its boundaries. It should be connected
                to the research question rather than simply to a broad
                subject area.
              </p>

              <h3 className="mb-4 font-serif text-xl">
                Five useful boundaries
              </h3>

              <div className="space-y-4">
                {[
                  [
                    "Subject",
                    "What particular legal or academic issue are you examining?",
                  ],
                  [
                    "Jurisdiction",
                    "Are you focusing on Indian law, another jurisdiction or a comparative perspective?",
                  ],
                  [
                    "Time period",
                    "Does your review cover a particular historical period or recent developments?",
                  ],
                  [
                    "Type of material",
                    "Will you include journal articles, books, judgments, reports or a combination?",
                  ],
                  [
                    "Research focus",
                    "Which specific themes, questions or debates are relevant to your study?",
                  ],
                ].map(([heading, description]) => (
                  <div
                    key={heading}
                    className="border border-[#172b3a]/15 p-5"
                  >
                    <h3 className="mb-2 font-semibold">{heading}</h3>
                    <p className="text-sm leading-7 text-[#687780]">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <h3 className="mb-3 mt-8 font-serif text-xl">
                Example: narrowing a topic
              </h3>

              <div className="bg-[#eee9dd] p-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                  Broad subject
                </p>
                <p className="mb-5 font-serif text-xl">
                  Privacy and technology
                </p>

                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                  Narrower focus
                </p>
                <p className="mb-5 leading-7 text-[#53636d]">
                  The protection of personal data in India.
                </p>

                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                  More focused research area
                </p>
                <p className="leading-7 text-[#53636d]">
                  Academic debates concerning consent, individual rights and
                  the regulation of personal data under India&apos;s data
                  protection framework.
                </p>
              </div>
            </section>

            <section id="searching" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 04
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Finding relevant literature
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                A literature review depends on finding relevant and
                credible sources. Searching should be systematic enough to
                ensure that important materials are not overlooked.
              </p>

              <h3 className="mb-4 font-serif text-xl">
                Types of materials to consider
              </h3>

              <div className="space-y-4">
                {[
                  [
                    "Academic journal articles",
                    "Research-based discussions, arguments and findings published in scholarly journals.",
                  ],
                  [
                    "Books and edited collections",
                    "Detailed examinations of legal concepts, theories and broader academic debates.",
                  ],
                  [
                    "Dissertations and theses",
                    "Extended research that may provide useful literature reviews, methodology discussions and references.",
                  ],
                  [
                    "Research and policy reports",
                    "Studies and analysis prepared by research institutions, public bodies and other organisations.",
                  ],
                  [
                    "Legal authorities",
                    "Legislation and judicial decisions relevant to the research question, where appropriate.",
                  ],
                ].map(([heading, description]) => (
                  <div
                    key={heading}
                    className="border-b border-[#172b3a]/15 pb-4"
                  >
                    <h3 className="mb-2 font-semibold">{heading}</h3>
                    <p className="text-sm leading-7 text-[#687780]">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <h3 className="mb-4 mt-8 font-serif text-xl">
                Search techniques
              </h3>

              <ul className="list-disc space-y-3 pl-5 leading-7 text-[#53636d]">
                <li>
                  Start with keywords drawn from your research question.
                </li>
                <li>
                  Identify alternative terms, synonyms and related legal
                  concepts.
                </li>
                <li>
                  Combine keywords using AND, OR and NOT where the database
                  supports Boolean searching.
                </li>
                <li>
                  Use quotation marks to search for exact phrases where
                  supported.
                </li>
                <li>
                  Examine the reference lists of relevant academic works.
                </li>
                <li>
                  Search for newer publications that cite important earlier
                  research.
                </li>
              </ul>

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="mb-2 font-semibold">Keep a search record</p>
                <p className="leading-7 text-[#53636d]">
                  Record where you searched, the keywords used, the date of
                  the search and the sources selected. This makes your
                  research process easier to review and reproduce.
                </p>
              </div>
            </section>

            <section id="evaluating" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 05
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Evaluating academic sources
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                Finding a source does not automatically make it suitable
                for your review. Each source must be assessed for its
                relevance, reliability and contribution to the research
                question.
              </p>

              <h3 className="mb-4 font-serif text-xl">
                Questions to ask when evaluating a source
              </h3>

              <div className="space-y-4">
                {[
                  [
                    "Authority",
                    "Who wrote or published the material? What qualifications, expertise or institutional background do they have?",
                  ],
                  [
                    "Relevance",
                    "Does the source directly contribute to your research question?",
                  ],
                  [
                    "Evidence",
                    "Does the author support their arguments with appropriate sources, data or legal authorities?",
                  ],
                  [
                    "Methodology",
                    "Is the research approach appropriate for the claims being made?",
                  ],
                  [
                    "Currency",
                    "Is the source sufficiently recent for the issue being examined?",
                  ],
                  [
                    "Limitations",
                    "Are there assumptions, gaps or weaknesses that affect the source's conclusions?",
                  ],
                ].map(([heading, description]) => (
                  <div
                    key={heading}
                    className="border-b border-[#172b3a]/15 pb-4"
                  >
                    <h3 className="mb-2 font-semibold">{heading}</h3>
                    <p className="text-sm leading-7 text-[#687780]">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="mb-2 font-semibold">
                  Do not confuse popularity with reliability
                </p>
                <p className="leading-7 text-[#53636d]">
                  A frequently shared article or website is not necessarily
                  an authoritative academic source. Evaluate the original
                  material and its supporting evidence before relying on it.
                </p>
              </div>
            </section>

            <section id="reading" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 06
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Reading and taking research notes
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                Reading every source from beginning to end is not always
                the most efficient approach. Start by assessing its
                relevance, then read the important sections carefully.
              </p>

              <h3 className="mb-4 font-serif text-xl">
                A practical reading process
              </h3>

              <ol className="list-decimal space-y-3 pl-5 leading-7 text-[#53636d]">
                <li>Read the title, abstract and keywords.</li>
                <li>Identify the research question or central argument.</li>
                <li>Examine the introduction and conclusion.</li>
                <li>Read the relevant sections in detail.</li>
                <li>Check the evidence and authorities supporting the argument.</li>
                <li>Record how the source contributes to your topic.</li>
              </ol>

              <h3 className="mb-4 mt-8 font-serif text-xl">
                What should your notes contain?
              </h3>

              <div className="grid gap-4 md:grid-cols-2">
                {[
                  [
                    "Source details",
                    "Author, title, publication, year and page references.",
                  ],
                  [
                    "Main argument",
                    "The central position or conclusion of the source.",
                  ],
                  [
                    "Supporting evidence",
                    "The important authorities, data or reasoning used.",
                  ],
                  [
                    "Critical observations",
                    "Strengths, limitations and questions raised by the source.",
                  ],
                  [
                    "Research relevance",
                    "How the source relates to your research question.",
                  ],
                  [
                    "Connections",
                    "Other sources that agree, disagree or develop similar ideas.",
                  ],
                ].map(([heading, description]) => (
                  <div
                    key={heading}
                    className="border border-[#172b3a]/15 p-5"
                  >
                    <h3 className="mb-2 font-semibold">{heading}</h3>
                    <p className="text-sm leading-7 text-[#687780]">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 bg-[#eee9dd] p-6">
                <p className="mb-2 font-semibold">Important research habit</p>
                <p className="leading-7 text-[#53636d]">
                  Keep quotations clearly marked and record the exact page
                  numbers. Do not mix copied text with your own notes.
                  This reduces the risk of accidental plagiarism later.
                </p>
              </div>
            </section>

            <section id="organising" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 07
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Organising the literature
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                Once you have collected relevant materials, organise them
                around meaningful themes rather than writing about each
                source in isolation.
              </p>

              <p className="mb-5 leading-8 text-[#53636d]">
                The right organisation method depends on the research
                question, the available literature and the purpose of the
                review.
              </p>

              <div className="space-y-5">
                {[
                  [
                    "Thematic organisation",
                    "Group sources according to common themes, issues or arguments. This is often useful when different researchers examine related aspects of a legal problem.",
                  ],
                  [
                    "Chronological organisation",
                    "Show how academic thinking or legal developments have changed over time.",
                  ],
                  [
                    "Methodological organisation",
                    "Compare research according to the methods or approaches used by different authors.",
                  ],
                  [
                    "Theoretical organisation",
                    "Organise scholarship around competing theories, principles or conceptual approaches.",
                  ],
                ].map(([heading, description]) => (
                  <div
                    key={heading}
                    className="border-b border-[#172b3a]/15 pb-4"
                  >
                    <h3 className="mb-2 font-semibold">{heading}</h3>
                    <p className="text-sm leading-7 text-[#687780]">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <h3 className="mb-3 mt-8 font-serif text-xl">
                Example of thematic organisation
              </h3>

              <div className="border border-[#172b3a]/15 p-6">
                <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                  Research topic: Personal data protection
                </p>

                <div className="space-y-4">
                  {[
                    "Theme 1: Consent and individual autonomy",
                    "Theme 2: State regulation and enforcement",
                    "Theme 3: Data security and accountability",
                    "Theme 4: Individual rights and remedies",
                  ].map((item) => (
                    <div
                      key={item}
                      className="border-b border-[#172b3a]/10 pb-3 last:border-0"
                    >
                      <p className="font-semibold">{item}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-sm leading-7 text-[#687780]">
                  Sources can be grouped under these themes and compared
                  within each discussion.
                </p>
              </div>
            </section>

            <section id="synthesis" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 08
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Synthesis and critical analysis
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                Synthesis is the process of bringing different sources
                together to develop a connected discussion. It involves
                identifying relationships between arguments, comparing
                positions and explaining what the combined literature
                reveals.
              </p>

              <p className="mb-5 leading-8 text-[#53636d]">
                This is what separates a strong literature review from a
                sequence of individual summaries.
              </p>

              <h3 className="mb-4 font-serif text-xl">
                Summary versus synthesis
              </h3>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="border border-[#172b3a]/15 p-5">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#89949a]">
                    Source-by-source summary
                  </p>
                  <p className="text-sm leading-7 text-[#53636d]">
                    Author A discusses privacy rights. Author B examines
                    data regulation. Author C considers enforcement.
                  </p>
                  <p className="mt-4 text-xs text-[#89949a]">
                    Sources are presented separately.
                  </p>
                </div>

                <div className="border border-[#b69a65] bg-[#eee9dd] p-5">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                    Synthesised discussion
                  </p>
                  <p className="text-sm leading-7 text-[#53636d]">
                    Existing scholarship examines privacy through
                    individual rights, regulatory frameworks and
                    enforcement mechanisms. These perspectives reveal a
                    broader debate about how legal protection should be
                    balanced with effective regulation.
                  </p>
                  <p className="mt-4 text-xs text-[#a58a65]">
                    Ideas are connected and evaluated.
                  </p>
                </div>
              </div>

              <h3 className="mb-4 mt-8 font-serif text-xl">
                How to synthesise effectively
              </h3>

              <ol className="list-decimal space-y-3 pl-5 leading-7 text-[#53636d]">
                <li>Identify the main arguments across your sources.</li>
                <li>Find areas of agreement and disagreement.</li>
                <li>Compare the evidence and methods used.</li>
                <li>Explain why the differences or similarities matter.</li>
                <li>Identify what the existing literature does not adequately address.</li>
                <li>Connect your discussion to the research question.</li>
              </ol>

              <div className="mt-7 border-l-2 border-[#b69a65] bg-[#eee9dd] p-6">
                <p className="mb-2 font-semibold">
                  Finding a research gap
                </p>
                <p className="leading-7 text-[#53636d]">
                  A research gap is an area that existing scholarship has
                  not adequately addressed. It may involve limited evidence,
                  unresolved disagreement, an overlooked perspective or a
                  question that needs further investigation.
                </p>
                <p className="mt-3 text-sm leading-7 text-[#687780]">
                  A gap should be demonstrated through your review of the
                  literature. Do not claim that no research exists merely
                  because you have not found it.
                </p>
              </div>
            </section>

            <section id="structure" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 09
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Structuring a literature review
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                A literature review should have a clear beginning,
                organised discussion and meaningful conclusion. The
                structure must help the reader follow how the existing
                scholarship relates to the research question.
              </p>

              <div className="space-y-0 border border-[#172b3a]/15">
                {[
                  [
                    "01",
                    "Introduction",
                    "Introduce the topic, explain the purpose and establish the scope of the review.",
                  ],
                  [
                    "02",
                    "Search and selection approach",
                    "Where appropriate, explain how literature was identified and selected.",
                  ],
                  [
                    "03",
                    "Thematic or organised discussion",
                    "Discuss the literature through connected themes, debates or other suitable categories.",
                  ],
                  [
                    "04",
                    "Critical evaluation",
                    "Compare arguments, assess evidence and discuss the strengths and limitations of existing work.",
                  ],
                  [
                    "05",
                    "Research gaps",
                    "Identify unresolved questions and areas that need further attention.",
                  ],
                  [
                    "06",
                    "Conclusion",
                    "Summarise the state of existing knowledge and explain how it relates to the wider research project.",
                  ],
                ].map(([number, heading, description]) => (
                  <div
                    key={number}
                    className="grid gap-3 border-b border-[#172b3a]/10 p-5 last:border-0 md:grid-cols-[45px_190px_1fr]"
                  >
                    <span className="text-sm font-semibold text-[#b69a65]">
                      {number}
                    </span>
                    <h4 className="font-semibold">{heading}</h4>
                    <p className="text-sm leading-7 text-[#687780]">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-sm leading-7 text-[#687780]">
                Not every literature review requires a separate search
                methodology section. The structure depends on whether the
                review is part of a dissertation, research paper, thesis,
                article or standalone assignment.
              </p>
            </section>

            <section id="mistakes" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 10
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Common mistakes in literature reviews
              </h2>

              <div className="space-y-4">
                {[
                  [
                    "Writing a source-by-source summary",
                    "A review should connect and evaluate sources rather than simply describe them one after another.",
                  ],
                  [
                    "Using an overly broad topic",
                    "An unclear scope makes it difficult to select relevant materials and maintain a focused discussion.",
                  ],
                  [
                    "Relying on weak sources",
                    "Sources should be evaluated for their authority, relevance and supporting evidence.",
                  ],
                  [
                    "Ignoring opposing arguments",
                    "A balanced review should recognise meaningful disagreements and alternative perspectives.",
                  ],
                  [
                    "Confusing quantity with quality",
                    "Including many sources does not automatically create a strong review. Relevance and analysis matter more.",
                  ],
                  [
                    "Failing to identify research gaps",
                    "A review should explain what existing scholarship leaves unresolved, where relevant.",
                  ],
                  [
                    "Making unsupported claims",
                    "Statements about the state of research must be supported by the literature you have examined.",
                  ],
                  [
                    "Poor citation practices",
                    "Every borrowed idea, argument or quotation must be properly acknowledged.",
                  ],
                ].map(([heading, description]) => (
                  <div
                    key={heading}
                    className="border-b border-[#172b3a]/15 pb-4"
                  >
                    <h3 className="mb-2 font-semibold">{heading}</h3>
                    <p className="text-sm leading-7 text-[#687780]">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="exercise" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 11
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Practical exercise
              </h2>

              <p className="mb-5 leading-8 text-[#53636d]">
                Practise organising and synthesising literature using this
                hypothetical research topic.
              </p>

              <div className="border border-[#172b3a]/15 bg-[#fbf9f4] p-6">
                <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                  Research topic
                </p>

                <h3 className="mb-5 font-serif text-2xl leading-9">
                  The role of privacy and consent in personal data protection
                </h3>

                <p className="mb-5 leading-8 text-[#53636d]">
                  Imagine that you have identified three hypothetical
                  academic sources:
                </p>

                <div className="space-y-4">
                  <div className="border-l-2 border-[#b69a65] pl-4">
                    <p className="mb-1 font-semibold">Source A</p>
                    <p className="text-sm leading-7 text-[#687780]">
                      Argues that informed consent is essential for
                      protecting individual autonomy.
                    </p>
                  </div>

                  <div className="border-l-2 border-[#b69a65] pl-4">
                    <p className="mb-1 font-semibold">Source B</p>
                    <p className="text-sm leading-7 text-[#687780]">
                      Argues that consent alone may not adequately protect
                      individuals because of unequal bargaining power and
                      complex data practices.
                    </p>
                  </div>

                  <div className="border-l-2 border-[#b69a65] pl-4">
                    <p className="mb-1 font-semibold">Source C</p>
                    <p className="text-sm leading-7 text-[#687780]">
                      Examines the role of regulatory oversight and
                      accountability in protecting personal data.
                    </p>
                  </div>
                </div>

                <p className="mb-4 mt-7 text-sm font-semibold">
                  Your task:
                </p>

                <ol className="list-decimal space-y-3 pl-5 text-sm leading-7 text-[#53636d]">
                  <li>Identify the common research theme.</li>
                  <li>Explain how Source A and Source B differ.</li>
                  <li>Identify how Source C contributes to the discussion.</li>
                  <li>Suggest a suitable way to organise these sources.</li>
                  <li>Identify one possible research gap.</li>
                  <li>Write a short synthesised paragraph connecting all three sources.</li>
                </ol>

                <details className="mt-7 border-t border-[#172b3a]/15 pt-5">
                  <summary className="cursor-pointer font-semibold text-[#a58a65]">
                    View a suggested analysis
                  </summary>

                  <div className="mt-5 space-y-4 text-sm leading-7 text-[#53636d]">
                    <p>
                      <strong className="text-[#172b3a]">
                        Common theme:
                      </strong>{" "}
                      The effectiveness of consent and other safeguards in
                      protecting personal data.
                    </p>

                    <p>
                      <strong className="text-[#172b3a]">
                        Difference:
                      </strong>{" "}
                      Source A emphasises individual consent, while Source B
                      questions whether consent alone provides meaningful
                      protection in practice.
                    </p>

                    <p>
                      <strong className="text-[#172b3a]">
                        Contribution of Source C:
                      </strong>{" "}
                      It adds an institutional perspective by examining
                      regulation and accountability.
                    </p>

                    <p>
                      <strong className="text-[#172b3a]">
                        Possible research gap:
                      </strong>{" "}
                      Further examination may be needed of how consent,
                      regulatory oversight and accountability interact in
                      practical data protection systems.
                    </p>

                    <p>
                      <strong className="text-[#172b3a]">
                        Example of synthesis:
                      </strong>{" "}
                      Existing scholarship presents consent as an important
                      safeguard for individual autonomy, but also raises
                      concerns about its effectiveness where individuals
                      have limited control over complex data practices.
                      These concerns suggest that consent may need to be
                      supported by stronger regulatory oversight and
                      accountability mechanisms. Together, these
                      perspectives raise questions about whether individual
                      choice alone can provide adequate protection.
                    </p>

                    <p>
                      <strong className="text-[#172b3a]">
                        Important:
                      </strong>{" "}
                      These sources and arguments are hypothetical and are
                      provided only for learning purposes.
                    </p>
                  </div>
                </details>
              </div>
            </section>

            <section id="check" className="scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Section 12
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Test your understanding
              </h2>

              <p className="mb-7 leading-8 text-[#53636d]">
                Select each question to reveal its answer.
              </p>

              <div className="space-y-4">
                {[
                  {
                    question:
                      "1. What is the main purpose of a literature review?",
                    answer:
                      "To examine, organise and critically evaluate existing research in relation to a particular topic or research question.",
                  },
                  {
                    question:
                      "2. How is a literature review different from a bibliography?",
                    answer:
                      "A bibliography lists sources, while a literature review discusses and evaluates how those sources relate to one another.",
                  },
                  {
                    question:
                      "3. What is synthesis in academic writing?",
                    answer:
                      "Synthesis means connecting ideas from different sources to develop a coherent discussion, rather than summarising each source separately.",
                  },
                  {
                    question:
                      "4. What is a research gap?",
                    answer:
                      "An area, question or problem that existing research has not adequately addressed and that may require further investigation.",
                  },
                  {
                    question:
                      "5. Why should sources be critically evaluated?",
                    answer:
                      "To determine their reliability, relevance, quality of evidence, limitations and contribution to the research question.",
                  },
                ].map((item) => (
                  <details
                    key={item.question}
                    className="border-b border-[#172b3a]/15 pb-4"
                  >
                    <summary className="cursor-pointer py-2 font-semibold leading-7">
                      {item.question}
                    </summary>
                    <p className="mt-3 pl-4 text-sm leading-7 text-[#687780]">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <section className="border-t border-[#172b3a]/15 pt-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Key takeaways
              </p>
              <h2 className="mb-5 font-serif text-3xl">
                Before writing a literature review
              </h2>

              <ul className="space-y-3 text-[#53636d]">
                <li>Define a clear research question and scope.</li>
                <li>Search for relevant and credible academic sources.</li>
                <li>Evaluate the authority and limitations of each source.</li>
                <li>Keep accurate notes and source references.</li>
                <li>Organise literature around meaningful themes or debates.</li>
                <li>Compare and synthesise arguments rather than listing summaries.</li>
                <li>Identify research gaps supported by the available literature.</li>
                <li>Use consistent and accurate citation practices.</li>
              </ul>
            </section>

            <div className="border-y border-[#172b3a]/15 py-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                Continue learning
              </p>
              <h2 className="mb-3 font-serif text-2xl">
                Explore Academic Legal Writing
              </h2>
              <p className="mb-6 leading-7 text-[#687780]">
                Return to the main learning area to explore the foundations
                and other writing formats.
              </p>
              <Link
                href="/academic-writing"
                className="inline-flex items-center border border-[#172b3a] px-5 py-3 text-sm transition hover:bg-[#172b3a] hover:text-[#fbf9f4]"
              >
                Back to Academic Legal Writing →
              </Link>
            </div>

            <p className="text-xs leading-6 text-[#89949a]">
              Editorial note: This is an introductory educational resource.
              Specific citation requirements, academic references,
              jurisdiction-specific materials and institutional guidelines
              must be verified and added during the editorial review process
              before publication as a reviewed resource.
            </p>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-8 border-l border-[#172b3a]/15 pl-6">
              <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                On this page
              </p>

              <nav className="space-y-3">
                {sections.map((section, index) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block text-sm leading-6 text-[#687780] transition hover:text-[#a58a65]"
                  >
                    <span className="mr-2 text-xs text-[#b69a65]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.title}
                  </a>
                ))}
              </nav>

              <div className="mt-10 border-t border-[#172b3a]/15 pt-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#a58a65]">
                  Learning path
                </p>
                <p className="text-sm leading-6 text-[#687780]">
                  Academic Legal Writing
                </p>
                <p className="mt-2 text-sm font-semibold">
                  Literature Reviews
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <footer className="mt-20 border-t border-[#172b3a]/15 bg-[#172b3a] px-6 py-10 text-center text-sm text-[#d0d7d9]">
        <p className="font-serif text-xl text-[#fbf9f4]">
          JurisGuide<span className="text-[#b69a65]">.</span>
        </p>
        <p className="mt-3">
          A learning resource for legal writing and research.
        </p>
      </footer>
    </main>
  );
}
