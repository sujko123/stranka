import subo from "@/assets/subo.jpg";
import sunyhouse from "@/assets/sunyhouse.jpg";

export const email = "matejsujansky@gmail.com";
export type LocalText = { sk: string; en: string };
export const text = (sk: string, en: string): LocalText => ({ sk, en });

// Source: Matej's CV + LinkedIn (keep all three in sync). Dates refer to employment.
export type Experience = {
  id: string; company: string; role: string; period: LocalText; active: boolean;
  summary: LocalText; bullets: LocalText[]; stack: string[];
};

export const experiences: Experience[] = [
  { id: "slates", company: "Slates App", role: "Full-stack developer", period: text("02/2026 — 12/2026", "Feb 2026 — Dec 2026"), active: false,
    summary: text("Produkčná castingová platforma pre talentové agentúry — TypeScript monorepo (Next.js, NestJS, PostgreSQL).", "Production casting platform for talent agencies — TypeScript monorepo (Next.js, NestJS, PostgreSQL)."),
    bullets: [
      text("Dodal som 65+ funkcií a opráv pre produktový tím a QA testerov — od požiadaviek cez code review a CI kontroly až po postupné nasadenie.", "Shipped 65+ features and fixes requested by the product team and QA testers, taking each from requirements through code review, CI checks and staged deployment."),
      text("Opravil som bezpečnostné a privacy chyby: zastavil som únik interných cenových poznámok agentúry do e-mailov pre talenty a zabezpečil, aby používatelia bez oprávnení videli z priezviska len iniciálu. Každú opravu kryjú regresné testy.", "Fixed security and privacy defects: stopped an agency's internal pricing note from leaking into emails to talent, and made sure users without access rights see only the initial of a surname; each fix covered by regression tests."),
      text("Každú zmenu som pokryl automatizovanými testami: unit testy vo Vitest, API integračné testy nad PostgreSQL a end-to-end testy v Playwright.", "Covered every change with automated tests: Vitest unit tests, API integration tests against PostgreSQL and Playwright end-to-end tests."),
      text("Vyvíjal som funkcie pracujúce s veľkým objemom dát: lokalizované PDF/PowerPoint exporty vybraných kandidátov, dávkové pridávanie až 2 000 profilov do kolekcie a filtre konzistentné naprieč zobrazeniami.", "Built data-heavy features: localized PDF/PowerPoint exports of shortlisted candidates, batch processing for adding up to 2,000 profiles to a collection, and filters that stay consistent across views."),
      text("Redizajnoval som hlavné obrazovky (karty talentov, databázové tabuľky, bočné panely) so zdieľaným design systémom, responzívne na mobile a otestované naprieč prehliadačmi.", "Redesigned core screens (talent cards, database grids, side panels) using a shared design system, responsive on mobile and tested across browsers."),
    ],
    stack: ["TypeScript", "Next.js", "NestJS", "PostgreSQL", "Drizzle", "Vitest", "Playwright", "Docker"] },
  { id: "freelance", company: "Freelance", role: "Freelance developer", period: text("2023 — súčasnosť", "2023 — present"), active: true,
    summary: text("Webové aplikácie a API integrácie pre klientov, od zadania po nasadenie.", "Web applications and API integrations for clients, delivered end to end."),
    bullets: [
      text("Dodal som 25+ klientskych projektov: zbieral požiadavky, potom navrhol, otestoval a nasadil webové aplikácie a API integrácie.", "Delivered 25+ client projects: gathered requirements, then built, tested and deployed web applications and API integrations."),
      text("Vytvoril som prepojenie Shopify s fakturačným softvérom KROS, ktoré automaticky vytvára faktúry z objednávok.", "Built a Shopify integration with KROS invoicing software that creates invoices from orders automatically."),
      text("Vyvinul som AI/LLM integráciu (Model Context Protocol server) pre PeakPlan v TypeScripte a Supabase, s autorizáciou a rate limitingom.", "Developed an AI/LLM tool integration (Model Context Protocol server) for PeakPlan in TypeScript and Supabase, with authorization and rate limiting."),
      text("Navrhol a implementoval som CI/CD pipeline na automatizáciu testov, buildov a nasadení.", "Designed and implemented CI/CD pipelines to automate testing, builds and deployments."),
    ],
    stack: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "Supabase", "MCP", "CI/CD"] },
  { id: "hanya", company: "Hanya CO.", role: "IT Support Specialist / Frontend Developer", period: text("03/2025 — 05/2026", "Mar 2025 — May 2026"), active: false,
    summary: text("Interná React aplikácia, reporting a podpora používateľov.", "Internal React application, reporting and user support."),
    bullets: [
      text("Vyvíjal a udržiaval som React komponenty internej aplikácie, pripravoval reporty v SQL a Power BI a riešil požiadavky používateľov.", "Developed and maintained React components for an internal application; prepared SQL and Power BI reports and resolved user issues."),
    ],
    stack: ["React", "SQL", "Power BI", "IT support"] },
  { id: "arval", company: "Arval Competence Center", role: "IT Support Specialist", period: text("letá 2023 a 2024", "Summers 2023 & 2024"), active: false,
    summary: text("Prvá línia podpory v bankovej skupine BNP Paribas.", "First-line support in the BNP Paribas banking group."),
    bullets: [
      text("Poskytoval som prvú líniu podpory pri problémoch s hardvérom, softvérom, prístupmi a pripojením v bankovom prostredí; nastavoval som zariadenia zamestnancov.", "Provided first-line support for hardware, software, user access and connectivity in a banking environment; set up employee devices."),
    ],
    stack: ["Hardware", "Software", "Access management", "Networking"] },
];

export type Project = {
  id: string; title: string; description: LocalText; image?: string;
  url?: string; stack: string[]; status: "live" | "preview" | "placeholder";
  category: "personal" | "platform" | "ai" | "data";
};

// Publish a slot by setting status: "live" and filling title, description,
// stack, image (e.g. /projects/my-project.webp) and a real url.
export const upcomingProjects: Project[] = [
  { id: "project-04", title: "SUBO", image: subo, url: "https://subo.sk/", description: text("Web pre bratislavskú pekáreň s focacciami, koláčmi a výberovou kávou.", "A website for a Bratislava bakery offering focaccia, pastries and specialty coffee."), stack: [], status: "live", category: "personal" },
  { id: "project-05", title: "Sunyhouse", image: sunyhouse, url: "https://www.sunyhouse.cz/", description: text("Webová prezentácia koktailového baru v Břeclavi.", "A website for a cocktail bar in Břeclav."), stack: [], status: "live", category: "personal" },

];
