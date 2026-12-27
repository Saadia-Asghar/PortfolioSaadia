import { templates } from "@/lib/design";
import { certifications, experience, moreWork, person, projects, roles } from "@/lib/profile";
import { TwoSides } from "@/components/two-sides";
import { reels } from "@/lib/reels";
import { skills } from "@/lib/skills";

type Entry = { kind: string; title: string; detail: string; href: string };

const routes = [
  { href: "#work", index: "01", label: "Work", detail: "Live products and the hackathon builds behind them." },
  { href: "#design", index: "02", label: "Design", detail: "Figma files and Canva templates you can open." },
  { href: "#reels", index: "03", label: "Reels", detail: "Interview edits for Microsoft Club GIKI, with the credit on each caption." },
  { href: "#experience", index: "04", label: "Experience", detail: "Najoomi, UROG, Comebck, PreMed.PK, Microsoft Club." },
  { href: "#research", index: "05", label: "Research", detail: "Knowledge graphs and hallucination in multi-hop questions." },
  { href: "#roles", index: "06", label: "Roles", detail: "Marketing, ambassadorships, and the rest of the campus seats." },
  { href: "#skills", index: "07", label: "Skills", detail: "Every tool, with the project that proves it." },
];

const proofs = [
  { href: "#work", kicker: "1st", title: "AWSome Build", detail: "Awaaz Order" },
  { href: "#work", kicker: "Top 10", title: "MIT Hack-Nation", detail: "CallPilot" },
  { href: "#work", kicker: "2nd", title: "Hack@GIKI", detail: "Skill Issue" },
  { href: "#design", kicker: "1st", title: "Vyrothon design", detail: "Product prototype" },
  { href: "#experience", kicker: "#1", title: "Comebck cohort", detail: "Sweet Tooth" },
];

function entries(): Entry[] {
  const list: Entry[] = [
    ...routes.map((route) => ({ kind: "Section", title: route.label, detail: route.detail, href: route.href })),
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
    ...reels.map((reel) => ({ kind: "Reel", title: reel.title, detail: reel.guest, href: reel.href })),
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
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.22em] text-[#9a4318] uppercase">Overview</p>
          <h2 className="mt-3 font-serif text-4xl leading-[0.95] sm:text-5xl md:text-6xl">Somewhere between logic and aesthetics.</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3d3650] md:text-lg">
            Designer and engineer. I study data science at {person.school} and design brands, interfaces, and digital stories, then build them with code. Learning is part of the practice. The work can be a brand, a product, or the story around both. Class of 2028, {person.location}.
          </p>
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

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {proofs.map((proof) => (
            <a key={proof.title} href={proof.href} className="review-card rounded-3xl bg-[#f4efe4] p-4">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#9a4318] uppercase">{proof.kicker}</p>
              <p className="mt-2 font-serif text-2xl leading-none">{proof.title}</p>
              <p className="mt-2 text-sm text-[#3d3650]">{proof.detail}</p>
            </a>
          ))}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {routes.map((route) => (
            <a key={route.href} href={route.href} className="review-card rounded-3xl border border-[#1a1228]/10 bg-white p-4">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#ff6a2c]">{route.index}</p>
              <p className="mt-1 font-serif text-3xl leading-none">{route.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#3d3650]">{route.detail}</p>
            </a>
          ))}
        </div>

        <details className="review-index mt-8 rounded-[1.6rem] border border-[#1a1228]/10 bg-white p-4 md:p-6">
          <summary className="cursor-pointer font-serif text-2xl">Find a project, skill, or role</summary>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#3d3650]">
            Projects, templates, roles, skills, and certificates. Type a word. Each row jumps to the section, or out to the repo.
          </p>
          <label className="mt-4 flex max-w-md flex-col gap-1.5 text-xs tracking-[0.14em] text-[#9a4318] uppercase" htmlFor="site-search">
            Find
            <input
              id="site-search"
              type="search"
              placeholder="RAG, Figma, Najoomi, SQL"
              className="h-11 rounded-full border border-[#1a1228]/15 px-4 text-sm tracking-normal text-[#1a1228] normal-case outline-none focus:border-[#ff6a2c]"
            />
          </label>
          <p id="site-empty" hidden className="mt-3 text-sm text-[#9a4318]">
            Nothing matches that word.
          </p>
          <ul className="mt-4 divide-y divide-[#1a1228]/10">
            {index.map((item) => (
              <li key={`${item.kind}-${item.title}`} className="find-row" data-find={`${item.kind} ${item.title} ${item.detail}`.toLowerCase()}>
                <a href={item.href} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-4">
                  <span className="w-28 shrink-0 font-mono text-[10px] tracking-[0.14em] text-[#9a4318] uppercase">{item.kind}</span>
                  <span className="font-medium">{item.title}</span>
                  <span className="text-sm text-[#3d3650] sm:ml-auto sm:max-w-md sm:text-right">{item.detail}</span>
                </a>
              </li>
            ))}
          </ul>
        </details>
        <script
          dangerouslySetInnerHTML={{
            __html: `function bindSite(){var root=document.getElementById("review");if(!root||root.dataset.bound)return;root.dataset.bound="1";var apply=function(){var input=document.getElementById("site-search");var q=((input&&input.value)||"").trim().toLowerCase();var rows=root.querySelectorAll(".find-row");var visible=0;for(var i=0;i<rows.length;i++){var row=rows[i];var miss=q&&(row.getAttribute("data-find")||"").indexOf(q)===-1;if(miss)row.setAttribute("data-miss","");else row.removeAttribute("data-miss");if(!miss)visible++;}var empty=document.getElementById("site-empty");if(empty)empty.hidden=!q||visible>0;};root.addEventListener("input",apply);}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bindSite);else bindSite();`,
          }}
        />
      </div>
    </section>
  );
}
