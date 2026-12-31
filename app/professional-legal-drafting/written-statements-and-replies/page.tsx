
/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";

export const metadata = {
  title: "Drafting Written Statements and Replies | JurisGuide",
  description:
    "Learn how to draft written statements and legal replies, respond to allegations, structure pleadings, frame preliminary objections and prepare clear factual responses.",
};

const sections = [
  { id: "understanding", title: "Understanding written statements and replies" },
  { id: "purpose", title: "Purpose and importance" },
  { id: "types", title: "Common types of responses" },
  { id: "preparation", title: "Before drafting a response" },
  { id: "structure", title: "Structure of a written statement or reply" },
  { id: "response", title: "Responding to allegations" },
  { id: "objections", title: "Preliminary objections and defences" },
  { id: "language", title: "Language and drafting principles" },
  { id: "documents", title: "Supporting documents and verification" },
  { id: "mistakes", title: "Common drafting mistakes" },
  { id: "exercise", title: "Practical drafting exercise" },
  { id: "test", title: "Test your understanding" },
];

export default function WrittenStatementsAndRepliesPage() {
  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#172b3a]">
      <header className="border-b border-[#172b3a]/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="font-serif text-2xl font-semibold">
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-[#172b3a]/65 md:flex">
            <Link href="/" className="hover:text-[#b69a65]">Home</Link>
            <Link href="/academic-writing" className="hover:text-[#b69a65]">Academic Writing</Link>
            <Link href="/citation-and-referencing" className="hover:text-[#b69a65]">Citation</Link>
            <Link href="/legal-research-hub" className="hover:text-[#b69a65]">Legal Research</Link>
            <Link href="/professional-legal-drafting" className="text-[#9b8050]">Legal Drafting</Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 pt-8 lg:px-10">
        <div className="text-sm text-[#172b3a]/50">
          <Link href="/" className="hover:text-[#b69a65]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/professional-legal-drafting" className="hover:text-[#b69a65]">
            Professional Legal Drafting
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#172b3a]/80">Written Statements and Replies</span>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-14 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8050]">
              <span className="h-px w-9 bg-[#b69a65]" />
              Topic 07 · Professional Legal Drafting
            </div>

            <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-[1.13] tracking-tight sm:text-6xl">
              Drafting Written Statements and Replies
              <span className="text-[#b69a65]">.</span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-[#172b3a]/65">
              Written statements and replies allow a party to respond
              formally to claims, allegations and applications. Learn
              how to examine pleadings, admit or deny factual assertions,
              organise defences and prepare clear, consistent responses
              within the applicable procedural framework.
            </p>

            <div className="mt-10 flex flex-wrap gap-8 border-y border-[#172b3a]/10 py-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Section</p>
                <p className="mt-2 text-sm font-medium">Professional Skills</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Module</p>
                <p className="mt-2 text-sm font-medium">07 of 12</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Focus</p>
                <p className="mt-2 text-sm font-medium">Pleadings and Responses</p>
              </div>
            </div>
          </div>

          <aside className="h-fit border border-[#b69a65]/30 bg-[#fbf9f4] p-7">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              In this module
            </span>
            <h2 className="mt-4 font-serif text-2xl">What you will learn</h2>
            <ul className="mt-6 space-y-4 text-sm leading-6 text-[#172b3a]/65">
              {[
                "Understand written statements and replies",
                "Analyse claims and allegations",
                "Prepare factual responses",
                "Identify possible objections and defences",
                "Organise supporting material",
                "Review procedural requirements",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-[#b69a65]">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 lg:grid-cols-[220px_1fr] lg:px-10">
        <aside className="h-fit lg:sticky lg:top-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
            On this page
          </p>
          <nav className="mt-5 space-y-1 border-l border-[#172b3a]/15">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="block py-2 pl-4 text-sm leading-5 text-[#172b3a]/55 transition hover:border-l-2 hover:border-[#b69a65] hover:text-[#172b3a]"
              >
                {section.title}
              </a>
            ))}
          </nav>
        </aside>

        <article className="min-w-0 max-w-3xl space-y-16">
          <section id="understanding" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">01 · Introduction</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Understanding written statements and replies
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A written statement is a formal pleading through which a
              defendant or respondent presents their response to the
              claims made against them. In civil proceedings, it commonly
              sets out the party's position on the plaintiff's allegations,
              relevant facts, objections and available defences.
            </p>

            <p className="mt-5 leading-8 text-[#172b3a]/70">
              A reply is a broader term for a written response to a
              communication, pleading, application or submission.
              Depending on the applicable procedure, it may be called
              a response, counter, rejoinder, objection or another
              prescribed document.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#b69a65]/40 bg-[#fbf9f4] p-6">
                <h3 className="font-serif text-xl">Written statement</h3>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                  A formal pleading setting out the defendant's or
                  respondent's response to the claims in a proceeding,
                  where the applicable procedure requires one.
                </p>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <h3 className="font-serif text-xl">Reply</h3>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                  A response to a particular document or submission.
                  Its permitted scope and form depend on the relevant
                  procedural rules.
                </p>
              </div>
            </div>

            <h3 className="mt-8 font-serif text-2xl">Understanding pleadings</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Pleadings are formal statements through which parties
              present their material factual case before a court.
              Their purpose is to identify the issues in dispute and
              provide the other party with notice of the case they
              must answer.
            </p>

            <div className="mt-8 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-8">
                A good response does not merely disagree with the other
                side. It identifies exactly what is admitted, what is
                disputed and the factual or legal basis for the position taken.
              </p>
            </div>
          </section>

          <section id="purpose" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">02 · Purpose</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Purpose and importance
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A written response helps the authority and the opposing
              party understand the responding party's position. It
              narrows the issues that require examination and provides
              a structured basis for the next procedural steps.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  title: "Responding to allegations",
                  description:
                    "Identifies which factual assertions are admitted, denied or require a properly framed response.",
                },
                {
                  title: "Presenting a defence",
                  description:
                    "Explains the factual and legal basis on which the party contests the claim or seeks to resist the requested relief.",
                },
                {
                  title: "Raising relevant objections",
                  description:
                    "Identifies procedural or legal objections that may need to be considered under the applicable rules.",
                },
                {
                  title: "Clarifying disputed issues",
                  description:
                    "Helps distinguish agreed facts from matters that remain contested.",
                },
                {
                  title: "Supporting procedural fairness",
                  description:
                    "Provides the opposing party with a clear understanding of the response and the case they may need to meet.",
                },
              ].map((item, index) => (
                <div key={item.title} className="flex gap-5 border-b border-[#172b3a]/10 pb-5">
                  <span className="font-serif text-2xl text-[#b69a65]">0{index + 1}</span>
                  <div>
                    <h3 className="font-serif text-xl">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="types" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">03 · Document types</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Common types of responses
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              The terminology used for responses varies across courts,
              tribunals, statutory proceedings and other legal processes.
              The following are common examples of response documents.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Written statement",
                  description:
                    "A defendant's formal pleading responding to a civil claim, where required by the applicable procedure.",
                },
                {
                  title: "Reply to an application",
                  description:
                    "A response addressing the factual and legal grounds raised in an application.",
                },
                {
                  title: "Counter-affidavit",
                  description:
                    "An affidavit filed in response to another affidavit or petition where the procedure permits or requires it.",
                },
                {
                  title: "Rejoinder",
                  description:
                    "A further response addressing matters raised in an earlier reply, where permitted by the forum.",
                },
                {
                  title: "Objections",
                  description:
                    "A document raising specific procedural, factual or legal objections to a request or proceeding.",
                },
                {
                  title: "Reply to a legal notice",
                  description:
                    "A written response addressing the statements, demands or allegations contained in a legal notice.",
                },
                {
                  title: "Written submissions",
                  description:
                    "A structured presentation of legal arguments and relevant authorities, often distinct from pleadings.",
                },
                {
                  title: "Counterclaim or set-off",
                  description:
                    "A claim or adjustment raised by a defendant where the applicable procedural framework permits it.",
                },
              ].map((item, index) => (
                <div key={item.title} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                  <span className="text-xs font-semibold text-[#b69a65]">0{index + 1}</span>
                  <h3 className="mt-3 font-serif text-xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">{item.description}</p>
                </div>
              ))}
            </div>

            <p className="mt-7 text-sm leading-7 text-[#172b3a]/55">
              These documents are not interchangeable. For example,
              a written statement, counter-affidavit and written
              submissions serve different functions. Always identify
              the document permitted by the particular procedure.
            </p>
          </section>

          <section id="preparation" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">04 · Preparation</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Before drafting a response
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Drafting should begin with a careful examination of the
              original claim, application or communication. A response
              prepared without understanding the document being answered
              may overlook important allegations or procedural issues.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Step 1: Read the original document carefully</h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Identify every allegation, factual assertion, legal ground,
              requested relief and supporting document. Note the paragraph
              numbers so that the response can address them accurately.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Step 2: Understand the procedural position</h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Confirm the forum, type of proceeding, applicable procedural
              rules, filing deadline and whether the proposed response
              is permitted at that stage.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Step 3: Obtain instructions from the client or party</h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Obtain a complete factual account from the person or
              organisation being represented. Clarify disputed events,
              dates, communications and any facts that may be missing
              from the original document.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Step 4: Examine the evidence</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Contracts and agreements.</li>
              <li>• Notices and correspondence.</li>
              <li>• Invoices, receipts and transaction records.</li>
              <li>• Relevant court or authority orders.</li>
              <li>• Emails, messages and other communication records.</li>
              <li>• Other material supporting the party's account.</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">Step 5: Prepare an allegation-response chart</h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Before drafting the full document, map each allegation
              against the party's instructions and available evidence.
              This reduces the risk of omissions and inconsistent
              responses.
            </p>

            <div className="mt-8 border border-[#b69a65]/30 bg-[#fbf9f4] p-7">
              <h3 className="font-serif text-xl">Pre-drafting checklist</h3>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#172b3a]/65">
                {[
                  "The original document has been read completely.",
                  "Each allegation has been identified and numbered.",
                  "The procedural rules and filing deadline are checked.",
                  "The responding party's instructions have been obtained.",
                  "Relevant records and evidence have been reviewed.",
                  "Potential admissions and denials have been considered.",
                  "Possible objections and defences have been researched.",
                  "The response document and its permitted scope are identified.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-[#b69a65]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="structure" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">05 · Document structure</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Structure of a written statement or reply
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              The format depends on the forum and type of response.
              A civil written statement, reply to an application and
              counter-affidavit may have different formal requirements.
              The following is a broad organisational guide.
            </p>

            <div className="mt-8 space-y-3">
              {[
                ["01", "Heading and forum", "Identifies the court, tribunal or authority and relevant proceeding."],
                ["02", "Parties and case details", "Uses the correct descriptions and details of the parties."],
                ["03", "Title of the response", "Identifies the type of document being submitted."],
                ["04", "Preliminary objections", "Sets out relevant preliminary or procedural objections, where applicable."],
                ["05", "Preliminary factual position", "Provides necessary introductory information about the responding party's position."],
                ["06", "Paragraph-wise response", "Addresses the corresponding paragraphs of the original document."],
                ["07", "Additional facts and defences", "Includes relevant facts or defences not adequately addressed in the paragraph-wise response."],
                ["08", "Response to requested relief", "States the position on the relief sought by the opposing party."],
                ["09", "Prayer or concluding request", "States the order or outcome requested from the authority, where appropriate."],
                ["10", "Verification or supporting affidavit", "Includes any required verification, declaration or affidavit."],
                ["11", "Signature and filing particulars", "Includes the required signatures, date and other procedural details."],
              ].map(([number, title, description]) => (
                <div key={number} className="flex gap-5 border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <span className="font-serif text-xl text-[#b69a65]">{number}</span>
                  <div>
                    <h3 className="font-medium">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="response" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">06 · Paragraph-wise response</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Responding to allegations
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A paragraph-wise response addresses the allegations in
              the original pleading or document individually. It helps
              ensure that the response is complete and that the parties
              can identify which matters remain disputed.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Admission</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              An admission indicates that the responding party accepts
              a factual assertion. An admission should be made only
              after checking the instructions, records and legal
              consequences of accepting that fact.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Denial</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              A denial disputes an allegation. Where appropriate,
              the response should explain the factual basis of the
              denial rather than merely stating that the allegation
              is incorrect.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Lack of knowledge</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Where a party genuinely lacks sufficient knowledge to
              admit or deny an assertion, the response must follow
              the applicable pleading rules. A statement of lack of
              knowledge should not be used as a routine substitute
              for making reasonable enquiries.
            </p>

            <div className="mt-8 space-y-4">
              <div className="border border-[#b69a65]/40 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Illustrative admission</p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                  "The responding party admits that an agreement was
                  entered into on [date], as recorded in the written
                  agreement."
                </p>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Illustrative denial</p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                  "The allegation that the full payment was received
                  is denied. The payment records indicate that an
                  outstanding amount remains, subject to verification
                  of the complete account."
                </p>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Illustrative response on knowledge</p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                  "The responding party does not have personal knowledge
                  of the stated communication and requires the allegation
                  to be considered in light of the relevant record and
                  applicable pleading requirements."
                </p>
              </div>
            </div>

            <p className="mt-7 text-sm leading-7 text-[#172b3a]/55">
              These examples are educational illustrations. The exact
              wording and consequences of admissions, denials and
              non-admissions depend on the applicable procedural rules.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Respond to the actual allegation</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Do not answer a different question from the one raised
              in the original paragraph. Identify the allegation,
              determine the party's actual position and respond to
              the material point.
            </p>
          </section>

          <section id="objections" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">07 · Objections and defences</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Preliminary objections and defences
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Depending on the legal framework, a response may raise
              objections to the proceeding or explain why the claim
              should not succeed. These matters should be researched
              carefully and raised in the manner required by law.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Jurisdictional objections</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              These concern whether the authority has the legal power
              to hear or decide the matter. The basis must be analysed
              under the relevant jurisdictional rules.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Limitation-related objections</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              These concern whether a proceeding or claim has been
              initiated within the applicable limitation period.
              The relevant statute, dates and any applicable exceptions
              must be examined.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Maintainability-related objections</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              These address whether the proceeding or particular relief
              can be pursued in the form and before the forum chosen.
              The objection must have a recognised legal basis.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Substantive defences</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              These address the merits of the claim. Depending on the
              facts and law, they may concern performance, payment,
              absence of breach, lack of liability or another relevant
              defence.
            </p>

            <div className="mt-8 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-8">
                An objection should not be included simply because it
                sounds legally impressive. It must be relevant, supported
                and available under the applicable law.
              </p>
            </div>
          </section>

          <section id="language" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">08 · Drafting language</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Language and drafting principles
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A response should be firm, precise and professional.
              Its purpose is to explain the party's position, not
              to express anger or make personal attacks.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Use clear and neutral language</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Avoid unnecessarily aggressive descriptions. Replace
              emotional or exaggerated wording with factual statements
              that explain the actual dispute.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#b69a65]/40 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Professional wording</p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                  "The allegation is denied as it is inconsistent with
                  the payment records dated [dates]."
                </p>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#172b3a]/40">Unhelpful wording</p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                  "The other party is clearly lying and has made
                  completely ridiculous allegations."
                </p>
              </div>
            </div>

            <h3 className="mt-8 font-serif text-2xl">Maintain consistency</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Dates, amounts, party names and descriptions must remain
              consistent throughout the document. Check that the
              response does not contradict the party's own earlier
              statements or supporting records.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Separate facts and legal submissions</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Clearly distinguish factual responses from legal
              objections and arguments. This makes the document
              easier to follow and helps the authority identify
              the issues being raised.
            </p>
          </section>

          <section id="documents" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">09 · Supporting material</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Supporting documents and verification
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Supporting records may help explain or substantiate
              the responding party's factual position. Their use
              must comply with the rules governing pleadings,
              documentary evidence and filing.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Organise supporting documents</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Identify each relevant document.</li>
              <li>• Check dates, names and transaction details.</li>
              <li>• Use consistent document labels and references.</li>
              <li>• Avoid attaching irrelevant or duplicate material.</li>
              <li>• Follow the applicable pagination and filing requirements.</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">Verification and supporting affidavits</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Some responses require verification or a supporting
              affidavit. The person responsible for the statements,
              the permitted form of verification and the attestation
              procedure depend on the applicable rules.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Final review</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Every material allegation has been addressed.</li>
              <li>• Admissions and denials reflect verified instructions.</li>
              <li>• Objections and defences have a proper legal basis.</li>
              <li>• Supporting documents match the references in the text.</li>
              <li>• Verification and signatures meet procedural requirements.</li>
              <li>• Filing deadlines and formal requirements are satisfied.</li>
            </ul>
          </section>

          <section id="mistakes" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">10 · Common mistakes</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Common drafting mistakes
            </h2>

            <div className="mt-7 space-y-4">
              {[
                [
                  "Failing to respond to material allegations",
                  "Use an allegation-response chart and check every paragraph of the original document.",
                ],
                [
                  "Making blanket denials",
                  "Address each material assertion accurately and follow the applicable pleading rules.",
                ],
                [
                  "Making unnecessary admissions",
                  "Check the facts, instructions and legal consequences before admitting an allegation.",
                ],
                [
                  "Using aggressive or emotional language",
                  "Use measured, professional wording supported by facts.",
                ],
                [
                  "Including unsupported objections",
                  "Verify the legal basis and relevance of each objection before including it.",
                ],
                [
                  "Contradicting the party's own records",
                  "Compare the draft with contracts, communications and other relevant documents.",
                ],
                [
                  "Confusing pleadings with evidence or submissions",
                  "Keep the document within the purpose and permitted scope of the relevant procedural stage.",
                ],
                [
                  "Ignoring verification and filing rules",
                  "Check the required format, signatures, verification and deadline before submission.",
                ],
              ].map(([mistake, correction]) => (
                <div key={mistake} className="border border-[#172b3a]/10 p-6">
                  <h3 className="font-medium">{mistake}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                    <span className="font-medium text-[#9b8050]">Better approach:</span>{" "}
                    {correction}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="exercise" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">11 · Practical application</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Practical written statement exercise
            </h2>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#fbf9f4] p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Scenario</span>
              <h3 className="mt-4 font-serif text-2xl">
                Responding to a claim for unpaid services
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A service provider claims that a customer has failed
                to pay ₹50,000 under a service agreement. The customer
                states that ₹30,000 was already transferred and that
                some of the agreed services were not completed.
                The customer has a bank transaction record and
                correspondence concerning the incomplete work.
              </p>

              <h4 className="mt-7 font-medium">Information available</h4>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
                <li>• Claimed outstanding amount: ₹50,000.</li>
                <li>• Payment already made: ₹30,000.</li>
                <li>• A bank transaction record is available.</li>
                <li>• The customer disputes completion of some services.</li>
                <li>• Correspondence concerning the work is available.</li>
              </ul>

              <h4 className="mt-8 font-medium">Your task</h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>Read and identify the allegations in the claim.</li>
                <li>Separate admitted facts from disputed allegations.</li>
                <li>Identify the evidence supporting the payment.</li>
                <li>Identify the factual basis for the dispute about incomplete services.</li>
                <li>Consider which legal and contractual issues require research.</li>
                <li>Prepare a structured paragraph-wise response.</li>
                <li>Check the correct procedural document and filing requirements.</li>
              </ol>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal a suggested response outline
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    <strong className="text-[#172b3a]">Preliminary position:</strong>{" "}
                    Identify the agreement and the relevant transaction
                    without making unsupported admissions.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Payment allegation:</strong>{" "}
                    Address the claimed outstanding amount and identify
                    the ₹30,000 payment, subject to checking the complete
                    payment record and contractual accounting.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Service completion:</strong>{" "}
                    Explain which services are disputed, what was agreed
                    and which correspondence supports the customer's account.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Supporting records:</strong>{" "}
                    Identify the agreement, transaction record and relevant
                    correspondence.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Legal position:</strong>{" "}
                    Research the contractual obligations, performance,
                    payment terms and available defences before framing
                    the final response.
                  </p>
                  <p>
                    The scenario does not establish whether the customer
                    owes any remaining amount. That conclusion depends on
                    the complete agreement, evidence and applicable law.
                  </p>
                </div>
              </details>
            </div>
          </section>

          <section id="test" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">12 · Knowledge check</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Test your understanding
            </h2>

            <p className="mt-5 leading-8 text-[#172b3a]/65">
              Review each question and reveal the answer with its explanation.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  question: "1. What is the main function of a written statement?",
                  options: [
                    "To repeat the entire claim",
                    "To present the responding party's position and defences",
                    "To replace the court's judgment",
                    "To introduce unrelated disputes",
                  ],
                  answer: "To present the responding party's position and defences.",
                  explanation:
                    "A written statement responds to the claims made against the defendant and presents the relevant factual and legal position.",
                },
                {
                  question: "2. What is the purpose of a paragraph-wise response?",
                  options: [
                    "To avoid addressing the original document",
                    "To respond to corresponding allegations individually",
                    "To remove all disputed facts",
                    "To repeat the same denial everywhere",
                  ],
                  answer: "To respond to corresponding allegations individually.",
                  explanation:
                    "Paragraph-wise responses help identify what is admitted, disputed or otherwise addressed.",
                },
                {
                  question: "3. What should a denial be based on?",
                  options: [
                    "Personal anger",
                    "Assumptions about the opposing party",
                    "Verified instructions, facts and available records",
                    "A desire to deny every allegation",
                  ],
                  answer: "Verified instructions, facts and available records.",
                  explanation:
                    "A denial should reflect the actual factual position and the applicable procedural requirements.",
                },
                {
                  question: "4. What is a preliminary objection?",
                  options: [
                    "An objection concerning a relevant threshold or procedural issue",
                    "A personal criticism of the opposing party",
                    "A list of supporting documents",
                    "A conclusion to every paragraph",
                  ],
                  answer: "An objection concerning a relevant threshold or procedural issue.",
                  explanation:
                    "Preliminary objections may concern matters such as jurisdiction or limitation, depending on the applicable law.",
                },
                {
                  question: "5. Why should the draft be checked against supporting records?",
                  options: [
                    "To increase the page count",
                    "To ensure factual accuracy and consistency",
                    "To avoid identifying disputed facts",
                    "To remove all legal arguments",
                  ],
                  answer: "To ensure factual accuracy and consistency.",
                  explanation:
                    "The response must not contradict relevant records or contain unsupported factual assertions.",
                },
              ].map((item, index) => (
                <div key={index} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6 sm:p-7">
                  <h3 className="font-medium leading-7">{item.question}</h3>
                  <ol className="mt-5 space-y-3 text-sm leading-6 text-[#172b3a]/65">
                    {item.options.map((option, optionIndex) => (
                      <li key={option}>
                        <span className="mr-2 text-[#b69a65]">
                          {String.fromCharCode(65 + optionIndex)}.
                        </span>
                        {option}
                      </li>
                    ))}
                  </ol>
                  <details className="mt-6 border-t border-[#172b3a]/10 pt-4">
                    <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                      Show answer and explanation
                    </summary>
                    <div className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                      <p>
                        <strong className="text-[#172b3a]">Answer:</strong>{" "}
                        {item.answer}
                      </p>
                      <p className="mt-2">{item.explanation}</p>
                    </div>
                  </details>
                </div>
              ))}
            </div>
          </section>

          <section className="border border-[#b69a65]/30 bg-[#fbf9f4] p-7 sm:p-9">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Module summary
            </span>
            <h2 className="mt-4 font-serif text-3xl">What you should take away</h2>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-[#172b3a]/65">
              <li>• Written statements and replies communicate a party's formal position in a legal or procedural matter.</li>
              <li>• The original pleading or communication must be examined carefully before drafting.</li>
              <li>• Admissions, denials and statements of lack of knowledge must be accurate and follow applicable rules.</li>
              <li>• Preliminary objections and defences require a proper factual and legal basis.</li>
              <li>• Clear, professional language improves the quality of a response.</li>
              <li>• Supporting documents, verification and filing requirements must be checked.</li>
            </ul>
          </section>

          <div className="border-t border-[#172b3a]/10 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Content and review note
            </p>
            <p className="mt-4 text-sm leading-7 text-[#172b3a]/55">
              This is an introductory educational resource, not legal
              advice or a ready-to-file pleading. The terminology,
              permitted responses, consequences of admissions or denials,
              limitation periods, verification requirements and filing
              procedures vary by jurisdiction, court and type of
              proceeding. Examples are illustrative. Actual documents
              must be checked against current legislation, procedural
              rules, practice directions and prescribed forms.
              Qualified legal review should be obtained where appropriate.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-5 border-t border-[#172b3a]/10 pt-8 sm:flex-row sm:items-center">
            <Link
              href="/professional-legal-drafting/petitions-and-applications"
              className="text-sm text-[#172b3a]/60 transition hover:text-[#9b8050]"
            >
              ← Previous: Petitions and Applications
            </Link>
            <Link
              href="/professional-legal-drafting/legal-memoranda-and-opinions"
              className="inline-flex items-center justify-center bg-[#172b3a] px-6 py-4 text-sm font-medium text-[#f6f3eb] transition hover:bg-[#294456]"
            >
              Next: Legal Memoranda and Opinions
              <span className="ml-3">→</span>
            </Link>
          </div>
        </article>
      </div>

      <footer className="border-t border-[#172b3a]/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-8 text-sm text-[#172b3a]/50 sm:flex-row lg:px-10">
          <Link href="/" className="font-serif text-lg font-semibold text-[#172b3a]">
            JurisGuide<span className="text-[#b69a65]">.</span>
          </Link>
          <p>Learn. Research. Write. Draft.</p>
          <p>© 2026 JurisGuide</p>
        </div>
      </footer>
    </main>
  );
}
