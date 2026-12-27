export type Skill = {
  name: string;
  group: "Build" | "AI" | "Design" | "Lead";
  proof: string;
  href: string;
};

export const pillars = [
  {
    id: "Build",
    title: "Build",
    line: "Interfaces, data, and the backend that holds a product up.",
  },
  {
    id: "AI",
    title: "AI",
    line: "Agents, retrieval, and research that checks the model.",
  },
  {
    id: "Design",
    title: "Design",
    line: "Figma files, Canva systems, and prototypes from the hackathons.",
  },
  {
    id: "Lead",
    title: "Lead",
    line: "Marketing, workshops, and the work of getting a room to ship.",
  },
] as const;

export const skills: Skill[] = [
  { name: "Python", group: "Build", proof: "GIKI-Connect analysis, the water-potability model, and model checks during the Najoomi internship.", href: "#work" },
  { name: "Pandas & NumPy", group: "Build", proof: "Survey stats and the Silo Index on GIKI-Connect.", href: "#work" },
  { name: "SQL", group: "Build", proof: "DonorBridge on Postgres, plus DataCamp SQL certificates.", href: "#work" },
  { name: "C++", group: "Build", proof: "Coursework, with a Microsoft introduction-to-programming certificate.", href: "#skills" },
  { name: "JavaScript", group: "Build", proof: "MoodMaze and the GIKI-Connect front end.", href: "#work" },
  { name: "TypeScript", group: "Build", proof: "Skill Issue and ChainTicket.", href: "#work" },
  { name: "React", group: "Build", proof: "Skill Issue, CallPilot, and MoodMaze.", href: "#work" },
  { name: "Next.js", group: "Build", proof: "Skill Issue, including server-side quiz grading.", href: "#work" },
  { name: "Node.js & Express", group: "Build", proof: "CallPilot’s API, voice desk, and scheduling layer.", href: "#work" },
  { name: "Supabase", group: "Build", proof: "Realtime matchmaking on Skill Issue, and CallPilot’s data.", href: "#work" },
  { name: "Firebase", group: "Build", proof: "Sign-in and saved moods on MoodMaze.", href: "#work" },
  { name: "AWS", group: "Build", proof: "Awaaz Order: Lambda, Bedrock, Transcribe, DynamoDB, and S3.", href: "#work" },
  { name: "Azure", group: "Build", proof: "EcoBite: AI Vision, maps, and Entra ID for donor roles.", href: "#work" },
  { name: "Git & GitHub", group: "Build", proof: "Public repos, plus GitHub Foundations with Microsoft.", href: "https://github.com/Saadia-Asghar" },
  { name: "Agents", group: "AI", proof: "Najoomi work on session-aware agents instead of a blank chat every time.", href: "#experience" },
  { name: "Agent memory", group: "AI", proof: "QuickTalk handoff cards, and CallPilot keeping what a call already said.", href: "#work" },
  { name: "RAG", group: "AI", proof: "Retrieval pipelines at Najoomi, and the public KG-RAG pilot.", href: "#research" },
  { name: "Knowledge graphs", group: "AI", proof: "Ongoing research with Prof. Shahab Ansari and Zakarya Ahmad.", href: "#research" },
  { name: "LLMs & prompting", group: "AI", proof: "Compared local and hosted models on real Najoomi conversations.", href: "#experience" },
  { name: "NLP", group: "AI", proof: "Conversational products, plus the hallucination study on multi-hop questions.", href: "#research" },
  { name: "Figma", group: "Design", proof: "CallPilot, ChaInTicket+, PrivyHealth, MoodMaze, and the Vyrothon prototype.", href: "#design" },
  { name: "Canva", group: "Design", proof: "ACM, MLSA, and PreMed.PK templates, plus campus ambassador workshops.", href: "#design" },
  { name: "Affinity", group: "Design", proof: "Production graphics alongside the Figma and Canva files.", href: "#design" },
  { name: "Video editing", group: "Design", proof: "Alumni Reunion reels for Microsoft Club GIKI, credited on each caption.", href: "#reels" },
  { name: "Prototypes", group: "Design", proof: "1st in Vyrothon product design. The file explained itself without a live pitch.", href: "#design" },
  { name: "Visual systems", group: "Design", proof: "PreMed education decks and reusable club identities for ACM and MLSA.", href: "#design" },
  { name: "Wireframes", group: "Design", proof: "Paper first, then the screens. The design desk spells out that order.", href: "#design" },
  { name: "Product design", group: "Lead", proof: "Hackathon surfaces from brief to a clickable file, including Vyrothon.", href: "#design" },
  { name: "Marketing", group: "Lead", proof: "Director of Marketing at UROG, and Head of Marketing for Microsoft Club GIKI.", href: "#roles" },
  { name: "Workshops", group: "Lead", proof: "Canva studios, HackSummer Islamabad with Replit, and GDGoC sessions.", href: "#roles" },
  { name: "Community", group: "Lead", proof: "Canva community lead, atomcamp, and Discuss, the group that continues after the hackathon.", href: "#roles" },
  { name: "Dashboards", group: "Lead", proof: "ORIC research dashboard for GIKI, and the organizer desk on ChainTicket.", href: "#experience" },
  { name: "Partnership outreach", group: "Lead", proof: "Sponsorship Lead for Hult Prize at GIKI, listed with the other campus roles.", href: "#roles" },
];
