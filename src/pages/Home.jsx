import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Check,
  Copy,
  Crosshair,
  Mail,
  MessageSquare,
  Network,
  Server,
} from "lucide-react";
import styles from "./Home.module.css";

const EMAIL = "mansuriman18@gmail.com";

const FILTERS = [
  { id: "all", label: "All (5)" },
  { id: "ai", label: "Applied AI (2)" },
  { id: "fullstack", label: "Full-Stack (3)" },
  { id: "backend", label: "Backend & APIs (4)" },
];

const PROJECTS = [
  {
    id: "jobmatch",
    featured: true,
    categories: ["ai", "fullstack", "backend"],
    badge: "Flagship System",
    meta: "Applied AI · Dual-Service Architecture",
    title: "JobMatch — AI-Powered Job Recommendation Platform",
    description:
      "Ingests job listings and ranks them against a candidate's skills, experience, and preferences. Separates core Express/TypeScript business logic from a dedicated FastAPI AI service that chunks descriptions, generates embeddings, and runs vector similarity search.",
    highlights: [
      "Server-to-server HTTP communication protected by API key; browser never calls the AI service directly.",
      "Background indexing pipeline for unembedded jobs persisted with PostgreSQL & Prisma, verified with Jest & Supertest.",
    ],
    tags: ["TypeScript", "FastAPI", "PostgreSQL", "Gemini API", "Jest"],
    flow: [
      { name: "React Client", meta: "JWT Auth" },
      { name: "Express / TypeScript API", meta: "Prisma + PG" },
      { name: "FastAPI AI Service", meta: "Gemini Vectors", highlight: true },
    ],
    actions: [
      {
        label: "View live demo",
        href: "https://client-eosin-mu-85.vercel.app",
        variant: "primary",
        external: true,
      },
      {
        label: "Inspect API repo",
        href: "https://github.com/mansuur-iman/jobmatch",
        variant: "secondary",
      },
      {
        label: "Inspect AI repo",
        href: "https://github.com/mansuur-iman/jobmatch-ai",
        variant: "secondary",
      },
    ],
  },
  {
    id: "blog",
    categories: ["backend"],
    meta: "Backend & RBAC",
    icon: Server,
    title: "Blog API — Role-Based Content Backend",
    description:
      "Single REST API serving two independently deployed clients: a public reader application and an author dashboard with JWT authentication and strict role-based authorization.",
    detail:
      "Supports draft/publish workflows, keyword search, pagination, comment endpoints, bcrypt password hashing, and express-validator request validation.",
    tags: ["Node.js", "Express", "PostgreSQL", "Prisma", "JWT"],
    actions: [
      {
        label: "View live demo",
        href: "https://blog-reader-five.vercel.app/",
        variant: "primary",
        external: true,
      },
    ],

    caseStudyPath: "/projects/blog",
  },
  {
    id: "messaging-app",
    categories: ["fullstack", "backend"],
    meta: "Full-Stack · TypeScript",
    icon: MessageSquare,
    title: "ChatApp — Full-Stack Messaging Application",
    description:
      "End-to-end TypeScript messaging platform featuring account registration, JWT-protected routes, friend discovery, request workflows, private messaging, and personal notes.",
    detail:
      "Combines Zod schema validation and Prisma on the server with TanStack Query for server-state synchronization and Zustand for client state.",
    tags: ["React", "TypeScript", "Zod", "TanStack Query", "Zustand"],
    actions: [
      {
        label: "View live demo",
        href: "https://messaging-app-ashen-five.vercel.app",
        variant: "primary",
        external: true,
      },
    ],
    caseStudyPath: "/projects/messaging-app",
  },
  {
    id: "waldo",
    categories: ["fullstack", "backend"],
    meta: "Full-Stack · Server State",
    icon: Crosshair,
    title: "Where's Waldo — Timed Full-Stack Game",
    description:
      "Multi-image character-finding game with server-side coordinate validation that keeps hidden character positions out of client responses.",
    detail:
      "Enforces server-controlled level progression so players cannot skip images or submit out-of-sequence requests, paired with completion-time leaderboards.",
    tags: ["React", "Node.js", "PostgreSQL", "Prisma", "JWT"],
    actions: [
      {
        label: "View live demo",
        href: "https://wheres-waldo-fullstack.vercel.app",
        variant: "primary",
        external: true,
      },
    ],
    caseStudyPath: "/projects/waldo",
  },
  {
    id: "ai-research-agent",
    categories: ["ai"],
    meta: "Applied AI · Prototype",
    icon: BrainCircuit,
    title: "AI Research Agent — Tool-Using RAG Prototype",
    description:
      "Python agent prototype that retrieves context from a knowledge base, invokes live web search, and runs a calculator tool to ground research responses.",
    detail:
      "Explores structured tool-based task execution and combining retrieved RAG context with model-generated synthesis.",
    tags: ["Python", "LLM API", "RAG", "Web Search", "Tool Calling"],
    localNote: "Local research prototype",
    disabledLabel: "Private local build",
  },
];

const SKILL_GROUPS = [
  {
    title: "Backend & APIs",
    items:
      "JavaScript, TypeScript, Python, Node.js, Express.js, FastAPI, REST APIs, Zod",
  },
  {
    title: "Applied AI",
    items:
      "Google Gemini API, text embeddings, vector similarity search, retrieval-augmented generation (RAG), tool-using agents",
  },
  {
    title: "Data & Security",
    items:
      "PostgreSQL, SQL, Prisma ORM, JWT, bcrypt, API-key service auth, role-based access control (RBAC)",
  },
  {
    title: "Testing & Frontend",
    items:
      "Jest, Supertest, React, Vite, React Router, TanStack Query, Zustand, Git, Vercel, Render",
  },
];

function useCopyEmail() {
  const [copiedId, setCopiedId] = useState(null);

  const copy = (id) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).catch(() => {});
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 1800);
  };

  return { copiedId, copy };
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("all");
  const { copiedId, copy } = useCopyEmail();

  const visibleProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  return (
    <div id="top" className={styles.page}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrowMono}>
              NAIROBI, KENYA · OPEN TO INTERNSHIPS &amp; JUNIOR ROLES
            </span>
            <h1 className={styles.heroTitle}>
              Full-Stack &amp;
              <br />
              Applied AI Engineer
            </h1>
            <p className={styles.heroLead}>
              I build full-stack web apps and AI backends with Node.js,
              TypeScript, Python, FastAPI, and PostgreSQL. Most of my work
              focuses on auth, clean APIs, and tested backend services.
            </p>
            <div className={styles.heroActions}>
              <a href="#projects" className={styles.btnPrimaryLg}>
                <span>Explore featured projects</span>
                <ArrowDown size={18} aria-hidden="true" />
              </a>
              <button
                type="button"
                className={styles.btnSecondaryLg}
                onClick={() => copy("hero")}
              >
                {copiedId === "hero" ? (
                  <Check size={18} aria-hidden="true" />
                ) : (
                  <Copy size={18} aria-hidden="true" />
                )}
                <span>{copiedId === "hero" ? "Copied email" : EMAIL}</span>
              </button>
            </div>
          </div>

          <aside
            className={styles.profileCard}
            aria-label="Engineering profile"
          >
            <div className={styles.profileHeader}>
              <span className={styles.profileLabel}>Engineering Profile</span>
              <span className={styles.profilePeriod}>2025–PRESENT</span>
            </div>
            <dl className={styles.profileGrid}>
              <div className={styles.profileStat}>
                <dt className={styles.statTerm}>Core Stack</dt>
                <dd className={styles.statValue}>TS · Python</dd>
              </div>
              <div className={styles.profileStat}>
                <dt className={styles.statTerm}>AI Focus</dt>
                <dd className={styles.statValue}>RAG · Vectors</dd>
              </div>
              <div className={styles.profileStat}>
                <dt className={styles.statTerm}>Repositories</dt>
                <dd className={styles.statValue}>43+ on GitHub</dd>
              </div>
              <div className={styles.profileStat}>
                <dt className={styles.statTerm}>Degree</dt>
                <dd className={styles.statValue}>CIS · Dec 2027</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className={styles.section}>
        <div className={styles.sectionHeaderRow}>
          <div className={styles.sectionHeadingGroup}>
            <span className={styles.sectionEyebrow}>Selected Work</span>
            <h2 className={styles.sectionTitle}>
              Featured AI &amp; Full-Stack Projects
            </h2>
          </div>

          <div
            className={styles.filterGroup}
            role="group"
            aria-label="Filter projects by category"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`${styles.filterChip} ${
                    isSelected ? styles.filterChipActive : ""
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.projectsGrid}>
          {visibleProjects.map((project) => {
            if (project.featured) {
              return (
                <article
                  key={project.id}
                  className={`${styles.projectCard} ${styles.featuredCard}`}
                >
                  <div className={styles.featuredLayout}>
                    <div className={styles.featuredBody}>
                      <div className={styles.featuredBadgeRow}>
                        <span className={styles.badgePill}>
                          {project.badge}
                        </span>
                        <span className={styles.cardMonoMeta}>
                          {project.meta}
                        </span>
                      </div>

                      <h3 className={styles.featuredTitle}>{project.title}</h3>
                      <p className={styles.cardText}>{project.description}</p>

                      <ul className={styles.highlightList}>
                        {project.highlights.map((item) => (
                          <li key={item} className={styles.highlightItem}>
                            <Check
                              size={16}
                              className={styles.checkIcon}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className={styles.diagramPanel}>
                      <div className={styles.diagramHeader}>
                        <span className={styles.diagramLabel}>
                          Request &amp; Embedding Flow
                        </span>
                        <Network
                          size={18}
                          className={styles.cardIcon}
                          aria-hidden="true"
                        />
                      </div>

                      <div className={styles.flowStack}>
                        {project.flow.map((node, idx) => (
                          <div key={node.name} className={styles.flowNodeGroup}>
                            {idx > 0 && (
                              <div className={styles.flowArrow}>
                                <ArrowDown size={15} aria-hidden="true" />
                              </div>
                            )}
                            <div
                              className={`${styles.flowNode} ${
                                node.highlight ? styles.flowNodeHighlight : ""
                              }`}
                            >
                              <span className={styles.flowNodeTitle}>
                                {node.name}
                              </span>
                              <span className={styles.flowNodeMeta}>
                                {node.meta}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className={styles.tagRow}>
                        {project.tags.map((tag) => (
                          <span key={tag} className={styles.tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <footer className={styles.cardFooter}>
                    {project.actions.map((action) => (
                      <a
                        key={action.label}
                        href={action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          action.variant === "primary"
                            ? styles.btnPrimarySm
                            : styles.btnCardSecondary
                        }
                      >
                        <span>{action.label}</span>
                        {action.external && (
                          <ArrowUpRight size={14} aria-hidden="true" />
                        )}
                      </a>
                    ))}
                  </footer>
                </article>
              );
            }

            const IconComponent = project.icon;
            return (
              <article key={project.id} className={styles.projectCard}>
                <div className={styles.cardContent}>
                  <header className={styles.cardHeader}>
                    <div className={styles.cardMetaRow}>
                      <span className={styles.cardMonoMeta}>
                        {project.meta}
                      </span>
                      <IconComponent
                        size={18}
                        className={styles.cardIcon}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className={styles.cardTitle}>{project.title}</h3>
                  </header>

                  <p className={styles.cardText}>{project.description}</p>
                  <p className={styles.cardSubtext}>{project.detail}</p>

                  <div className={styles.tagRow}>
                    {project.tags.map((tag) => (
                      <span key={tag} className={styles.tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <footer
                  className={`${styles.cardFooter} ${
                    project.localNote ? styles.cardFooterSplit : ""
                  }`}
                >
                  {project.actions?.map((action) => (
                    <a
                      key={action.label}
                      href={action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        action.variant === "primary"
                          ? styles.btnPrimarySm
                          : styles.btnCardSecondary
                      }
                    >
                      <span>{action.label}</span>
                      {action.external && (
                        <ArrowUpRight size={14} aria-hidden="true" />
                      )}
                    </a>
                  ))}

                  {project.caseStudyPath && (
                    <Link
                      to={project.caseStudyPath}
                      className={styles.caseStudyLink}
                    >
                      Case study →
                    </Link>
                  )}

                  {project.localNote && (
                    <>
                      <span className={styles.cardMonoMeta}>
                        {project.localNote}
                      </span>
                      <button
                        type="button"
                        disabled
                        className={styles.btnDisabled}
                      >
                        {project.disabledLabel}
                      </button>
                    </>
                  )}
                </footer>
              </article>
            );
          })}
        </div>
      </section>

      {/* Technical Stack — Two-column ledger layout */}
      <section id="skills" className={styles.section}>
        <div className={styles.skillsLedgerGrid}>
          <div className={styles.sectionHeadingGroup}>
            <span className={styles.sectionEyebrow}>Capabilities</span>
            <h2 className={styles.sectionTitle}>Technical Stack</h2>
          </div>

          <div className={styles.skillsList}>
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className={styles.skillRow}>
                <h3 className={styles.skillRowTitle}>{group.title}</h3>
                <p className={styles.skillRowText}>{group.items}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Independent Development */}
      <section id="background" className={styles.section}>
        <div className={styles.backgroundGrid}>
          <div className={styles.sectionHeadingGroup}>
            <span className={styles.sectionEyebrow}>Background</span>
            <h2 className={styles.backgroundTitle}>Education &amp; Practice</h2>
          </div>

          <div className={styles.backgroundCards}>
            <article className={styles.backgroundCard}>
              <div className={styles.backgroundCardHeader}>
                <h3 className={styles.backgroundCardTitle}>
                  Independent Software Development
                </h3>
                <span className={styles.cardMonoMeta}>2025–PRESENT</span>
              </div>
              <p className={styles.cardText}>
                Independently design, build, test, and deploy full-stack and
                AI-integrated web applications—owning API architecture,
                relational database modeling, authentication, and
                server-to-server service integration.
              </p>
            </article>

            <article className={styles.backgroundCard}>
              <div className={styles.backgroundCardHeader}>
                <h3 className={styles.backgroundCardTitle}>
                  B.Sc. in Computer Information Systems
                </h3>
                <span className={styles.cardMonoMeta}>EXPECTED DEC 2027</span>
              </div>
              <p className={styles.cardText}>
                Kenya Methodist University, Nairobi
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Contact / Recruiter CTA */}
      <section id="contact" className={styles.contactSection}>
        <div className={styles.contactCard}>
          <div className={styles.contactCopy}>
            <span className={styles.sectionEyebrow}>Availability</span>
            <h2 className={styles.sectionTitle}>
              Ready for Backend &amp; Applied AI Teams
            </h2>
            <p className={styles.cardText}>
              Seeking a junior backend, full-stack, or applied AI engineering
              internship. Reach out directly via email or inspect my
              repositories on GitHub.
            </p>
          </div>

          <div className={styles.contactActions}>
            <a href={`mailto:${EMAIL}`} className={styles.btnPrimaryLg}>
              <Mail size={18} aria-hidden="true" />
              <span>Email Mansur</span>
            </a>
            <button
              type="button"
              className={styles.btnCardSecondaryLg}
              onClick={() => copy("footer")}
            >
              {copiedId === "footer" ? (
                <Check size={18} aria-hidden="true" />
              ) : (
                <Copy size={18} aria-hidden="true" />
              )}
              <span>
                {copiedId === "footer" ? "Copied email" : "Copy email"}
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
