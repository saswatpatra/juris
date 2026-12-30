
import Link from "next/link";

export const metadata = {
  title: "Data Analysis and Interpretation | JurisGuide",
  description:
    "Learn how to analyse, interpret and present data in doctrinal, qualitative, quantitative and comparative legal research.",
};

const sections = [
  { id: "understanding-analysis", title: "Understanding data analysis and interpretation" },
  { id: "analysis-vs-interpretation", title: "Analysis, interpretation and findings" },
  { id: "doctrinal-analysis", title: "Analysis in doctrinal legal research" },
  { id: "qualitative-analysis", title: "Qualitative data analysis" },
  { id: "quantitative-analysis", title: "Quantitative data analysis" },
  { id: "comparative-analysis", title: "Comparative and document analysis" },
  { id: "presenting-findings", title: "Presenting research findings" },
  { id: "interpreting-findings", title: "Interpreting findings" },
  { id: "quality-and-limitations", title: "Research quality and limitations" },
  { id: "ethics", title: "Ethical considerations" },
  { id: "practical-exercise", title: "Practical exercise" },
  { id: "knowledge-check", title: "Test your understanding" },
];

const questions = [
  {
    question: "What is the main purpose of data analysis in legal research?",
    options: [
      "To make the research appear more technical",
      "To organise and examine evidence in order to answer research questions",
      "To prove the researcher was correct from the beginning",
      "To replace the need for legal sources",
    ],
    answer: 1,
    explanation:
      "Analysis helps researchers organise, examine and identify patterns in their material. It supports reasoned answers to research questions rather than simply confirming an existing opinion.",
  },
  {
    question: "Which activity is commonly associated with qualitative data analysis?",
    options: [
      "Calculating only the average of a dataset",
      "Coding interview responses and identifying themes",
      "Counting the number of statutes in a jurisdiction",
      "Selecting a sample without examining the responses",
    ],
    answer: 1,
    explanation:
      "Qualitative analysis often involves coding text, grouping related ideas and identifying themes or patterns across interviews, observations or documents.",
  },
  {
    question: "A researcher reports that 60% of surveyed participants experienced a particular problem. What should the researcher consider before generalising this result?",
    options: [
      "Whether the sample and research design support the claim",
      "Whether the percentage looks sufficiently high",
      "Whether the result agrees with the researcher's expectations",
      "Whether the result can be presented without context",
    ],
    answer: 0,
    explanation:
      "The sampling method, sample size, participant characteristics and research design affect how far a finding can be generalised. A percentage alone does not establish that the same result applies to everyone.",
  },
  {
    question: "What is an important principle in comparative legal analysis?",
    options: [
      "Assume similar legal terms have identical meanings",
      "Compare legal rules without considering their context",
      "Establish clear comparison criteria and examine each jurisdiction in context",
      "Select only the jurisdiction that supports the researcher's argument",
    ],
    answer: 2,
    explanation:
      "Comparative research requires clear criteria and attention to legal, institutional, historical and social context. Similar wording does not necessarily mean that legal rules operate in the same way.",
  },
  {
    question: "What should a researcher do when evidence contradicts the original hypothesis?",
    options: [
      "Remove the contradictory evidence",
      "Ignore the evidence and retain the original conclusion",
      "Examine the evidence and explain its significance honestly",
      "Change the data without recording the change",
    ],
    answer: 2,
    explanation:
      "Contradictory evidence is part of research. It should be examined and reported honestly, even if it requires the researcher to revise an earlier assumption or conclusion.",
  },
];

export default function DataAnalysisAndInterpretationPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10 bg-[#fbf9f4]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-serif text-2xl font-semibold tracking-tight">
            JurisGuide
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-[#172b3a]/70 md:flex">
            <Link href="/academic-writing" className="transition hover:text-[#b69a65]">
              Academic Writing
            </Link>
            <Link href="/citation-and-referencing" className="transition hover:text-[#b69a65]">
              Citation and Referencing
            </Link>
            <Link href="/legal-research-hub" className="text-[#172b3a]">
              Legal Research Hub
            </Link>
          </nav>
          <Link
            href="/legal-research-hub"
            className="text-sm font-medium text-[#8d7449] transition hover:text-[#172b3a]"
          >
            All topics <span aria-hidden="true">→</span>
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6">
        <div className="py-7 text-sm text-[#172b3a]/55">
          <Link href="/" className="hover:text-[#b69a65]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/legal-research-hub" className="hover:text-[#b69a65]">
            Legal Research Hub
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#172b3a]/80">Data Analysis and Interpretation</span>
        </div>

        <section className="border-b border-[#172b3a]/10 pb-14 pt-8 md:pb-20 md:pt-12">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#9a8052]">
              Legal Research Hub · Topic 09
            </p>
            <h1 className="font-serif text-4xl leading-tight tracking-tight md:text-6xl">
              Data Analysis and Interpretation
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#172b3a]/70">
              Research does not end when information has been collected. The
              material must be examined, organised and interpreted before it
              can support meaningful conclusions. Learn how to analyse legal
              materials and research data with clarity and discipline.
            </p>
            <div className="mt-9 flex flex-wrap gap-3 text-sm">
              <span className="rounded-full border border-[#172b3a]/15 px-4 py-2 text-[#172b3a]/70">
                Research and analysis
              </span>
              <span className="rounded-full border border-[#172b3a]/15 px-4 py-2 text-[#172b3a]/70">
                Theory and application
              </span>
              <span className="rounded-full border border-[#172b3a]/15 px-4 py-2 text-[#172b3a]/70">
                Practical exercises
              </span>
            </div>
          </div>
        </section>

        <div className="grid gap-14 py-12 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-20">
          <aside className="h-fit lg:sticky lg:top-8">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#9a8052]">
              On this page
            </p>
            <nav className="space-y-3 border-l border-[#172b3a]/15 pl-4">
              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block text-sm leading-5 text-[#172b3a]/65 transition hover:text-[#9a8052]"
                >
                  <span className="mr-2 text-xs text-[#b69a65]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.title}
                </a>
              ))}
            </nav>
            <div className="mt-9 border-t border-[#172b3a]/10 pt-5">
              <p className="text-xs leading-5 text-[#172b3a]/55">
                Part of the Legal Research Hub learning series.
              </p>
              <Link
                href="/legal-research-hub"
                className="mt-3 inline-block text-sm font-medium text-[#8d7449] hover:text-[#172b3a]"
              >
                View all research topics →
              </Link>
            </div>
          </aside>

          <article className="min-w-0 max-w-3xl">
            <section id="understanding-analysis" className="scroll-mt-8">
              <SectionHeading number="01" title="Understanding data analysis and interpretation" />
              <p>
                Data analysis is the systematic process of organising,
                examining and evaluating information collected during
                research. Interpretation involves explaining what the
                analysed material means in relation to the research problem,
                questions and objectives.
              </p>
              <p>
                In legal research, the material being analysed depends on the
                research approach. A doctrinal researcher may examine
                legislation and judicial decisions, while an empirical
                researcher may work with interview transcripts, survey
                responses or observations.
              </p>
              <div className="my-7 rounded-xl border border-[#b69a65]/30 bg-[#eee8da] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8d7449]">
                  The central idea
                </p>
                <p className="mt-3 font-serif text-xl leading-8">
                  Collecting information tells you what material you have.
                  Analysis helps you understand what it contains.
                  Interpretation explains why it matters.
                </p>
              </div>
              <h3 className="mt-8 font-serif text-xl">Why analysis matters</h3>
              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>It helps identify patterns, relationships, similarities and differences.</li>
                <li>It connects collected material with the research questions.</li>
                <li>It helps evaluate competing arguments and explanations.</li>
                <li>It provides a reasoned basis for findings and conclusions.</li>
                <li>It makes the research process more transparent and systematic.</li>
              </ul>
            </section>

            <section id="analysis-vs-interpretation" className="mt-16 scroll-mt-8">
              <SectionHeading number="02" title="Analysis, interpretation and findings" />
              <p>
                These terms are connected, but they describe different stages
                of research. Treating them as interchangeable can make a
                research paper unclear.
              </p>
              <div className="my-7 overflow-x-auto rounded-xl border border-[#172b3a]/10">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="bg-[#eae5da] text-[#172b3a]">
                    <tr>
                      <th className="px-5 py-4 font-semibold">Term</th>
                      <th className="px-5 py-4 font-semibold">Meaning</th>
                      <th className="px-5 py-4 font-semibold">Example</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#172b3a]/10">
                    <tr>
                      <td className="px-5 py-4 font-medium">Data</td>
                      <td className="px-5 py-4">Collected raw material.</td>
                      <td className="px-5 py-4">Survey responses or interview transcripts.</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-4 font-medium">Information</td>
                      <td className="px-5 py-4">Material organised into a usable form.</td>
                      <td className="px-5 py-4">A table showing responses by category.</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-4 font-medium">Analysis</td>
                      <td className="px-5 py-4">Systematic examination of the material.</td>
                      <td className="px-5 py-4">Identifying recurring barriers in responses.</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-4 font-medium">Interpretation</td>
                      <td className="px-5 py-4">Explaining the significance of the analysis.</td>
                      <td className="px-5 py-4">Considering what those barriers suggest.</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-4 font-medium">Findings</td>
                      <td className="px-5 py-4">The results established by the research.</td>
                      <td className="px-5 py-4">A reported pattern supported by the evidence.</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-4 font-medium">Discussion</td>
                      <td className="px-5 py-4">Connecting findings with questions, literature and context.</td>
                      <td className="px-5 py-4">Comparing results with earlier studies.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                A conclusion then draws together the answer to the research
                problem, based on the analysis and discussion. It should not
                introduce unsupported claims.
              </p>
            </section>

            <section id="doctrinal-analysis" className="mt-16 scroll-mt-8">
              <SectionHeading number="03" title="Analysis in doctrinal legal research" />
              <p>
                Doctrinal legal research examines legal rules, principles,
                legislation, judicial decisions and other recognised legal
                authorities. Its analysis focuses on understanding the law,
                how legal principles operate and how authorities relate to
                one another.
              </p>
              <h3 className="mt-8 font-serif text-xl">Common analytical activities</h3>
              <div className="mt-5 space-y-5">
                <div>
                  <h4 className="font-semibold">Interpreting legislation</h4>
                  <p className="mt-1">
                    Examine statutory language, definitions, provisions,
                    structure and relevant interpretive principles. Consider
                    how provisions operate together rather than reading a
                    section in isolation.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold">Analysing judicial decisions</h4>
                  <p className="mt-1">
                    Examine material facts, legal issues, arguments, reasoning
                    and the decision. Distinguish the ratio decidendi from
                    obiter dicta where the distinction is relevant.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold">Comparing authorities</h4>
                  <p className="mt-1">
                    Identify agreements, conflicts, distinctions and changes
                    in judicial reasoning. Consider the court, jurisdiction,
                    date and precedential status of each authority.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold">Synthesising legal principles</h4>
                  <p className="mt-1">
                    Bring multiple authorities together to explain the legal
                    position. A strong synthesis identifies the principle
                    emerging from the material instead of merely summarising
                    one source after another.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold">Identifying uncertainty or gaps</h4>
                  <p className="mt-1">
                    Examine unresolved questions, inconsistent reasoning,
                    statutory gaps or areas where the law may be unclear.
                    Support any claim of uncertainty with the authorities
                    examined.
                  </p>
                </div>
              </div>
              <div className="mt-7 rounded-xl border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-sm font-semibold text-[#9a8052]">Illustrative example</p>
                <p className="mt-2 leading-7">
                  A researcher studying the right to equality should not
                  simply list constitutional provisions and judgments. The
                  researcher should examine how courts have interpreted the
                  relevant principles, whether the reasoning has developed
                  over time and how different authorities fit together.
                </p>
              </div>
              <p className="mt-5">
                Doctrinal analysis must also respect jurisdiction and legal
                hierarchy. A decision from one jurisdiction cannot
                automatically be treated as binding authority in another.
              </p>
            </section>

            <section id="qualitative-analysis" className="mt-16 scroll-mt-8">
              <SectionHeading number="04" title="Qualitative data analysis" />
              <p>
                Qualitative analysis examines non-numerical material such as
                interview transcripts, open-ended survey responses,
                observations, documents and field notes. It aims to understand
                experiences, meanings, explanations and recurring patterns.
              </p>
              <h3 className="mt-8 font-serif text-xl">A common thematic analysis process</h3>
              <ol className="mt-5 space-y-5">
                <Step number="01" title="Prepare the material">
                  Organise recordings, transcripts, notes and documents.
                  Check that the material is complete and remove identifying
                  details where required.
                </Step>
                <Step number="02" title="Become familiar with the data">
                  Read the material carefully, more than once where necessary.
                  Record initial observations without rushing to conclusions.
                </Step>
                <Step number="03" title="Generate codes">
                  Assign short labels to meaningful parts of the material.
                  Codes may identify recurring experiences, problems,
                  explanations or attitudes.
                </Step>
                <Step number="04" title="Develop categories and themes">
                  Group related codes into broader categories. Examine
                  whether meaningful themes emerge across the material.
                </Step>
                <Step number="05" title="Review and refine themes">
                  Check whether each theme is supported by the data and
                  whether it accurately represents the material. Revise
                  overlapping or weak themes.
                </Step>
                <Step number="06" title="Interpret and report">
                  Explain what the themes mean in relation to the research
                  questions. Use selected quotations where appropriate and
                  preserve the context of participants statements.
                </Step>
              </ol>
              <h3 className="mt-8 font-serif text-xl">Illustrative coding example</h3>
              <p className="mt-3">
                Suppose interviews explore difficulties experienced by people
                seeking legal aid. The following is a hypothetical example,
                not actual research data.
              </p>
              <div className="my-6 space-y-3">
                <div className="rounded-lg border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9a8052]">
                    Hypothetical response
                  </p>
                  <p className="mt-2 italic text-[#172b3a]/75">
                    &quot;I did not know which office to approach or what
                    documents I needed.&quot;
                  </p>
                  <p className="mt-3 text-sm">
                    <span className="font-semibold">Possible code:</span> Lack
                    of procedural information
                  </p>
                </div>
                <div className="rounded-lg border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9a8052]">
                    Hypothetical response
                  </p>
                  <p className="mt-2 italic text-[#172b3a]/75">
                    &quot;Travelling to the office several times was difficult
                    because of the distance.&quot;
                  </p>
                  <p className="mt-3 text-sm">
                    <span className="font-semibold">Possible code:</span> Travel
                    and accessibility barrier
                  </p>
                </div>
              </div>
              <p>
                These codes might contribute to broader themes such as
                information barriers and physical accessibility. The
                researcher must examine the complete dataset before deciding
                whether these themes are genuinely supported.
              </p>
              <p className="mt-4">
                Qualitative interpretation should also consider differences
                between participants, unusual responses and evidence that
                challenges the dominant themes.
              </p>
            </section>

            <section id="quantitative-analysis" className="mt-16 scroll-mt-8">
              <SectionHeading number="05" title="Quantitative data analysis" />
              <p>
                Quantitative analysis examines numerical data. It may be used
                to describe patterns, compare groups or test relationships,
                depending on the research design and quality of the data.
              </p>
              <h3 className="mt-8 font-serif text-xl">Basic stages</h3>
              <ol className="mt-4 list-decimal space-y-2 pl-6">
                <li>Check the dataset for missing, duplicate or inconsistent entries.</li>
                <li>Define variables and ensure that values are coded consistently.</li>
                <li>Select statistical methods that match the research question and data.</li>
                <li>Calculate and examine relevant results.</li>
                <li>Present results accurately and explain their limitations.</li>
              </ol>
              <h3 className="mt-8 font-serif text-xl">Descriptive statistics</h3>
              <p className="mt-3">
                Descriptive statistics summarise the data collected. Common
                measures include:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li><strong>Frequency:</strong> How often a particular response or event occurs.</li>
                <li><strong>Percentage:</strong> The proportion of observations in a category.</li>
                <li><strong>Mean:</strong> The arithmetic average of numerical values.</li>
                <li><strong>Median:</strong> The middle value when observations are ordered.</li>
                <li><strong>Mode:</strong> The most frequently occurring value or category.</li>
              </ul>
              <h3 className="mt-8 font-serif text-xl">Illustrative numerical example</h3>
              <p className="mt-3">
                Imagine a hypothetical survey of 50 participants asking
                whether they know where to seek legal aid. The figures below
                are invented for learning purposes only.
              </p>
              <div className="my-6 overflow-x-auto rounded-xl border border-[#172b3a]/10">
                <table className="w-full min-w-[420px] text-left text-sm">
                  <thead className="bg-[#eae5da]">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Response</th>
                      <th className="px-5 py-3 font-semibold">Participants</th>
                      <th className="px-5 py-3 font-semibold">Percentage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#172b3a]/10">
                    <tr>
                      <td className="px-5 py-3">Yes</td>
                      <td className="px-5 py-3">30</td>
                      <td className="px-5 py-3">60%</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-3">No</td>
                      <td className="px-5 py-3">20</td>
                      <td className="px-5 py-3">40%</td>
                    </tr>
                    <tr className="bg-[#eee8da] font-semibold">
                      <td className="px-5 py-3">Total</td>
                      <td className="px-5 py-3">50</td>
                      <td className="px-5 py-3">100%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                The table shows that 60% of this hypothetical sample reported
                awareness of where to seek legal aid. It does not establish
                the level of awareness in the entire population. That would
                depend on the sampling method, research design and other
                limitations.
              </p>
              <h3 className="mt-8 font-serif text-xl">Inferential statistics</h3>
              <p className="mt-3">
                Inferential statistics use sample data to examine patterns or
                draw conclusions about a wider population. Depending on the
                research question, methods may include tests of association,
                confidence intervals or regression analysis.
              </p>
              <p className="mt-4">
                These methods require appropriate assumptions and a suitable
                design. Statistical significance does not automatically
                establish practical importance or causation. A relationship
                between two variables does not, by itself, prove that one
                causes the other.
              </p>
            </section>

            <section id="comparative-analysis" className="mt-16 scroll-mt-8">
              <SectionHeading number="06" title="Comparative and document analysis" />
              <h3 className="font-serif text-xl">Comparative analysis</h3>
              <p className="mt-3">
                Comparative legal analysis examines similarities and
                differences between legal rules, institutions, decisions or
                practices. It requires a clear basis for comparison.
              </p>
              <p className="mt-4">A researcher should:</p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Identify the research purpose and select relevant jurisdictions.</li>
                <li>Establish consistent comparison criteria.</li>
                <li>Examine the legal framework in each jurisdiction.</li>
                <li>Consider institutional, historical, social and cultural context.</li>
                <li>Explain what the similarities and differences mean.</li>
              </ul>
              <p className="mt-4">
                For example, comparing data protection frameworks requires
                more than listing provisions. The researcher should also
                consider enforcement structures, regulatory powers, remedies
                and the context in which each framework operates.
              </p>
              <h3 className="mt-9 font-serif text-xl">Document and content analysis</h3>
              <p className="mt-3">
                Document analysis examines existing material such as
                legislation, judgments, government reports, policy documents,
                institutional records and academic publications. Content
                analysis may involve systematically identifying and
                categorising themes, concepts or features within documents.
              </p>
              <p className="mt-4">
                Researchers should record where documents came from, why they
                were selected and how they were analysed. The authority and
                purpose of a document matter: a government policy report, a
                judicial decision and an academic article do not have the
                same legal status.
              </p>
            </section>

            <section id="presenting-findings" className="mt-16 scroll-mt-8">
              <SectionHeading number="07" title="Presenting research findings" />
              <p>
                Findings should be presented in a way that allows readers to
                understand what the research established and how the evidence
                supports each point.
              </p>
              <h3 className="mt-8 font-serif text-xl">Common presentation methods</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h4 className="font-semibold">Tables</h4>
                  <p className="mt-2 text-sm leading-6 text-[#172b3a]/70">
                    Useful for presenting exact figures, categories and
                    comparisons in an organised format.
                  </p>
                </div>
                <div className="rounded-xl border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h4 className="font-semibold">Charts and graphs</h4>
                  <p className="mt-2 text-sm leading-6 text-[#172b3a]/70">
                    Useful for showing distributions, trends or differences
                    where a visual representation improves understanding.
                  </p>
                </div>
                <div className="rounded-xl border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h4 className="font-semibold">Narrative explanation</h4>
                  <p className="mt-2 text-sm leading-6 text-[#172b3a]/70">
                    Useful for explaining legal reasoning, themes, context
                    and relationships that cannot be conveyed by figures alone.
                  </p>
                </div>
                <div className="rounded-xl border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h4 className="font-semibold">Selected quotations</h4>
                  <p className="mt-2 text-sm leading-6 text-[#172b3a]/70">
                    Useful in qualitative research when participant words
                    help illustrate a theme, subject to consent and
                    confidentiality requirements.
                  </p>
                </div>
              </div>
              <h3 className="mt-8 font-serif text-xl">Good presentation practices</h3>
              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>Give every table and figure a clear title and appropriate labels.</li>
                <li>Identify the source of data and explain relevant calculations.</li>
                <li>Use consistent units, categories and terminology.</li>
                <li>Do not use a chart to exaggerate or distort a pattern.</li>
                <li>Distinguish participant evidence from legal authorities and published sources.</li>
                <li>Explain important results in the text instead of leaving readers to interpret tables alone.</li>
              </ul>
            </section>

            <section id="interpreting-findings" className="mt-16 scroll-mt-8">
              <SectionHeading number="08" title="Interpreting findings" />
              <p>
                Interpretation explains the significance of the findings. It
                connects the results to the research questions, objectives,
                legal framework and existing literature.
              </p>
              <h3 className="mt-8 font-serif text-xl">Questions to ask when interpreting results</h3>
              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>What do the findings actually show?</li>
                <li>How do they answer the research questions?</li>
                <li>Are they consistent with existing legal principles or research?</li>
                <li>Do they support or challenge earlier studies or assumptions?</li>
                <li>Are there alternative explanations for the observed pattern?</li>
                <li>What evidence is missing or contradictory?</li>
                <li>What can reasonably be concluded from the research design?</li>
              </ul>
              <div className="my-7 rounded-xl border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9a8052]">
                  Weak interpretation
                </p>
                <p className="mt-2 leading-7 text-[#172b3a]/65">
                  &quot;Most participants were aware of legal aid, so the legal
                  aid system is effective.&quot;
                </p>
                <div className="my-5 border-t border-[#172b3a]/10" />
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9a8052]">
                  More careful interpretation
                </p>
                <p className="mt-2 leading-7">
                  &quot;A majority of participants in this sample reported
                  awareness of legal aid. However, awareness alone does not
                  establish whether people can access services or whether
                  those services are effective. Further evidence would be
                  needed to assess access and outcomes.&quot;
                </p>
              </div>
              <p>
                The second explanation is stronger because it stays within
                what the evidence can support. It identifies the difference
                between awareness, access and effectiveness instead of
                treating them as the same thing.
              </p>
            </section>

            <section id="quality-and-limitations" className="mt-16 scroll-mt-8">
              <SectionHeading number="09" title="Research quality and limitations" />
              <p>
                Good analysis depends on the quality of the material and the
                methods used. Researchers should explain the limitations that
                may affect the strength or reach of their findings.
              </p>
              <h3 className="mt-8 font-serif text-xl">Important considerations</h3>
              <div className="mt-5 space-y-5">
                <div>
                  <h4 className="font-semibold">Validity</h4>
                  <p className="mt-1">
                    Whether the research method and evidence adequately
                    address what the study claims to examine.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold">Reliability</h4>
                  <p className="mt-1">
                    Whether the research process is sufficiently consistent
                    and transparent. The precise meaning depends on the
                    research method.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold">Trustworthiness</h4>
                  <p className="mt-1">
                    In qualitative research, this may involve considering
                    credibility, dependability, confirmability and
                    transferability.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold">Researcher bias</h4>
                  <p className="mt-1">
                    Researchers should examine how their assumptions,
                    expectations and decisions may influence data collection,
                    coding, analysis or interpretation.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold">Sampling and missing data</h4>
                  <p className="mt-1">
                    An unrepresentative sample, low response rate or
                    incomplete dataset may affect the conclusions that can
                    reasonably be drawn.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold">Triangulation</h4>
                  <p className="mt-1">
                    Where appropriate, researchers may examine a question
                    using multiple sources, methods or perspectives. This can
                    strengthen understanding, although it does not
                    automatically eliminate bias.
                  </p>
                </div>
              </div>
              <h3 className="mt-8 font-serif text-xl">Common analytical mistakes</h3>
              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>Confusing description with critical analysis.</li>
                <li>Making claims that go beyond the available evidence.</li>
                <li>Ignoring contradictory or inconvenient material.</li>
                <li>Using statistics without understanding their assumptions.</li>
                <li>Assuming correlation proves causation.</li>
                <li>Comparing legal systems without considering context.</li>
                <li>Presenting findings without connecting them to research questions.</li>
                <li>Failing to acknowledge methodological limitations.</li>
              </ul>
            </section>

            <section id="ethics" className="mt-16 scroll-mt-8">
              <SectionHeading number="10" title="Ethical considerations" />
              <p>
                Analysis and reporting must respect the rights of participants
                and the integrity of research material. Ethical obligations
                apply throughout the research process, not only during data
                collection.
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>Protect personal and confidential information.</li>
                <li>Anonymise participant material where appropriate and promised.</li>
                <li>Store research data securely and restrict unnecessary access.</li>
                <li>Do not fabricate, manipulate or selectively alter results.</li>
                <li>Represent quotations and responses accurately and in context.</li>
                <li>Follow applicable institutional ethics approval and consent requirements.</li>
                <li>Report relevant conflicts of interest and methodological decisions.</li>
              </ul>
              <p className="mt-5">
                Researchers should also check whether they have permission to
                use restricted documents, institutional records or third-party
                datasets. Applicable privacy, data protection and research
                ethics requirements depend on the jurisdiction and research
                setting.
              </p>
            </section>

            <section id="practical-exercise" className="mt-16 scroll-mt-8">
              <SectionHeading number="11" title="Practical exercise" />
              <p>
                Work through the hypothetical example below. The figures are
                invented for educational purposes and do not represent an
                actual survey or research finding.
              </p>
              <div className="my-6 rounded-xl border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9a8052]">
                  Research scenario
                </p>
                <h3 className="mt-2 font-serif text-xl">
                  Awareness of legal aid services
                </h3>
                <p className="mt-3 leading-7 text-[#172b3a]/70">
                  A student conducts a small hypothetical survey of 40
                  participants. The responses to one question are:
                </p>
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[360px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#172b3a]/15">
                        <th className="py-3 pr-4">Response</th>
                        <th className="py-3 pr-4">Number</th>
                        <th className="py-3">Percentage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-[#172b3a]/10">
                        <td className="py-3 pr-4">Aware</td>
                        <td className="py-3 pr-4">24</td>
                        <td className="py-3">60%</td>
                      </tr>
                      <tr className="border-b border-[#172b3a]/10">
                        <td className="py-3 pr-4">Not aware</td>
                        <td className="py-3 pr-4">16</td>
                        <td className="py-3">40%</td>
                      </tr>
                      <tr className="font-semibold">
                        <td className="py-3 pr-4">Total</td>
                        <td className="py-3 pr-4">40</td>
                        <td className="py-3">100%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-4">
                <Exercise
                  title="Exercise 1: Describe the data"
                  prompt="What does the table show? Write one sentence describing the responses without making assumptions about the wider population."
                  answer="In this hypothetical sample of 40 participants, 24 (60%) reported awareness of legal aid services, while 16 (40%) reported that they were not aware."
                />
                <Exercise
                  title="Exercise 2: Interpret the result"
                  prompt="Can the researcher conclude that legal aid services are accessible to 60% of the population?"
                  answer="No. The table measures reported awareness among the sample, not actual access to legal aid. The sampling method and wider research design would also need to be considered before making claims about a larger population."
                />
                <Exercise
                  title="Exercise 3: Identify further research"
                  prompt="What additional information could help the researcher understand barriers to accessing legal aid?"
                  answer="The researcher could examine participants understanding of eligibility, knowledge of application procedures, distance from service centres, cost of travel, language barriers and experiences with service providers. The appropriate methods would depend on the research questions and ethical requirements."
                />
              </div>
            </section>

            <section id="knowledge-check" className="mt-16 scroll-mt-8">
              <SectionHeading number="12" title="Test your understanding" />
              <p className="mb-7">
                Select an answer for each question and reveal the explanation
                when you are ready.
              </p>
              <div className="space-y-5">
                {questions.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-[#172b3a]/10 bg-[#fbf9f4] p-6"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9a8052]">
                      Question {index + 1}
                    </p>
                    <h3 className="mt-3 font-serif text-lg leading-7">
                      {item.question}
                    </h3>
                    <ol className="mt-4 space-y-2">
                      {item.options.map((option, optionIndex) => (
                        <li key={optionIndex} className="flex gap-3 text-sm leading-6 text-[#172b3a]/75">
                          <span className="font-semibold text-[#9a8052]">
                            {String.fromCharCode(65 + optionIndex)}.
                          </span>
                          <span>{option}</span>
                        </li>
                      ))}
                    </ol>
                    <details className="mt-5 border-t border-[#172b3a]/10 pt-4">
                      <summary className="cursor-pointer text-sm font-semibold text-[#8d7449]">
                        Reveal answer and explanation
                      </summary>
                      <div className="mt-4 rounded-lg bg-[#eee8da] p-4 text-sm leading-6">
                        <p className="font-semibold">
                          Correct answer: {String.fromCharCode(65 + item.answer)}
                        </p>
                        <p className="mt-2 text-[#172b3a]/75">{item.explanation}</p>
                      </div>
                    </details>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-16 border-t border-[#172b3a]/15 pt-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a8052]">
                Key takeaways
              </p>
              <h2 className="mt-3 font-serif text-2xl">From collected material to meaningful conclusions</h2>
              <ul className="mt-6 space-y-3">
                {[
                  "Analysis examines research material systematically; interpretation explains its significance.",
                  "Doctrinal research analyses legal authorities, principles and judicial reasoning.",
                  "Qualitative analysis often uses coding and themes, while quantitative analysis examines numerical data.",
                  "Comparative analysis must account for the context of each legal system.",
                  "Findings should be clearly presented and connected to research questions.",
                  "Limitations, contradictory evidence and ethical responsibilities must be acknowledged.",
                ].map((point, index) => (
                  <li key={index} className="flex gap-3 text-sm leading-6 text-[#172b3a]/75">
                    <span className="mt-0.5 text-[#b69a65]">✓</span>
                    {point}
                  </li>
                ))}
              </ul>
            </section>

            <div className="mt-12 rounded-xl border border-[#b69a65]/30 bg-[#eee8da] p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8d7449]">
                Editorial note
              </p>
              <p className="mt-3 text-sm leading-7 text-[#172b3a]/75">
                This is an introductory educational resource. Statistical
                techniques, qualitative methods and legal analysis should be
                selected according to the research question and methodology.
                Examples are illustrative unless expressly identified
                otherwise. Legal authorities, research methods and ethical
                requirements should be checked against current authoritative
                materials and relevant institutional guidance. This draft
                requires academic and editorial review before publication as
                a verified reference resource.
              </p>
            </div>

            <div className="mt-12 grid gap-4 border-t border-[#172b3a]/15 pt-8 sm:grid-cols-2">
              <Link
                href="/legal-research-hub/legal-research-methodology"
                className="rounded-xl border border-[#172b3a]/15 p-5 transition hover:border-[#b69a65]"
              >
                <span className="text-xs uppercase tracking-wider text-[#9a8052]">
                  Previous topic
                </span>
                <span className="mt-2 block font-serif text-lg">
                  ← Legal Research Methodology
                </span>
              </Link>
              <Link
                href="/legal-research-hub/writing-a-legal-research-proposal"
                className="rounded-xl border border-[#172b3a]/15 p-5 text-left transition hover:border-[#b69a65]"
              >
                <span className="text-xs uppercase tracking-wider text-[#9a8052]">
                  Next topic
                </span>
                <span className="mt-2 block font-serif text-lg">
                  Writing a Legal Research Proposal →
                </span>
              </Link>
            </div>
            <div className="mt-8 text-center">
              <Link
                href="/legal-research-hub"
                className="text-sm font-medium text-[#8d7449] hover:text-[#172b3a]"
              >
                Return to Legal Research Hub
              </Link>
            </div>
          </article>
        </div>
      </div>

      <footer className="mt-10 border-t border-[#172b3a]/10 bg-[#fbf9f4]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-[#172b3a]/55 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-serif text-lg font-semibold text-[#172b3a]">JurisGuide</span>
          <span>Legal writing, research and learning.</span>
        </div>
      </footer>
    </main>
  );
}

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="mb-6">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#9a8052]">
        {number}
      </p>
      <h2 className="font-serif text-2xl leading-tight tracking-tight md:text-3xl">
        {title}
      </h2>
      <div className="mt-5 h-px w-16 bg-[#b69a65]" />
    </div>
  );
}

function Step({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eae5da] text-xs font-semibold text-[#8d7449]">
        {number}
      </span>
      <div>
        <h4 className="font-semibold">{title}</h4>
        <p className="mt-1 text-sm leading-7 text-[#172b3a]/70">{children}</p>
      </div>
    </li>
  );
}

function Exercise({
  title,
  prompt,
  answer,
}: {
  title: string;
  prompt: string;
  answer: string;
}) {
  return (
    <div className="rounded-xl border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#172b3a]/75">{prompt}</p>
      <details className="mt-4 border-t border-[#172b3a]/10 pt-3">
        <summary className="cursor-pointer text-sm font-semibold text-[#8d7449]">
          Reveal suggested answer
        </summary>
        <p className="mt-3 rounded-lg bg-[#eee8da] p-4 text-sm leading-6 text-[#172b3a]/80">
          {answer}
        </p>
      </details>
    </div>
  );
}
