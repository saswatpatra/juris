"use client";

import { useMemo, useState } from "react";

const sections = [
  {
    number: "01",
    title: "Academic Legal Writing",
    description:
      "Practical references for legal essays, research papers, case comments and other forms of academic legal writing.",
    tags: ["Essays", "Research papers", "Case comments"],
    href: "/academic-writing",
    featured: true,
  },
  {
    number: "02",
    title: "Legal Research",
    description:
      "Explore legal research methods, source identification, case-law analysis and the use of legislation and legal authorities.",
    tags: ["Case law", "Legislation", "Methodology"],
    href: "/legal-research-hub",
  },
  {
    number: "03",
    title: "Citation & Referencing",
    description:
      "Find guidance on legal citation styles, footnotes, referencing conventions and citing legal authorities accurately.",
    tags: ["ILI", "OSCOLA", "Bluebook"],
    href: "/citation-and-referencing",
  },
  {
    number: "04",
    title: "Moot Court Resources",
    description:
      "Explore moot memorial structure, written submissions, oral arguments, legal authorities and competition preparation.",
    tags: ["Memorials", "Oral arguments", "Preparation"],
    href: "/moot-court",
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
          <a href="/legal-research-hub">Legal Research</a>
          <a href="/citation-and-referencing">Citation & Referencing</a>
          <a href="/moot-court">Moot Court</a>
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
              A REFERENCE FOR ACADEMIC LEGAL WORK
            </div>

            <h1>
              Think clearly.
              <br />
              Research deeply.
              <br />
              <em>Write with purpose.</em>
            </h1>

            <p className="hero-description">
              A practical reference platform for academic legal writing,
              research, citation and moot court work. Find clear guidance,
              useful examples and resources to support your work.
            </p>

            <div className="hero-actions">
              <a className="button-primary" href="#explore">
                Explore JurisGuide <span>↗</span>
              </a>
            </div>

            <div className="hero-note">
              <span className="note-dot" />
              Built with an India-first perspective and a wider legal outlook.
            </div>
          </div>

          <div
            className="hero-visual"
            aria-label="Editorial legal research illustration"
          >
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
              <span>ACADEMIC LEGAL REFERENCE</span>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>EXPLORE THE COLLECTION</span>
          <a href="#explore">SCROLL TO DISCOVER ↓</a>
        </div>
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
            Explore four areas of academic legal work, each bringing together
            practical guidance, useful references and relevant resources.
          </p>
        </div>

        <div className="section-search">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Find a topic, format or resource..."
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
                <span>{section.number} / 04</span>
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
          <span>FOCUSED REFERENCES. PRACTICAL GUIDANCE.</span>
          <span>01 — 04</span>
        </div>
      </section>

      <section className="closing-section" id="closing">
        <span className="section-kicker">
          A REFERENCE FOR ACADEMIC LEGAL WORK
        </span>
        <h2>
          The law is complex.
          <br />
          <em>Finding the right guidance shouldn&apos;t be.</em>
        </h2>
        <a className="button-light" href="#explore">
          Explore JurisGuide <span>↗</span>
        </a>
      </section>

      <footer className="site-footer">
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
              A reference platform for academic legal writing, research,
              citation and moot court resources.
            </p>
          </div>

          <div className="footer-column">
            <h4>EXPLORE</h4>
            <a href="/academic-writing">Academic Legal Writing</a>
            <a href="/legal-research-hub">Legal Research</a>
            <a href="/citation-and-referencing">Citation & Referencing</a>
            <a href="/moot-court">Moot Court Resources</a>
          </div>

          <div className="footer-column">
            <h4>JURISGUIDE</h4>
            <a href="#top">About the platform</a>
            <a href="mailto:contact@jurisguide.in">Contact</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2027 JURISGUIDE.</span>
          <span>ACADEMIC LEGAL WRITING. THOUGHTFUL RESEARCH.</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}
