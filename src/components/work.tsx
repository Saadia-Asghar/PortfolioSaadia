"use client";

import { useRef, type MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { Diorama } from "@/components/dioramas";
import { moreWork, projects, type Project } from "@/lib/profile";

export function Work() {
  return (
    <section id="work" className="bg-[#f7f1e4] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
      <SectionIntro
        index="01"
        kicker="Selected work"
        title="Podiums with a product behind them."
        copy="Awaaz Order, Skill Issue, CallPilot, EcoBite, ChainTicket, and Vyrothon, plus the smaller tools built between competitions."
      />
      <p className="type-stack type-ink mt-4 font-mono text-sm" aria-hidden>
        <span className="type-line type-d">awaaz order, skill issue, callpilot.</span>
      </p>
      <div className="mt-12 grid min-w-0 gap-5 lg:grid-cols-12">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {moreWork.map((item) => (
          <a
            key={item.title}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="group rounded-3xl border border-[#1a1228]/10 bg-white/50 p-5 transition-[transform,background-color,border-color] duration-300 hover:-translate-y-1 hover:border-[#ff6a2c]/40 hover:bg-white"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-serif text-2xl">{item.title}</h3>
              <ArrowUpRight className="mt-1 size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#3d3650]">{item.detail}</p>
          </a>
        ))}
      </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const card = useRef<HTMLElement>(null);

  function onMove(event: MouseEvent<HTMLElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !card.current) return;
    const rect = card.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.current.style.transform = `rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
  }

  return (
    <article
      id={project.slug}
      ref={card}
      onMouseMove={onMove}
      onMouseLeave={() => {
        if (card.current) card.current.style.transform = "";
      }}
      className={`${project.span} tilt-card flex scroll-mt-36 flex-col ${project.scene === "voice" ? "lg:grid lg:grid-cols-2" : ""} overflow-hidden rounded-[2rem] border border-[#1a1228]/10 bg-[#fffaf3]`}
    >
      <Diorama scene={project.scene} />
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="text-xs tracking-[0.16em] text-[#9a4318] uppercase">{project.place}</p>
        <h3 className="mt-2 font-serif text-4xl leading-none">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-[#3d3650] md:text-base">{project.summary}</p>
        {project.points.length > 0 ? (
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#2a2540]">
            {project.points.map((point) => (
              <li key={point} className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#ff6a2c]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span key={item} className="rounded-full bg-[#1a1228]/5 px-2.5 py-1 text-xs">
              {item}
            </span>
          ))}
        </div>
        <div className="mt-auto flex gap-4 pt-5 text-sm font-medium">
          {project.live ? (
            <a className="inline-flex items-center gap-1 underline decoration-[#ff6a2c] underline-offset-4" href={project.live} target="_blank" rel="noreferrer">
              {project.liveLabel ?? "Live"} <ArrowUpRight className="size-3.5" />
            </a>
          ) : null}
          {project.code ? (
            <a className="inline-flex items-center gap-1 underline decoration-[#1a1228]/30 underline-offset-4" href={project.code} target="_blank" rel="noreferrer">
              Code <ArrowUpRight className="size-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function SectionIntro({
  index,
  kicker,
  title,
  copy,
  tone = "light",
}: {
  index: string;
  kicker: string;
  title: string;
  copy: string;
  tone?: "light" | "dark";
}) {
  const kickerColor = tone === "dark" ? "text-[#ffb089]" : "text-[#9a4318]";
  const copyColor = tone === "dark" ? "text-[#f6f0e6]/75" : "text-[#3d3650]";
  return (
    <div className="max-w-3xl">
      <p className={`section-kicker font-mono text-xs tracking-[0.22em] uppercase ${kickerColor}`}>
        {index} — {kicker}
      </p>
      <h2 className="mt-3 font-serif text-4xl leading-[0.95] tracking-tight text-balance sm:text-5xl md:text-6xl">{title}</h2>
      <p className={`mt-4 max-w-2xl text-base leading-relaxed md:text-lg ${copyColor}`}>{copy}</p>
    </div>
  );
}
