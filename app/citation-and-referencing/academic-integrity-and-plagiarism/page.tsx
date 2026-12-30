
import Link from "next/link";

export const metadata = {
  title: "Academic Integrity and Plagiarism | JurisGuide",
  description:
    "Understand academic integrity, plagiarism, proper attribution, paraphrasing and responsible use of sources in legal research and writing.",
};

const sections = [
  { id: "integrity", title: "1. Understanding academic integrity" },
  { id: "principles", title: "2. Core principles" },
  { id: "plagiarism", title: "3. Understanding plagiarism" },
  { id: "types", title: "4. Types of plagiarism" },
  { id: "attribution", title: "5. Attribution and acknowledgement" },
  { id: "paraphrasing", title: "6. Paraphrasing and summarising" },
  { id: "self-plagiarism", title: "7. Self-plagiarism" },
  { id: "collaboration", title: "8. Collaboration and authorship" },
  { id: "technology", title: "9. Technology and AI tools" },
  { id: "prevention", title: "10. Preventing plagiarism" },
  { id: "mistakes", title: "11. Common mistakes" },
  { id: "exercise", title: "12. Practical exercise" },
  { id: "knowledge-check", title: "13. Test your understanding" },
];

const questions = [
  {
    question: "1. What is academic integrity?",
    options: [
      "Using as many sources as possible",
      "Maintaining honesty, fairness and responsibility in academic work",
      "Avoiding all forms of collaboration",
      "Writing without referring to other authors",
    ],
    answer:
      "Academic integrity means conducting and presenting academic work honestly and responsibly. It includes proper attribution, accurate representation of evidence and respect for the work of others.",
  },
  {
    question: "2. Which of the following can constitute plagiarism?",
    options: [
      "Copying another author's words without acknowledgement",
      "Using a properly attributed quotation",
      "Citing a source accurately",
      "Explaining an original argument in your own words",
    ],
    answer:
      "Copying another author's words without appropriate acknowledgement can constitute plagiarism. Proper attribution is essential, although citation alone does not make every form of copying acceptable.",
  },
  {
    question: "3. Does changing a few words from an original paragraph make it your own work?",
    options: [
      "Yes, always",
      "Yes, if the paragraph is shorter",
      "No, merely replacing a few words does not create genuine paraphrasing",
      "Yes, if the source is a book",
    ],
    answer:
      "Changing a few words while retaining another author's sentence structure and ideas is not genuine paraphrasing. You must understand the original material, express the idea independently and acknowledge the source.",
  },
  {
    question: "4. Can using an AI tool raise academic integrity concerns?",
    options: [
      "No, AI-generated content is always original",
      "Yes, depending on the institution's rules, disclosure requirements and how the tool is used",
      "No, because AI tools are software",
      "Only when the tool generates citations",
    ],
    answer:
      "AI use can raise academic integrity concerns depending on the applicable rules and the nature of the use. Users should check institutional policies, disclose assistance where required and independently verify all generated material.",
  },
];

export default function AcademicIntegrityPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10 bg-[#f6f3eb]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="font-serif text-2xl font-semibold tracking-tight">
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-[#172b3a]/70 md:flex">
            <Link href="/" className="transition hover:text-[#b69a65]">
              Home
            </Link>
            <Link
              href="/academic-writing"
              className="transition hover:text-[#b69a65]"
            >
              Academic Writing
            </Link>
            <Link
              href="/citation-and-referencing"
              className="text-[#172b3a] transition hover:text-[#b69a65]"
            >
              Citation &amp; Referencing
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
        <div className="mb-10 flex flex-wrap items-center gap-2 text-sm text-[#172b3a]/50">
          <Link href="/" className="hover:text-[#b69a65]">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/citation-and-referencing"
            className="hover:text-[#b69a65]"
          >
            Citation &amp; Referencing
          </Link>
          <span>/</span>
          <span className="text-[#172b3a]/80">
            Academic Integrity and Plagiarism
          </span>
        </div>

        <section className="mb-16 border-b border-[#172b3a]/10 pb-14">
          <div className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a28754]">
            <span>Topic 08</span>
            <span className="h-px w-8 bg-[#b69a65]" />
            <span>Responsible Scholarship</span>
          </div>

          <h1 className="max-w-4xl font-serif text-5xl leading-[1.12] tracking-tight md:text-7xl">
            Academic Integrity
            <br />
            <span className="text-[#a28754]">&amp; Plagiarism</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#172b3a]/70">
            Understand the responsibilities behind academic work, recognise
            different forms of plagiarism and learn how to use sources,
            research assistance and technology ethically.
          </p>

          <div className="mt-9 flex flex-wrap gap-3 text-xs font-medium uppercase tracking-[0.12em] text-[#172b3a]/60">
            <span className="border border-[#172b3a]/15 px-4 py-2">
              Academic Ethics
            </span>
            <span className="border border-[#172b3a]/15 px-4 py-2">
              Originality
            </span>
            <span className="border border-[#172b3a]/15 px-4 py-2">
              Responsible Research
            </span>
          </div>
        </section>

        <div className="grid gap-14 lg:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="h-fit lg:sticky lg:top-8">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#a28754]">
              In this topic
            </p>

            <nav className="space-y-3 border-l border-[#172b3a]/15 pl-4">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block text-sm leading-6 text-[#172b3a]/65 transition hover:text-[#a28754]"
                >
                  {section.title}
                </a>
              ))}
            </nav>

            <div className="mt-10 border-t border-[#172b3a]/10 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                Related topics
              </p>
              <Link
                href="/citation-and-referencing/bibliographies-and-reference-lists"
                className="mt-4 block text-sm text-[#172b3a]/70 hover:text-[#a28754]"
              >
                Bibliographies and Reference Lists →
              </Link>
              <Link
                href="/citation-and-referencing/practical-citation-exercises"
                className="mt-3 block text-sm text-[#172b3a]/70 hover:text-[#a28754]"
              >
                Practical Citation Exercises →
              </Link>
            </div>
          </aside>

          <article className="min-w-0">
            <div className="mb-12 border-l-2 border-[#b69a65] bg-[#eee9dd] px-6 py-5">
              <p className="text-sm leading-7 text-[#172b3a]/75">
                <strong className="font-semibold text-[#172b3a]">
                  Before you begin:
                </strong>{" "}
                Academic integrity policies differ between universities,
                journals and research institutions. This topic introduces
                general principles. Always consult the rules that apply to
                your particular assignment or publication.
              </p>
            </div>

            <section id="integrity" className="scroll-mt-8">
              <SectionHeading
                number="01"
                title="Understanding academic integrity"
              />

              <p>
                Academic integrity refers to the ethical principles and
                standards that guide how academic work is researched,
                prepared, presented and evaluated.
              </p>

              <p>
                It requires students and researchers to represent their work
                honestly, acknowledge the contributions of others and avoid
                misleading readers about the origin, quality or extent of
                their research.
              </p>

              <p>
                In legal education, academic integrity is particularly
                important because legal arguments depend on accurate
                authorities, reliable evidence and honest interpretation.
              </p>

              <div className="my-7 border border-[#172b3a]/10 bg-white/70 p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                  Consider this example
                </p>
                <p className="font-serif text-xl">
                  Two students submit the same legal argument.
                </p>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div>
                    <p className="font-semibold">Student A</p>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                      Uses another researcher&apos;s analysis, presents it as
                      original work and provides no acknowledgement.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold">Student B</p>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                      Examines the same research, cites the source and
                      develops an independent argument.
                    </p>
                  </div>
                </div>
                <p className="mt-5 border-t border-[#172b3a]/10 pt-4 text-sm leading-7 text-[#172b3a]/70">
                  The distinction is not simply whether both students used
                  the same material. It is how they represented and
                  incorporated that material into their work.
                </p>
              </div>
            </section>

            <ContentDivider />

            <section id="principles" className="scroll-mt-8">
              <SectionHeading number="02" title="Core principles" />

              <p>
                Academic integrity is supported by several interconnected
                principles. These guide responsible academic and legal
                research.
              </p>

              <div className="my-7 grid gap-4 sm:grid-cols-2">
                {[
                  [
                    "Honesty",
                    "Represent your research, evidence and contributions truthfully.",
                  ],
                  [
                    "Trust",
                    "Produce work that readers, teachers and researchers can assess with confidence.",
                  ],
                  [
                    "Fairness",
                    "Respect academic rules and avoid gaining an improper advantage.",
                  ],
                  [
                    "Respect",
                    "Acknowledge intellectual contributions and respect authorship.",
                  ],
                  [
                    "Responsibility",
                    "Take ownership of your research methods, sources and submitted work.",
                  ],
                  [
                    "Accountability",
                    "Be prepared to explain and support the work you present.",
                  ],
                ].map(([title, description]) => (
                  <div
                    key={title}
                    className="border border-[#172b3a]/10 bg-white/60 p-5"
                  >
                    <h3 className="font-serif text-xl">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <ContentDivider />

            <section id="plagiarism" className="scroll-mt-8">
              <SectionHeading number="03" title="Understanding plagiarism" />

              <p>
                Plagiarism involves presenting another person&apos;s words,
                ideas, work or intellectual contribution as your own without
                appropriate acknowledgement.
              </p>

              <p>
                It can occur in essays, research papers, dissertations,
                presentations, legal drafting exercises and other forms of
                academic work.
              </p>

              <p>
                Plagiarism is not limited to copying an entire paragraph.
                It can also involve using another person&apos;s ideas,
                structure, research findings or distinctive expression
                without proper attribution.
              </p>

              <div className="my-7 border-l-2 border-[#b69a65] bg-[#eee9dd] px-6 py-5">
                <p className="font-serif text-xl">
                  Using an idea is not automatically misconduct.
                </p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                  Academic research builds on existing knowledge. The
                  responsibility is to acknowledge the contribution of
                  others and distinguish their work from your own analysis.
                </p>
              </div>
            </section>

            <ContentDivider />

            <section id="types" className="scroll-mt-8">
              <SectionHeading number="04" title="Types of plagiarism" />

              <p>
                Plagiarism can take several forms. Understanding the
                differences helps identify problems before submitting
                academic work.
              </p>

              <div className="my-7 space-y-5">
                {[
                  [
                    "Direct plagiarism",
                    "Copying another author's words or passages without quotation marks or appropriate attribution.",
                  ],
                  [
                    "Mosaic plagiarism",
                    "Combining copied phrases or closely borrowed expressions from different sources while presenting the result as original writing.",
                  ],
                  [
                    "Inadequate paraphrasing",
                    "Changing only a few words while retaining the original sentence structure or expression without proper acknowledgement.",
                  ],
                  [
                    "Idea plagiarism",
                    "Presenting another person's original argument, theory or analysis as your own.",
                  ],
                  [
                    "Source-based misrepresentation",
                    "Citing a source that does not support the claim, or misrepresenting what the source actually says.",
                  ],
                  [
                    "Unattributed use of visual or other material",
                    "Using another person's diagrams, tables, images or other work without appropriate acknowledgement or permission where required.",
                  ],
                ].map(([title, description], index) => (
                  <div
                    key={title}
                    className="flex gap-5 border-b border-[#172b3a]/10 pb-5"
                  >
                    <span className="font-serif text-2xl text-[#b69a65]">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold">{title}</h3>
                      <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p>
                Whether particular conduct constitutes plagiarism or another
                form of academic misconduct depends on the applicable
                institutional rules and circumstances.
              </p>
            </section>

            <ContentDivider />

            <section id="attribution" className="scroll-mt-8">
              <SectionHeading
                number="05"
                title="Attribution and acknowledgement"
              />

              <p>
                Attribution means identifying the source of information,
                ideas, arguments or other material used in your work.
              </p>

              <p>
                In legal writing, attribution commonly takes the form of
                footnotes, in-text citations, endnotes or other references
                required by the relevant citation system.
              </p>

              <h3 className="mb-3 mt-7 font-serif text-xl">
                Direct quotations
              </h3>

              <p>
                When reproducing another author&apos;s exact words, clearly
                identify the quotation using the punctuation and formatting
                required by the relevant style. Provide an appropriate
                citation.
              </p>

              <div className="my-6 border border-[#172b3a]/10 bg-white/70 p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                  Illustrative example
                </p>
                <p className="text-sm leading-7 text-[#172b3a]/70">
                  Original source: &quot;The rule of law requires that
                  everyone is subject to the law.&quot;
                </p>
                <p className="mt-4 font-serif text-lg">
                  The author states that &quot;everyone is subject to the
                  law&quot; [appropriate citation].
                </p>
                <p className="mt-3 text-xs text-[#172b3a]/50">
                  Hypothetical wording for demonstrating quotation and
                  attribution. It is not a verified quotation from a
                  published source.
                </p>
              </div>

              <h3 className="mb-3 mt-7 font-serif text-xl">
                Ideas and arguments
              </h3>

              <p>
                Even when you express an argument in your own words, you
                should acknowledge the original source if the underlying
                idea or analysis belongs to another author.
              </p>

              <h3 className="mb-3 mt-7 font-serif text-xl">
                Research data and other contributions
              </h3>

              <p>
                Research findings, statistics, diagrams, tables and other
                contributions should also be acknowledged where appropriate.
                Check whether additional permission or licensing conditions
                apply.
              </p>
            </section>

            <ContentDivider />

            <section id="paraphrasing" className="scroll-mt-8">
              <SectionHeading
                number="06"
                title="Paraphrasing and summarising"
              />

              <p>
                Paraphrasing and summarising allow you to incorporate existing
                research into your own writing without reproducing the
                original passage word for word.
              </p>

              <h3 className="mb-3 mt-7 font-serif text-xl">
                Paraphrasing
              </h3>

              <p>
                Paraphrasing involves expressing a particular idea or passage
                in a new form while preserving its essential meaning.
              </p>

              <h3 className="mb-3 mt-7 font-serif text-xl">
                Summarising
              </h3>

              <p>
                Summarising involves presenting the central points of a
                larger source or discussion in a shorter form.
              </p>

              <div className="my-7 border border-[#172b3a]/10 bg-white/70 p-6">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                  The difference
                </p>
                <div className="space-y-5">
                  <div>
                    <p className="font-semibold">Original idea</p>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                      A legal rule should be applied to the facts of a case
                      rather than discussed only in abstract terms.
                    </p>
                  </div>
                  <div className="border-t border-[#172b3a]/10 pt-5">
                    <p className="font-semibold">Possible paraphrase</p>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                      Legal analysis requires connecting the applicable rule
                      with the specific circumstances of the dispute.
                    </p>
                  </div>
                  <div className="border-t border-[#172b3a]/10 pt-5">
                    <p className="font-semibold">Possible summary</p>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                      Legal rules must be applied to facts.
                    </p>
                  </div>
                </div>
                <p className="mt-5 border-t border-[#172b3a]/10 pt-4 text-xs leading-6 text-[#172b3a]/50">
                  These are illustrative sentences created for this lesson,
                  not quotations from a published author.
                </p>
              </div>

              <p>
                Both paraphrasing and summarising still require attribution
                when they draw on another person&apos;s work. Changing the
                wording does not remove the responsibility to cite the source.
              </p>

              <p>
                A good approach is to understand the source first, set it
                aside, explain the idea independently and then check that the
                original meaning has been represented accurately.
              </p>
            </section>

            <ContentDivider />

            <section id="self-plagiarism" className="scroll-mt-8">
              <SectionHeading number="07" title="Self-plagiarism" />

              <p>
                Self-plagiarism generally refers to reusing substantial parts
                of your own previously submitted or published work without
                appropriate disclosure or permission where required.
              </p>

              <p>
                For example, a student may submit the same research paper
                for two different assignments without obtaining the required
                approval.
              </p>

              <p>
                Similarly, a researcher may reuse previously published
                material in a new publication without disclosing the earlier
                work when disclosure is required.
              </p>

              <div className="my-6 border-l-2 border-[#b69a65] bg-[#eee9dd] px-6 py-5">
                <p className="text-sm leading-7 text-[#172b3a]/75">
                  Reusing your own work is not automatically prohibited in
                  every situation. The relevant rules may allow certain forms
                  of reuse, but disclosure, permission or proper citation
                  may be necessary.
                </p>
              </div>
            </section>

            <ContentDivider />

            <section id="collaboration" className="scroll-mt-8">
              <SectionHeading
                number="08"
                title="Collaboration and authorship"
              />

              <p>
                Academic work sometimes involves collaboration, feedback,
                research assistance or contributions from multiple authors.
                These activities must be handled transparently.
              </p>

              <p>Responsible collaboration involves:</p>

              <ul className="my-5 list-disc space-y-3 pl-6 text-sm leading-7 text-[#172b3a]/75">
                <li>Following the assignment&apos;s collaboration rules.</li>
                <li>Identifying each contributor&apos;s role accurately.</li>
                <li>Avoiding the presentation of another person&apos;s work as your own.</li>
                <li>Obtaining approval where external assistance is restricted.</li>
                <li>Respecting authorship and contribution requirements.</li>
              </ul>

              <p>
                Receiving feedback on your writing is different from asking
                someone else to produce the work you submit as your own.
                The distinction depends on the nature of the assistance and
                the rules governing the assignment.
              </p>
            </section>

            <ContentDivider />

            <section id="technology" className="scroll-mt-8">
              <SectionHeading
                number="09"
                title="Technology and AI tools"
              />

              <p>
                Digital tools can support research and writing. Reference
                managers, grammar checkers, search engines and AI systems
                may help with organisation, language and initial exploration.
              </p>

              <p>
                However, the use of these tools creates responsibilities.
                Their outputs should not automatically be treated as accurate,
                original or academically acceptable.
              </p>

              <div className="my-7 space-y-5">
                {[
                  [
                    "AI-generated writing",
                    "Check whether your institution permits AI assistance, and whether disclosure is required. Do not present prohibited assistance as your independent work.",
                  ],
                  [
                    "AI-generated citations",
                    "Verify every case, statute, book, article and citation against a reliable source. AI tools can generate references that do not exist.",
                  ],
                  [
                    "Research summaries",
                    "Read the underlying material where possible. A generated summary may omit qualifications or misrepresent an author's argument.",
                  ],
                  [
                    "Paraphrasing tools",
                    "Do not use automated rewriting to disguise copied material. Attribution and genuine understanding remain necessary.",
                  ],
                  [
                    "Reference managers",
                    "Check imported bibliographic information and formatting rather than assuming it is correct.",
                  ],
                ].map(([title, description]) => (
                  <div
                    key={title}
                    className="border-b border-[#172b3a]/10 pb-5"
                  >
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-l-2 border-[#b69a65] bg-[#eee9dd] px-6 py-5">
                <p className="font-serif text-xl">
                  AI assistance does not transfer academic responsibility.
                </p>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                  You remain responsible for the accuracy of the material,
                  the authenticity of your work and compliance with the
                  rules governing your assignment.
                </p>
              </div>
            </section>

            <ContentDivider />

            <section id="prevention" className="scroll-mt-8">
              <SectionHeading
                number="10"
                title="Preventing plagiarism"
              />

              <p>
                Avoiding plagiarism is easier when source management and
                attribution are part of the research process from the
                beginning rather than being added just before submission.
              </p>

              <div className="my-7 space-y-4">
                {[
                  [
                    "Record sources immediately",
                    "Save complete publication details whenever you consult a source.",
                  ],
                  [
                    "Separate your notes from quotations",
                    "Clearly mark copied passages so they are not accidentally used as original writing.",
                  ],
                  [
                    "Cite while drafting",
                    "Add citations as you write rather than trying to reconstruct them later.",
                  ],
                  [
                    "Understand before paraphrasing",
                    "Read the source carefully and express its meaning independently.",
                  ],
                  [
                    "Track your own contributions",
                    "Make it clear which points are your analysis and which come from existing research.",
                  ],
                  [
                    "Review institutional policies",
                    "Check the rules on collaboration, AI assistance, reuse and disclosure.",
                  ],
                  [
                    "Conduct a final source audit",
                    "Check every quotation, paraphrase, claim and reference before submission.",
                  ],
                ].map(([title, description], index) => (
                  <div
                    key={title}
                    className="flex gap-5 border-b border-[#172b3a]/10 pb-5"
                  >
                    <span className="font-serif text-2xl text-[#b69a65]">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold">{title}</h3>
                      <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <ContentDivider />

            <section id="mistakes" className="scroll-mt-8">
              <SectionHeading number="11" title="Common mistakes" />

              <div className="my-6 space-y-4">
                {[
                  [
                    "Assuming a bibliography is enough",
                    "Listing sources at the end does not replace the need to cite them where they are used.",
                  ],
                  [
                    "Changing a few words",
                    "Minor word substitutions do not turn copied writing into genuine paraphrasing.",
                  ],
                  [
                    "Citing sources that were not checked",
                    "A citation may be inaccurate or misleading if the original material has not been examined.",
                  ],
                  [
                    "Ignoring ideas as intellectual contributions",
                    "Attribution may be necessary even when the exact wording has not been copied.",
                  ],
                  [
                    "Using unverified AI-generated material",
                    "Generated legal authorities, quotations and references can be incorrect or fabricated.",
                  ],
                  [
                    "Assuming all collaboration is permitted",
                    "Assistance that is acceptable in one assignment may be prohibited in another.",
                  ],
                ].map(([title, description]) => (
                  <div
                    key={title}
                    className="border-b border-[#172b3a]/10 pb-4"
                  >
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <ContentDivider />

            <section id="exercise" className="scroll-mt-8">
              <SectionHeading number="12" title="Practical exercise" />

              <p>
                Consider the following hypothetical situation.
              </p>

              <div className="my-6 border border-[#172b3a]/10 bg-white/70 p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#a28754]">
                  Scenario
                </p>
                <p className="text-sm leading-7 text-[#172b3a]/75">
                  A student reads a journal article discussing judicial
                  interpretation. The student copies the central argument
                  into their notes. Later, the student changes some words,
                  inserts the paragraph into an assignment and does not
                  acknowledge the original article.
                </p>
              </div>

              <p className="font-semibold">Consider these questions:</p>

              <ol className="my-5 list-decimal space-y-3 pl-6 text-sm leading-7 text-[#172b3a]/75">
                <li>Has the student genuinely paraphrased the original idea?</li>
                <li>Does changing a few words remove the need for attribution?</li>
                <li>What should the student have done while preparing their notes?</li>
                <li>How could the student use the argument ethically?</li>
              </ol>

              <details className="group border border-[#172b3a]/10 bg-white/60">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5">
                  <span className="text-sm font-semibold">
                    Reveal the analysis
                  </span>
                  <span className="text-xl text-[#a28754] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="border-t border-[#172b3a]/10 px-5 py-5">
                  <p className="text-sm leading-7 text-[#172b3a]/70">
                    The student has not necessarily paraphrased the material
                    properly. Changing a few words does not make another
                    author&apos;s argument original. The student should have
                    recorded the source, marked any copied wording as a
                    quotation in their notes and later explained the argument
                    independently with appropriate attribution. They could
                    then develop their own evaluation of the argument.
                  </p>
                </div>
              </details>
            </section>

            <ContentDivider />

            <section id="knowledge-check" className="scroll-mt-8">
              <SectionHeading
                number="13"
                title="Test your understanding"
              />

              <p className="mb-7">
                Open each question to reveal the answer and explanation.
              </p>

              <div className="space-y-4">
                {questions.map((item, index) => (
                  <details
                    key={index}
                    className="group border border-[#172b3a]/10 bg-white/60"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5">
                      <span className="text-sm font-semibold leading-6">
                        {item.question}
                      </span>
                      <span className="text-xl text-[#a28754] transition group-open:rotate-45">
                        +
                      </span>
                    </summary>

                    <div className="border-t border-[#172b3a]/10 px-5 py-5">
                      <ul className="space-y-3">
                        {item.options.map((option, optionIndex) => (
                          <li
                            key={optionIndex}
                            className="text-sm leading-6 text-[#172b3a]/70"
                          >
                            <span className="mr-2 font-semibold text-[#a28754]">
                              {String.fromCharCode(65 + optionIndex)}.
                            </span>
                            {option}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 border-l-2 border-[#b69a65] bg-[#eee9dd] p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#987b47]">
                          Explanation
                        </p>
                        <p className="mt-2 text-sm leading-7 text-[#172b3a]/75">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            </section>

            <div className="mt-16 border-y border-[#172b3a]/10 py-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#a28754]">
                Editorial note
              </p>
              <p className="text-sm leading-7 text-[#172b3a]/70">
                This is an introductory educational resource. Institutional
                policies, plagiarism procedures and permitted uses of
                technology vary. The material requires academic review and
                verification against applicable institutional policies before
                publication.
              </p>
            </div>

            <div className="mt-12 flex flex-col justify-between gap-6 border-t border-[#172b3a]/10 pt-8 sm:flex-row">
              <Link
                href="/citation-and-referencing/bibliographies-and-reference-lists"
                className="group"
              >
                <span className="block text-xs uppercase tracking-[0.15em] text-[#a28754]">
                  Previous topic
                </span>
                <span className="mt-2 block font-serif text-lg transition group-hover:text-[#a28754]">
                  ← Bibliographies and Reference Lists
                </span>
              </Link>

              <Link
                href="/citation-and-referencing/practical-citation-exercises"
                className="group sm:text-right"
              >
                <span className="block text-xs uppercase tracking-[0.15em] text-[#a28754]">
                  Next topic
                </span>
                <span className="mt-2 block font-serif text-lg transition group-hover:text-[#a28754]">
                  Practical Citation Exercises →
                </span>
              </Link>
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/citation-and-referencing"
                className="text-sm font-semibold text-[#987b47] underline decoration-[#b69a65]/50 underline-offset-4 hover:text-[#172b3a]"
              >
                Back to Citation &amp; Referencing
              </Link>
            </div>
          </article>
        </div>
      </div>

      <footer className="mt-20 border-t border-[#172b3a]/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-8 text-sm text-[#172b3a]/50 md:flex-row lg:px-10">
          <p>
            <span className="font-serif text-lg font-semibold text-[#172b3a]">
              JurisGuide<span className="text-[#b69a65]">.</span>
            </span>
            <span className="ml-3">A guide to legal learning and writing.</span>
          </p>
          <p>Learn. Research. Write.</p>
        </div>
      </footer>
    </main>
  );
}

function SectionHeading({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  return (
    <div className="mb-6">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a28754]">
        {number}
      </p>
      <h2 className="font-serif text-3xl leading-tight tracking-tight md:text-4xl">
        {title}
      </h2>
    </div>
  );
}

function ContentDivider() {
  return <div className="my-12 h-px bg-[#172b3a]/10" />;
}
