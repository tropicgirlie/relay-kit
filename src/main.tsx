import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BookOpen,
  ArrowUpRight,
  Bot,
  Boxes,
  Code2,
  PenTool,
  Check,
  ChevronRight,
  Component,
  Copy,
  FileCheck2,
  Info,
  Layers,
  LayoutGrid,
  Menu,
  MessagesSquare,
  Palette,
  PanelsTopLeft,
  Search,
  X,
} from "lucide-react";
import "@fontsource-variable/manrope";
import "@fontsource-variable/bricolage-grotesque";
import "./tokens.css";
import "./style.css";
import {
  AgentMark,
  AgentMessage,
  Brand,
  FeedbackBar,
  ReviewItem,
  StatusPill,
  type Feedback,
  type Status,
} from "./components";
import { TeamRoom, ReviewQueue } from "./Templates";
import { Artwork, HeaderScene } from "./Artwork";
import { Shape } from "./shapes";
import catalog from "./catalog.json";
import tokens from "./tokens.css?raw";
const sections = [
  {
    title: "Library",
    items: [
      ["overview", "Overview", LayoutGrid],
      ["components", "Components", Component],
      ["foundations", "Foundations", Layers],
    ],
  },
  {
    title: "Templates",
    items: [
      ["team", "Team room", MessagesSquare],
      ["review", "Review queue", FileCheck2],
    ],
  },
  {
    title: "Resources",
    items: [
      ["about", "About", Info],
      ["setup", "Getting started", BookOpen],
    ],
  },
] as const;
const pages = sections.flatMap((s) =>
  s.items.map(([id, title, icon]) => ({ id, title, icon, section: s.title })),
);
type Page = (typeof pages)[number]["id"];
function currentPage(): Page {
  return pages.find((p) => p.id === location.hash.slice(1))?.id || "overview";
}
function CopyCode({ text }: { text: string }) {
  const [state, setState] = useState("Copy");
  return (
    <div className="code">
      <pre>
        <code>{text}</code>
      </pre>
      <button
        aria-label={state + " code"}
        title={state}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setState("Copied");
          } catch {
            setState("Select and copy the code");
          }
          setTimeout(() => setState("Copy"), 1800);
        }}
      >
        {state === "Copied" ? <Check size={15} /> : <Copy size={15} />}
      </button>
      {state !== "Copy" && <small role="status">{state}</small>}
    </div>
  );
}
function TemplatePreview({ team }: { team: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={"template-art " + (team ? "art-team" : "art-review")}
    >
      <Shape name={team ? "cookie9" : "clover4"} className="art-shape" />
      <div className="mock">
        <div className="mock-title">
          {team ? <MessagesSquare size={14} /> : <FileCheck2 size={14} />}
          <b>{team ? "Team room" : "Approval request"}</b>
          <span className="window-dots">•••</span>
        </div>
        {team ? (
          <div className="mock-body">
            <div className="mock-row">
              <AgentMark agent="Scout" />
              <div>
                <b>Scout</b>
                <i />
                <i />
              </div>
            </div>
            <div className="mock-row">
              <AgentMark agent="Echo" />
              <div>
                <b>Echo</b>
                <i />
              </div>
            </div>
          </div>
        ) : (
          <div className="mock-body">
            <span className="mock-label">PROPOSED ACTION</span>
            <strong>Publish release brief</strong>
            <div className="mock-actions">
              <span>
                <Check size={12} />
                Approve
              </span>
              <span>Decline</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
const readers = [
  {
    icon: PenTool,
    who: "Designers",
    where: "Figma",
    how: "A local plugin turns the colour tokens into editable variables.",
    cmd: "npm run figma",
  },
  {
    icon: Code2,
    who: "Developers",
    where: "React and Storybook",
    how: "Typed components with one story for every supported state.",
    cmd: "npm run storybook",
  },
  {
    icon: Bot,
    who: "Coding agents",
    where: "MCP",
    how: "Read-only tools return components, props, examples and tokens as JSON.",
    cmd: "get_component",
  },
];
function Overview() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">A design system your coding agents can read.</h1>
          <p>
            Relay Kit keeps components, tokens and rules in one repository, and
            serves them to people in the browser and to agents over MCP.
          </p>
          <div className="hero-actions">
            <a className="hero-button" href="#components">
              <Boxes size={16} />
              Browse components
            </a>
            <a className="hero-button secondary" href="#setup">
              <Bot size={16} />
              Connect an agent
            </a>
          </div>
        </div>
        <div className="hero-board">
          <Artwork />
        </div>
      </section>
      <section className="relay" aria-labelledby="relay-title">
        <div className="section-heading">
          <h2 id="relay-title">One source, three readers</h2>
        </div>
        <div className="relay-grid">
          <div className="relay-source">
            <span>Source of truth</span>
            <code>src/tokens.css</code>
            <code>src/catalog.json</code>
            <code>src/components.tsx</code>
            <p>Change it here once. Every reader picks it up.</p>
          </div>
          <ol className="relay-readers">
            {readers.map((r) => (
              <li key={r.who}>
                <span className="relay-icon">
                  <r.icon size={18} />
                </span>
                <div>
                  <b>
                    {r.who} <small>in {r.where}</small>
                  </b>
                  <p>{r.how}</p>
                </div>
                <code>{r.cmd}</code>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="template-section">
        <div className="section-heading">
          <h2>Starter templates</h2>
          <span>2 templates</span>
        </div>
        <div className="template-grid">
          {[true, false].map((team) => (
            <a
              key={String(team)}
              className="template-card"
              href={team ? "#team" : "#review"}
            >
              <TemplatePreview team={team} />
              <div className="template-foot">
                <div>
                  <h3>{team ? "Team room" : "Review queue"}</h3>
                  <p>
                    {team
                      ? "A shared thread for a team of agents."
                      : "A workspace for human approvals."}
                  </p>
                </div>
                <ChevronRight size={17} />
              </div>
            </a>
          ))}
        </div>
      </section>
      <section>
        <div className="section-heading">
          <h2>Explore the library</h2>
        </div>
        <div className="library-grid">
          {[
            {
              page: "components",
              title: "Components",
              icon: Component,
              desc: "Building blocks and usage examples.",
            },
            {
              page: "foundations",
              title: "Foundations",
              icon: Palette,
              desc: "Color, spacing, and shape tokens.",
            },
            {
              page: "about",
              title: "About",
              icon: Info,
              desc: "How this system guides coding agents and handles exceptions.",
            },
            {
              page: "setup",
              title: "Getting started",
              icon: BookOpen,
              desc: "Connect MCP, run Storybook, or sync Figma.",
            },
          ].map((x) => (
            <a href={"#" + x.page} key={x.page}>
              <x.icon size={22} />
              <div>
                <b>{x.title}</b>
                <p>{x.desc}</p>
              </div>
              <ChevronRight size={16} />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
function Components() {
  const [status, setStatus] = useState<Status>("In review");
  const [rating, setRating] = useState<Feedback | undefined>(undefined);
  const samples: Record<string, React.ReactNode> = {
    AgentMark: (
    <div className="inline">
      <AgentMark agent="Scout" />
      <AgentMark agent="Echo" />
      <AgentMark agent="Pilot" />
    </div>
    ),
    StatusPill: (
    <div className="inline">
      <StatusPill status="Ready" />
      <StatusPill status="In review" />
      <StatusPill status="Approved" />
    </div>
    ),
    AgentMessage: (
      <AgentMessage agent="Echo">
        The release brief is ready for review.
      </AgentMessage>
    ),
    ReviewItem: (
      <ReviewItem title="Publish brief" status={status} onDecision={setStatus} />
    ),
    FeedbackBar: <FeedbackBar value={rating} onRate={setRating} />,
  };
  return (
    <div className="doc-stack">
      {catalog.map((c) => (
        <section className="spec" key={c.name}>
          <h2>{c.name}</h2>
          <p>{c.description}</p>
          {samples[c.name] && (
            <div className="spec-preview">{samples[c.name]}</div>
          )}
          <CopyCode text={c.example} />
        </section>
      ))}
    </div>
  );
}
function Foundations() {
  return (
    <div className="spec">
      <h2>Color tokens</h2>
      <div className="swatches">
        {[...tokens.matchAll(/--([\w-]+): (#[\da-fA-F]+);/g)].map(
          ([, name, hex]) => (
            <div key={name}>
              <i style={{ background: hex }} />
              <b>{name}</b>
              <code>{hex}</code>
            </div>
          ),
        )}
      </div>
      <h2>Token source</h2>
      <CopyCode text={tokens.trim()} />
    </div>
  );
}
function About() {
  const stack: Array<{
    name: string;
    file: string;
    role: string;
    status: Status;
  }> = [
    {
      name: "Component manifest over MCP",
      file: "src/catalog.json · mcp/server.mjs",
      role: "Machine-readable component list, props, examples, and tokens served over MCP so agents read structured JSON instead of guessing.",
      status: "Ready",
    },
    {
      name: "Workflow recipe (SKILL.md)",
      file: "skills/relay-ui/SKILL.md",
      role: "Step-by-step instructions loaded when an agent builds UI: inspect components first, read tokens, then compose screens.",
      status: "Ready",
    },
    {
      name: "Live docs site",
      file: "GitHub Pages · Storybook",
      role: "The real rendered components in the browser. Instead of reviewing screenshots or Figma handoffs, I review the live product here.",
      status: "Ready",
    },
    {
      name: "Agent routing (AGENTS.md / CLAUDE.md)",
      file: "Planned · < 150 lines",
      role: "Top-level repo rules splitting hard constraints (tokens and JSON, never overridden) from soft guidance, telling agents to ask rather than invent.",
      status: "In review",
    },
    {
      name: "Visual identity & exceptions (DESIGN.md · rules/)",
      file: "Planned · Markdown + JSON checks",
      role: "Condensed brand taste in prose, a managed list of edge-case exceptions, and automated checks to catch stray hardcoded hex values.",
      status: "In review",
    },
  ];
  return (
    <div className="doc-stack">
      <section className="spec">
        <h2>Whoever writes the agent files designs the product</h2>
        <div className="about-callout">
          <strong>TL;DR:</strong> Relay Kit is not an AI agent itself. It is my
          design system built <em>for</em> coding agents. Whoever maintains the
          rules, tokens, and components inside this repository shapes every
          screen an agent builds.
        </div>
        <div className="about-copy">
          <p>
            Traditional design systems spent most of their energy on adoption:
            building components in Figma, writing long docs, and gently
            reminding people not to rebuild buttons from scratch.
          </p>
          <p>
            With coding agents writing more of the UI, adoption works
            differently. Agents do not need convincing: they follow whatever
            the repository tells them. Owning the files agents read means I can
            focus on product taste, system coherence, and the tricky edge cases
            instead of chasing handoffs.
          </p>
        </div>
      </section>

      <section className="spec">
        <h2>The stack: JSON for machines, Markdown for judgment</h2>
        <p>
          Every decision in Relay Kit gets sorted with one question: is it
          objective or subjective? Checkable facts (tokens, props, component
          schemas) belong in structured data and CSS variables. Guidance about{" "}
          <em>when</em> and <em>why</em> to use them belongs in prose.
        </p>
        <div className="about-stack">
          {stack.map((item) => (
            <div className="about-row" key={item.name}>
              <div>
                <strong>{item.name}</strong>
                <code>{item.file}</code>
                <p>{item.role}</p>
              </div>
              <StatusPill status={item.status} />
            </div>
          ))}
        </div>
      </section>

      <section className="spec">
        <h2>My workflow: design in the live site, own one write path</h2>
        <p>
          Instead of splitting colors, specs, and code across disconnected
          tools, everything changes together here in one place.
        </p>
        <ol className="about-steps">
          <li>
            <strong>Review what is real:</strong> I open this live site (and
            Storybook) to check how components actually look and feel, and
            review the diff of whatever changed underneath.
          </li>
          <li>
            <strong>Keep one source of truth:</strong> Updating{" "}
            <code>src/tokens.css</code> updates the live app, flows immediately
            to coding agents via MCP (<code>get_tokens</code>), and regenerates
            the Figma library via <code>npm run figma</code>.
          </li>
          <li>
            <strong>Add components end-to-end:</strong> A new component like{" "}
            <code>FeedbackBar</code> ships with its React code, token styles,
            Storybook states, and <code>src/catalog.json</code> entry in one
            commit so nothing drifts out of sync.
          </li>
          <li>
            <strong>Share live URLs, not screenshots:</strong> Pushing to{" "}
            <code>main</code> auto-deploys this site, giving everyone a single
            working link to inspect together.
          </li>
        </ol>
      </section>

      <section className="spec">
        <h2>Rules are easy. Exceptions are the real job.</h2>
        <p>
          Agents are great at following rules, sometimes too great. Left alone,
          an agent will either apply a rule where it breaks down, or spot a
          single special case and copy it everywhere across the app.
        </p>
        <div className="about-copy">
          <p>
            To keep that from happening, every rule in Relay Kit explains its{" "}
            <strong>why</strong>, and every intentional exception gets recorded
            with whether it is allowed to spread. Agents may read exceptions and
            flag new edge cases, but never invent exceptions on their own.
          </p>
        </div>
        <div className="about-grid">
          <div className="about-card">
            <strong>Decline &amp; irreversible actions skip --pine</strong>
            <p>
              <strong>Applies to:</strong> ReviewItem decline buttons and
              destructive confirmations.
            </p>
            <p>
              <strong>Why:</strong> Primary brand emphasis belongs on safe
              forward progress; declining or undoing work should stay visually
              distinct so users pause before clicking.
            </p>
            <span className="about-rule-tag">Generalize: yes</span>
          </div>
          <div className="about-card">
            <strong>Each agent owns one expressive shape</strong>
            <p>
              <strong>Applies to:</strong> AgentMark only. Scout is a
              nine-sided cookie, Echo a four-leaf clover, Pilot a six-petal
              flower.
            </p>
            <p>
              <strong>Why:</strong> Shape carries identity as well as colour, so
              people who cannot tell the tints apart still know who is speaking.
              Organic shapes also keep agents distinct from pill buttons, status
              chips and rounded cards.
            </p>
            <span className="about-rule-tag no">
              Generalize: no. Do not invent shapes for other components
            </span>
          </div>
        </div>
      </section>

      <section className="spec">
        <h2>How Relay Kit grows (and what to watch out for)</h2>
        <p>
          Having one clear owner keeps a small system fast and coherent, and
          writing every rule in the repo means design knowledge is never trapped
          in one person’s head.
        </p>
        <div className="about-grid">
          <div className="about-card">
            <strong>Next upgrades as we grow</strong>
            <ul>
              <li>
                Separate proposing from merging: engineers and agents open pull
                requests while design approves.
              </li>
              <li>
                Flag gaps instead of inventing tokens or one-off components.
              </li>
              <li>
                Automate compliance checks to catch stray hex codes and
                out-of-sync catalog entries.
              </li>
              <li>
                Add shareable URL toggles so every experiment or product phase
                has its own permanent link.
              </li>
            </ul>
          </div>
          <div className="about-card">
            <strong>Where single-owner breaks</strong>
            <ul>
              <li>
                Adding more designers requires shared review conventions so
                taste disagreements do not become merge conflicts.
              </li>
              <li>
                If flagged gaps sit unreviewed, the system becomes a bottleneck
                for product teams.
              </li>
              <li>
                AI-edited rule files can grow bloated or contradictory unless
                every diff is reviewed and pruned regularly.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
function Setup() {
  return (
    <div className="doc-stack">
      {[
        [
          "Run the workspace",
          "From the relay-kit folder, install the packages and launch the local app.",
          "npm ci\nnpm run dev",
        ],
        [
          "Explore Storybook",
          "Open the local Storybook to inspect component states and try their controls.",
          "npm run storybook",
        ],
        [
          "Connect a coding agent",
          "In your MCP client, add a local stdio server. Replace the example path with your checkout’s absolute path.",
          JSON.stringify(
            {
              mcpServers: {
                "relay-kit": {
                  command: "node",
                  args: ["/absolute/path/to/relay-kit/mcp/server.mjs"],
                },
              },
            },
            null,
            2,
          ),
        ],
        [
          "Load the Claude Code plugin",
          "From the project folder, start Claude Code with the bundled plugin. Use /relay-kit:relay-ui to apply the component guide.",
          "claude --plugin-dir .",
        ],
        [
          "Generate the Figma library",
          "In Figma Desktop, open a design file, choose Plugins → Development → Import plugin from manifest, then select the file below and run Relay Kit Foundations.",
          "figma/manifest.json",
        ],
      ].map(([name, desc, code]) => (
        <section key={name} className="spec">
          <h2>{name}</h2>
          <p>{desc}</p>
          <CopyCode text={code} />
        </section>
      ))}
    </div>
  );
}
const descriptions = {
  team: "Coordinate research, synthesis, and handoffs in a shared conversation.",
  review: "Review proposed actions and record a decision for each one.",
  components: "Inspect the building blocks used throughout the templates.",
  foundations: "The shared values behind the Relay Kit interface.",
  about:
    "How I run Relay Kit as an agent-first design system: owning the rules, the exceptions, and the live site.",
  setup: "Run the kit locally and connect your design tools.",
  overview: "",
};
function App() {
  const [page, setPage] = useState<Page>(currentPage),
    [menu, setMenu] = useState(false),
    [showSearch, setSearch] = useState(false),
    [query, setQuery] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const active = pages.find((p) => p.id === page)!;
  useEffect(() => {
    function change() {
      setPage(currentPage());
      setMenu(false);
      setSearch(false);
      window.scrollTo(0, 0);
    }
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch((v) => !v);
      }
      if (e.key === "Escape") setMenu(false);
    }
    addEventListener("hashchange", change);
    addEventListener("keydown", key);
    return () => {
      removeEventListener("hashchange", change);
      removeEventListener("keydown", key);
    };
  }, []);
  useEffect(() => {
    document.title = active.title + " · Relay Kit";
  }, [active]);
  useEffect(() => {
    if (showSearch) {
      setQuery("");
      dialog.current?.showModal();
    } else dialog.current?.close();
  }, [showSearch]);
  const results = pages.filter((p) =>
    (p.title + " " + p.section).toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div className="shell">
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      {menu && (
        <button
          aria-label="Close navigation"
          className="scrim"
          onClick={() => setMenu(false)}
        />
      )}
      <aside className={menu ? "side open" : "side"}>
        <a
          href="#overview"
          className="brand-link"
          onClick={() => setMenu(false)}
        >
          <Brand />
        </a>
        <button
          className="search"
          aria-label="Search library"
          aria-keyshortcuts="Meta+K Control+K"
          onClick={() => {
            setMenu(false);
            setSearch(true);
          }}
        >
          <Search size={16} />
          <span>Search</span>
          <kbd>⌘K</kbd>
        </button>
        <nav>
          {sections.map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              {s.items.map(([id, title, Icon]) => (
                <a
                  href={"#" + id}
                  onClick={() => setMenu(false)}
                  aria-current={id === page ? "page" : undefined}
                  className={id === page ? "active" : ""}
                  key={id}
                >
                  <Icon size={17} />
                  {title}
                </a>
              ))}
            </section>
          ))}
        </nav>
        <a
          className="side-bottom"
          href="https://github.com/tropicgirlie/relay-kit"
          target="_blank"
          rel="noreferrer"
        >
          <span>
            <b>Source on GitHub</b>
            <small>Version 0.1.0</small>
          </span>
          <ArrowUpRight size={16} />
        </a>
      </aside>
      <div className="main-col">
        <header>
          <button
            className="mobile-icon icon"
            onClick={() => setMenu(!menu)}
            aria-label="Open navigation"
          >
            <Menu />
          </button>
          <PanelsTopLeft size={16} />
          <span className="separator">/</span>
          <span>{active.section}</span>
          <span className="separator">/</span>
          <b>{active.title}</b>
          <span className="header-end">
            <HeaderScene />
            <span>Co-design workspace</span>
          </span>
        </header>
        <main id="main" tabIndex={-1}>
          {page === "overview" ? (
            <Overview />
          ) : (
            <>
              <h1>{active.title}</h1>
              <p className="lead">{descriptions[page]}</p>
              {page === "components" ? (
                <Components />
              ) : page === "foundations" ? (
                <Foundations />
              ) : page === "team" ? (
                <TeamRoom />
              ) : page === "review" ? (
                <ReviewQueue />
              ) : page === "about" ? (
                <About />
              ) : (
                <Setup />
              )}
            </>
          )}
        </main>
      </div>
      <dialog
        ref={dialog}
        onClose={() => setSearch(false)}
        onClick={(e) => {
          if (e.target === dialog.current) setSearch(false);
        }}
        aria-label="Search library"
      >
        <div className="dialog-body">
          <label>
            <Search size={19} />
            <input
              autoFocus
              placeholder="Search library…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button
              aria-label="Close search"
              className="icon"
              onClick={() => setSearch(false)}
            >
              <X size={17} />
            </button>
          </label>
          <div className="results">
            {results.length ? (
              results.map((p) => (
                <a
                  key={p.id}
                  href={"#" + p.id}
                  onClick={() => setSearch(false)}
                >
                  <p.icon size={17} />
                  {p.title}
                  <small>{p.section}</small>
                </a>
              ))
            ) : (
              <p>No pages match “{query}”.</p>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
