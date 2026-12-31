
/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";

export const metadata = {
  title: "Legal Drafting Ethics and Professional Responsibility | JurisGuide",
  description:
    "Understand professional ethics, confidentiality, accuracy, conflicts of interest, client duties and responsible legal drafting.",
};

const sections = [
  { id: "introduction", title: "Understanding professional responsibility" },
  { id: "ethical-principles", title: "Core ethical principles" },
  { id: "client-duties", title: "Duties towards clients" },
  { id: "confidentiality", title: "Confidentiality and privilege" },
  { id: "conflicts", title: "Conflicts of interest" },
  { id: "accuracy", title: "Accuracy and candour" },
  { id: "court", title: "Responsibilities towards courts and tribunals" },
  { id: "misconduct", title: "Professional misconduct and consequences" },
  { id: "technology", title: "Technology and responsible drafting" },
  { id: "checklist", title: "Ethical drafting checklist" },
  { id: "scenario", title: "Practical ethics exercise" },
  { id: "test", title: "Test your understanding" },
];

export default function LegalDraftingEthicsPage() {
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
          <span className="text-[#172b3a]/80">Legal Drafting Ethics and Professional Responsibility</span>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-14 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8050]">
              <span className="h-px w-9 bg-[#b69a65]" />
              Topic 12 · Professional Legal Drafting
            </div>

            <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-[1.13] tracking-tight sm:text-6xl">
              Legal Drafting Ethics and Professional Responsibility
              <span className="text-[#b69a65]">.</span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-[#172b3a]/65">
              Legal drafting is not simply a technical exercise.
              Every document can affect rights, obligations,
              professional relationships and legal proceedings.
              Responsible drafting requires accuracy, honesty,
              confidentiality, independent judgment and respect
              for professional duties.
            </p>

            <div className="mt-10 flex flex-wrap gap-8 border-y border-[#172b3a]/10 py-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Section</p>
                <p className="mt-2 text-sm font-medium">Professional Skills</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Module</p>
                <p className="mt-2 text-sm font-medium">12 of 12</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Focus</p>
                <p className="mt-2 text-sm font-medium">Ethics and Responsibility</p>
              </div>
            </div>
          </div>

          <aside className="h-fit border border-[#b69a65]/30 bg-[#fbf9f4] p-7">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Key responsibilities
            </span>
            <h2 className="mt-4 font-serif text-2xl">Responsible practice</h2>
            <ul className="mt-6 space-y-4 text-sm leading-6 text-[#172b3a]/65">
              {[
                "Accuracy and honesty",
                "Client confidentiality",
                "Avoiding conflicts",
                "Professional independence",
                "Respect for legal process",
                "Responsible use of technology",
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
          <section id="introduction" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">01 · Foundations</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Understanding professional responsibility
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Professional responsibility refers to the ethical,
              legal and professional duties that govern the conduct
              of legal practitioners. These duties influence how
              lawyers communicate with clients, prepare documents,
              handle confidential information, conduct research
              and participate in legal proceedings.
            </p>

            <p className="mt-5 leading-8 text-[#172b3a]/70">
              A document may be grammatically correct and
              professionally formatted but still be ethically
              unacceptable if it contains fabricated facts,
              misleading statements, unauthorised disclosures
              or deliberate omissions.
            </p>

            <div className="mt-8 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-8">
                Professional drafting is measured not only by
                how effectively a document communicates an
                argument, but also by whether that argument
                is presented honestly and responsibly.
              </p>
            </div>

            <h3 className="mt-8 font-serif text-2xl">Why ethics matters in drafting</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                ["Protecting clients", "Documents should accurately reflect instructions, interests and legal rights."],
                ["Maintaining trust", "Confidential information and professional relationships must be respected."],
                ["Supporting justice", "Legal documents should not mislead courts, tribunals or other parties."],
                ["Preserving professional standards", "Responsible conduct protects the credibility of legal practice."],
              ].map(([title, description]) => (
                <div key={title} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-medium">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">{description}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="ethical-principles" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">02 · Principles</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Core ethical principles
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Ethical legal drafting draws on several
              interconnected principles. Their precise
              application depends on the lawyer's role,
              applicable professional rules and the
              circumstances of the matter.
            </p>

            <div className="mt-8 space-y-4">
              {[
                ["Integrity", "Act honestly and do not knowingly prepare or support false or misleading documents."],
                ["Competence", "Work within the limits of your knowledge and experience, and seek appropriate assistance when necessary."],
                ["Diligence", "Examine instructions, facts, legal authorities and documents carefully before preparing a draft."],
                ["Independence", "Exercise professional judgment rather than blindly following instructions that would require unethical conduct."],
                ["Confidentiality", "Protect information received through professional relationships, subject to applicable legal duties and exceptions."],
                ["Accountability", "Take responsibility for the quality, accuracy and professional handling of assigned work."],
              ].map(([title, description], index) => (
                <div key={title} className="flex gap-5 border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#172b3a] text-sm text-[#f6f3eb]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-medium">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="client-duties" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">03 · Client relationships</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Duties towards clients
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Legal documents are often prepared on the basis
              of instructions received from clients. A lawyer
              must understand those instructions while exercising
              independent professional judgment.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Important client-related duties</h3>

            <div className="mt-6 space-y-5">
              <div>
                <h4 className="font-medium">Understanding instructions</h4>
                <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                  Clarify the client's objectives, relevant facts,
                  documents, expectations and any uncertainties
                  before preparing a legal document.
                </p>
              </div>
              <div>
                <h4 className="font-medium">Communicating accurately</h4>
                <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                  Explain important legal issues, limitations,
                  risks and uncertainties in a way the client
                  can understand.
                </p>
              </div>
              <div>
                <h4 className="font-medium">Acting within authority</h4>
                <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                  Do not make commitments, admissions, settlements
                  or representations beyond the authority given
                  and the applicable professional obligations.
                </p>
              </div>
              <div>
                <h4 className="font-medium">Avoiding unrealistic assurances</h4>
                <p className="mt-2 text-sm leading-7 text-[#172b3a]/65">
                  Do not guarantee a court outcome or present
                  uncertain legal conclusions as established facts.
                </p>
              </div>
            </div>

            <div className="mt-8 border border-[#b69a65]/30 bg-[#fbf9f4] p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                Practical example
              </p>
              <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                A client asks a lawyer to draft a notice stating
                that the other party committed fraud. The available
                records establish a payment dispute but do not
                establish dishonest conduct.
              </p>
              <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                The lawyer should examine the evidence and legal
                basis before using such an allegation. A client's
                preferred wording does not justify including
                an unsupported accusation.
              </p>
            </div>
          </section>

          <section id="confidentiality" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">04 · Confidential information</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Confidentiality and legal privilege
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Lawyers frequently receive sensitive information
              such as financial records, business documents,
              personal communications, litigation strategies
              and private client instructions.
            </p>

            <p className="mt-5 leading-8 text-[#172b3a]/70">
              Professional confidentiality requires appropriate
              protection of information obtained through
              professional work. Legal professional privilege
              is a related but distinct legal concept that
              protects certain confidential lawyer-client
              communications under applicable law.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Responsible handling of information</h3>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Share client information only with authorised persons and for legitimate purposes.</li>
              <li>• Avoid discussing confidential matters in public or unsecured environments.</li>
              <li>• Store documents using appropriate access controls.</li>
              <li>• Check recipients and attachments before sending legal correspondence.</li>
              <li>• Avoid including unnecessary personal or sensitive information in drafts.</li>
              <li>• Follow applicable retention, disclosure and data protection requirements.</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">Confidentiality is not absolute in every situation</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Legal duties may be affected by statutory
              requirements, court orders, regulatory duties
              and recognised exceptions. A lawyer should
              assess the applicable rules before disclosing
              protected information.
            </p>

            <div className="mt-7 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="text-sm leading-7 text-[#172b3a]/70">
                Confidentiality and privilege should not be
                treated as interchangeable. Not every
                confidential document is legally privileged,
                and the scope of privilege depends on
                applicable law.
              </p>
            </div>
          </section>

          <section id="conflicts" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">05 · Independence</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Conflicts of interest
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A conflict of interest may arise when a lawyer's
              personal interests, duties to another client
              or other professional obligations interfere
              with the ability to act independently for a client.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Examples of potential conflicts</h3>
            <div className="mt-6 space-y-4">
              {[
                ["Acting for opposing parties", "A lawyer is asked to represent parties whose interests conflict in the same matter."],
                ["Personal financial interest", "A lawyer has a personal financial interest in a transaction connected to the client's matter."],
                ["Conflicting professional duties", "Information or obligations from an earlier engagement may affect a new engagement."],
                ["Confidential information", "A previous client relationship creates a risk that protected information could be used improperly."],
              ].map(([title, description]) => (
                <div key={title} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-medium">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">{description}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-8 font-serif text-2xl">How conflicts should be handled</h3>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/65">
              <li>Identify the parties and relevant professional relationships.</li>
              <li>Review existing and previous engagements where relevant.</li>
              <li>Assess whether duties or interests are incompatible.</li>
              <li>Consult applicable professional rules and obtain appropriate guidance.</li>
              <li>Decline, withdraw or take other permitted steps where required.</li>
            </ol>

            <p className="mt-6 text-sm leading-7 text-[#172b3a]/65">
              Disclosure or client consent does not automatically
              resolve every conflict. The applicable professional
              rules must determine whether representation is
              permissible and what safeguards, if any, are adequate.
            </p>
          </section>

          <section id="accuracy" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">06 · Accuracy and honesty</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Accuracy and candour in legal drafting
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Legal documents can influence decisions,
              negotiations and judicial proceedings.
              Incorrect or misleading statements may
              cause serious consequences for clients
              and undermine the administration of justice.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Conduct that must be avoided</h3>
            <div className="mt-6 overflow-hidden border border-[#172b3a]/10">
              {[
                ["Fabricating facts", "Inventing events, dates, communications or supporting documents."],
                ["Misrepresenting authorities", "Quoting judgments or statutory provisions inaccurately."],
                ["Misleading omissions", "Deliberately presenting information in a way that creates a false impression."],
                ["False statements", "Including factual assertions known to be false or unsupported."],
                ["Manipulating evidence", "Altering, concealing or misrepresenting relevant documents."],
              ].map(([title, description], index) => (
                <div key={title} className={`p-5 ${index !== 4 ? "border-b border-[#172b3a]/10" : ""}`}>
                  <h3 className="font-medium">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">{description}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-8 font-serif text-2xl">A practical accuracy check</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Verify names, dates, amounts and descriptions.</li>
              <li>• Check the original source of every material factual statement.</li>
              <li>• Confirm that legislation and case law are current and relevant.</li>
              <li>• Check quotations and pinpoint references against the original authority.</li>
              <li>• Distinguish allegations, evidence, assumptions and established facts.</li>
              <li>• Correct errors when discovered rather than knowingly allowing them to remain.</li>
            </ul>
          </section>

          <section id="court" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">07 · Administration of justice</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Responsibilities towards courts and tribunals
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Legal practitioners have responsibilities
              that extend beyond their clients. Their conduct
              can affect the fairness and integrity of
              legal proceedings.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Responsible conduct in legal proceedings</h3>
            <ul className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
              <li>
                <strong className="text-[#172b3a]">Accuracy:</strong>{" "}
                Do not knowingly make false statements or
                misrepresent evidence or legal authorities.
              </li>
              <li>
                <strong className="text-[#172b3a]">Candour:</strong>{" "}
                Comply with applicable duties concerning
                disclosure and communication with the court.
              </li>
              <li>
                <strong className="text-[#172b3a]">Respect:</strong>{" "}
                Maintain appropriate professional language
                in pleadings, submissions and correspondence.
              </li>
              <li>
                <strong className="text-[#172b3a]">Procedural compliance:</strong>{" "}
                Follow applicable filing, formatting,
                service and procedural requirements.
              </li>
              <li>
                <strong className="text-[#172b3a]">Evidence integrity:</strong>{" "}
                Do not fabricate, manipulate or knowingly
                misrepresent evidence.
              </li>
            </ul>

            <div className="mt-8 border border-[#b69a65]/30 bg-[#fbf9f4] p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">
                Important distinction
              </p>
              <p className="mt-3 text-sm leading-7 text-[#172b3a]/70">
                A lawyer may present a client's legally
                supportable case firmly. Professional advocacy
                does not permit knowingly misleading the court
                or using dishonest drafting techniques.
              </p>
            </div>
          </section>

          <section id="misconduct" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">08 · Accountability</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Professional misconduct and consequences
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Professional misconduct refers to conduct
              that violates applicable professional duties
              or standards. Its legal meaning, procedure
              and consequences depend on the governing
              legislation and professional framework.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Examples of potentially serious conduct</h3>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Knowingly submitting false or fabricated documents.</li>
              <li>• Misappropriating client funds.</li>
              <li>• Improperly disclosing protected client information.</li>
              <li>• Engaging in conduct involving dishonesty or deception.</li>
              <li>• Improperly influencing or attempting to mislead a judicial process.</li>
              <li>• Violating applicable professional duties and regulatory requirements.</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">Possible consequences</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Depending on the applicable rules and findings,
              consequences may include disciplinary action,
              professional restrictions, suspension,
              removal from practice, civil liability
              or criminal proceedings where the conduct
              independently violates criminal law.
            </p>

            <p className="mt-5 text-sm leading-7 text-[#172b3a]/60">
              Not every drafting mistake constitutes
              professional misconduct. Negligence, an
              inadvertent error and deliberate dishonesty
              are different matters and must be assessed
              according to the relevant legal standards.
            </p>
          </section>

          <section id="technology" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">09 · Modern practice</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Technology and responsible legal drafting
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Digital tools, document automation and
              artificial intelligence can support legal
              research and drafting. They can also introduce
              risks involving inaccurate information,
              confidentiality, security and professional
              accountability.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Risks when using digital tools</h3>
            <div className="mt-6 space-y-4">
              {[
                ["Incorrect legal information", "Automated systems may generate outdated, incomplete or fabricated legal references."],
                ["Confidentiality exposure", "Uploading client documents to an unapproved service may expose protected information."],
                ["Unverified output", "Generated text may contain unsupported factual statements or unsuitable legal arguments."],
                ["Copyright and attribution", "Third-party material may be reproduced without appropriate permission or attribution."],
                ["Overdependence", "Blind reliance on automated output can weaken independent legal judgment."],
              ].map(([title, description]) => (
                <div key={title} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-medium">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">{description}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-8 font-serif text-2xl">Responsible use checklist</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Use only tools permitted by applicable professional and organisational policies.</li>
              <li>• Do not upload confidential or personal client information without appropriate authorisation and safeguards.</li>
              <li>• Verify all legal authorities against reliable primary sources.</li>
              <li>• Independently review generated facts, analysis, quotations and citations.</li>
              <li>• Do not present automated output as verified legal research without checking it.</li>
              <li>• Retain professional responsibility for the final document.</li>
            </ul>

            <div className="mt-8 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-8">
                Technology can assist legal work, but it
                cannot replace the professional responsibility
                to verify, exercise judgment and protect
                confidential information.
              </p>
            </div>
          </section>

          <section id="checklist" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">10 · Application</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Ethical drafting checklist
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Before finalising a professional legal document,
              consider the following questions.
            </p>

            <div className="mt-7 border border-[#172b3a]/10 bg-[#fbf9f4] p-6 sm:p-8">
              {[
                ["Instructions", "Have I understood the client's instructions and the document's purpose?"],
                ["Facts", "Have I verified the material facts and identified assumptions?"],
                ["Accuracy", "Are all statements, quotations and legal references accurate?"],
                ["Honesty", "Does the document avoid false, misleading or unsupported assertions?"],
                ["Confidentiality", "Have I protected confidential and privileged information appropriately?"],
                ["Conflicts", "Have I identified and addressed any relevant conflict of interest?"],
                ["Authority", "Am I acting within the authority and scope of my professional instructions?"],
                ["Legal compliance", "Have I checked the applicable legal and procedural requirements?"],
                ["Technology", "Have I reviewed any automated or AI-assisted material independently?"],
                ["Final review", "Would I be comfortable taking professional responsibility for this document?"],
              ].map(([title, description], index) => (
                <div key={title} className={`flex gap-4 py-4 ${index !== 9 ? "border-b border-[#172b3a]/10" : ""}`}>
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center border border-[#b69a65] text-xs text-[#9b8050]">
                    ✓
                  </span>
                  <div>
                    <h3 className="text-sm font-medium">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#172b3a]/60">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="scenario" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">11 · Practical exercise</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              When client instructions raise ethical concerns
            </h2>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#fbf9f4] p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Scenario</span>
              <h3 className="mt-4 font-serif text-2xl">A request to include unsupported allegations</h3>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A client asks a lawyer to prepare a legal
                notice against a former business partner.
                The client wants the notice to state that
                the former partner deliberately committed
                fraud and misappropriated money.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                However, the documents currently available
                establish only that a payment dispute exists.
                There is no verified evidence supporting
                the allegation of deliberate fraud.
              </p>

              <h4 className="mt-7 font-medium">Your task</h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>Identify the ethical concerns in the instructions.</li>
                <li>Distinguish the established facts from the client's allegations.</li>
                <li>Identify what additional evidence or clarification is required.</li>
                <li>Explain how the lawyer should communicate with the client.</li>
                <li>Determine how the notice can be drafted accurately and responsibly.</li>
                <li>Explain what the lawyer should do if the client insists on false statements.</li>
              </ol>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal ethical analysis
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    <strong className="text-[#172b3a]">Issue:</strong>{" "}
                    Whether a lawyer may include serious
                    allegations that are not supported
                    by the available material.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Relevant principles:</strong>{" "}
                    Integrity, accuracy, professional
                    independence and duties relating
                    to communications with other parties.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Appropriate response:</strong>{" "}
                    The lawyer should explain why unsupported
                    allegations cannot responsibly be presented
                    as established facts. Further evidence
                    should be requested where appropriate.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Drafting approach:</strong>{" "}
                    The notice may accurately describe the
                    payment dispute and any supported
                    contractual or factual claims without
                    inventing or exaggerating allegations.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">If pressure continues:</strong>{" "}
                    The lawyer should not knowingly prepare
                    a misleading document. Depending on
                    the applicable professional rules and
                    circumstances, declining or withdrawing
                    from the engagement may be necessary.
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
              Consider each question and reveal the answer
              to check your understanding.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  question: "1. Which principle requires a lawyer to avoid knowingly including false statements in a legal document?",
                  options: [
                    "Integrity and honesty",
                    "Commercial convenience",
                    "Document length",
                    "Personal preference",
                  ],
                  answer: "Integrity and honesty.",
                  explanation:
                    "A lawyer must not knowingly prepare or support false or misleading documents.",
                },
                {
                  question: "2. Which statement best describes professional confidentiality?",
                  options: [
                    "All client information can be shared publicly",
                    "Client information should be protected subject to applicable duties and exceptions",
                    "Confidentiality applies only to court documents",
                    "Confidentiality ends whenever a matter becomes difficult",
                  ],
                  answer: "Client information should be protected subject to applicable duties and exceptions.",
                  explanation:
                    "Professional confidentiality is an important duty, although specific legal exceptions and disclosure obligations may apply.",
                },
                {
                  question: "3. Does client consent automatically resolve every conflict of interest?",
                  options: [
                    "Yes, in every situation",
                    "No, the applicable professional rules must still be considered",
                    "Yes, if the client signs a letter",
                    "Only when the document is short",
                  ],
                  answer: "No, the applicable professional rules must still be considered.",
                  explanation:
                    "Some conflicts may make representation impermissible even where consent is offered.",
                },
                {
                  question: "4. What should a lawyer do with legal authorities generated by an AI tool?",
                  options: [
                    "Use them without checking",
                    "Assume they are current",
                    "Verify them against reliable legal sources",
                    "Remove all citations",
                  ],
                  answer: "Verify them against reliable legal sources.",
                  explanation:
                    "Automated tools can produce inaccurate or fabricated legal references. Independent verification is essential.",
                },
                {
                  question: "5. What should a lawyer do when a client insists on knowingly false allegations?",
                  options: [
                    "Include them to satisfy the client",
                    "Ignore professional obligations",
                    "Refuse to prepare a misleading document and consider appropriate professional steps",
                    "Invent supporting evidence",
                  ],
                  answer: "Refuse to prepare a misleading document and consider appropriate professional steps.",
                  explanation:
                    "Professional duties and integrity take priority over instructions that require dishonest conduct.",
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
            <h2 className="mt-4 font-serif text-3xl">
              What you should take away
            </h2>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-[#172b3a]/65">
              <li>• Professional legal drafting requires integrity, accuracy and independent judgment.</li>
              <li>• Client confidentiality and legal privilege are important but distinct concepts.</li>
              <li>• Conflicts of interest must be identified and handled under applicable professional rules.</li>
              <li>• Lawyers must not knowingly prepare false or misleading documents.</li>
              <li>• Professional duties extend to courts, tribunals and the administration of justice.</li>
              <li>• Technology and AI-assisted material require independent verification and appropriate safeguards.</li>
              <li>• Client instructions do not remove a lawyer's professional responsibility.</li>
            </ul>
          </section>

          <section className="border-t border-[#172b3a]/10 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Further reading and authoritative resources
            </p>
            <div className="mt-6 space-y-5">
              <div>
                <h3 className="font-medium">Advocates Act, 1961</h3>
                <p className="mt-2 text-sm leading-6 text-[#172b3a]/60">
                  Indian legislation concerning the legal profession,
                  including provisions relating to professional
                  conduct and disciplinary mechanisms.
                </p>
                <a
                  href="https://www.indiacode.nic.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block text-sm text-[#9b8050] hover:underline"
                >
                  India Code: Official legislation portal →
                </a>
              </div>

              <div>
                <h3 className="font-medium">Bar Council of India</h3>
                <p className="mt-2 text-sm leading-6 text-[#172b3a]/60">
                  Professional standards, rules and regulatory
                  information relating to advocates in India.
                </p>
                <a
                  href="https://www.barcouncilofindia.org/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block text-sm text-[#9b8050] hover:underline"
                >
                  Bar Council of India →
                </a>
              </div>

              <div>
                <h3 className="font-medium">Supreme Court of India</h3>
                <p className="mt-2 text-sm leading-6 text-[#172b3a]/60">
                  Official judicial information, judgments
                  and court-related resources.
                </p>
                <a
                  href="https://www.sci.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block text-sm text-[#9b8050] hover:underline"
                >
                  Supreme Court of India →
                </a>
              </div>

              <div>
                <h3 className="font-medium">e-Gazette of India</h3>
                <p className="mt-2 text-sm leading-6 text-[#172b3a]/60">
                  Official Gazette publications and notifications.
                </p>
                <a
                  href="https://egazette.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block text-sm text-[#9b8050] hover:underline"
                >
                  e-Gazette →
                </a>
              </div>
            </div>
          </section>

          <div className="border-t border-[#172b3a]/10 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Content and review note
            </p>
            <p className="mt-4 text-sm leading-7 text-[#172b3a]/55">
              This module provides general educational information.
              It is not a substitute for professional legal advice
              or the applicable rules governing advocates and
              legal practitioners. Indian professional conduct
              requirements should be verified against current
              legislation, Bar Council rules, judicial decisions
              and relevant regulatory directions. Rules may differ
              across jurisdictions and professional roles.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-5 border-t border-[#172b3a]/10 pt-8 sm:flex-row sm:items-center">
            <Link
              href="/professional-legal-drafting/practical-legal-drafting-exercises"
              className="text-sm text-[#172b3a]/60 transition hover:text-[#9b8050]"
            >
              ← Previous: Practical Legal Drafting Exercises
            </Link>

            <Link
              href="/professional-legal-drafting"
              className="inline-flex items-center justify-center bg-[#172b3a] px-6 py-4 text-sm font-medium text-[#f6f3eb] transition hover:bg-[#294456]"
            >
              Back to Professional Legal Drafting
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
