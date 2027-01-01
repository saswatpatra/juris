"use client";

import { useMemo, useState } from "react";

const sections = [
  {
    number: "01",
    title: "Academic Legal Writing",
    description:
      "Learn to develop clear, structured and persuasive legal writing, from your first essay to a research paper.",
    tags: ["Essays", "Research papers", "Case comments"],
    href: "/academic-writing",
    featured: true,
  },
  {
    number: "02",
    title: "Citation Centre",
    description:
      "Understand legal citation styles, footnotes, referencing rules and how to cite legal authorities correctly.",
    tags: ["ILI", "OSCOLA", "Bluebook"],
    href: "/citation-and-referencing",
  },
  {
    number: "03",
    title: "Legal Research Hub",
    description:
      "Build a research method, locate legal authorities and learn how to analyse judgments and legislation.",
    tags: ["Case law", "Legislation", "Methodology"],
    href: "/legal-research-hub",
  },
  {
    number: "04",
    title: "Professional Legal Drafting",
    description:
      "Understand the structure, language and practical purpose of commonly used legal documents.",
    tags: ["Legal notices", "Agreements", "Petitions"],
    href: "/professional-legal-drafting",
  },
  {
    number: "05",
    title: "Moot Court",
    description:
      "Explore memorial writing, oral submissions, authorities and the essentials of moot court preparation.",
    tags: ["Memorials", "Oral arguments", "Preparation"],
    href: "/moot-court",
  },
  {
    number: "06",
    title: "Learning Centre",
    description:
      "Build your understanding through interactive exercises, simulations and practical assessments.",
    tags: ["Practice tools", "Exercises", "Assessments"],
    href: "/learning-centre",
  },
];

const tasks = [
  {
    title: "Write a legal essay",
    detail: "Understand structure, argument and academic tone.",
    href: "/academic-writing/legal-essays",
    number: "01",
  },
  {
    title: "Cite a court judgment",
    detail: "Learn citation formats and source verification.",
    href: "/citation-and-referencing/practical-citation-exercises",
    number: "02",
  },
  {
    title: "Find relevant case law",
    detail: "Search for judgments and identify legal principles.",
    href: "/legal-research-hub/finding-and-evaluating-research-sources",
    number: "03",
  },
  {
    title: "Prepare a legal document",
    detail: "Explore drafting principles and document structures.",
    href: "/professional-legal-drafting/foundations-of-legal-drafting",
    number: "04",
  },
];

export default function Home() {
  const [search, setSearch] = useState("");

  const filteredSections = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return sections;

    return sections.filter((section) =>
      [
        section.title,
        section.description,
        ...section.tags,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [search]);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="/" aria-label="JurisGuide home">
          <span className="brand-mark">J</span>
          <span className="brand-name">
            juris<span>guide</span>
            <small>THE LEGAL WRITING & RESEARCH COMPANION</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="/academic-writing">Writing Guides</a>
          <a href="/legal-research-hub">Research Hub</a>
          <a href="/citation-and-referencing">Citation Centre</a>
          <a href="#resources">Resources</a>
        </nav>

        <a className="header-cta" href="#explore">
          Explore the platform <span>↗</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              A BETTER WAY TO APPROACH LEGAL WORK
            </div>

            <h1>
              Think clearly.
              <br />
              Research deeply.
              <br />
              <em>Write with purpose.</em>
            </h1>

            <p className="hero-description">
              A practical learning and research space for the art of legal
              writing. Understand the process, find the right resources and
              build skills that go beyond the classroom.
            </p>

            <div className="hero-actions">
              <a className="button-primary" href="#explore">
                Explore JurisGuide <span>↗</span>
              </a>
              <a className="text-link" href="/academic-writing/understanding-legal-writing">
                New to legal writing? <span>Start here →</span>
              </a>
            </div>

            <div className="hero-note">
              <span className="note-dot" />
              Built with an India-first perspective and a wider legal outlook.
            </div>
          </div>

          <div className="hero-visual" aria-label="Editorial legal research illustration">
            <div className="visual-topline">
              <span>THE PRACTICE OF LEGAL THINKING</span>
              <span>EST. 2026</span>
            </div>

            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="visual-document">
              <div className="document-top">
                <span>JURISGUIDE / FIELD NOTES</span>
                <span>01 — 04</span>
              </div>
              <div className="document-rule" />
              <div className="document-kicker">THE FOUNDATION</div>
              <div className="document-heading">
                The anatomy
                <br />
                of a legal
                <br />
                <i>argument.</i>
              </div>
              <div className="document-lines">
                <span />
                <span />
                <span />
              </div>
              <div className="document-footer">
                <span>RESEARCH · REASON · WRITE</span>
                <span>01</span>
              </div>
            </div>

            <div className="floating-note note-left">
              <span className="floating-symbol">§</span>
              <div>
                <strong>Substance</strong>
                <small>Before style</small>
              </div>
            </div>

            <div className="floating-note note-right">
              <span className="floating-symbol">✳</span>
              <div>
                <strong>Precision</strong>
                <small>In every detail</small>
              </div>
            </div>

            <div className="visual-caption">
              <span>01 / THE ART OF LEGAL WRITING</span>
              <span>AN OPEN LEARNING SPACE</span>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>EXPLORE WHAT YOU NEED</span>
          <a href="#explore">SCROLL TO DISCOVER ↓</a>
        </div>
      </section>

      <section className="beginner-strip" id="beginner">
        <div className="beginner-icon">↗</div>
        <div className="beginner-copy">
          <span className="section-kicker">YOUR STARTING POINT</span>
          <h2>Legal writing feels complicated? Start with the fundamentals.</h2>
          <p>
            Understand the basics before worrying about formats, footnotes
            and formal language.
          </p>
        </div>
        <a
          href="/academic-writing/understanding-legal-writing"
          className="beginner-link"
        >
          Find your starting point <span>→</span>
        </a>
      </section>

      <section className="explore-section section-pad" id="explore">
        <div className="section-heading">
          <div>
            <span className="section-kicker">THE JURISGUIDE COLLECTION</span>
            <h2>
              Explore the
              <br />
              <em>discipline.</em>
            </h2>
          </div>
          <p>
            Different tasks demand different skills. Explore focused
            learning spaces designed around the work you want to do.
          </p>
        </div>

        <div className="section-search">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Find a topic, skill or resource..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search platform sections"
          />
          <span className="search-hint">FILTER TOPICS</span>
        </div>

        <div className="collection-grid">
          {filteredSections.map((section) => (
            <a
              href={section.href}
              key={section.number}
              className={`collection-card ${
                section.featured ? "collection-featured" : ""
              }`}
            >
              <div className="card-topline">
                <span>{section.number} / 06</span>
                <span className="card-arrow">↗</span>
              </div>
              <h3>{section.title}</h3>
              <p>{section.description}</p>
              <div className="tag-list">
                {section.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </a>
          ))}
          {filteredSections.length === 0 && (
            <div className="no-results">
              No matching sections. Try another keyword.
            </div>
          )}
        </div>

        <div className="collection-footer">
          <span>MORE THAN A LIBRARY. A WAY TO LEARN THE WORK.</span>
          <span>01 — 06</span>
        </div>
      </section>

      <section className="task-section" id="writing">
        <div className="task-intro">
          <span className="section-kicker">START WITH A TASK</span>
          <h2>
            What are you
            <br />
            trying to <em>do?</em>
          </h2>
          <p>
            You don&apos;t always need to browse an entire subject. Sometimes you
            just need to solve one specific problem.
          </p>
          <a className="text-link dark-link" href="#explore">
            Browse all learning areas <span>→</span>
          </a>
        </div>

        <div className="task-list">
          {tasks.map((task) => (
            <a href={task.href} className="task-item" key={task.number}>
              <span className="task-number">{task.number}</span>
              <div>
                <h3>{task.title}</h3>
                <p>{task.detail}</p>
              </div>
              <span className="task-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="editorial-section section-pad" id="resources">
        <div className="editorial-label">
          <span className="section-kicker">FROM THE EDITORIAL DESK</span>
          <span>SELECTED READING / 001</span>
        </div>

        <div className="editorial-layout">
          <div className="editorial-main">
            <div className="editorial-art">
              <div className="art-circle circle-one" />
              <div className="art-circle circle-two" />
              <div className="art-text">
                <span>READ WITH INTENT</span>
                <strong>Research</strong>
                <i>is a process.</i>
                <span>QUESTION · INVESTIGATE · ANALYSE</span>
              </div>
              <span className="art-index">JG / 001</span>
            </div>
            <div className="editorial-main-copy">
              <span className="section-kicker">FEATURED TOPIC</span>
              <h2>Good legal writing begins long before the first sentence.</h2>
              <p>
                Before you write, you need a question worth answering, sources
                worth examining and an argument worth developing. Learn how
                these pieces fit together.
              </p>
              <a
                href="/legal-research-hub/understanding-legal-research"
                className="text-link"
              >
                Explore legal research <span>→</span>
              </a>
            </div>
          </div>

          <aside className="editorial-aside">
            <div className="aside-heading">
              <span>THE READING LIST</span>
              <span>02 ITEMS</span>
            </div>
            <a
              href="/academic-writing/legal-reasoning-and-analysis"
              className="reading-item"
            >
              <span className="reading-number">01</span>
              <div>
                <small>WRITING FUNDAMENTALS</small>
                <h3>Building a clear and persuasive legal argument</h3>
                <span>EXPLORE TOPIC ↗</span>
              </div>
            </a>
            <a
              href="/citation-and-referencing/understanding-citations"
              className="reading-item"
            >
              <span className="reading-number">02</span>
              <div>
                <small>CITATION BASICS</small>
                <h3>Why legal citations are more than footnotes</h3>
                <span>EXPLORE TOPIC ↗</span>
              </div>
            </a>
            <div className="editorial-aside-note">
              Carefully developed resources, supported by relevant sources
              and editorial review.
            </div>
          </aside>
        </div>
      </section>

      <section className="principles-section" id="research">
        <div className="principles-heading">
          <span className="section-kicker">THE JURISGUIDE APPROACH</span>
          <h2>
            Learn the method.
            <br />
            <em>Not just the format.</em>
          </h2>
        </div>
        <div className="principles-grid">
          <div>
            <span>01</span>
            <h3>Understand</h3>
            <p>Learn why a document or method exists before learning its structure.</p>
          </div>
          <div>
            <span>02</span>
            <h3>Examine</h3>
            <p>Study examples, legal sources and the reasoning behind good work.</p>
          </div>
          <div>
            <span>03</span>
            <h3>Apply</h3>
            <p>Use practical guidance, model documents and tools to develop your skills.</p>
          </div>
        </div>
      </section>

      <section className="closing-section" id="citation">
        <span className="section-kicker">A MORE THOUGHTFUL WAY TO LEARN</span>
        <h2>
          The law is complex.
          <br />
          <em>Your learning space shouldn&apos;t be.</em>
        </h2>
        <a className="button-light" href="#explore">
          Find your way around <span>↗</span>
        </a>
      </section>

      <footer className="site-footer" id="moot-court">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand footer-logo" href="/">
              <span className="brand-mark">J</span>
              <span className="brand-name">
                juris<span>guide</span>
                <small>THE LEGAL WRITING & RESEARCH COMPANION</small>
              </span>
            </a>
            <p>
              A learning and research space for developing better legal
              writing, research and practical skills.
            </p>
          </div>

          <div className="footer-column">
            <h4>EXPLORE</h4>
            <a href="/academic-writing">Writing Guides</a>
            <a href="/legal-research-hub">Research Hub</a>
            <a href="/citation-and-referencing">Citation Centre</a>
          </div>

          <div className="footer-column">
            <h4>PRACTICE</h4>
            <a href="/professional-legal-drafting">Legal Drafting</a>
            <a href="/moot-court">Moot Court</a>
            <a href="/learning-centre">Learning Centre</a>
          </div>

          <div className="footer-column">
            <h4>JURISGUIDE</h4>
            <a href="#top">About the platform</a>
            <a href="#resources">Editorial approach</a>
            <a href="mailto:contact@jurisguide.in">Contact</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 JURISGUIDE. WORKING NAME.</span>
          <span>INDEPENDENT LEARNING. THOUGHTFUL RESEARCH.</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}
