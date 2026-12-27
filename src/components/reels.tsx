import { SectionIntro } from "@/components/work";
import { person } from "@/lib/profile";
import { clubReels, reels } from "@/lib/reels";

export function Reels() {
  return (
    <section id="reels" className="bg-[#140f22] py-20 text-[#f6f0e6] md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionIntro
          index="05"
          kicker="Reels"
          title="AI got me into editing. This is what I've made."
          copy="I cut these interviews for Microsoft Club GIKI at the GIKI Alumni Reunion, December 2026. Captions, graphics, pacing, all of it."
          tone="dark"
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reels.map((reel) => (
            <li key={reel.id}>
              <div className="reel-frame overflow-hidden rounded-2xl bg-black">
                <iframe
                  src={`https://www.instagram.com/reel/${reel.id}/embed/`}
                  title={`Instagram reel: ${reel.title}`}
                  loading="lazy"
                  scrolling="no"
                  allow="encrypted-media; fullscreen; picture-in-picture"
                  className="block w-full border-0"
                />
              </div>
              <h3 className="mt-4 font-serif text-3xl leading-none">{reel.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#f6f0e6]/75">{reel.guest}</p>
              <p className="mt-2 flex gap-4 text-sm font-medium text-[#dff25a]">
                <span>{reel.views} views</span>
                <a className="underline underline-offset-4" href={`${clubReels.replace("reels/", "reel/")}${reel.id}/`} target="_blank" rel="noreferrer">
                  Watch on Instagram
                </a>
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#dff25a]">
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
