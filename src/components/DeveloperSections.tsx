import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Braces, ChevronDown, Code2, GitBranch, GraduationCap, MapPin, Play, Trophy } from "lucide-react";
import { useTranslate } from "@/lib/i18n";
import { email, experiences } from "@/lib/portfolio";
import { useCopy } from "@/hooks/use-portfolio-copy";

export function SectionHeading({ label, title, accent }: { label: string; title: string; accent: string }) {
  return <header className="section-heading">
    <div className="section-eyebrow"><span>{label}</span><span className="eyebrow-line" /><Braces size={15} /></div>
    <h2>{title} <span>{accent}</span></h2>
  </header>;
}

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.5 }}>{children}</motion.div>;
}

export function WindowBar({ title, extra }: { title: string; extra?: ReactNode }) {
  return <div className="window-bar"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><span>{title}</span><span className="ml-auto">{extra}</span></div>;
}

export function AboutSection() {
  const c = useCopy();
  const [view, setView] = useState<"readme" | "json">("readme");
  return <section id="about" className="dev-section">
    <SectionHeading label="README.md" title={c("O", "About")} accent={c("mne.", "me.")} />
    <Reveal className="about-grid">
      <article className="dev-panel about-main">
        <div className="file-tabs" aria-label={c("Zobrazenie profilu", "Profile view")}>
          <button onClick={() => setView("readme")} aria-pressed={view === "readme"} className={view === "readme" ? "selected" : ""}><Code2 size={14} /> README.md</button>
          
        </div>
        {view === "readme" ? <div className="about-prose">
          <span className="small-mono text-primary"># hello, world.</span>
          <h3>{c("Som Matej.", "I'm Matej.")}<br />{c("Staviam produkty naprieč celým stackom.", "I build products across the stack.")}</h3>
          <p>{c("Som full-stack developer a študent Business Informatics na VŠE v Prahe. Pracujem s TypeScriptom, Reactom, Next.js, NestJS a PostgreSQL — od analýzy požiadaviek až po nasadenie produkčného riešenia.", "I'm a full-stack developer and Business Informatics student at VŠE Prague. I work with TypeScript, React, Next.js, NestJS and PostgreSQL — from requirements analysis through production deployment.")}</p>
          <p>{c("V Slates App som takmer rok vyvíjal produkčnú castingovú platformu, kde som dodal 65+ funkcií a opráv pokrytých automatizovanými testami. Popri tom od roku 2023 dodávam weby a aplikácie pre klientov; mám za sebou viac než 25 projektov.", "At Slates App, I spent almost a year on a production casting platform, shipping 65+ features and fixes covered by automated tests. Alongside that, I have delivered websites and applications for clients since 2023, completing more than 25 projects.")}</p>
          <a className="text-link" href="#experience">{c("Pozrieť moju cestu", "Explore my experience")} <ArrowDownRight size={17} /></a>
        </div> : <pre className="profile-json"><code>{JSON.stringify({ name: "Bc. Matej Šujanský", location: "Prague, CZ", role: "Full-stack developer", stack: ["TypeScript", "React", "Next.js", "NestJS", "PostgreSQL"], freelanceSince: 2023, education: "VŠE · Business Informatics · MSc. candidate", languages: { sk: "Native", en: "C1", cs: "Fluent" } }, null, 2)}</code></pre>}
      </article>
      <div className="about-facts">
        <article className="fact-card lime-card"><strong>25<span>+</span></strong><p>{c("webov a aplikácií", "websites and apps")}</p><span className="small-mono">requirements → deployment</span></article>
        <article className="fact-card"><GraduationCap size={22} className="text-primary" /><strong className="degree">Bc.</strong><p>VUT · {c("Manažérska informatika", "Managerial Informatics")}</p><span className="small-mono">2023 — 2026</span></article>
      </div>
    </Reveal>
    <div className="location-strip"><span><MapPin size={14} /> Praha, CZ</span><span>SK <b>native</b> / EN <b>C1</b> / CZ <b>fluent</b></span><span className="small-mono">open to opportunities</span></div>
    <PortfolioTerminal />
  </section>;
}

function PortfolioTerminal() {
  const c = useCopy();
  const { language } = useTranslate();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<{ command: string; output: string }[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  function run(raw: string) {
    const command = raw.trim().toLowerCase();
    if (!command) return;
    let output = "";
    if (command === "clear") { setHistory([]); setInput(""); setHistoryIndex(-1); return; }
    if (command === "help") output = "whoami · skills · projects · contact · git log · clear\n" + c("Tip: príkazy si pamätám. Použi ↑ a ↓.", "Tip: command history is available with ↑ and ↓.");
    else if (command === "whoami") output = c("Bc. Matej Šujanský\nFull-stack developer · študent VŠE Praha\n25+ webov a aplikácií", "Bc. Matej Šujanský\nFull-stack developer · VŠE Prague student\n25+ websites and applications");
    else if (command === "skills") output = "TypeScript · JavaScript · Python\nReact · Next.js · Node.js · NestJS · PostgreSQL · SQL · Drizzle\nGit · GitHub Actions · Docker · Linux · Vitest · Playwright · Claude Code · Codex";
    else if (command === "git log") output = experiences.map(e => e.period[language] + "  " + e.company + " / " + e.role).join("\n");
    else if (command === "projects" || command === "contact") {
      document.getElementById(command)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      output = command === "contact" ? email : c("Otváram výber mojich projektov.", "Opening my selected projects.");
    } else if (command === "sudo contact_matej") output = c("[sudo] Stačí napísať: ", "[sudo] no password needed. Just write to: ") + email;
    else if (command === "sudo rm -rf /") output = "Permission denied. Nice try. :)";
    else if (command === ":q" || command === ":wq") output = c("Toto nie je Vim. Si v bezpečí.", "This is not Vim. You're safe.");
    else if (command === "hello" || command === "ahoj") output = c("Ahoj! 👋 Vitaj v mojom malom kúsku internetu.", "Hello! 👋 Welcome to my little corner of the internet.");
    else output = c("Príkaz nenájdený. Skús help.", "Command not found. Try help.");
    setHistory(previous => [...previous, { command: raw.trim(), output }].slice(-30));
    setInput(""); setHistoryIndex(-1);
    requestAnimationFrame(() => { outputRef.current?.scrollTo({ top: outputRef.current.scrollHeight }); });
  }
  return <Reveal className="dev-panel portfolio-terminal">
    <WindowBar title="matej@portfolio: ~" extra={<span className="terminal-tag"><span /> interactive</span>} />
    <div className="terminal-output" ref={outputRef} role="log" aria-label={c("Výstup terminálu", "Terminal output")}>
      <p className="terminal-welcome">{c("Vitaj v mojom portfóliu.", "Welcome to my portfolio.")} <span>v.2026</span></p>
      <p className="terminal-hint">{c("Malý terminál, žiadna mágia. Napíš", "A little terminal, no magic. Type")} <b>help</b>.</p>
      {history.map((item, i) => <div className="terminal-entry" key={i}><div><span className="text-secondary">➜ ~ </span>{item.command}</div><pre>{item.output}</pre></div>)}
    </div>
    <form className="terminal-input" onSubmit={(event: FormEvent) => { event.preventDefault(); run(input); }}>
      <label htmlFor="terminal-command" className="text-secondary"><span aria-hidden="true">➜ ~</span><span className="sr-only">{c("Príkaz terminálu", "Terminal command")}</span></label>
      <input id="terminal-command" ref={inputRef} value={input} onChange={event => setInput(event.target.value)} autoComplete="off" spellCheck={false} placeholder={c("napíš príkaz…", "type a command…")} onKeyDown={event => {
        if (event.key === "ArrowUp" || event.key === "ArrowDown") {
          event.preventDefault();
          const next = event.key === "ArrowUp" ? Math.min(historyIndex + 1, history.length - 1) : Math.max(historyIndex - 1, -1);
          setHistoryIndex(next); setInput(next < 0 ? "" : history[history.length - 1 - next]?.command ?? "");
        }
      }} /><button type="submit" aria-label={c("Spustiť príkaz", "Run command")}><Play size={15} /></button>
    </form>
    <div className="terminal-shortcuts">{["whoami", "skills", "git log", "sudo contact_matej"].map(command => <button key={command} onClick={() => { run(command); inputRef.current?.focus({ preventScroll: true }); }}>{command}</button>)}</div>
  </Reveal>;
}

export function CareerSection() {
  const c = useCopy();
  const { language } = useTranslate();
  const [open, setOpen] = useState<string | null>("slates");
  return <section id="experience" className="dev-section">
    <SectionHeading label="experience" title={c("Pracovné", "Work")} accent={c("skúsenosti.", "experience.")} />
    <div className="career-meta"><span><GitBranch size={15} /> main</span><span>{c("4 pracovné skúsenosti", "4 work experiences")}</span><span className="text-secondary">HEAD → 2026</span></div>
    <div className="career-list">{experiences.map((item, i) => <Reveal key={item.id} className="career-item">
      <span className={"commit-dot " + (item.active ? "active" : "")} aria-hidden="true" />
      <article className={"dev-panel career-card " + (open === item.id ? "is-open" : "")}>
        <button className="career-toggle" onClick={() => setOpen(open === item.id ? null : item.id)} aria-expanded={open === item.id} aria-controls={"career-" + item.id}>
          <span className="career-topline"><span className="small-mono">{item.period[language]}</span>{item.active && <span className="active-badge">{c("aktuálne", "current")}</span>}</span>
          <span className="career-title">{item.company}<ChevronDown size={19} className={open === item.id ? "rotate-180" : ""} /></span>
          <span className="career-role">{item.role}</span>
          <span className="career-summary">{item.summary[language]}</span>
        </button>
        <div id={"career-" + item.id} hidden={open !== item.id} className="career-detail">
          <ul className="career-bullets">{item.bullets.map((bullet, j) => <li key={j}>{bullet[language]}</li>)}</ul>
          <div className="tech-tags">{item.stack.map(skill => <span key={skill}>{skill}</span>)}</div>
        </div>
      </article>
    </Reveal>)}</div>
  </section>;
}

export function JourneySection() {
  const c = useCopy();
  const [tab, setTab] = useState(0);
  return <section id="timeline" className="dev-section">
    <SectionHeading label="about" title={c("Viac", "More")} accent={c("o mne.", "about me.")} />
    <div className="journey-tabs">{[c("Vzdelanie", "Education"), c("Život", "Life"), c("Záľuby", "Hobbies"), "Skills"].map((label, i) => <button key={i} aria-pressed={tab === i} onClick={() => setTab(i)} className={tab === i ? "selected" : ""}>{label}</button>)}</div>
    <Reveal className="dev-panel journey-panel">
      {tab === 3 && <div className="journey-story"><Code2 className="text-primary" size={32} /><h3>Skills</h3><div className="grid gap-5 mt-5">{[
        [c("Programovanie a web", "Programming & web"), ["TypeScript", "JavaScript", "Python", "React", "Next.js", "Node.js", "NestJS", "Fastify"]],
        [c("Dáta a databázy", "Data & databases"), ["SQL", "PostgreSQL", "Prisma", "Drizzle", "Power BI", "Excel", "VBA"]],
        [c("Nástroje a testovanie", "Tools & testing"), ["Git", "GitHub Actions", "Docker", "Linux", "Vitest", "Playwright", "Figma"]],
        [c("AI a integrácie", "AI & integrations"), ["MCP", "Claude Code", "Codex", "API", "Webhooks"]],
        [c("Jazyky", "Languages"), [c("Slovenčina — materinský jazyk", "Slovak — native"), c("Angličtina — C1", "English — C1"), c("Čeština — plynule", "Czech — fluent")]],
      ].map(([label, items]) => <div key={label as string}><span className="small-mono text-primary">{label}</span><div className="tech-tags mt-2">{(items as string[]).map(item => <span key={item}>{item}</span>)}</div></div>)}</div></div>}
      {tab === 0 && <div className="education-list"><article><GraduationCap /><div><span className="small-mono text-primary">2026 — {c("súčasnosť", "present")}</span><h3>VŠE · Business Informatics</h3><span className="education-sub">{c("Vysoká škola ekonomická v Prahe · Ing.", "Prague University of Economics and Business · Master's degree")}</span><p>{c("Magisterské štúdium zamerané na prepájanie IT a biznisových potrieb. Nadväzuje na témy bakalárskeho štúdia z oblasti informačných systémov, dát a riadenia IT projektov.", "A master's programme focused on connecting IT with business needs. It builds on my bachelor's studies in information systems, data and IT project management.")}</p></div></article><article><GraduationCap /><div><span className="small-mono">2023 — 2026</span><h3>VUT · {c("Manažérska informatika", "Managerial Informatics")}</h3><span className="education-sub">{c("Fakulta podnikateľská, Brno · Bc.", "Faculty of Business and Management, Brno · Bc.")}</span><p>{c("Analýza a návrh informačných systémov, UML a ER diagramy, relačné databázy a SQL, dátové modelovanie, dátové sklady, OLAP, Power BI, Excel, VBA, analýza podnikových procesov a projektový manažment.", "Information systems analysis and design, UML and ER diagrams, relational databases and SQL, data modelling, data warehouses, OLAP, Power BI, Excel, VBA, business process analysis and project management.")}</p></div></article><article><GraduationCap /><div><span className="small-mono">2017 — 2022</span><h3>C. S. Lewis</h3><span className="education-sub">{c("Anglické gymnázium, Bratislava", "English grammar school, Bratislava")}</span><p>{c("Maturita z anglického jazyka na úrovni C1.", "English graduation exam at C1 level.")}</p></div></article></div>}
      {tab === 1 && <div className="journey-story"><Code2 className="text-primary" size={32} /><h3>{c("Od bazéna ku kódu", "From pool to code")}</h3><p>{c("Veľkú časť môjho detstva tvorilo plávanie. Postupne sa z neho stal vrcholový šport a päť rokov som bol súčasťou slovenskej reprezentácie. Naučilo ma disciplíne, vytrvalosti a tomu, že dobré výsledky neprichádzajú zo dňa na deň. Aj keď už dnes netrávim väčšinu času v bazéne, tento prístup si prenášam do všetkého, čo robím.\n\nK technológiám som sa dostal ešte na strednej škole cez súťaže v Pythone. Neskôr som vytvoril web pre rodinný projekt, pri ktorom som objavil JavaScript a svet webového vývoja. Z jedného projektu sa postupne stala freelance práca a dnes mám za sebou viac ako 25 webových stránok a aplikácií pre klientov aj vlastné nápady.\n\nBaví ma prepájať technickú a biznisovú stránku projektu. Nejde mi iba o to, aby web dobre vyzeral. Chcem rozumieť tomu, komu má slúžiť, aký problém rieši a akú hodnotu má priniesť. Neustále sa posúvam v Reacte, TypeScripte, Next.js a backende, pričom nové veci si najradšej overujem priamo v praxi.", "Swimming was a big part of my childhood. Over time it became a competitive sport, and for five years I was part of the Slovak national team. It taught me discipline, perseverance and that good results don’t come overnight. Even though I no longer spend most of my time in the pool, I bring that approach to everything I do.\n\nI got into technology in high school through Python competitions. Later I built a website for a family project, which is where I discovered JavaScript and web development. One project gradually turned into freelance work, and today I have built more than 25 websites and applications for clients and my own ideas.\n\nI enjoy connecting the technical and business sides of a project. It’s not just about a website looking good. I want to understand who it serves, what problem it solves and what value it should bring. I keep growing in React, TypeScript, Next.js and backend development, and I prefer to test new things directly in practice.")}</p><div className="journey-path"><span>Python</span><span>→</span><span>Frontend</span><span>→</span><span className="text-secondary">Full-stack</span></div></div>}
      {tab === 2 && <div className="journey-story"><Trophy className="text-secondary" size={32} /><h3>{c("Čo robím, keď neprogramujem?", "What do I do when I'm not programming?")}</h3><p>{c("Momentálne trénujem na Ironman 70.3. Vo voľnom čase si tiež rád pozriem dobrý film, zahrám si šach na chess.com alebo sa venujem investovaniu a financiám. A keď sa vrátim k obrazovke, často je to kvôli novému UI/UX nápadu vo Figme.", "I’m currently training for an Ironman 70.3. In my free time, I also enjoy a good film, a game of chess on chess.com, or learning about investing and finance. When I return to the screen, it's often to explore a new UI/UX idea in Figma.")}</p><div className="offline-tags"><span>♞ {c("šach", "chess")}</span><span>↗ Ironman 70.3</span><span>▷ {c("filmy", "films")}</span><span>€ {c("investovanie / financie", "investing / finance")}</span><span>⌘ UI / UX</span></div><span className="small-mono text-muted-foreground">// There is no place like 127.0.0.1</span></div>}
    </Reveal>
  </section>;
}

export function ContactIntro() {
  const c = useCopy();
  return <div className="contact-dev-intro">
    <SectionHeading label="contact" title={c("Kontaktuj", "Contact")} accent={c("ma.", "me.")} />
    <div className="contact-code"><span className="text-primary">await</span> nextChapter<span className="text-secondary">(</span>you<span className="text-secondary">)</span>;</div>
    <p className="small-mono">{c("Nový projekt, spolupráca alebo len ahoj.", "A new project, collaboration or just hello.")}</p>
  </div>;
}
