export const person = {
  name: "Saadia Asghar",
  email: "saadianigah@gmail.com",
  phone: "+92 315 912 7771",
  phoneHref: "tel:+923159127771",
  location: "Islamabad, Pakistan",
  school: "GIKI",
  schoolFull:
    "Ghulam Ishaq Khan Institute of Engineering Sciences & Technology",
  degree: "B.Sc. Data Science",
  dates: "Sept 2024 – June 2028",
  github: "https://github.com/Saadia-Asghar",
  linkedin: "https://www.linkedin.com/in/saadia-asghar",
  site: "https://portfoliosaadia.vercel.app/",
  instagram: "https://www.instagram.com/saadiaasghar_",
  instagramHandle: "@saadiaasghar_",
  resume: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/Saadia-Asghar-Resume.pdf`,
} as const;

export const marquee = [
  "1st · AWSome Build Hackathon",
  "AI intern at Najoomi",
  "Top 10 · MIT Hack-Nation",
  "2nd · Hack@GIKI",
  "1st · Vyrothon product design",
  "3rd · BASE Web3",
  "Imagine Cup · EcoBite",
  "#1 · Comebck Pakistan cohort",
  "Director of Marketing · UROG",
  "Canva Campus Ambassador",
  "Replit Campus Ambassador",
  "Design associate · PreMed.PK",
  "Posters, decks, and prototypes",
  "Knowledge graphs · RAG · agents",
] as const;

export type Project = {
  slug: string;
  title: string;
  place: string;
  summary: string;
  points: string[];
  stack: string[];
  live?: string;
  liveLabel?: string;
  code?: string;
  span: string;
  scene: "voice" | "skill" | "call" | "eco" | "ticket" | "vyro" | "silo" | "mood";
};

export const projects: Project[] = [
  {
    slug: "awaaz-order",
    title: "Awaaz Order",
    place: "1st · AWSome Build Hackathon · December 2026",
    summary:
      "Corner shops order stock by WhatsApp voice note, and someone at the wholesaler types each one out by hand. Awaaz Order turns the note into an order the owner approves in one tap.",
    points: [
      "Understands spoken Urdu and Punjabi, matched against that wholesaler's own catalogue.",
      "Checks prices and stock. Nothing can be approved while a line is missing or out of stock.",
      "Drafts reorder and payment reminders. The owner approves each one before it goes out.",
    ],
    stack: ["AWS Lambda", "Bedrock", "Transcribe", "DynamoDB", "S3", "Node.js"],
    live: "https://lqlx5dxw3omdqb7lgrrcoeza7q0jkoja.lambda-url.ap-southeast-2.on.aws/",
    code: "https://github.com/Saadia-Asghar/awaazorder",
    span: "lg:col-span-12",
    scene: "voice",
  },
  {
    slug: "skill-issue",
    title: "Skill Issue",
    place: "2nd · Hack@GIKI AI Challenge",
    summary:
      "A learning platform that notices which teaching style makes a topic stick, then explains everything through that lens.",
    points: [
      "Influencer Synthesis Engine turns academic text into explanations from custom LLM personas.",
      "Quizzes are graded on the server. The browser never sees the answer key.",
      "1v1 Blitz matchmaking on Supabase Realtime, built so two players cannot claim the same seat.",
    ],
    stack: ["Next.js", "Supabase", "TypeScript", "AI SDK"],
    live: "https://skill-issue-s1oh.vercel.app/",
    code: "https://github.com/Saadia-Asghar/Skill_issue",
    span: "lg:col-span-7",
    scene: "skill",
  },
  {
    slug: "callpilot",
    title: "CallPilot",
    place: "Top 10 · MIT Hack-Nation",
    summary:
      "An AI voice desk for calls, scheduling, and memory. Product, interface, backend, and the conversation layer, built end to end during the hackathon.",
    points: [
      "Handles the call, keeps what was said, and can schedule the next step.",
      "React, Node, Express, and Supabase, with ElevenLabs, Gemini, and Google sign-in.",
    ],
    stack: ["React", "Node", "Supabase", "Gemini", "ElevenLabs"],
    live: "https://callpilot-control.vercel.app",
    code: "https://github.com/Saadia-Asghar/callpilot-control",
    span: "lg:col-span-5",
    scene: "call",
  },
  {
    slug: "ecobite",
    title: "EcoBite",
    place: "Microsoft Imagine Cup",
    summary:
      "Surplus food on one side, people who can use it on the other. An Azure platform for donors, NGOs, shelters, and waste partners.",
    points: [
      "AI Vision reads a photo and estimates freshness.",
      "Maps show donation hotspots and pickup requests.",
      "Microsoft Entra ID keeps each role in its own lane.",
      "Built with Zakarya Ahmad and Fatima Tuz Zahra.",
    ],
    stack: ["Azure", "AI Vision", "Maps", "Entra ID"],
    live: "https://ecobite-iota.vercel.app",
    code: "https://github.com/Saadia-Asghar/Ecobite_",
    span: "lg:col-span-5",
    scene: "eco",
  },
  {
    slug: "chainticket",
    title: "ChainTicket",
    place: "3rd · BASE Web3 Nationwide",
    summary:
      "Event tickets that can be checked, not just screenshotted. QR verification on a chain, with a desk for the organizer.",
    points: [
      "On-chain checks so a copied image is not a second entry.",
      "Dashboards for sales, attendance, and the night itself.",
    ],
    stack: ["TypeScript", "Blockchain", "QR"],
    live: "https://chain-ticket.vercel.app",
    code: "https://github.com/Saadia-Asghar/Chain_ticket",
    span: "lg:col-span-7",
    scene: "ticket",
  },
  {
    slug: "vyrothon",
    title: "Vyrothon",
    place: "1st · Product design · NSTP",
    summary:
      "First in product design for a high-fidelity immersive prototype: people show up inside the scene, and the story is the interface.",
    points: [],
    stack: ["Figma", "Prototyping", "Immersive UI"],
    live: "https://vyrothon-2026-aegiscare-pitch.vercel.app",
    liveLabel: "Deck",
    code: "https://github.com/Saadia-Asghar/vyrothon-2026-aegiscare-pitch",
    span: "lg:col-span-4",
    scene: "vyro",
  },
  {
    slug: "giki-connect",
    title: "GIKI-Connect",
    place: "Data science · campus",
    summary:
      "Three thousand students, and most of the friendships stay inside a tiny circle. This measures the silo, then suggests a way out.",
    points: [
      "Chi-square, correlation, and k-means on survey data.",
      "A Silo Index: how many friends share a province or faculty.",
    ],
    stack: ["Python", "k-means", "JavaScript"],
    live: "https://saadia-asghar.github.io/Giki-Connect/",
    code: "https://github.com/Saadia-Asghar/Giki-Connect",
    span: "lg:col-span-4",
    scene: "silo",
  },
  {
    slug: "moodmaze",
    title: "MoodMaze",
    place: "Shipped · 2025",
    summary:
      "Tell it the mood. It hands back three films, ranked with a max-heap so the shelf never becomes another infinite grid.",
    points: ["TMDB for the catalogue.", "Firebase for sign-in and saving a mood."],
    stack: ["React", "Firebase", "TMDB"],
    live: "https://moodmaze.vercel.app",
    code: "https://github.com/Saadia-Asghar/Mood_Maze",
    span: "lg:col-span-4",
    scene: "mood",
  },
];

export const moreWork = [
  {
    title: "CampusKit",
    detail: "Game-night kits for GIKI hostels. See what is free, book a slot, or build your own box.",
    href: "https://github.com/Saadia-Asghar/Campuskit",
  },
  {
    title: "Darzi Khata",
    detail: "Offline-first ledger for a Pakistani tailor. Urdu and English, and it still works when the connection does not.",
    href: "https://github.com/Saadia-Asghar/darzi-khata",
  },
  {
    title: "Hunar Naqsha",
    detail: "Google AI Seekho build. A map between people who need a craft and the makers already booked out by Eid.",
    href: "https://github.com/Saadia-Asghar/Hunar-Naqsha",
  },
  {
    title: "DonorBridge",
    detail: "Healthcare coordination on Postgres. I built the assistant that answers donor questions from the database, and logs every turn.",
    href: "https://github.com/Saadia-Asghar/DonorBridge",
  },
  {
    title: "Water potability",
    detail: "When to change a filter, read from the water rather than the calendar. Naive Bayes on 800 samples, shaped as JSON a sensor could call.",
    href: "https://github.com/Saadia-Asghar/water-probability-project",
  },
  {
    title: "EffortScope",
    detail: "A local-only tracker for the group project question nobody wants to ask out loud: who is actually carrying this?",
    href: "https://github.com/Saadia-Asghar/Effort_Scope",
  },
  {
    title: "QuickTalk memory",
    detail: "A Flask and Pinecone service from the Najoomi work: three-bullet handoff cards so the next agent knows the person.",
    href: "https://github.com/Saadia-Asghar/quicktalk-pinecone-memory",
  },
] as const;

export const experience = [
  {
    org: "Najoomi",
    role: "Artificial Intelligence Intern",
    when: "July 2026 – September 2026",
    where: "Islamabad",
    summary:
      "Took stateless chat workflows and pushed them toward agents that keep a session, a memory, and a point of view.",
    points: [
      "Built toward context-aware agents: persistent memory and session-aware architecture instead of a blank slate every message.",
      "Implemented retrieval-augmented generation, memory layers, and user-context pipelines for conversational products.",
      "Evaluated local and hosted models on real conversation data, rewrote prompts, and chased the edge cases that clean tests never show.",
      "Researched knowledge-graph retrieval so later answers have something sturdier than a lucky paragraph.",
    ],
  },
  {
    org: "Comebck Pakistan",
    role: "AI Fellow · ranked first in the cohort",
    when: "June 2026 – present",
    where: "Scholarship cohort",
    summary:
      "Selected among 60 participants from more than a thousand applicants. The build was Sweet Tooth, a desk for home bakers whose entire business currently lives in WhatsApp.",
    points: [
      "Interviewed bakers about orders, reference photos, capacity, payments, and the same customer questions on repeat.",
      "Shipped flash drops, one order workspace, capacity limits, WhatsApp broadcasts, and an assistant for the questions that do not need a human every time.",
    ],
  },
  {
    org: "UROG, GIKI",
    role: "Director of Marketing",
    when: "May 2026 – present",
    where: "Swabi",
    summary:
      "Director of Marketing. That position sits on the executive council, after a term as Officer Education.",
    points: [
      "Marketing strategy and the content plan for the council.",
      "Officer Education from December 2025 to May 2026, translating research opportunities for students who had never written a faculty email.",
    ],
  },
  {
    org: "PreMed.PK",
    role: "Graphic Design Associate",
    when: "May 2025 – January 2026",
    where: "Remote",
    summary:
      "Visual identity and the assets around a medical education platform. Design was the job, not a favor for the engineering team.",
    points: [
      "High-fidelity creatives in Canva and Figma for lessons, campaigns, and social.",
      "Reusable templates and a shared system so the next asset did not start from a blank page.",
      "Kept the brand steady across educational content and campaign work.",
    ],
  },
  {
    org: "Microsoft Club, GIKI",
    role: "Web, outreach, and marketing",
    when: "December 2024 – present",
    where: "Swabi · now Head of Marketing",
    summary:
      "The long campus thread: events, the look of the club, and software the university actually opens.",
    points: [
      "Built a research dashboard for ORIC GIKI so faculty work is something you can look up, not a folder of spreadsheets.",
      "Built the padel court screens for GIKI Wallet with the dev team: bookings, cancellation with a refund breakdown, and transaction history.",
      "Edit reels for the club, including the GIKI Alumni Reunion interviews.",
      "Head of Marketing from September 2026, after a year of campaigns, sponsorship outreach, and event promotion.",
      "Supported Micathon and the Islamabad edition of HackSummer alongside the Replit ambassador work.",
    ],
  },
] as const;

export const roles = [
  {
    org: "UROG, GIKI",
    title: "Director of Marketing",
    when: "May 2026 – present",
    detail:
      "Director of Marketing, a position on the executive council. Strategy and the content plan, after Officer Education from December 2025 to May 2026.",
  },
  {
    org: "Canva",
    title: "Campus Ambassador & Community Lead",
    when: "June 2026 – present",
    detail:
      "Design, AI-assisted creativity, and workshops at GIKI, including a working session for the atomcamp team and a human-centered design studio during HackSummer.",
  },
  {
    org: "Replit",
    title: "Campus Ambassador",
    when: "May 2026 – present",
    detail:
      "Organized HackSummer in Islamabad: marketing, outreach, mentors, judges, partnerships, and the logistics of getting about a hundred people in a room to ship.",
  },
  {
    org: "atomcamp",
    title: "Campus Ambassador",
    when: "February 2026 – present",
    detail:
      "AI, data, and automation opportunities carried back onto campus, plus the in-person Canva workshop for their Islamabad team.",
  },
  {
    org: "Hult Prize, GIKI",
    title: "Sponsorship Lead",
    when: "October 2026 – present",
    detail:
      "Lining up sponsors for Hult Prize at GIKI, so the campus social-enterprise competition has partners behind the student teams.",
  },
  {
    org: "Discuss",
    title: "Founder",
    when: "August 2026 – present",
    detail:
      "A community for the part after the hackathon, when the group chat dies and the good collaborators disappear with it.",
  },
  {
    org: "HeyOz",
    title: "Ambassador",
    when: "August 2026 – present",
    detail: "Representing the product with the same campus muscle I use for design and developer tools.",
  },
] as const;

export const earlierRoles = [
  "GDGoC GIKI · core team · November 2025 – ended",
  "AWS Outreach Lead, GIKI · August 2026 – October 2026",
  "ACM GIKI · design, marketing, and workshop support",
  "Devsinc campus ambassador · Feb 2025 – May 2026",
  "PreMed.PK design intern, then associate",
  "WomenTech Network global ambassador",
] as const;

export const skillGroups = [
  {
    label: "Programming & data",
    items: ["Python", "Pandas", "NumPy", "SQL", "C++", "JavaScript", "React", "Next.js"],
  },
  {
    label: "AI",
    items: [
      "Agents",
      "RAG",
      "Knowledge graphs",
      "LLMs",
      "Prompting",
      "Agent memory",
      "NLP",
    ],
  },
  {
    label: "Cloud & build",
    items: ["AWS", "Azure", "Supabase", "Firebase", "Node.js", "Express", "Git", "GitHub"],
  },
  {
    label: "Design",
    items: ["Figma", "Canva", "Affinity", "Immersive UI", "Wireframes", "Prototypes"],
  },
] as const;

export const certifications = [
  "Graphic Design Essentials · Canva",
  "Canva Essentials",
  "AI Skills for Students · Canva",
  "AI in the Classroom · Canva",
  "5-Day AI Agents Intensive · Google, on Kaggle",
  "GitHub Foundations Part 1 · Microsoft",
  "GitHub Foundations Part 2 · Microsoft",
  "Introduction to Data Analysis with Excel · atomcamp",
  "Intermediate SQL · DataCamp",
  "Exploratory Data Analysis in SQL · DataCamp",
] as const;
