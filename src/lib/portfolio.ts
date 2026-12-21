import subo from "@/assets/subo.jpg";
import sunyhouse from "@/assets/sunyhouse.jpg";

export const email = "matejsujansky@gmail.com";
export type LocalText = { sk: string; en: string };
export const text = (sk: string, en: string): LocalText => ({ sk, en });

// Source: Matej's CV. Dates refer to employment, not first contact with coding.
export const experiences = [
 
  { id: "freelance", company: "Freelance", role: "Full-stack developer", period: text("2023 — súčasnosť", "2023 — present"), active: true,
    summary: text("Vývoj webových aplikácií, API integrácií a automatizácií od návrhu po nasadenie.", "Building web applications, API integrations and automations from design to deployment."),
    detail: text("Navrhujem a vyvíjam weby a full-stack aplikácie v TypeScripte, Reacte a Next.js. Pracujem s backendom vo Fastify, databázou PostgreSQL a ORM Prisma, integrujem platby a e-mailové služby. V SecretMenu som vytvoril QR platformu s digitálnym menu a objednávkami pri stole. Pre ShopifyFakturacia som vyvinul prepojenie Shopify a KROS, ktoré spracúva webhooky a automatizuje tvorbu faktúr. Riešim tiež testovanie, nasadenie a komunikáciu s klientmi.", "I design and build websites and full-stack applications using TypeScript, React and Next.js. I work with Fastify backends, PostgreSQL and Prisma, and integrate payment and email services. I built SecretMenu, a QR platform with digital menus and table orders. For ShopifyFakturacia, I developed a Shopify–KROS integration that processes webhooks and automates invoice creation. I also handle testing, deployment and client communication."),
    stack: ["TypeScript", "React", "Next.js", "Fastify", "PostgreSQL", "Prisma", "API", "Webhooks"] },
  { id: "slates", company: "Slates App", role: "Full-stack developer", period: text("02/2026 — 10/2026", "Feb 2026 — Oct 2026"), active: false,
    summary: text("Vývoj, testovanie a údržba produkčnej platformy.", "Building, testing and maintaining a production platform."),
    detail: text("Vyvíjal som nové funkcie a redizajnoval rozhranie produkčnej webovej platformy — od databázy a API až po frontend. Riešil som chyby a bezpečnostné problémy nahlásené používateľmi a QA a udržiaval kvalitu kódu pomocou unit a end-to-end testov, code review a automatizovaných CI kontrol.", "I developed features and redesigned a production web platform from the database and API to the frontend. I fixed bugs and security issues reported by users and QA, and maintained code quality with unit and end-to-end tests, code review and automated CI checks."),
    stack: ["TypeScript", "Next.js", "NestJS", "PostgreSQL", "Drizzle", "Vitest", "Playwright", "Docker"] },
  { id: "hanya", company: "Hanya CO.", role: "Frontend developer / IT Helpdesk", period: text("03/2025 — 05/2026", "Mar 2025 — May 2026"), active: false,
    summary: text("React, reporting a podpora používateľov.", "React, reporting and user support."),
    detail: text("Vyvíjal som a udržiaval React komponenty pre internú firemnú aplikáciu. Automatizoval som prevádzkové reporty pomocou SQL a Power BI, čím som nahradil manuálne exporty z Excelu. Riešil som aj používateľské požiadavky a pomáhal odhaľovať opakujúce sa problémy.", "I developed and maintained React components for an internal business application. I automated operational reporting with SQL and Power BI, replacing manual Excel exports. I also resolved user requests and helped identify recurring issues."),
    stack: ["React", "SQL", "Power BI", "IT support"] },
  { id: "arval", company: "Arval Competence Center", role: "IT support", period: text("letá 2023 a 2024", "Summers 2023 & 2024"), active: false,
    summary: text("Prvá línia podpory pre používateľov a zariadenia.", "First-line support for users and devices."),
    detail: text("Poskytoval som prvú líniu podpory pri problémoch s hardvérom, softvérom, používateľskými prístupmi a sieťou. Konfiguroval som zariadenia zamestnancov a pomáhal so základnou správou siete.", "I provided first-line support for hardware, software, user-access and network issues. I configured employee devices and supported basic network administration."),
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
