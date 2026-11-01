import Image from "next/image";
import { person } from "@/lib/profile";

export function Footer() {
  return (
    <footer className="bg-[#140f22] px-5 pb-10 text-[#f6f0e6]/70 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <Image
            src="/saadia.png"
            alt=""
            width={48}
            height={48}
            className="size-10 rounded-xl bg-[#f6f0e6] object-contain p-1"
          />
          <p className="text-sm">
            {person.name} · {person.location}
            <span className="block text-xs text-[#f6f0e6]/45">Ship messy. Iterate kindly. Then show the work.</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
          <a className="underline decoration-white/20 underline-offset-4 hover:text-[#f6f0e6]" href={person.instagram} target="_blank" rel="noreferrer">
            Instagram {person.instagramHandle}
          </a>
          <a className="underline decoration-white/20 underline-offset-4 hover:text-[#f6f0e6]" href={person.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="underline decoration-white/20 underline-offset-4 hover:text-[#f6f0e6]" href={person.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="underline decoration-white/20 underline-offset-4 hover:text-[#f6f0e6]" href={person.site} target="_blank" rel="noreferrer">
            portfoliosaadia.vercel.app
          </a>
          <p>© 2026 Saadia Asghar</p>
        </div>
      </div>
    </footer>
  );
}
