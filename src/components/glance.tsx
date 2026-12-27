import { templates } from "@/lib/design";
import { certifications, experience, moreWork, person, projects, roles } from "@/lib/profile";
import { RecruiterSearch, type Entry } from "@/components/recruiter-search";
import { TwoSides } from "@/components/two-sides";
import { base, openTo, strengths } from "@/lib/hire";
import { reels } from "@/lib/reels";
import { skills } from "@/lib/skills";


const proofs = [
  { href: "#work", kicker: "1st", title: "AWSome Build", detail: "Awaaz Order" },
  { href: "#work", kicker: "Top 10", title: "MIT Hack-Nation", detail: "CallPilot" },
  { href: "#work", kicker: "2nd", title: "Hack@GIKI", detail: "Skill Issue" },
  { href: "#design", kicker: "1st", title: "Vyrothon design", detail: "Product prototype" },
  { href: "#experience", kicker: "#1", title: "Comebck cohort", detail: "Sweet Tooth" },
];

function entries(): Entry[] {
  const list: Entry[] = [
    ...strengths.map((item) => ({
      kind: "Strength",
      title: item.title,
      detail: `${item.line} ${item.tools.join(", ")}.`,
      href: "#strengths",
    })),
    ...openTo.map((item) => ({ kind: "Open to", title: `${item.title} roles`, detail: item.detail, href: "#open-to" })),
    { kind: "Location", title: "Islamabad, Pakistan", detail: base, href: "#open-to" },
    { kind: "Research", title: "Knowledge graphs and hallucination", detail: "KG-RAG research with Prof. Shahab Ansari, alongside Zakarya Ahmad.", href: "#research" },
    ...projects.map((project) => ({
      kind: "Project",
      title: project.title,
      detail: `${project.place}. ${project.stack.join(", ")}`,
      href: "#work",
    })),
    ...moreWork.map((item) => ({ kind: "Project", title: item.title, detail: item.detail, href: item.href })),
    ...templates.map((item) => ({
      kind: "Design",
      title: item.title,
      detail: `${item.tool}. ${item.subtitle}`,
      href: "#design",
    })),
    ...reels.map((reel) => ({ kind: "Reel", title: reel.title, detail: reel.guest, href: "#reels" })),
    ...experience.map((job) => ({
      kind: "Experience",
      title: `${job.role}, ${job.org}`,
      detail: job.when,
      href: "#experience",
    })),
    ...roles.map((role) => ({
      kind: "Role",
      title: `${role.title}, ${role.org}`,
      detail: role.when,
      href: "#roles",
    })),
    ...skills.map((skill) => ({
      kind: skill.group,
      title: skill.name,
      detail: skill.proof,
      href: skill.href,
    })),
    ...certifications.map((item) => ({ kind: "Certificate", title: item, detail: "Credential", href: "#skills" })),
  ];
  return list;
}

const index = entries();

export function Glance() {
  return (
    <section id="review" className="border-b border-[#1a1228]/10 bg-[#fffaf3] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="max-w-3xl font-serif text-4xl leading-[0.95] sm:text-5xl md:text-6xl">Hiring? Search what you need.</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3d3650] md:text-lg">
          Every result takes you to the work behind it.
        </p>
        <RecruiterSearch entries={index} />

        <div id="strengths" className="mt-14">
          <h2 className="font-serif text-4xl leading-[0.95] sm:text-5xl">What I can build for you</h2>
          <ul className="mt-6 grid gap-px overflow-hidden rounded-[1.6rem] bg-[#4a4358] text-[#f6f0e6] md:grid-cols-2 lg:grid-cols-3">
            {strengths.map((item) => (
              <li key={item.title} className="flex flex-col bg-[#140f22] p-6">
                <h3 className="font-serif text-3xl leading-none text-[#dff25a]">{item.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-[#f6f0e6]/85">{item.line}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#f6f0e6]/70">{item.tools.join(", ")}</p>
                <ul className="mt-auto space-y-1 pt-5 text-sm font-medium">
                  {item.proof.map((proof) => (
                    <li key={proof.label}>
                      <a className="underline decoration-[#ff8a55] underline-offset-4" href={proof.href}>
                        {proof.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {proofs.map((proof) => (
            <a key={proof.title} href={proof.href} className="review-card rounded-3xl bg-[#f4efe4] p-4">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#9a4318] uppercase">{proof.kicker}</p>
              <p className="mt-2 font-serif text-2xl leading-none">{proof.title}</p>
              <p className="mt-2 text-sm text-[#3d3650]">{proof.detail}</p>
            </a>
          ))}
        </div>

        <TwoSides />

        <dl className="mt-8 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#1a1228]/10 px-4 py-3">
            <dt className="text-[11px] tracking-[0.16em] text-[#9a4318] uppercase">Email</dt>
            <dd className="mt-1 font-medium">
              <a className="underline decoration-[#ff6a2c] underline-offset-4" href={`mailto:${person.email}`}>{person.email}</a>
            </dd>
          </div>
          <div className="rounded-2xl border border-[#1a1228]/10 px-4 py-3">
            <dt className="text-[11px] tracking-[0.16em] text-[#9a4318] uppercase">Phone</dt>
            <dd className="mt-1 font-medium">
              <a className="underline decoration-[#ff6a2c] underline-offset-4" href={person.phoneHref}>{person.phone}</a>
            </dd>
          </div>
          <div className="rounded-2xl border border-[#1a1228]/10 px-4 py-3">
            <dt className="text-[11px] tracking-[0.16em] text-[#9a4318] uppercase">School</dt>
            <dd className="mt-1 font-medium">{person.degree} · {person.dates}</dd>
          </div>
          <div className="rounded-2xl border border-[#1a1228]/10 px-4 py-3">
            <dt className="text-[11px] tracking-[0.16em] text-[#9a4318] uppercase">Résumé</dt>
            <dd className="mt-1 font-medium">
              <a className="underline decoration-[#ff6a2c] underline-offset-4" href={person.resume} download>Download PDF</a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
