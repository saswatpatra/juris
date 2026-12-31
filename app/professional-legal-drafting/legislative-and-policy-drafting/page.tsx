
/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";

export const metadata = {
  title: "Drafting Legislative and Policy Documents | JurisGuide",
  description:
    "Learn the principles of legislative drafting, preparing bills and clauses, structuring policy documents, analysing regulatory options and communicating policy proposals.",
};

const sections = [
  { id: "understanding", title: "Understanding legislative and policy drafting" },
  { id: "differences", title: "Legislation and policy documents" },
  { id: "principles", title: "Principles of legislative drafting" },
  { id: "preparation", title: "Before drafting legislation" },
  { id: "structure", title: "Structure of legislative documents" },
  { id: "provisions", title: "Drafting sections and provisions" },
  { id: "policy", title: "Drafting policy documents" },
  { id: "consultation", title: "Consultation and impact assessment" },
  { id: "review", title: "Reviewing legislative and policy drafts" },
  { id: "mistakes", title: "Common drafting mistakes" },
  { id: "exercise", title: "Practical drafting exercise" },
  { id: "test", title: "Test your understanding" },
];

export default function LegislativeAndPolicyDraftingPage() {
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
          <span className="text-[#172b3a]/80">Legislative and Policy Drafting</span>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-14 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8050]">
              <span className="h-px w-9 bg-[#b69a65]" />
              Topic 09 · Professional Legal Drafting
            </div>

            <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-[1.13] tracking-tight sm:text-6xl">
              Drafting Legislative and Policy Documents
              <span className="text-[#b69a65]">.</span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-[#172b3a]/65">
              Legislative and policy drafting translates public objectives
              into structured proposals, legal rules and institutional
              frameworks. Learn how to develop legislative provisions,
              prepare policy papers, organise regulatory proposals and
              evaluate the practical consequences of proposed changes.
            </p>

            <div className="mt-10 flex flex-wrap gap-8 border-y border-[#172b3a]/10 py-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Section</p>
                <p className="mt-2 text-sm font-medium">Professional Skills</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Module</p>
                <p className="mt-2 text-sm font-medium">09 of 12</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#172b3a]/40">Focus</p>
                <p className="mt-2 text-sm font-medium">Legislation and Public Policy</p>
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
                "Understand legislative and policy documents",
                "Identify legislative objectives",
                "Organise bills and statutory provisions",
                "Draft clear legal clauses",
                "Prepare policy proposals",
                "Review implementation and regulatory impact",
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
              Understanding legislative and policy drafting
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Legislative drafting is the process of preparing legal
              instruments that establish, amend or repeal legal rules.
              It converts a legislative objective into language that
              can operate within a legal system.
            </p>

            <p className="mt-5 leading-8 text-[#172b3a]/70">
              Policy drafting focuses on explaining a public problem,
              examining possible responses and presenting a proposed
              course of action. Policy documents may inform government
              decisions, institutional reforms, regulatory changes
              or legislative proposals.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#b69a65]/40 bg-[#fbf9f4] p-6">
                <h3 className="font-serif text-xl">Legislative drafting</h3>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                  Formulates legal provisions, definitions, powers,
                  duties, procedures and consequences in a formal
                  legislative instrument.
                </p>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <h3 className="font-serif text-xl">Policy drafting</h3>
                <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">
                  Explains a problem, evaluates options and recommends
                  measures to achieve a defined public or institutional
                  objective.
                </p>
              </div>
            </div>

            <h3 className="mt-8 font-serif text-2xl">Why the distinction matters</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              A policy proposal may recommend an objective without
              itself creating an enforceable legal obligation.
              Legislation, by contrast, derives its legal effect
              from the authority and procedure under which it is made.
              A policy objective should therefore not be presented
              as an existing legal requirement unless the law supports it.
            </p>

            <div className="mt-8 border-l-2 border-[#b69a65] bg-[#fbf9f4] p-6">
              <p className="font-serif text-xl leading-8">
                Policy explains what should change and why.
                Legislation establishes the legal framework
                through which certain changes may be implemented.
              </p>
            </div>
          </section>

          <section id="differences" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">02 · Document types</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Legislation and policy documents
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Legislative and policy work involves several different
              documents. Their purpose, legal status and preparation
              process depend on the institution and legal framework.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  title: "Bills",
                  description:
                    "Proposed legislation introduced through the applicable legislative process. A bill is not automatically an enacted law.",
                },
                {
                  title: "Acts and statutes",
                  description:
                    "Legislative instruments enacted by a competent legislature in accordance with the relevant constitutional and procedural requirements.",
                },
                {
                  title: "Rules and regulations",
                  description:
                    "Instruments made under delegated legal authority, subject to the parent legislation and applicable limits.",
                },
                {
                  title: "Amendment bills",
                  description:
                    "Proposals to modify, insert, substitute or repeal provisions in existing legislation.",
                },
                {
                  title: "Policy papers",
                  description:
                    "Documents explaining policy problems, objectives, options and recommendations.",
                },
                {
                  title: "White papers and consultation papers",
                  description:
                    "Documents used in some systems to explain proposals, invite feedback or present government policy positions.",
                },
                {
                  title: "Government resolutions and guidelines",
                  description:
                    "Administrative or policy instruments whose legal effect depends on their authority, content and applicable law.",
                },
                {
                  title: "Regulatory impact documents",
                  description:
                    "Assessments examining the expected costs, benefits, risks and implementation effects of proposed regulatory measures.",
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
              These categories are not interchangeable. The legal status
              of a document should be determined by its source, authority,
              form and applicable legal framework.
            </p>
          </section>

          <section id="principles" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">03 · Core principles</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Principles of legislative drafting
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Legislative language must communicate legal rules
              accurately and consistently. Ambiguity can create
              uncertainty about rights, duties, powers and procedures.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  title: "Clarity",
                  description:
                    "Use language that communicates the intended legal rule without unnecessary complexity.",
                },
                {
                  title: "Precision",
                  description:
                    "Define important terms and describe the scope of duties, powers and prohibitions accurately.",
                },
                {
                  title: "Consistency",
                  description:
                    "Use terminology, references and drafting conventions consistently throughout the instrument.",
                },
                {
                  title: "Coherence",
                  description:
                    "Ensure that individual provisions work together as part of a logical and complete framework.",
                },
                {
                  title: "Legal validity",
                  description:
                    "Keep the proposal within the constitutional, statutory and institutional authority available to the law-maker.",
                },
                {
                  title: "Practical enforceability",
                  description:
                    "Consider whether the legal rule can realistically be administered, monitored and enforced.",
                },
                {
                  title: "Accessibility",
                  description:
                    "Make legal requirements understandable to the people and institutions expected to use them.",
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

            <h3 className="mt-8 font-serif text-2xl">Avoid unnecessary complexity</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Long sentences, undefined expressions and excessive
              cross-references can make a provision difficult to apply.
              Use the simplest language that accurately expresses
              the intended legal effect.
            </p>
          </section>

          <section id="preparation" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">04 · Preparation</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Before drafting legislation
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Drafting should not begin with writing sections and clauses.
              First establish the problem, legislative objective,
              existing legal framework and authority to act.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Step 1: Identify the problem</h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Explain the issue that the proposed instrument is intended
              to address. Use evidence, research and relevant stakeholder
              information rather than relying on assumptions.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Step 2: Define the objective</h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              State what the proposal should achieve. The objective
              should be sufficiently specific to guide the selection
              of legal measures and later evaluation.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Step 3: Examine existing law</h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Identify relevant constitutional provisions, legislation,
              rules, regulations and existing institutional arrangements.
              Consider whether the problem can be addressed through
              existing powers or whether legislative change is necessary.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Step 4: Confirm legal authority</h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Determine which legislature or authority has competence
              to make the proposed change. Examine constitutional
              distribution of powers, enabling provisions and
              applicable procedural requirements.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Step 5: Examine alternative approaches</h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Consider whether the objective can be achieved through
              administrative action, guidance, incentives, voluntary
              standards, existing legislation or new legal provisions.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Step 6: Identify implementation requirements</h3>
            <p className="mt-3 leading-8 text-[#172b3a]/70">
              Consider responsible institutions, funding, staffing,
              enforcement, reporting and the practical ability to
              implement the proposed measures.
            </p>

            <div className="mt-8 border border-[#b69a65]/30 bg-[#fbf9f4] p-7">
              <h3 className="font-serif text-xl">Pre-drafting checklist</h3>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#172b3a]/65">
                {[
                  "The policy or legal problem is clearly identified.",
                  "The intended objective is defined.",
                  "The existing legal framework has been examined.",
                  "The relevant legislative authority is identified.",
                  "Alternative approaches have been considered.",
                  "Affected groups and institutions are identified.",
                  "Implementation and enforcement issues are considered.",
                  "The need for legislative change is explained.",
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
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">05 · Legislative structure</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Structure of legislative documents
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              The organisation of a legislative instrument depends
              on its subject, legal system and prescribed drafting
              conventions. The following describes common structural
              elements found in many legislative instruments.
            </p>

            <div className="mt-8 space-y-3">
              {[
                ["01", "Title", "Identifies the legislative instrument."],
                ["02", "Preamble or introductory material", "May explain the background or authority where the applicable legislative format uses it."],
                ["03", "Preliminary provisions", "May address short title, commencement, extent and application."],
                ["04", "Definitions and interpretation", "Explains terms used throughout the instrument where necessary."],
                ["05", "Substantive provisions", "Establishes rights, duties, powers, prohibitions and regulatory requirements."],
                ["06", "Administrative framework", "Identifies relevant authorities, responsibilities and institutional arrangements."],
                ["07", "Procedural provisions", "Sets out processes, applications, notices, decisions and review mechanisms where required."],
                ["08", "Compliance and enforcement", "Addresses monitoring, enforcement powers and consequences where authorised."],
                ["09", "Miscellaneous and supplementary provisions", "May include rule-making powers, transitional arrangements and related matters."],
                ["10", "Schedules", "Contains supplementary material such as forms, lists, tables or technical details where appropriate."],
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

            <p className="mt-7 text-sm leading-7 text-[#172b3a]/55">
              Not every instrument requires every element. The applicable
              jurisdiction's legislative drafting conventions and
              prescribed formats must be followed.
            </p>
          </section>

          <section id="provisions" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">06 · Drafting provisions</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Drafting sections and provisions
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Individual provisions must work together to create a
              clear legal framework. Each section should have a
              defined purpose and should be consistent with the
              instrument as a whole.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Use precise operative language</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Identify who is required or permitted to do something,
              what action is involved, when the obligation applies
              and any relevant conditions or exceptions.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#b69a65]/40 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Illustrative provision</p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                  "The designated authority shall publish the annual
                  report within the period prescribed by the applicable rules."
                </p>
              </div>
              <div className="border border-[#172b3a]/10 bg-[#fbf9f4] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#172b3a]/40">Less precise provision</p>
                <p className="mt-4 text-sm leading-7 text-[#172b3a]/70">
                  "The authority should publish reports as soon as possible."
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-[#172b3a]/55">
              The first example is only an illustration of greater
              specificity. Actual drafting must define the authority,
              reporting obligation and applicable period accurately.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Define important terms</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Definitions should clarify terms that are essential to
              the instrument. Avoid definitions that are unnecessarily
              broad, circular or inconsistent with established legal usage.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Identify rights, duties and powers</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Clearly distinguish between a person's right, an
              authority's power and a person's legal obligation.
              Each should have an appropriate legal basis and scope.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Address exceptions and safeguards</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Consider whether exceptions, procedural safeguards,
              review mechanisms or transitional arrangements are
              needed. Their inclusion should reflect the policy
              objective and applicable legal requirements.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Use cross-references carefully</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              References to other sections or legal instruments
              should be accurate and easy to follow. Check that
              amendments and renumbering do not leave outdated
              cross-references in the document.
            </p>
          </section>

          <section id="policy" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">07 · Policy development</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Drafting policy documents
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A policy document explains a problem and proposes
              a reasoned response. It should connect evidence,
              objectives, available options and implementation
              arrangements.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Typical structure of a policy paper</h3>

            <div className="mt-7 space-y-3">
              {[
                ["01", "Executive summary", "Briefly presents the problem, main findings and recommendations."],
                ["02", "Background and context", "Explains the issue and the circumstances that led to the proposal."],
                ["03", "Problem statement", "Defines the specific problem supported by relevant evidence."],
                ["04", "Policy objectives", "States what the proposed policy intends to achieve."],
                ["05", "Existing framework", "Examines current policies, institutions and legal arrangements."],
                ["06", "Policy options", "Identifies alternative approaches and compares their implications."],
                ["07", "Preferred approach", "Explains the recommended option and why it is preferred."],
                ["08", "Implementation plan", "Identifies responsibilities, resources, stages and timelines."],
                ["09", "Monitoring and evaluation", "Explains how progress and outcomes will be assessed."],
                ["10", "Conclusion", "Summarises the proposal and decisions required."],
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

            <h3 className="mt-8 font-serif text-2xl">Compare policy options</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              A policy paper should not assume that the first proposed
              solution is necessarily the best. Consider the advantages,
              disadvantages, cost, feasibility and likely consequences
              of realistic alternatives.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {[
                ["Option A", "Maintain the existing framework", "Assess whether current arrangements are adequate."],
                ["Option B", "Administrative reform", "Consider changes through existing powers or institutional processes."],
                ["Option C", "Legislative change", "Examine whether new or amended legal provisions are necessary."],
              ].map(([title, subtitle, description]) => (
                <div key={title} className="border border-[#b69a65]/30 bg-[#fbf9f4] p-5">
                  <span className="text-xs font-semibold text-[#9b8050]">{title}</span>
                  <h3 className="mt-3 font-serif text-lg">{subtitle}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#172b3a]/60">{description}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="consultation" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">08 · Impact and consultation</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Consultation and impact assessment
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              A legislative or policy proposal may affect individuals,
              businesses, public institutions and communities.
              Consultation and impact assessment can help identify
              practical problems before a proposal is finalised.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Identify affected stakeholders</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Individuals and communities affected by the proposal.</li>
              <li>• Government departments and public authorities.</li>
              <li>• Businesses and regulated organisations.</li>
              <li>• Civil society organisations and professional bodies.</li>
              <li>• Experts, researchers and implementation partners.</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">Consider likely impacts</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                ["Legal impact", "Compatibility with constitutional requirements, existing legislation and legal rights."],
                ["Financial impact", "Implementation costs, administrative expenditure and funding requirements."],
                ["Social impact", "Effects on different groups, accessibility and distribution of benefits or burdens."],
                ["Administrative impact", "Institutional capacity, staffing, systems and operational requirements."],
                ["Economic impact", "Effects on businesses, markets, employment and economic activity."],
                ["Environmental impact", "Potential effects on the environment where relevant to the proposal."],
              ].map(([title, description]) => (
                <div key={title} className="border border-[#172b3a]/10 bg-[#fbf9f4] p-5">
                  <h3 className="font-serif text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#172b3a]/60">{description}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-8 font-serif text-2xl">Evaluate implementation</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Identify who will implement the proposal, what resources
              are needed, how compliance will be monitored and whether
              institutions have the necessary capacity.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Use consultation responsibly</h3>
            <p className="mt-4 leading-8 text-[#172b3a]/70">
              Consultation should be designed around the proposal's
              likely effects and the people affected. Record feedback,
              assess competing views and explain how significant
              concerns have been considered. Consultation does not
              automatically mean every suggestion must be accepted.
            </p>
          </section>

          <section id="review" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">09 · Quality control</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Reviewing legislative and policy drafts
            </h2>

            <p className="mt-6 leading-8 text-[#172b3a]/70">
              Review should test whether the document achieves its
              objective, uses legally sound language and can be
              implemented in practice. A draft may be linguistically
              clear but still contain legal or policy weaknesses.
            </p>

            <h3 className="mt-8 font-serif text-2xl">Legislative review</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Is the proposed provision within the authority of the law-maker?</li>
              <li>• Does it align with the constitutional and statutory framework?</li>
              <li>• Are rights, duties, powers and procedures clearly expressed?</li>
              <li>• Are definitions and cross-references consistent?</li>
              <li>• Are exceptions and safeguards adequately considered?</li>
              <li>• Can the provision be administered and enforced?</li>
              <li>• Are commencement and transitional arrangements clear?</li>
            </ul>

            <h3 className="mt-8 font-serif text-2xl">Policy review</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#172b3a]/65">
              <li>• Is the problem supported by evidence?</li>
              <li>• Are objectives clear and measurable where appropriate?</li>
              <li>• Have realistic alternatives been evaluated?</li>
              <li>• Are costs, benefits and risks adequately considered?</li>
              <li>• Have affected stakeholders been identified?</li>
              <li>• Are responsibilities and resources clearly allocated?</li>
              <li>• Is there a workable monitoring and evaluation plan?</li>
            </ul>

            <div className="mt-8 border border-[#b69a65]/30 bg-[#fbf9f4] p-7">
              <h3 className="font-serif text-xl">Final quality checklist</h3>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#172b3a]/65">
                {[
                  "The objective is clear and consistent throughout.",
                  "The legal authority and existing framework have been checked.",
                  "Terminology is precise and used consistently.",
                  "The document follows the required drafting conventions.",
                  "Implementation and enforcement are realistically considered.",
                  "Relevant evidence and sources are accurately referenced.",
                  "Potential impacts and risks have been assessed.",
                  "The document has undergone appropriate legal and policy review.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-[#b69a65]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="mistakes" className="scroll-mt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">10 · Common mistakes</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Common drafting mistakes
            </h2>

            <div className="mt-7 space-y-4">
              {[
                [
                  "Starting with provisions before defining the problem",
                  "Establish the policy objective and legal context before drafting operative clauses.",
                ],
                [
                  "Confusing policy proposals with existing law",
                  "Clearly distinguish recommendations, administrative guidance and enforceable legal requirements.",
                ],
                [
                  "Using vague legal language",
                  "Specify the responsible person, required action, relevant conditions and applicable time period.",
                ],
                [
                  "Ignoring constitutional authority",
                  "Check the legal competence and limits of the institution making the proposed instrument.",
                ],
                [
                  "Overlooking existing legislation",
                  "Review the current framework to avoid duplication, inconsistency or unnecessary new provisions.",
                ],
                [
                  "Ignoring implementation costs",
                  "Assess the resources, staffing and institutional capacity needed to operate the proposal.",
                ],
                [
                  "Failing to consider affected stakeholders",
                  "Identify who will be affected and examine relevant concerns and practical consequences.",
                ],
                [
                  "Using inconsistent terminology",
                  "Maintain consistent definitions, expressions, references and numbering throughout the instrument.",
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
              Practical policy and legislative drafting exercise
            </h2>

            <div className="mt-7 border border-[#b69a65]/40 bg-[#fbf9f4] p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9b8050]">Scenario</span>
              <h3 className="mt-4 font-serif text-2xl">
                Improving access to public grievance services
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                A public authority has received complaints that
                citizens face difficulties submitting and tracking
                grievances. Some people have limited internet access,
                while others report delays and uncertainty about
                the status of their complaints.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#172b3a]/65">
                The authority is considering a policy proposal to
                improve the accessibility, transparency and
                responsiveness of its grievance system.
              </p>

              <h4 className="mt-7 font-medium">Your task</h4>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#172b3a]/70">
                <li>Define the problem using the available information.</li>
                <li>Identify the groups and institutions affected.</li>
                <li>Develop clear policy objectives.</li>
                <li>Consider administrative reform and legislative change as separate options.</li>
                <li>Identify possible legal authority and existing procedures.</li>
                <li>Consider costs, accessibility, staffing and implementation.</li>
                <li>Prepare a structured policy paper with recommendations.</li>
                <li>If legislative change is necessary, outline the provisions that may be required.</li>
              </ol>

              <details className="mt-8 border-t border-[#172b3a]/10 pt-5">
                <summary className="cursor-pointer text-sm font-semibold text-[#9b8050]">
                  Reveal a suggested policy outline
                </summary>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#172b3a]/65">
                  <p>
                    <strong className="text-[#172b3a]">Problem:</strong>{" "}
                    Citizens experience difficulty accessing the
                    grievance process and receiving timely information
                    about the status of complaints.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Objectives:</strong>{" "}
                    Improve accessibility, provide clearer tracking
                    information and strengthen institutional
                    accountability.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Policy options:</strong>{" "}
                    Improve the existing administrative process,
                    introduce accessible digital and offline channels,
                    or examine whether additional legal requirements
                    are necessary.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Implementation:</strong>{" "}
                    Consider designated responsibilities, staff
                    training, accessible communication, record
                    management and monitoring arrangements.
                  </p>
                  <p>
                    <strong className="text-[#172b3a]">Possible legislative questions:</strong>{" "}
                    If a legal change is proposed, examine whether
                    provisions are needed concerning submission,
                    acknowledgement, tracking, response periods,
                    review mechanisms and accountability.
                  </p>
                  <p>
                    This is a hypothetical policy exercise. It does
                    not establish that new legislation is necessary
                    or that a particular authority has the power to
                    adopt these measures.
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
                  question: "1. What is the main purpose of legislative drafting?",
                  options: [
                    "To prepare academic essays",
                    "To express legal rules through a formal legislative instrument",
                    "To publish policy recommendations only",
                    "To replace judicial decisions",
                  ],
                  answer: "To express legal rules through a formal legislative instrument.",
                  explanation:
                    "Legislative drafting converts an authorised legislative objective into structured legal provisions.",
                },
                {
                  question: "2. What is the main function of a policy paper?",
                  options: [
                    "To automatically create enforceable law",
                    "To explain a problem, evaluate options and present recommendations",
                    "To replace every existing statute",
                    "To determine the outcome of court proceedings",
                  ],
                  answer: "To explain a problem, evaluate options and present recommendations.",
                  explanation:
                    "A policy paper supports decision-making by examining the problem and possible approaches.",
                },
                {
                  question: "3. What should happen before drafting legislative provisions?",
                  options: [
                    "The problem and legislative objective should be identified",
                    "All definitions should be written immediately",
                    "Implementation should be ignored",
                    "The existing legal framework should be avoided",
                  ],
                  answer: "The problem and legislative objective should be identified.",
                  explanation:
                    "A clear problem and objective guide the legal research, choice of approach and structure of the proposal.",
                },
                {
                  question: "4. Why is legislative precision important?",
                  options: [
                    "It makes provisions longer",
                    "It avoids the need for legal review",
                    "It helps clarify the scope and operation of legal rules",
                    "It removes all exceptions from legislation",
                  ],
                  answer: "It helps clarify the scope and operation of legal rules.",
                  explanation:
                    "Precise language helps identify who is affected, what is required and under which conditions.",
                },
                {
                  question: "5. What is the purpose of an impact assessment?",
                  options: [
                    "To examine potential consequences of a proposal",
                    "To guarantee that a policy will succeed",
                    "To replace stakeholder consultation in every case",
                    "To avoid considering implementation costs",
                  ],
                  answer: "To examine potential consequences of a proposal.",
                  explanation:
                    "Impact assessment helps evaluate likely costs, benefits, risks and implementation effects.",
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
              <li>• Legislative drafting converts authorised objectives into formal legal provisions.</li>
              <li>• Policy drafting examines problems, objectives and possible approaches.</li>
              <li>• Legislative proposals must be consistent with the applicable constitutional and legal framework.</li>
              <li>• Clear, precise and consistent language is essential for effective provisions.</li>
              <li>• Policy documents should consider evidence, alternatives, costs and implementation.</li>
              <li>• Consultation, impact assessment and careful review can improve the quality of proposals.</li>
            </ul>
          </section>

          <div className="border-t border-[#172b3a]/10 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b8050]">
              Content and review note
            </p>
            <p className="mt-4 text-sm leading-7 text-[#172b3a]/55">
              This is an introductory educational resource, not legal
              advice or an official legislative drafting manual.
              Legislative forms, terminology, constitutional authority,
              consultation procedures and impact assessment requirements
              vary across jurisdictions and institutions. The examples
              are illustrative and are not proposed legislation.
              Actual legislative and policy documents require
              verification against current legal frameworks,
              institutional drafting conventions and appropriate
              specialist review.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-5 border-t border-[#172b3a]/10 pt-8 sm:flex-row sm:items-center">
            <Link
              href="/professional-legal-drafting/legal-memoranda-and-opinions"
              className="text-sm text-[#172b3a]/60 transition hover:text-[#9b8050]"
            >
              ← Previous: Legal Memoranda and Opinions
            </Link>
            <Link
              href="/professional-legal-drafting/reviewing-and-editing-legal-documents"
              className="inline-flex items-center justify-center bg-[#172b3a] px-6 py-4 text-sm font-medium text-[#f6f3eb] transition hover:bg-[#294456]"
            >
              Next: Reviewing and Editing Legal Documents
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
