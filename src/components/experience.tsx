import { experience } from "@/lib/profile";
import { SectionIntro } from "@/components/work";

export function Experience() {
  return (
    <section id="experience" className="bg-[#1a1228] py-20 text-[#f6f0e6] md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionIntro
          index="03"
          kicker="Experience"
          tone="dark"
          title="Internship, design, a fellowship, and campus software."
          copy="An AI internship, a design seat at a medical platform, a fellowship won in public, and software a university office can open."
        />
        <div className="relative mt-14 space-y-6 md:pl-10">
          <div className="absolute top-2 bottom-2 left-[7px] hidden w-px bg-white/15 md:block" />
          <div className="timeline-fill absolute top-2 bottom-2 left-[7px] hidden w-px origin-top bg-[#ff6a2c] md:block" />
          {experience.map((job) => (
            <article
              key={job.org}
              className="job-card relative rounded-[2rem] border border-white/10 bg-white/5 p-6 md:p-8"
            >
              <span className="absolute top-8 -left-[2.15rem] hidden size-4 rounded-full border-2 border-[#ff6a2c] bg-[#1a1228] md:block" />
              <div className="flex flex-col justify-between gap-2 md:flex-row md:items-baseline">
                <h3 className="font-serif text-4xl leading-none">{job.org}</h3>
                <p className="text-sm text-[#f6f0e6]/60 md:w-56 md:shrink-0 md:text-right">{job.when}</p>
              </div>
              <p className="mt-2 text-sm text-[#ffb089]">
                {job.role} · {job.where}
              </p>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#f6f0e6]/85">{job.summary}</p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#f6f0e6]/75">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#dff25a]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
