import { ArrowUpRight, Play } from "lucide-react";
import { SectionIntro } from "@/components/work";
import { person } from "@/lib/profile";
import { clubReels, reels } from "@/lib/reels";

export function Reels() {
  return (
    <section id="reels" className="bg-[#140f22] py-20 text-[#f6f0e6] md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionIntro
          index="03"
          kicker="Reels"
          title="Cut to keep people watching."
          copy="Interviews from the GIKI Alumni Reunion, December 2026, edited for Microsoft Club GIKI. Each caption carries my editing credit."
          tone="dark"
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reels.map((reel) => (
            <li key={reel.href}>
              <a
                href={reel.href}
                target="_blank"
                rel="noreferrer"
                className={`review-card group flex h-full min-h-[25rem] flex-col rounded-[2rem] p-6 text-[#1a1228] ${reel.tone}`}
              >
                <h3 className="font-serif text-4xl leading-[0.95]">{reel.title}</h3>
                <span className="my-auto grid size-20 place-items-center self-center rounded-full bg-[#1a1228] text-[#f6f0e6] transition-transform duration-300 group-hover:scale-110">
                  <Play className="ml-1 size-8 fill-current" aria-hidden />
                </span>
                <p className="text-sm leading-relaxed">{reel.guest}</p>
                <p className="mt-3 flex items-center justify-between text-sm font-medium">
                  <span>{reel.views} views</span>
                  <span className="inline-flex items-center gap-1 underline underline-offset-4">
                    Watch <ArrowUpRight className="size-3.5" aria-hidden />
                  </span>
                </p>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#dff25a]">
          <a className="underline underline-offset-4" href={clubReels} target="_blank" rel="noreferrer">
            Microsoft Club GIKI on Instagram
          </a>
          <a className="underline underline-offset-4" href={person.instagram} target="_blank" rel="noreferrer">
            My Instagram, {person.instagramHandle}
          </a>
        </p>
      </div>
    </section>
  );
}
