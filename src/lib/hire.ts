export const openTo = [
  { title: "Remote", detail: "With teams anywhere in the world." },
  { title: "On-site", detail: "In Pakistan or abroad." },
  { title: "Research", detail: "AI, retrieval, and knowledge graphs. Labs, supervisors, and collaborators." },
] as const;

export const base =
  "Based in Islamabad. During the semester I am at GIKI in Swabi, and I am back in Islamabad on weekends and through the summer.";

export type Strength = {
  title: string;
  line: string;
  tools: string[];
  proof: { label: string; href: string }[];
};

export const strengths: Strength[] = [
  {
    title: "AI agents",
    line: "Agents that take an order, make a call, or remember a conversation, with a person approving what matters.",
    tools: ["Amazon Bedrock", "Gemini", "ElevenLabs", "Tool calling", "Agent memory"],
    proof: [
      { label: "Awaaz Order, 1st at AWSome Build", href: "#awaaz-order" },
      { label: "CallPilot, Top 10 at MIT Hack-Nation", href: "#callpilot" },
    ],
  },
  {
    title: "RAG and knowledge graphs",
    line: "Retrieval that gives a model facts to stand on, and tests that show when it still gets them wrong.",
    tools: ["Pinecone", "RAG", "Knowledge graphs", "Evaluation"],
    proof: [
      { label: "AI internship at Najoomi", href: "#experience" },
      { label: "KG-RAG research", href: "#research" },
    ],
  },
  {
    title: "Full-stack products",
    line: "From the first screen to the database, live and open to try.",
    tools: ["Next.js", "React", "TypeScript", "Node.js", "Supabase", "Postgres"],
    proof: [
      { label: "Skill Issue, 2nd at Hack@GIKI", href: "#skill-issue" },
      { label: "GIKI Wallet padel screens", href: "#experience" },
    ],
  },
  {
    title: "Cloud",
    line: "Serverless backends, storage, speech, and vision services wired into working products.",
    tools: ["AWS Lambda", "DynamoDB", "S3", "Azure AI Vision", "Entra ID"],
    proof: [
      { label: "Awaaz Order on AWS", href: "#awaaz-order" },
      { label: "EcoBite on Azure", href: "#ecobite" },
    ],
  },
  {
    title: "Data science",
    line: "Surveys, statistics, and models that answer a question someone actually asked.",
    tools: ["Python", "Pandas", "SQL", "k-means", "Chi-square"],
    proof: [
      { label: "GIKI-Connect", href: "#giki-connect" },
      { label: "Water potability model", href: "https://github.com/Saadia-Asghar/water-probability-project" },
    ],
  },
  {
    title: "Product design",
    line: "I design what I build, so the interface is never an afterthought.",
    tools: ["Figma", "Prototyping", "Canva"],
    proof: [
      { label: "1st in product design, Vyrothon", href: "#design" },
      { label: "PreMed.PK design associate", href: "#experience" },
    ],
  },
];
