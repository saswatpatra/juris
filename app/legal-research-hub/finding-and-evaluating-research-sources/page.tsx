
import Link from "next/link";

export const metadata = {
  title: "Finding and Evaluating Research Sources | JurisGuide",
  description:
    "Learn how to locate, verify, evaluate and select reliable primary and secondary sources for legal research.",
};

const sections = [
  { id: "meaning", title: "Understanding research sources" },
  { id: "primary", title: "Primary legal sources" },
  { id: "secondary", title: "Secondary legal sources" },
  { id: "finding", title: "Finding legal sources" },
  { id: "databases", title: "Legal databases and research platforms" },
  { id: "evaluation", title: "Evaluating source reliability" },
  { id: "verification", title: "Verifying legal authorities" },
  { id: "organisation", title: "Organising research materials" },
  { id: "mistakes", title: "Common research mistakes" },
  { id: "exercise", title: "Practical exercise" },
  { id: "knowledge-check", title: "Test your understanding" },
];

export default function FindingEvaluatingResearchSourcesPage() {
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
          <span className="text-[#9b8050]">
            Finding and Evaluating Research Sources
          </span>
        </div>

        <section className="mb-16 max-w-4xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#a0844f]">
            Topic 07 · Research Methodology
          </p>

          <h1 className="mb-6 font-serif text-4xl leading-tight text-[#172b3a] md:text-6xl">
            Finding and Evaluating Research Sources
          </h1>

          <p className="max-w-3xl text-lg leading-8 text-[#64717a]">
            Good legal research depends on finding the right material
            and knowing whether it can be trusted. Learn how to locate
            legal authorities, assess academic sources and verify
            information before using it in your research.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Legal Sources
            </span>
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Research Databases
            </span>
            <span className="rounded-full border border-[#d8cbb1] px-4 py-2 text-sm text-[#806a43]">
              Source Verification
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
                <li>Understand different categories of legal research sources.</li>
                <li>Distinguish primary and secondary legal materials.</li>
                <li>Find legislation, judgments and academic literature.</li>
                <li>Use legal databases and official research portals.</li>
                <li>Evaluate authority, relevance, accuracy and currency.</li>
                <li>Verify case law and legislative materials.</li>
                <li>Organise sources for effective research and writing.</li>
                <li>Recognise unreliable or unsuitable research materials.</li>
              </ul>
            </section>

            <section id="meaning" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                01 · The foundation
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Understanding research sources
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Research sources are the materials used to collect
                information, establish facts, understand legal rules
                and develop arguments. In legal research, sources
                may include legislation, judicial decisions, books,
                journal articles, official reports and institutional
                publications.
              </p>

              <p className="mb-5 leading-8 text-[#52616a]">
                Not every source serves the same purpose. A statute
                may establish a legal provision, a judgment may explain
                its interpretation, and an academic article may
                critically examine how the law operates.
              </p>

              <div className="rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                  The central principle
                </p>
                <p className="mt-3 font-serif text-xl leading-8 text-[#172b3a]">
                  Finding information is only the first step.
                  A researcher must establish whether the source
                  is authoritative, relevant and reliable for
                  the particular research question.
                </p>
              </div>

              <h3 className="mb-3 mt-8 font-semibold text-[#172b3a]">
                Questions to ask about any source
              </h3>

              <ul className="space-y-3 text-sm leading-7 text-[#66737b]">
                <li>Who created or published the material?</li>
                <li>What is the purpose of the source?</li>
                <li>Is it relevant to the research question?</li>
                <li>Is the information accurate and supported?</li>
                <li>Is it current enough for the issue being studied?</li>
                <li>Does it have legal authority, or is it commentary?</li>
              </ul>
            </section>

            <section id="primary" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                02 · Legal authority
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Primary legal sources
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Primary legal sources are materials that directly
                establish, record or express legal rules, decisions
                and official legal acts. Their authority depends
                on the jurisdiction, institution and type of material.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Legislation
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Acts, statutes, codes and other legislative
                    instruments enacted by a competent law-making
                    authority.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Judicial decisions
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Judgments and orders issued by courts and tribunals.
                    Their legal effect depends on the court, jurisdiction,
                    issue decided and applicable rules of precedent.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Constitutional materials
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Constitutional provisions, amendments and
                    authoritative interpretations relevant to
                    the research issue.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Regulations and official instruments
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Rules, regulations, notifications, orders and
                    other instruments issued under legal authority.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Official records and materials
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Depending on the research question, relevant
                    official records, parliamentary materials and
                    regulatory documents may also be important.
                  </p>
                </div>
              </div>

              <div className="mt-7 rounded-xl bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Important distinction
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  A primary source is not automatically binding
                  in every context. For example, a judgment from
                  another jurisdiction may be persuasive rather
                  than binding. Always assess the source&apos;s
                  legal status in the relevant jurisdiction.
                </p>
              </div>
            </section>

            <section id="secondary" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                03 · Interpretation and commentary
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Secondary legal sources
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Secondary sources explain, analyse, interpret or
                comment on legal rules and institutions. They help
                researchers understand complex issues, locate
                authorities and identify academic debates.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Textbooks and legal treatises
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Provide structured explanations of legal subjects,
                    principles and doctrines.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Academic journal articles
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Present research, scholarly arguments, critical
                    analysis and discussion of developments in law.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Commentaries and case notes
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Examine legislation, judgments and legal
                    developments, often highlighting their
                    significance and implications.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Research reports and working papers
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    May provide empirical findings, policy analysis
                    or preliminary academic research. Their methods
                    and publication status should be checked.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Encyclopaedias and legal dictionaries
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Useful for understanding terminology and obtaining
                    an initial overview of legal topics.
                  </p>
                </div>
              </div>

              <div className="mt-7 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                <p className="font-semibold text-[#172b3a]">
                  How secondary sources help
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  A good academic commentary may help identify
                  important judgments or debates. However, where
                  you need to establish the actual wording of a
                  statutory provision or judicial holding, consult
                  the relevant primary source.
                </p>
              </div>
            </section>

            <section id="finding" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                04 · Searching effectively
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Finding legal sources
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Effective legal research requires more than typing
                a broad topic into a search engine. A planned search
                helps identify relevant material without becoming
                overwhelmed by unrelated results.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Step 1: Identify the main legal concepts
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Extract the important words from the research
                    question. Identify the legal issue, jurisdiction,
                    relevant institution and time period.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Step 2: Develop alternative search terms
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Use synonyms, related legal expressions, statutory
                    terminology and alternative spellings.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Step 3: Search for primary authorities
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Look for relevant legislation, judgments,
                    regulations and official materials.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Step 4: Explore secondary literature
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Use textbooks and academic articles to understand
                    the subject, identify debates and discover
                    additional legal authorities.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Step 5: Refine and record your searches
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Narrow results using jurisdiction, date, document
                    type and relevant subject terms. Record useful
                    searches so that you can reproduce them later.
                  </p>
                </div>
              </div>

              <div className="mt-8 rounded-xl bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Example search strategy
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  Research topic: Access to legal aid in India.
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-7 text-[#66737b]">
                  <li>Search for the Legal Services Authorities Act, 1987.</li>
                  <li>Identify relevant constitutional provisions and judgments.</li>
                  <li>Search academic literature on access to justice.</li>
                  <li>Look for official reports and institutional publications.</li>
                  <li>Use related phrases such as legal assistance and legal services.</li>
                </ul>
              </div>
            </section>

            <section id="databases" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                05 · Research platforms
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Legal databases and research platforms
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                Different platforms provide access to different types
                of material. Official government and court portals
                are particularly important when verifying current
                legal texts and judicial decisions.
              </p>

              <h3 className="mb-4 font-semibold text-[#172b3a]">
                Indian legal research resources
              </h3>

              <div className="space-y-4">
                {[
                  {
                    name: "India Code",
                    description:
                      "Official portal for central legislation and statutory materials.",
                    url: "https://www.indiacode.nic.in/",
                  },
                  {
                    name: "Supreme Court of India",
                    description:
                      "Official court portal providing access to judgments and court information.",
                    url: "https://www.sci.gov.in/",
                  },
                  {
                    name: "e-Gazette of India",
                    description:
                      "Official publication portal for Gazette notifications and related materials.",
                    url: "https://egazette.gov.in/",
                  },
                  {
                    name: "Indian Kanoon",
                    description:
                      "Searchable legal research platform containing Indian legal materials. Verify important authorities against official sources where available.",
                    url: "https://indiankanoon.org/",
                  },
                ].map((resource) => (
                  <a
                    key={resource.name}
                    href={resource.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5 transition hover:border-[#b69a65]"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-semibold text-[#172b3a]">
                        {resource.name}
                      </p>
                      <span className="text-[#a0844f]">↗</span>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-[#7b858a]">
                      {resource.description}
                    </p>
                  </a>
                ))}
              </div>

              <h3 className="mb-4 mt-9 font-semibold text-[#172b3a]">
                International academic and research platforms
              </h3>

              <div className="space-y-4">
                {[
                  {
                    name: "Google Scholar",
                    description:
                      "Searches scholarly literature, including articles, theses and books.",
                    url: "https://scholar.google.com/",
                  },
                  {
                    name: "JSTOR",
                    description:
                      "Provides access to academic journals, books and research materials, with access depending on availability and subscription.",
                    url: "https://www.jstor.org/",
                  },
                  {
                    name: "DOAJ",
                    description:
                      "Directory of Open Access Journals, useful for locating open-access scholarly publications.",
                    url: "https://doaj.org/",
                  },
                  {
                    name: "WorldLII",
                    description:
                      "Provides access to legal information from multiple jurisdictions.",
                    url: "https://www.worldlii.org/",
                  },
                ].map((resource) => (
                  <a
                    key={resource.name}
                    href={resource.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5 transition hover:border-[#b69a65]"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-semibold text-[#172b3a]">
                        {resource.name}
                      </p>
                      <span className="text-[#a0844f]">↗</span>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-[#7b858a]">
                      {resource.description}
                    </p>
                  </a>
                ))}
              </div>

              <div className="mt-7 rounded-xl bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Database access is not the same as source authority
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  A document appearing in a database does not
                  automatically make it authoritative, current
                  or suitable for your research. Check the original
                  publisher, legal status and relevant context.
                </p>
              </div>
            </section>

            <section id="evaluation" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                06 · Assessing quality
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Evaluating source reliability
              </h2>

              <p className="mb-6 leading-8 text-[#52616a]">
                A source should be assessed in relation to the purpose
                for which it is being used. A useful academic article
                may not establish the current wording of legislation,
                while an official statute may not answer a question
                about how people experience the law.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Authority
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Who created the source? Is the author qualified?
                    Is it an official legal document, a scholarly
                    publication or an informal opinion?
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Accuracy
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Are claims supported by evidence? Are citations
                    traceable? Does the source accurately represent
                    the legal material it discusses?
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Currency
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Is the material sufficiently current? Has the
                    legislation been amended? Has a judgment been
                    overruled, distinguished or affected by later law?
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Relevance
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Does the material actually address the research
                    question, jurisdiction and period being studied?
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Purpose and bias
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Why was the material produced? Does it have a
                    commercial, political or institutional purpose
                    that may influence its presentation?
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#172b3a]">
                    Methodology
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    For empirical or academic research, examine
                    the research design, sample, evidence,
                    analytical approach and acknowledged limitations.
                  </p>
                </div>
              </div>

              <div className="mt-8 rounded-xl border border-[#d8cbb1] bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  A practical evaluation checklist
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-[#66737b]">
                  <li>Identify the author or issuing institution.</li>
                  <li>Establish the publication date and version.</li>
                  <li>Check the jurisdiction and legal relevance.</li>
                  <li>Review the supporting references.</li>
                  <li>Check whether more recent material exists.</li>
                  <li>Consider the purpose and possible bias.</li>
                  <li>Record why the source is suitable for your argument.</li>
                </ul>
              </div>
            </section>

            <section id="verification" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                07 · Checking legal accuracy
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Verifying legal authorities
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Legal materials must be checked carefully because
                a small error in a case citation, statutory section
                or judgment can undermine an argument.
              </p>

              <h3 className="mb-4 font-semibold text-[#172b3a]">
                Verifying legislation
              </h3>

              <ul className="space-y-3 text-sm leading-7 text-[#66737b]">
                <li>Confirm the exact title and year of the legislation.</li>
                <li>Check the relevant section, article or schedule.</li>
                <li>Verify amendments and commencement dates.</li>
                <li>Check whether the provision is currently in force.</li>
                <li>Identify applicable rules, regulations or notifications.</li>
              </ul>

              <h3 className="mb-4 mt-8 font-semibold text-[#172b3a]">
                Verifying judicial decisions
              </h3>

              <ul className="space-y-3 text-sm leading-7 text-[#66737b]">
                <li>Confirm the case name and citation.</li>
                <li>Identify the court and date of decision.</li>
                <li>Read the relevant part of the actual judgment.</li>
                <li>Distinguish the ratio decidendi from obiter dicta where relevant.</li>
                <li>Check whether later decisions have affected its authority.</li>
                <li>Verify any pinpoint references before using them.</li>
              </ul>

              <div className="mt-8 rounded-xl bg-[#f0ece2] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Do not rely on search snippets
                </p>
                <p className="mt-3 text-sm leading-7 text-[#66737b]">
                  Search results can provide useful starting points,
                  but snippets may omit qualifications or surrounding
                  context. Open and inspect the underlying document
                  before relying on an important legal statement.
                </p>
              </div>
            </section>

            <section id="organisation" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                08 · Managing research
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Organising research materials
              </h2>

              <p className="mb-5 leading-8 text-[#52616a]">
                Research becomes difficult to manage when useful
                sources, notes and citations are scattered across
                unrelated files. A consistent organisation system
                helps prevent duplication and citation errors.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Maintain a source register
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Record the source title, author or issuing
                    institution, date, citation, URL and the reason
                    it is relevant to your research.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Separate primary and secondary materials
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Organise legislation and judgments separately
                    from textbooks, journal articles and commentary.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Take structured research notes
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Record the relevant argument, page or paragraph,
                    important quotations and your own observations.
                    Clearly distinguish direct quotations from
                    paraphrased notes.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Use reference management tools
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66737b]">
                    Tools such as Zotero can help organise sources,
                    store bibliographic information and support
                    citation workflows. Always verify generated
                    references against the required citation style.
                  </p>
                  <a
                    href="https://www.zotero.org/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-sm font-semibold text-[#947746] underline underline-offset-4"
                  >
                    Explore Zotero ↗
                  </a>
                </div>
              </div>

              <div className="mt-8 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-6">
                <p className="font-semibold text-[#172b3a]">
                  Suggested source register fields
                </p>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[400px] text-left text-sm">
                    <tbody className="divide-y divide-[#e5dfd3] text-[#66737b]">
                      {[
                        ["Source title", "Name of the document or publication"],
                        ["Author / institution", "Who created or issued it"],
                        ["Source type", "Case, statute, article, report, etc."],
                        ["Date", "Publication or decision date"],
                        ["Citation / URL", "How to locate the source"],
                        ["Relevant issue", "Why it matters to the research"],
                        ["Verification status", "Checked, needs review, or outdated"],
                      ].map(([field, description]) => (
                        <tr key={field}>
                          <td className="py-3 pr-4 font-semibold text-[#172b3a]">
                            {field}
                          </td>
                          <td className="py-3">{description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <section id="mistakes" className="mb-12 scroll-mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a0844f]">
                09 · What to avoid
              </p>

              <h2 className="mb-5 font-serif text-3xl text-[#172b3a]">
                Common research mistakes
              </h2>

              <div className="space-y-5">
                {[
                  {
                    title: "Using the first search result without checking it",
                    description:
                      "Search ranking does not establish legal authority or academic reliability.",
                  },
                  {
                    title: "Relying entirely on secondary commentary",
                    description:
                      "Important legal propositions should be verified against the relevant primary material.",
                  },
                  {
                    title: "Ignoring amendments and later decisions",
                    description:
                      "A source that was accurate when published may no longer reflect the current legal position.",
                  },
                  {
                    title: "Confusing official and unofficial materials",
                    description:
                      "A database copy, commentary or unofficial reproduction should not be treated as identical to an authoritative original.",
                  },
                  {
                    title: "Collecting sources without a research purpose",
                    description:
                      "Every source should contribute to the research question, argument or necessary context.",
                  },
                  {
                    title: "Failing to record citation details",
                    description:
                      "Missing publication information or page references creates unnecessary problems during writing.",
                  },
                  {
                    title: "Using unverified quotations",
                    description:
                      "Always check the original document and exact wording before quoting.",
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
                  Investigating the legal framework and practical
                  challenges associated with access to legal aid
                  in India.
                </p>
              </div>

              <div className="mt-7 space-y-6">
                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 1: Identify primary sources
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Identify relevant legislation, constitutional
                    provisions and judicial decisions that may
                    help establish the legal framework.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 2: Identify secondary sources
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Find academic articles, textbooks and research
                    reports discussing access to justice and legal aid.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 3: Evaluate reliability
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Select one source and assess its authority,
                    accuracy, currency, relevance and purpose.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 4: Verify a legal authority
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Locate a relevant statutory provision through
                    an official source and verify its current status.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#172b3a]">
                    Exercise 5: Prepare a source register
                  </h3>
                  <p className="mt-2 leading-7 text-[#66737b]">
                    Record at least five potentially useful sources,
                    their type, publication details and relevance
                    to the research question.
                  </p>
                </div>
              </div>

              <details className="mt-7 rounded-xl border border-[#e5dfd3] bg-[#fbf9f4] p-5">
                <summary className="cursor-pointer font-semibold text-[#172b3a]">
                  Reveal one possible source strategy
                </summary>

                <div className="mt-4 border-t border-[#e5dfd3] pt-4 text-sm leading-7 text-[#66737b]">
                  <p className="font-semibold text-[#947746]">
                    Primary material
                  </p>
                  <p className="mt-2">
                    Begin with the Legal Services Authorities Act,
                    1987, relevant constitutional provisions and
                    applicable judicial decisions.
                  </p>

                  <p className="mt-5 font-semibold text-[#947746]">
                    Secondary material
                  </p>
                  <p className="mt-2">
                    Search academic literature on legal aid,
                    access to justice, institutional barriers
                    and legal service delivery.
                  </p>

                  <p className="mt-5 font-semibold text-[#947746]">
                    Official and institutional material
                  </p>
                  <p className="mt-2">
                    Examine relevant publications and information
                    from legal services institutions and government
                    bodies.
                  </p>

                  <p className="mt-5 font-semibold text-[#947746]">
                    Verification
                  </p>
                  <p className="mt-2">
                    Check legislation through official legislative
                    sources and verify judicial decisions against
                    authoritative court materials where available.
                  </p>

                  <p className="mt-5">
                    This is a starting strategy, not a completed
                    bibliography. Each selected source must be
                    checked for relevance and accuracy.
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
                      "1. Which of the following is generally a primary legal source?",
                    answer: "A statute enacted by the competent legislature.",
                    explanation:
                      "Legislation is a primary legal material. A textbook explaining the statute is a secondary source.",
                  },
                  {
                    question:
                      "2. What is the main purpose of a secondary legal source?",
                    answer:
                      "To explain, analyse, interpret or comment on legal materials and issues.",
                    explanation:
                      "Secondary sources help develop understanding and identify legal debates, but they do not replace primary authorities.",
                  },
                  {
                    question:
                      "3. Why should a researcher check whether legislation has been amended?",
                    answer:
                      "To ensure that the legal provision being relied upon is current and correctly understood.",
                    explanation:
                      "An outdated version may no longer reflect the law currently in force.",
                  },
                  {
                    question:
                      "4. Does appearing in a legal database automatically make a document authoritative?",
                    answer: "No.",
                    explanation:
                      "Researchers must still examine the source, publisher, legal status and reliability of the material.",
                  },
                  {
                    question:
                      "5. Which factor is especially important when evaluating empirical research?",
                    answer:
                      "The research methodology, including the sample, data collection and analysis.",
                    explanation:
                      "The quality of empirical findings depends substantially on how the evidence was collected and interpreted.",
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
                From research sources to methodology
              </h2>

              <p className="mt-3 leading-7 text-[#66737b]">
                You have explored how to locate and evaluate legal
                materials. The next topic focuses on research
                methodology and how to design a structured,
                coherent research process.
              </p>

              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/legal-research-hub/comparative-legal-research"
                  className="inline-flex items-center rounded-full border border-[#cfc5b3] px-5 py-3 text-sm text-[#53616a] transition hover:border-[#a0844f] hover:text-[#947746]"
                >
                  ← Previous topic
                </Link>

                <Link
                  href="/legal-research-hub/legal-research-methodology"
                  className="inline-flex items-center rounded-full bg-[#172b3a] px-5 py-3 text-sm text-white transition hover:bg-[#263e50]"
                >
                  Next topic →
                </Link>
              </div>
            </section>

            <p className="mt-8 text-xs leading-6 text-[#92938c]">
              Editorial note: This is an introductory educational resource.
              Legal materials must be verified against authoritative and
              current sources in the relevant jurisdiction. Database
              availability and access conditions may change. Academic
              and editorial review is required before publication.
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
