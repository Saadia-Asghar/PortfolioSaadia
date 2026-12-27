import { base, openTo } from "@/lib/hire";
import { person } from "@/lib/profile";

export function Availability() {
  return (
    <section id="open-to" className="bg-[#dff25a] py-12 text-[#1a1228] md:py-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="font-serif text-5xl leading-[0.9] sm:text-6xl md:text-7xl">I am open to work.</h2>
          <div className="flex flex-wrap gap-3 text-base font-medium">
            <a className="inline-flex h-12 items-center rounded-full bg-[#1a1228] px-6 text-[#f6f0e6]" href={person.linkedin} target="_blank" rel="noreferrer">
              Message on LinkedIn
            </a>
            <a className="inline-flex h-12 items-center rounded-full border-2 border-[#1a1228] px-6" href={`mailto:${person.email}`}>
              Email me
            </a>
          </div>
        </div>
        <ul className="mt-8 grid border-t-2 border-[#1a1228] md:grid-cols-3">
          {openTo.map((item) => (
            <li key={item.title} className="border-b border-[#1a1228]/25 py-5 md:border-b-0 md:pr-8">
              <p className="font-serif text-4xl leading-none">{item.title}</p>
              <p className="mt-2 max-w-xs text-base leading-relaxed">{item.detail}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-base leading-relaxed">{base}</p>
      </div>
    </section>
  );
}
