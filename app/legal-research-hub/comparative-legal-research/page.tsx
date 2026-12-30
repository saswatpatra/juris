
import Link from "next/link";

export const metadata = {
  title: "Comparative Legal Research | JurisGuide",
  description:
    "Learn how to compare legal systems, institutions, legislation, judicial decisions and legal approaches across jurisdictions.",
};

const sections = [
  { id: "meaning", title: "Understanding comparative legal research" },
  { id: "purpose", title: "Purpose and importance" },
  { id: "systems", title: "Understanding legal systems" },
  { id: "approaches", title: "Approaches to comparison" },
  { id: "selection", title: "Selecting jurisdictions" },
  { id: "sources", title: "Finding comparative legal sources" },
  { id: "method", title: "Conducting a comparative study" },
  { id: "challenges", title: "Challenges and limitations" },
  { id: "mistakes", title: "Common mistakes" },
  { id: "exercise", title: "Practical exercise" },
  { id: "knowledge-check", title: "Test your understanding" },
];

export default function ComparativeLegalResearchPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#263746]">
      <header className="border-b border-[#e5dfd3] bg-[#172b3a] text-[#f6f3eb]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-serif text-2xl tracking-wide">
            JurisGuide
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-[#d9d5ca] md:flex">
            <Link href="/" className="transition hover:text-white">Home</Link>
            <Link href="/academic-writing" className="transition hover:text-white">
              Academic Writing
            </Link>
            <Link
              href="/citation-and-referencing"
              className="transition hover:text-white"
            >
              Citation &amp; Referencing
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 pb-20 pt-8">
        <div className="mb-10 text-sm text-[#7b817f]">
          <Link href="/" className="hover:text-[#a0844f]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/legal-research-hub" className="hover:text-[#a0844f]">
            Legal Research Hub
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#9b8050]">Comparative Legal Research</span>
        </div>

        <section className="mb-16 max-w-4xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#a0844f]">
            Topic 06 · Research Methodology
          </p>

          <h1 className="mb-6 font-serif text-4xl leading-tight text-[#172b3a] md:text-6xl">
            Comparative Legal Research
          </h1>

          <p className="max-w-3xl text-lg leading-8 text-[#64717a]">
            Legal systems often approach similar problems in different
            ways. Comparative legal research examines those similarities
            and differences to understand how laws, institutions and
            legal principles operate across jurisdictions.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Comparative Method
            </span>
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Legal Systems
            </span>
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Cross-Jurisdictional Analysis
            </span>
          </div>
        </section>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
          <article className="min-w-0">
            <section className="mb-12 rounded-2xl border border-[#e5dfd3] bg-[#fbf9f4] p-6 md:p-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                Learning outcomes
              </p>

              <h2 className="mb-5 font-serif text-2xl text-[#172b3a]">
                What you will learn
              </h2>

              <ul className="space-y-3 text-sm leading-7 text-[#66737b]">
                <li>Understand the meaning and scope of comparative legal research.</li>
                <li>Identify why researchers compare legal systems and institutions.</li>
                <li>Recognise differences between major legal traditions.</li>
                <li>Understand different approaches to legal comparison.</li>
                <li>Select suitable jurisdictions for a comparative study.</li>
                <li>Identify reliable foreign legal sources.</li>
                <li>Structure a comparative legal analysis.</li>
                <li>Recognise the limitations of cross-jurisdictional research.</li>
              </ul>
            </section>

            <section id="meaning" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                01 · The foundation
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Understanding comparative legal research
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Comparative legal research is the systematic study
                of legal rules, institutions, procedures or principles
                across two or more jurisdictions or legal systems.
              </p>

              <p className="mb-5 leading-8 text-[#52616a]">
                Its purpose is not merely to identify that laws are
                different. A researcher investigates how and why
                those differences exist, what they mean and whether
                meaningful lessons can be drawn from the comparison.
              </p>

              <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                  Example research question
                </p>
                <p className="mt-3 font-serif text-xl leading-8 text-[#172b3a]">
                  How do India and the United Kingdom approach the
                  protection of personal data through their respective
                  legal frameworks?
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  This question requires examining the relevant legal
                  frameworks in both jurisdictions, their objectives,
                  regulatory structures and enforcement mechanisms.
                </p>
              </div>

              <h3 className="mb-3 mt-8 font-semibold text-[#172b3a]">
                What can be compared?
              </h3>

              <ul className="space-y-3 text-sm leading-7 text-[#66737b]">
                <li>Constitutional provisions and principles.</li>
                <li>Legislation and regulatory frameworks.</li>
                <li>Judicial decisions and legal doctrines.</li>
                <li>Court structures and legal procedures.</li>
                <li>Regulatory and administrative institutions.</li>
                <li>Approaches to protecting rights and resolving disputes.</li>
              </ul>
            </section>

            <section id="purpose" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                02 · Why compare?
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Purpose and importance
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Comparing legal systems can reveal alternative ways
                of addressing legal problems. It can also help
                researchers understand the influence of history,
                politics, institutions and social conditions on law.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Understanding different legal approaches
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Comparison helps explain how different jurisdictions
                    regulate similar issues and why their approaches
                    may differ.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Identifying strengths and weaknesses
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    A comparison may help evaluate institutional
                    arrangements, regulatory mechanisms and procedural
                    safeguards within their respective contexts.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Supporting legal reform discussions
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Foreign legal experiences may inform discussions
                    about reform, although adopting a foreign model
                    requires careful consideration of local conditions.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Understanding legal development
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Comparative research can examine how legal ideas,
                    institutions and regulatory approaches develop
                    and influence one another.
                  </p>
                </div>
              </div>
            </section>

            <section id="systems" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                03 · Legal traditions
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Understanding legal systems
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Legal systems develop within particular historical,
                political, cultural and institutional settings.
                Understanding these contexts is essential before
                comparing individual rules.
              </p>

              <div className="space-y-6">
                <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Common law tradition
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#66737b]">
                    Common law systems have historically developed
                    through judicial decisions alongside legislation.
                    The role and binding effect of precedent are
                    important features, although their operation
                    differs across jurisdictions.
                  </p>
                  <p className="mt-3 text-sm text-[#947746]">
                    Examples include India and the United Kingdom.
                  </p>
                </div>

                <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Civil law tradition
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#66737b]">
                    Civil law systems have historically placed
                    substantial emphasis on comprehensive legal codes
                    and legislation. Judicial decisions also play
                    important roles, though their formal position
                    differs from jurisdiction to jurisdiction.
                  </p>
                  <p className="mt-3 text-sm text-[#947746]">
                    Examples include France and Germany.
                  </p>
                </div>

                <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Religious and customary legal traditions
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#66737b]">
                    Some legal systems and areas of law incorporate
                    religious principles, customary norms or community
                    practices. Their formal recognition and relationship
                    with state law vary considerably.
                  </p>
                </div>
              </div>

              <div className="mt-7 rounded-xl bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Avoid oversimplification
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  These categories are broad legal traditions, not
                  complete descriptions of every country. Modern
                  jurisdictions often combine features from multiple
                  traditions. Do not assume that every common law
                  or civil law jurisdiction operates identically.
                </p>
              </div>
            </section>

            <section id="approaches" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                04 · Methods of comparison
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Approaches to comparison
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Researchers can compare legal systems in different
                ways. The approach should reflect the research
                question and the nature of the material being studied.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Functional comparison
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Examines how different legal systems address
                    a similar practical problem, even if they use
                    different legal concepts or institutional structures.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Example: Comparing how two jurisdictions provide
                    remedies for consumer disputes.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Structural comparison
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Examines the organisation and institutional
                    arrangements of different legal systems.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Example: Comparing the structure and jurisdiction
                    of constitutional courts.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Historical comparison
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Investigates how legal rules or institutions
                    developed over time in different jurisdictions.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Example: Studying the historical development
                    of constitutional judicial review.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Doctrinal comparison
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Examines differences and similarities in legal
                    rules, principles, statutory provisions and
                    judicial interpretations.
                  </p>
                  <p className="mt-2 text-sm text-[#947746]">
                    Example: Comparing statutory definitions of
                    data protection obligations.
                  </p>
                </div>
              </div>
            </section>

            <section id="selection" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                05 · Defining the scope
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Selecting jurisdictions
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                A comparative project must explain why particular
                jurisdictions have been selected. Choosing countries
                simply because information is easily available may
                produce a weak comparison.
              </p>

              <h3 className="mb-4 font-semibold text-[#172b3a]">
                Common selection considerations
              </h3>

              <ul className="space-y-3 text-sm leading-7 text-[#66737b]">
                <li>Whether the jurisdictions address a comparable legal problem.</li>
                <li>Whether relevant laws and legal materials are accessible.</li>
                <li>Whether the jurisdictions offer meaningful similarities or differences.</li>
                <li>Whether their institutional and historical contexts can be understood.</li>
                <li>Whether the comparison is feasible within the available time and resources.</li>
                <li>Whether language and translation barriers can be managed.</li>
              </ul>

              <div className="mt-7 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Example of narrowing a topic
                </p>

                <div className="mt-4 space-y-4 text-sm leading-7 text-[#66737b]">
                  <div>
                    <p className="font-semibold text-[#947746]">Broad topic</p>
                    <p>Data protection laws around the world.</p>
                  </div>

                  <div>
                    <p className="font-semibold text-[#947746]">Narrower topic</p>
                    <p>Data protection frameworks in India and the United Kingdom.</p>
                  </div>

                  <div>
                    <p className="font-semibold text-[#947746]">Focused research question</p>
                    <p>
                      How do India and the United Kingdom structure
                      regulatory oversight and individual rights
                      under their respective data protection frameworks?
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section id="sources" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                06 · Research materials
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Finding comparative legal sources
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Comparative research depends on reliable materials
                from each jurisdiction. Researchers should verify
                the legal status, currency and authority of every
                source rather than relying solely on summaries.
              </p>

              <div className="space-y-5">
                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Legislation
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Locate legislation through official government
                    portals and check amendments, commencement
                    provisions and current status.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Judicial decisions
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Use official court databases or reliable legal
                    reporting services. Verify the court, date,
                    citation and subsequent treatment where relevant.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Government and regulatory materials
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Reports, consultation papers, regulatory guidance
                    and official policy documents can explain how
                    a legal framework is administered.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Academic literature
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Books and peer-reviewed journal articles can
                    provide context, theoretical perspectives
                    and critical evaluations of legal systems.
                  </p>
                </div>
              </div>

              <h3 className="mb-4 mt-8 font-semibold text-[#172b3a]">
                Useful official research portals
              </h3>

              <div className="space-y-4">
                <a
                  href="https://www.indiacode.nic.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5 transition hover:border-[#b69a65]"
                >
                  <div>
                    <p className="font-semibold text-[#172b3a]">India Code</p>
                    <p className="mt-1 text-sm text-[#7b858a]">
                      Official Indian central legislation portal
                    </p>
                  </div>
                  <span className="text-[#a0844f]">↗</span>
                </a>

                <a
                  href="https://www.legislation.gov.uk/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5 transition hover:border-[#b69a65]"
                >
                  <div>
                    <p className="font-semibold text-[#172b3a]">
                      UK Legislation
                    </p>
                    <p className="mt-1 text-sm text-[#7b858a]">
                      Official legislation database for the United Kingdom
                    </p>
                  </div>
                  <span className="text-[#a0844f]">↗</span>
                </a>

                <a
                  href="https://www.supremecourt.gov/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5 transition hover:border-[#b69a65]"
                >
                  <div>
                    <p className="font-semibold text-[#172b3a]">
                      Supreme Court of the United States
                    </p>
                    <p className="mt-1 text-sm text-[#7b858a]">
                      Official United States Supreme Court portal
                    </p>
                  </div>
                  <span className="text-[#a0844f]">↗</span>
                </a>
              </div>
            </section>

            <section id="method" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                07 · Building the study
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Conducting a comparative study
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                A clear research process helps prevent superficial
                comparisons and unsupported conclusions.
              </p>

              <div className="space-y-5">
                {[
                  {
                    number: "01",
                    title: "Define the research problem",
                    description:
                      "Identify the legal issue or institutional question that requires comparison.",
                  },
                  {
                    number: "02",
                    title: "Formulate the research question",
                    description:
                      "Write a focused question that identifies the issue and the jurisdictions to be examined.",
                  },
                  {
                    number: "03",
                    title: "Justify the jurisdiction selection",
                    description:
                      "Explain why the selected legal systems provide a meaningful and manageable comparison.",
                  },
                  {
                    number: "04",
                    title: "Collect reliable legal materials",
                    description:
                      "Locate relevant legislation, judgments, regulations, official documents and academic literature.",
                  },
                  {
                    number: "05",
                    title: "Establish common comparison criteria",
                    description:
                      "Decide which features will be examined in each jurisdiction so the comparison remains consistent.",
                  },
                  {
                    number: "06",
                    title: "Analyse similarities and differences",
                    description:
                      "Examine the legal rules, institutional arrangements and contextual factors relevant to the question.",
                  },
                  {
                    number: "07",
                    title: "Draw reasoned conclusions",
                    description:
                      "Explain what the comparison reveals and acknowledge the limits of any recommendations.",
                  },
                ].map((step) => (
                  <div key={step.number} className="flex gap-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#172b3a] text-xs font-semibold text-[#d7c49c]">
                      {step.number}
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#172b3a]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[#66737b]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-xl bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Use consistent comparison criteria
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  If one jurisdiction is analysed through its statutory
                  framework and the other only through a general
                  textbook summary, the comparison will be uneven.
                  Apply comparable criteria and use sufficiently
                  authoritative materials for each jurisdiction.
                </p>
              </div>
            </section>

            <section id="challenges" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                08 · Critical evaluation
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Challenges and limitations
              </h2>

              <div className="space-y-5">
                {[
                  {
                    title: "Different legal terminology",
                    description:
                      "Similar terms may have different meanings across jurisdictions, while different terms may address comparable functions.",
                  },
                  {
                    title: "Different historical and social contexts",
                    description:
                      "Legal rules develop within particular political, cultural and institutional environments.",
                  },
                  {
                    title: "Access to foreign legal materials",
                    description:
                      "Some legislation, judgments and academic sources may be difficult to locate or access.",
                  },
                  {
                    title: "Language and translation",
                    description:
                      "Translations may not fully capture the meaning or technical significance of legal terminology.",
                  },
                  {
                    title: "Differences in legal institutions",
                    description:
                      "Institutions that appear similar may have different powers, procedures or constitutional positions.",
                  },
                  {
                    title: "Risk of superficial comparison",
                    description:
                      "Listing differences without explaining their causes or significance does not produce meaningful comparative analysis.",
                  },
                ].map((item) => (
                  <div key={item.title}>
                    <h3 className="font-semibold text-[#172b3a]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#66737b]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="mistakes" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                09 · What to avoid
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Common mistakes
              </h2>

              <div className="space-y-5">
                {[
                  {
                    title: "Comparing jurisdictions without justification",
                    description:
                      "The choice of jurisdictions should be connected to the research question and explained.",
                  },
                  {
                    title: "Ignoring social and historical context",
                    description:
                      "A legal rule cannot always be understood separately from the conditions in which it operates.",
                  },
                  {
                    title: "Assuming similar terms mean identical things",
                    description:
                      "Legal concepts must be examined within their own jurisdictional context.",
                  },
                  {
                    title: "Relying only on secondary sources",
                    description:
                      "Academic commentary is valuable, but important legal claims should be checked against primary materials.",
                  },
                  {
                    title: "Assuming foreign law is automatically better",
                    description:
                      "A foreign model may not be suitable for another jurisdiction because institutions and circumstances differ.",
                  },
                  {
                    title: "Describing rather than analysing",
                    description:
                      "A meaningful comparison explains why differences matter and what they reveal.",
                  },
                  {
                    title: "Making unsupported reform recommendations",
                    description:
                      "Recommendations should be supported by evidence and a realistic understanding of the receiving jurisdiction.",
                  },
                ].map((mistake) => (
                  <div key={mistake.title}>
                    <h3 className="font-semibold text-[#172b3a]">
                      {mistake.title}
                    </h3>
                    <p className="mt-2 leading-7 text-[#66737b]">
                      {mistake.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="exercise" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                10 · Put it into practice
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Practical exercise
              </h2>

              <div className="rounded-xl bg-[#172b3a] p-6 text-[#f6f3eb]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#c5ad7f]">
                  Research problem
                </p>
                <p className="mt-3 font-serif text-2xl leading-9">
                  Comparing the approaches adopted by India and the
                  United Kingdom towards personal data protection.
                </p>
              </div>

              <div className="mt-7 space-y-6">
                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 1: Formulate a research question
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Develop a focused question concerning the legal
                    frameworks or regulatory institutions in both
                    jurisdictions.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 2: Justify the comparison
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Explain why India and the United Kingdom provide
                    a meaningful comparison for your chosen issue.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 3: Identify your sources
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    List the legislation, official regulatory materials,
                    relevant judgments and academic literature you
                    would need to examine.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 4: Establish comparison criteria
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Select common criteria, such as individual rights,
                    regulatory oversight, enforcement and remedies.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 5: Evaluate the limitations
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Identify contextual, institutional or legal
                    differences that could affect your comparison.
                  </p>
                </div>
              </div>

              <details className="mt-7 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                <summary className="cursor-pointer font-semibold text-[#172b3a]">
                  Reveal one possible research framework
                </summary>

                <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                  <p className="font-semibold text-[#947746]">
                    Possible research question
                  </p>
                  <p className="mt-2">
                    How do India and the United Kingdom regulate
                    personal data protection, particularly in relation
                    to individual rights and regulatory oversight?
                  </p>

                  <p className="mt-5 font-semibold text-[#947746]">
                    Possible comparison criteria
                  </p>
                  <p className="mt-2">
                    Legal basis, individual rights, regulatory
                    institutions, enforcement powers and available
                    remedies.
                  </p>

                  <p className="mt-5 font-semibold text-[#947746]">
                    Possible primary sources
                  </p>
                  <p className="mt-2">
                    Relevant Indian legislation and official regulatory
                    materials, alongside the United Kingdom&apos;s
                    applicable legislation and official regulatory
                    materials.
                  </p>

                  <p className="mt-5 font-semibold text-[#947746]">
                    Important limitation
                  </p>
                  <p className="mt-2">
                    The jurisdictions have different constitutional,
                    institutional and regulatory contexts. Their
                    provisions should be compared carefully rather
                    than treated as directly interchangeable.
                  </p>

                  <p className="mt-5">
                    This is an illustrative research framework.
                    A completed study would need current legal
                    verification and a properly defined scope.
                  </p>
                </div>
              </details>
            </section>

            <section id="knowledge-check" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                11 · Check your understanding
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Test your understanding
              </h2>

              <p className="mb-7 leading-7 text-[#66737b]">
                Attempt each question before revealing the explanation.
              </p>

              <div className="space-y-5">
                {[
                  {
                    question:
                      "1. What is the central purpose of comparative legal research?",
                    answer:
                      "To systematically examine similarities and differences between legal systems, rules or institutions.",
                    explanation:
                      "A meaningful comparison goes beyond identifying differences and considers their context and significance.",
                  },
                  {
                    question:
                      "2. Which approach compares how different legal systems address a similar practical problem?",
                    answer: "Functional comparison.",
                    explanation:
                      "It focuses on the function or practical problem being addressed, even where legal structures differ.",
                  },
                  {
                    question:
                      "3. Why should researchers justify their selection of jurisdictions?",
                    answer:
                      "To establish why the selected jurisdictions provide a meaningful and manageable comparison.",
                    explanation:
                      "Jurisdiction selection should be connected to the research question and supported by a clear rationale.",
                  },
                  {
                    question:
                      "4. Why is legal and social context important in comparative research?",
                    answer:
                      "Because legal rules operate within different historical, political, social and institutional environments.",
                    explanation:
                      "Ignoring context can lead to misleading comparisons and unsuitable conclusions.",
                  },
                  {
                    question:
                      "5. Does a foreign legal model automatically provide a suitable solution for another country?",
                    answer: "No.",
                    explanation:
                      "Any proposal to adopt a foreign approach must account for local legal structures, institutions and circumstances.",
                  },
                ].map((item) => (
                  <details
                    key={item.question}
                    className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5"
                  >
                    <summary className="cursor-pointer font-semibold leading-7 text-[#172b3a]">
                      {item.question}
                    </summary>
                    <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                      <p className="font-semibold text-[#947746]">
                        {item.answer}
                      </p>
                      <p className="mt-2">{item.explanation}</p>
                    </div>
                  </details>
                ))}
              </div>
            </section>

            <section className="mt-14 border-y border-[#e5dfd3] py-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                Topic completed
              </p>

              <h2 className="font-serif text-2xl text-[#172b3a]">
                From comparison to research sources
              </h2>

              <p className="mt-3 leading-7 text-[#66737b]">
                You have explored how legal systems can be compared
                through structured and contextual analysis. The next
                topic focuses on finding, evaluating and selecting
                reliable sources for legal research.
              </p>

              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/legal-research-hub/empirical-and-socio-legal-research"
                  className="inline-flex items-center rounded-full border border-[#cfc5b3] px-5 py-3 text-sm text-[#53616a] transition hover:border-[#a0844f] hover:text-[#947746]"
                >
                  ← Previous topic
                </Link>

                <Link
                  href="/legal-research-hub/finding-and-evaluating-research-sources"
                  className="inline-flex items-center rounded-full bg-[#172b3a] px-5 py-3 text-sm text-white transition hover:bg-[#263e50]"
                >
                  Next topic →
                </Link>
              </div>
            </section>

            <p className="mt-8 text-xs leading-6 text-[#92938c]">
              Editorial note: This is an introductory educational resource.
              Legal frameworks change and must be checked against current
              official materials in each jurisdiction. Examples are
              illustrative and do not replace jurisdiction-specific
              legal research. Academic and editorial review is required
              before publication.
            </p>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-8 rounded-2xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#a0844f]">
                On this page
              </p>

              <nav className="space-y-4 text-sm text-[#66737b]">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block transition hover:text-[#a0844f]"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
