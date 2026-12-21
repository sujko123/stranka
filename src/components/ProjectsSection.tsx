import { useState } from "react";
import { ArrowUpRight, Braces, ExternalLink, FolderGit2, Plus } from "lucide-react";
import peakplan from "@/assets/peakplan.png";
import sao from "@/assets/sao.png";
import mimosa from "@/assets/mimosa.jpeg";
import marekFranc from "@/assets/marekfranc.png";
import betrStudio from "@/assets/betrstudio.png";
import secretMenu from "@/assets/secret-menu.png";
import kajaWeb from "@/assets/kajaweb.png";
import shopifyFakturacia from "@/assets/shopify-fakturacia.png";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useTranslate } from "@/lib/i18n";
import { text, upcomingProjects, type Project } from "@/lib/portfolio";
import { Reveal, SectionHeading, WindowBar } from "./DeveloperSections";
import { useCopy } from "@/hooks/use-portfolio-copy";

const projects: Project[] = [
  { id: "student-lifestyle", title: "Student Lifestyle Dashboard", url: "https://github.com/sujko123/python_project", description: text("Dátová analýza vzťahov medzi životným štýlom študentov a študijnými výsledkami s interaktívnym dashboardom.", "A data analysis of relationships between student lifestyle and academic performance, presented in an interactive dashboard."), stack: ["Python", "Pandas", "Streamlit", "Matplotlib", "Seaborn"], status: "live", category: "data" },
  { id: "peakplan", title: "PeakPlan — MCP server", image: peakplan, url: "https://www.peakplan.co/", description: text("MCP integrácia pre platformu trénerov, ktorá prepája AI nástroje s údajmi o športovcoch a tréningoch.", "An MCP integration connecting AI tools to athlete and training data for a coaching platform."), stack: ["TypeScript", "Next.js", "MCP", "Supabase", "OAuth", "Vitest"], status: "preview", category: "ai" },
  { id: "secret-menu", title: "SecretMenu", image: secretMenu, description: text("QR platforma pre reštaurácie s digitálnym menu, objednávkami pri stole, gamifikovanými zľavami a následnými kupónmi.", "A QR-based restaurant platform with digital menus, table orders, gamified discounts and follow-up coupons."), stack: ["Next.js", "TypeScript", "Fastify", "PostgreSQL", "Prisma", "Resend", "Render", "UI/UX"], status: "live", category: "platform" },
  { id: "emocja", title: "Emocja.sk", image: kajaWeb, url: "https://emocja.sk/", description: text("Webová stránka s platobnou bránou a Resend integráciou", "The Emocja.sk website with a payment gateway and Resend integration."), stack: [], status: "live", category: "platform" },
  { id: "shopify-fakturacia", title: "ShopifyFakturacia.sk", image: shopifyFakturacia, url: "https://shopifyfakturacia.sk/", description: text("Automatické API prepojenie Shopify a KROS Fakturácie, ktoré z objednávky vytvorí a odošle faktúru bez ručného prepisovania.", "An automated API integration between Shopify and KROS Fakturácia that creates and sends invoices from orders without manual data entry."), stack: ["TypeScript", "Fastify", "PostgreSQL", "Prisma", "Shopify API", "KROS API", "Vitest"], status: "live", category: "platform" },
  { id: "sao", title: "SAO Optika", image: sao, url: "https://www.saooptika.sk/", description: text("Webová prezentácia očnej optiky.", "A website for an optical store."), stack: [], status: "live", category: "personal" },
  { id: "mimoza", title: "Mimóza Gelato", image: mimosa, url: "https://www.mimoza.sk/", description: text("Web pre bratislavskú kaviareň a gelato.", "A website for a Bratislava café and gelato shop."), stack: [], status: "live", category: "personal" },
  { id: "mf", title: "Marek Franc", image: marekFranc, url: "https://www.marekfranc.cz/", description: text("Osobná webová prezentácia.", "A personal website."), stack: [], status: "live", category: "personal" },
  { id: "betr-studio", title: "BETR Studio", image: betrStudio, url: "https://www.betrstudio.cz/", description: text("Personálny web kreatívneho štúdia.", "A personal website for a creative studio."), stack: [], status: "live", category: "personal" },
  ...upcomingProjects,
];

export default function ProjectsSection() {
  const c = useCopy();
  const { language } = useTranslate();
  const [filter, setFilter] = useState<"all" | Project["category"]>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const filtered = projects.filter(project => filter === "all" || project.category === filter).sort((a, b) => {
    const priority = ["shopify-fakturacia", "peakplan", "student-lifestyle", "secret-menu"];
    const rank = (id: string) => { const index = priority.indexOf(id); return index < 0 ? priority.length : index; };
    return rank(a.id) - rank(b.id);
  });
  return <section id="projects" className="dev-section">
    <SectionHeading label="projects" title={c("Moje", "My")} accent={c("projekty.", "projects.")} />
    <div className="projects-toolbar"><div className="project-filters">{[
      ["all", c("Všetky", "All")], ["platform", c("Systémy", "Systems")], ["ai", c("AI integrácie", "AI integrations")], ["data", c("Dátové projekty", "Data projects")], ["personal", c("Personálne weby", "Personal websites")],
    ].map(([id, label]) => <button key={id} className={filter === id ? "selected" : ""} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}<span>{id === "all" ? projects.length : projects.filter(p => p.category === id).length}</span></button>)}</div><FolderGit2 size={19} className="text-muted-foreground hidden sm:block" /></div>
    <div className="project-grid">{filtered.map(project => <Reveal key={project.id}>
      <button type="button" className={"project-card " + (project.status === "placeholder" ? "project-placeholder" : "")} onClick={() => setSelected(project)}>
        {project.status !== "placeholder" ? <div className="project-image"><div className="browser-address"><span className="browser-dot" /><span>{project.url ? new URL(project.url).hostname : project.title}</span><ArrowUpRight size={13} /></div>{project.image ? <img loading="lazy" src={project.image} alt={project.title} /> : <div className="project-no-image"><Braces size={44} /></div>}<span className="project-open"><ArrowUpRight size={23} /></span></div>
          : <div className="placeholder-art"><span className="placeholder-index">{project.title.split("_")[1]}</span><span className="placeholder-symbol"><Plus size={28} /></span><span className="placeholder-code">git checkout -b next-idea</span></div>}
        <div className="project-info"><div className="project-status"><span className={project.status !== "placeholder" ? "live-dot" : "pending-dot"} />{project.status !== "placeholder" ? (project.id === "student-lifestyle" ? "DATA ANALYSIS" : project.status === "preview" ? "PREVIEW" : "PRODUCTION") : "COMING SOON"}<span className="ml-auto">{String(projects.indexOf(project) + 1).padStart(2, "0")}</span></div><h3>{project.title}<ArrowUpRight size={20} /></h3><p>{project.description[language]}</p></div>
      </button>
    </Reveal>)}</div>
    <p className="project-note"><GitNote /> {c("a ďaľšie!", "and more!")}</p>
    <Dialog open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}>
      <DialogContent className="project-dialog max-h-[90dvh] overflow-y-auto sm:max-w-2xl">
        {selected && <><DialogHeader><span className="small-mono text-primary">{selected.status !== "placeholder" ? (selected.id === "student-lifestyle" ? "recent-work / data analysis" : selected.status === "preview" ? "recent-work / preview" : "recent-project / production") : "next-project / reserved"}</span><DialogTitle className="font-heading text-3xl pt-2">{selected.title}</DialogTitle><DialogDescription className="sr-only">{selected.description[language]}</DialogDescription></DialogHeader>{selected?.id === "shopify-fakturacia" && <p className="text-sm leading-7 text-muted-foreground">{c("Navrhol som službu, ktorá spracúva webhooky objednávok, komunikuje s KROS API a posiela faktúry e-mailom. PostgreSQL pomáha zabrániť duplicitnému spracovaniu; systém podporuje opakovanie pri dočasných chybách a pri vybraných zlyhaniach vyžaduje manuálnu kontrolu. Projekt obsahuje automatizované testy a scenáre pre opakované či súbežné webhooky.", "I designed a service that processes order webhooks, communicates with the KROS API and sends invoices by email. PostgreSQL helps prevent duplicate processing; the system supports retries for transient errors and flags selected failures for manual review. The project includes automated tests and scenarios for repeated and concurrent webhooks.")}</p>}
          {selected.status !== "placeholder" ? <div className="grid gap-5">{selected.image && <img src={selected.image} alt={c(`Náhľad webu ${selected.title}`, `${selected.title} website preview`)} className="w-full max-h-80 rounded-xl object-cover object-top" />}<div className="grid gap-4"><div className="grid gap-2 text-sm leading-7 text-muted-foreground"><p>{selected.description[language]}</p>{selected.id === "peakplan" && <p>{c("Navrhol a implementoval som MCP server na čítanie údajov o športovcoch, programoch a tréningoch zo Supabase. Prístup využíva OAuth a databázové pravidlá; správanie nástrojov, autorizáciu a obmedzenie požiadaviek som overoval automatizovanými testami. Integrácia je vo vývojovom náhľade.", "I designed and implemented an MCP server that reads athlete, program and training data from Supabase. Access uses OAuth and database policies; I verified the tools, authorization and rate limiting with automated tests. The integration is in development preview.")}</p>}{selected.id !== "secret-menu" && selected.id !== "peakplan" && selected.id !== "student-lifestyle" && selected.id !== "shopify-fakturacia" && <p>{c("Na projekte som pracoval samostatne – od návrhu dizajnu až po implementáciu.", "I worked on the project independently—from design through implementation.")}</p>}</div>{selected.stack.length > 0 && <div className="tech-tags">{selected.stack.map(item => <span key={item}>{item}</span>)}</div>}{selected.url && <a href={selected.url} target="_blank" rel="noopener noreferrer" className="orange-button w-fit justify-center">{selected.id === "student-lifestyle" ? "GitHub" : c("Otvoriť web", "Visit website")}<ExternalLink size={16} /></a>}</div></div>
            : <div className="dev-panel"><WindowBar title="next-project.md" /><div className="project-outline"><span className="small-mono text-secondary">// TODO: ship something meaningful</span><h3>{c("Priestor pre ďalší príbeh.", "Room for the next story.")}</h3><p>{c("Tento projekt ešte nie je publikovaný. Keď bude pripravený, nájdeš tu:", "This project has not been published yet. When it is ready, you'll find:")}</p><ul><li>{c("Problém a nápad, z ktorého vznikol", "The problem and the idea behind it")}</li><li>{c("Moju rolu a použité technológie", "My role and the technologies used")}</li><li>{c("Ukážku výsledku a odkaz na projekt", "A preview of the result and a project link")}</li></ul></div></div>}
        </>}
        {selected?.id === "student-lifestyle" && <p className="text-sm leading-7 text-muted-foreground">{c("Projekt skúma súvislosti medzi študijnými výsledkami a údajmi o spánku, štúdiu, dochádzke či strese. Dataset som pripravil odstránením duplicít a doplnením chýbajúcich hodnôt. Vytvoril som dashboard s filtrami, grafmi a koreláciami; jednoduché odporúčania vychádzajú z vopred určených pravidiel.", "The project explores relationships between academic performance and sleep, study time, attendance and stress. I prepared the dataset by removing duplicates and filling missing values. I built a dashboard with filters, charts and correlations; its simple recommendations use predefined rules.")}</p>}
      </DialogContent>
    </Dialog>
  </section>;
}
function GitNote() { return <Braces size={15} className="shrink-0 text-primary" />; }
