import { earlierRoles, roles } from "@/lib/profile";
import { SectionIntro } from "@/components/work";

export function Roles() {
  return (
    <section id="roles" className="border-t border-[#1a1228]/10 bg-[#efe6d4] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionIntro
          index="05"
          kicker="Leadership"
          title="The room still needs someone to run it."
          copy="A marketing directorship, campus ambassadorships, a sponsorship seat, and a community I started because events kept ending too soon."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {roles.map((role, index) => (
            <article
              key={role.org}
              className="role-card rounded-[1.7rem] bg-[#fffaf3] p-6"
              style={{ animationDelay: `${index * 0.35}s` }}
            >
              <p className="text-xs tracking-[0.16em] text-[#9a4318] uppercase">{role.when}</p>
              <h3 className="mt-2 font-serif text-3xl leading-none">{role.org}</h3>
              <p className="mt-1 text-sm font-medium">{role.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#3d3650]">{role.detail}</p>
            </article>
          ))}
        </div>
        <ul className="mt-6 flex flex-wrap gap-2">
          {earlierRoles.map((role) => (
            <li key={role} className="rounded-full border border-[#1a1228]/15 px-3 py-1.5 text-xs">
              {role}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
