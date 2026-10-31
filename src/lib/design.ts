export type DeskChapter = "product" | "acm" | "mlsa" | "premed";

export type Template = {
  id: string;
  chapter: DeskChapter;
  title: string;
  subtitle: string;
  impact?: string;
  image?: string;
  href: string;
  tool: "Figma" | "Canva";
  tags: string[];
  frame: "wide" | "tall" | "square";
  award?: string;
  span?: boolean;
};

export const chapters: { id: "all" | DeskChapter; label: string }[] = [
  { id: "all", label: "All templates" },
  { id: "product", label: "Product" },
  { id: "acm", label: "ACM" },
  { id: "mlsa", label: "MLSA" },
  { id: "premed", label: "PreMed" },
];

export const principles = [
  "Clarity is a form of kindness.",
  "Every pixel earns its place.",
  "Ship, watch, edit.",
  "Systems beat genius.",
] as const;

export const process = [
  {
    number: "01",
    title: "Understand",
    body: "Read the brief twice and write the problem in one sentence. If it does not fit, the screens are early.",
  },
  {
    number: "02",
    title: "Sketch",
    body: "Paper first, then Figma. The first draft stays quick, loose, and honest.",
  },
  {
    number: "03",
    title: "Design",
    body: "Figma, Canva, and Affinity, with type, spacing, and colour that repeat on purpose.",
  },
  {
    number: "04",
    title: "Review",
    body: "Read the file from the start and cut anything that did not earn its place.",
  },
] as const;

export const vyrothon = {
  title: "Vyrothon",
  place: "1st · Product design · NSTP · April 2026",
  image: "/design/vyrothon.png",
  href: "https://www.figma.com/design/E9IKt31asTEeVyKS595YX3/Vyro?node-id=4-17&t=jjLeblvLTYZQ2yTd-1",
  summary:
    "A high-fidelity prototype about user presence and gamified storytelling, built at the National Science & Technology Park. The file had to explain itself.",
  outcome:
    "The published case: 1st in the product design round, then a top 5 finish among 500+ applicants. There was no live pitch. The prototype carried the idea.",
  metrics: [
    { value: "1st", label: "Product design" },
    { value: "Top 5", label: "National final" },
    { value: "500+", label: "Applicants" },
  ],
} as const;

export const templates: Template[] = [
  {
    id: "callpilot",
    chapter: "product",
    title: "CallPilot",
    subtitle: "AI operations console · Jan 2026",
    impact: "Top 10 · MIT Hack-Nation. The desk for calls, memory, and the next step.",
    image: "/design/callpilot.png",
    href: "https://www.figma.com/design/yw4reHaM5S3p0WADMxoo2X/Call-Pilot?node-id=11-2&t=9ir8e8FNP0r0qLEj-1",
    tool: "Figma",
    tags: ["Product", "AI"],
    frame: "square",
    award: "Top 10 · MIT",
  },
  {
    id: "chainticket",
    chapter: "product",
    title: "ChaInTicket+",
    subtitle: "On-chain ticketing · Dec 2025",
    impact: "3rd at BASED Pakistan. A ticket that can be checked, plus the organizer desk.",
    image: "/design/chainticket.png",
    href: "https://www.figma.com/design/ZZ259rh7azNEfkHnmRLywl/ChainTicket?node-id=0-1&t=EadmwPrVzE99VRTb-1",
    tool: "Figma",
    tags: ["Product", "Blockchain"],
    frame: "wide",
    award: "3rd · BASED",
    span: true,
  },
  {
    id: "privyhealth",
    chapter: "product",
    title: "PrivyHealth",
    subtitle: "Patient-owned records · Entangled 2026",
    impact: "A full product surface for encrypted records a patient actually holds.",
    image: "/design/privyhealth.png",
    href: "https://www.figma.com/design/Oe9j3rJoPVx18SFIPENJE9/Privy-Health?node-id=0-1&t=Em4bdeQzkCb5OnMf-1",
    tool: "Figma",
    tags: ["Health", "Dashboard"],
    frame: "wide",
  },
  {
    id: "moodmaze",
    chapter: "product",
    title: "MoodMaze",
    subtitle: "Cinematic interface",
    impact: "Mood in, a short shelf of films out. Stop scrolling. Start watching.",
    image: "/design/moodmaze.png",
    href: "https://www.figma.com/design/HlnuZL5J1Wk8q6xaAseJ8F/Mood-Maze?t=b3mlhQ4jSQqs94QJ-1",
    tool: "Figma",
    tags: ["Concept", "Cinema"],
    frame: "wide",
  },
  {
    id: "acm-wic",
    chapter: "acm",
    title: "Women in Computing",
    subtitle: "Event poster · ACM GIKI",
    image: "/design/acm-wic.png",
    href: "https://canva.link/e92p1vc5liwinkp",
    tool: "Canva",
    tags: ["Poster"],
    frame: "wide",
  },
  {
    id: "acm-apsc",
    chapter: "acm",
    title: "All-Pakistan Software Competition",
    subtitle: "Campaign collateral",
    href: "https://canva.link/at2vzf2pdvwjy8r",
    tool: "Canva",
    tags: ["Campaign"],
    frame: "wide",
  },
  {
    id: "acm-carbonteq",
    chapter: "acm",
    title: "Carbonteq",
    subtitle: "Sponsor collateral for an industry partner",
    href: "https://canva.link/obnr96908orfwio",
    tool: "Canva",
    tags: ["Sponsor"],
    frame: "wide",
  },
  {
    id: "acm-induction",
    chapter: "acm",
    title: "ACM Induction",
    subtitle: "Member onboarding",
    image: "/design/acm-induction.png",
    href: "https://canva.link/nllc230n1faj0h6",
    tool: "Canva",
    tags: ["Induction"],
    frame: "wide",
  },
  {
    id: "mlsa-linkedin",
    chapter: "mlsa",
    title: "Microsoft LinkedIn carousel",
    subtitle: "Social series for the community page",
    image: "/design/mlsa-linkedin.png",
    href: "https://canva.link/jiy8mij69zge9ps",
    tool: "Canva",
    tags: ["Social"],
    frame: "square",
  },
  {
    id: "mlsa-ldp",
    chapter: "mlsa",
    title: "Learning & Development",
    subtitle: "Session poster",
    href: "https://canva.link/27cdkido37176p0",
    tool: "Canva",
    tags: ["Poster"],
    frame: "wide",
  },
  {
    id: "mlsa-datacamp",
    chapter: "mlsa",
    title: "Datacamp & Code",
    subtitle: "Series identity poster",
    image: "/design/mlsa-datacamp.png",
    href: "https://canva.link/otu10gcpgs1uild",
    tool: "Canva",
    tags: ["Series"],
    frame: "wide",
  },
  {
    id: "mlsa-card",
    chapter: "mlsa",
    title: "Member card",
    subtitle: "Identity card for Microsoft club members",
    href: "https://canva.link/nni270xk4980970",
    tool: "Canva",
    tags: ["Identity"],
    frame: "wide",
  },
  {
    id: "mlsa-info",
    chapter: "mlsa",
    title: "Info session",
    subtitle: "Event poster",
    href: "https://canva.link/y7y0b9un3uyj6sc",
    tool: "Canva",
    tags: ["Event"],
    frame: "wide",
  },
  {
    id: "mlsa-cert",
    chapter: "mlsa",
    title: "Member certificate",
    subtitle: "Certificate template",
    href: "https://canva.link/et94srh8680cbzs",
    tool: "Canva",
    tags: ["Certificate"],
    frame: "wide",
  },
  {
    id: "mlsa-induct",
    chapter: "mlsa",
    title: "MLSA inductions",
    subtitle: "Onboarding visuals",
    image: "/design/mlsa-induct.png",
    href: "https://canva.link/m3zy4dqfvnbzw7u",
    tool: "Canva",
    tags: ["Induction"],
    frame: "wide",
  },
  {
    id: "mlsa-panaflex",
    chapter: "mlsa",
    title: "Panaflex",
    subtitle: "Large-format event signage",
    image: "/design/mlsa-panaflex.png",
    href: "https://canva.link/nfvzr08alsqq9r9",
    tool: "Canva",
    tags: ["Print"],
    frame: "wide",
    span: true,
  },
  {
    id: "premed-edu-1",
    chapter: "premed",
    title: "Education slides · I",
    subtitle: "PreMed.PK · May 2025 – January 2026",
    impact: "The published PreMed case counts 30+ assets, and a 40% lift in engagement on the work.",
    image: "/design/premed-edu-1.png",
    href: "https://canva.link/2gr7145jlbx0ttr",
    tool: "Canva",
    tags: ["Slides"],
    frame: "wide",
    span: true,
  },
  {
    id: "premed-edu-2",
    chapter: "premed",
    title: "Education slides · II",
    subtitle: "Lesson deck",
    image: "/design/premed-edu-2.png",
    href: "https://canva.link/yxt9f7vlj7zs2ex",
    tool: "Canva",
    tags: ["Slides"],
    frame: "wide",
  },
  {
    id: "premed-edu-3",
    chapter: "premed",
    title: "Education slides · III",
    subtitle: "Lesson deck",
    image: "/design/premed-edu-3.png",
    href: "https://canva.link/dvrkgp6zobfwh9k",
    tool: "Canva",
    tags: ["Slides"],
    frame: "wide",
  },
];

export function templateSearchText(item: Template) {
  return [item.title, item.subtitle, item.impact, item.tool, item.chapter, item.award, ...item.tags]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}
