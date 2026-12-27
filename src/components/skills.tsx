import { certifications, person } from "@/lib/profile";
import { pillars, skills } from "@/lib/skills";
import { SectionIntro } from "@/components/work";

export function Skills() {
  return (
    <section id="skills" className="overflow-hidden border-t border-[#1a1228]/10 bg-[#e7f2ea] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionIntro
          index="07"
          kicker="Skills"
          title="Every skill, and the work that proves it."
          copy="Each one is tied to a product, a research note, a template, or a role."
        />

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, index) => (
            <div key={pillar.id} className={`pillar pillar-${index} rounded-3xl bg-[#140f22] p-4 text-[#f6f0e6]`}>
              <p className="font-serif text-3xl leading-none">{pillar.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#f6f0e6]/75">{pillar.line}</p>
            </div>
          ))}
        </div>

        <label className="mt-8 flex max-w-md flex-col gap-1.5 text-xs tracking-[0.14em] text-[#9a4318] uppercase" htmlFor="skill-search">
          Search skills
          <input
            id="skill-search"
            type="search"
            placeholder="Python, Figma, memory, SQL"
            className="h-11 rounded-full border border-[#1a1228]/15 bg-white px-4 text-sm tracking-normal text-[#1a1228] normal-case outline-none focus:border-[#ff6a2c]"
          />
        </label>
        <p id="skill-empty" hidden className="mt-3 text-sm text-[#9a4318]">
          No skill matches that word.
        </p>

        <div className="mt-8 space-y-10">
          {pillars.map((pillar) => (
            <div key={pillar.id} data-skill-group>
              <h3 className="font-mono text-xs tracking-[0.18em] text-[#9a4318] uppercase">{pillar.title}</h3>
              <ul className="mt-3 grid gap-3 md:grid-cols-2">
                {skills
                  .filter((skill) => skill.group === pillar.id)
                  .map((skill) => (
                    <li key={skill.name} className="skill-card rounded-3xl border border-[#1a1228]/10 bg-[#fffaf3] p-4" data-skill={`${skill.name} ${skill.group} ${skill.proof}`.toLowerCase()}>
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="font-serif text-2xl leading-none">{skill.name}</h4>
                        <a className="shrink-0 text-xs font-medium underline decoration-[#ff6a2c] underline-offset-4" href={skill.href}>
                          See it
                        </a>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#3d3650]">{skill.proof}</p>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[1.6rem] bg-[#140f22] p-6 text-[#f6f0e6]">
            <h3 className="text-xs tracking-[0.16em] text-[#dff25a] uppercase">Education</h3>
            <p className="mt-3 font-serif text-3xl leading-none">{person.schoolFull}</p>
            <p className="mt-3 text-sm text-[#f6f0e6]/75">
              {person.degree} · {person.dates} · Swabi
            </p>
          </div>
          <div>
            <h3 className="text-xs tracking-[0.16em] uppercase">Certifications</h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {certifications.map((item) => (
                <li key={item} className="skill-card rounded-2xl bg-white/70 px-4 py-3 text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="marquee mt-12 border-y border-[#1a1228]/10 bg-[#1a1228] py-4 text-[#dff25a]">
        <div className="marquee-track">
          {[...skills, ...skills].map((skill, index) => (
            <span key={`${skill.name}-${index}`} className="px-4 font-serif text-2xl">
              {skill.name}
            </span>
          ))}
        </div>
      </div>
      <script
        dangerouslySetInnerHTML={{
          __html: `function bindSkills(){var root=document.getElementById("skills");if(!root||root.dataset.bound)return;root.dataset.bound="1";var apply=function(){var input=document.getElementById("skill-search");var q=((input&&input.value)||"").trim().toLowerCase();var cards=root.querySelectorAll("[data-skill]");var visible=0;for(var i=0;i<cards.length;i++){var card=cards[i];var miss=q&&(card.getAttribute("data-skill")||"").indexOf(q)===-1;if(miss)card.setAttribute("data-miss","");else card.removeAttribute("data-miss");if(!miss)visible++;}var groups=root.querySelectorAll("[data-skill-group]");for(var g=0;g<groups.length;g++){var left=groups[g].querySelectorAll("[data-skill]:not([data-miss])");if(q&&left.length===0)groups[g].setAttribute("data-miss","");else groups[g].removeAttribute("data-miss");}var empty=document.getElementById("skill-empty");if(empty)empty.hidden=!q||visible>0;};root.addEventListener("input",apply);}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bindSkills);else bindSkills();`,
        }}
      />
    </section>
  );
}
