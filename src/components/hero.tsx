"use client";

import { useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { person } from "@/lib/profile";

type Pointer = { x: number; y: number };

const stickers: {
  label: string;
  note: string;
  className: string;
  depth: number;
  top: string;
  left?: string;
  right?: string;
  tone: string;
}[] = [
  {
    label: "Top 10",
    note: "MIT Hack-Nation",
    className: "float-a",
    depth: 18,
    top: "2%",
    left: "0%",
    tone: "bg-[#ff6a2c] text-[#1a1228]",
  },
  {
    label: "Memory on",
    note: "Najoomi agents",
    className: "float-b",
    depth: -14,
    top: "16%",
    right: "0%",
    tone: "bg-[#f6f0e6] text-[#1a1228]",
  },
  {
    label: "1st place",
    note: "AWSome Build",
    className: "float-c",
    depth: 26,
    top: "56%",
    left: "0%",
    tone: "bg-[#dff25a] text-[#1a1228]",
  },
  {
    label: "1st design",
    note: "Vyrothon",
    className: "float-d",
    depth: -20,
    top: "64%",
    right: "0%",
    tone: "bg-[#c9b6ff] text-[#1a1228]",
  },
];

export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<Pointer>({ x: 0, y: 0 });

  function onMove(event: MouseEvent<HTMLDivElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !stage.current) return;
    const rect = stage.current.getBoundingClientRect();
    setPos({
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    });
  }

  return (
    <section id="top" className="relative overflow-hidden bg-[#140f22] text-[#f6f0e6]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(540px circle at ${50 + pos.x * 18}% ${32 + pos.y * 16}%, rgba(255,106,44,0.28), transparent 42%), radial-gradient(420px circle at 80% 80%, rgba(109,92,255,0.25), transparent 40%)`,
        }}
      />
      <div className="grain pointer-events-none absolute inset-0" />
      <p
        aria-hidden
        className="ghost-word pointer-events-none absolute -left-[4vw] top-24 hidden select-none font-serif leading-none text-transparent lg:block"
      >
        saadia
      </p>

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 pt-40 pb-12 sm:gap-10 sm:pt-32 md:px-8 md:pt-36 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:pb-16 xl:pt-28">
        <div className="min-w-0">
          <p className="rise pill-glow mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] tracking-[0.16em] text-[#dff25a] uppercase sm:text-xs">
            <span className="pulse-dot size-2 rounded-full bg-[#dff25a]" />
            Open to remote, on-site, research
          </p>
          <h1 className="rise rise-2 font-serif text-[3.6rem] leading-[0.86] tracking-tight text-[#f6f0e6] min-[400px]:text-[4.2rem] sm:text-8xl lg:text-[6.4rem] xl:text-[7.4rem]">
            Saadia
            <span className="block italic text-[#ff8a55]">Asghar</span>
          </h1>
          <p className="rise rise-3 mt-6 max-w-xl text-lg leading-relaxed text-[#f6f0e6]/80 sm:text-xl">
            I build AI products: voice agents, retrieval systems, and the full-stack apps around them.
            When I see a problem, I can&apos;t leave it alone. So I build the solution.
          </p>
          <div className="type-stack mt-5 text-sm text-[#dff25a] sm:text-base" aria-hidden>
            <p className="type-line type-a">voice agents that take orders</p>
            <p className="type-line type-b">agents that remember you</p>
            <p className="type-line type-c">then a product you can click</p>
          </div>
          <p className="sr-only">voice agents that take orders. agents that remember you. then a product you can click.</p>
          <div className="rise rise-4 mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              nativeButton={false}
              render={<a href="#contact" />}
              className="h-12 rounded-full bg-[#ff6a2c] px-6 text-base text-[#1a1228] hover:bg-[#ff8150]"
            >
              Hire Saadia
            </Button>
            <Button
              nativeButton={false}
              render={<a href="#work" />}
              variant="outline"
              className="h-12 rounded-full border-white/20 bg-transparent px-6 text-base text-[#f6f0e6] hover:bg-white/10 hover:text-[#f6f0e6]"
            >
              See technical work
            </Button>
            <Button
              nativeButton={false}
              render={<a href={person.resume} download />}
              variant="outline"
              className="h-12 rounded-full border-white/20 bg-transparent px-6 text-base text-[#f6f0e6] hover:bg-white/10 hover:text-[#f6f0e6]"
            >
              Download résumé
            </Button>
          </div>
          <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#dff25a]">
            <a className="underline decoration-[#dff25a]/40 underline-offset-4" href="#review">Search my skills</a>
            <a className="underline decoration-[#dff25a]/40 underline-offset-4" href="#work">Products</a>
            <a className="underline decoration-[#dff25a]/40 underline-offset-4" href="#skills">All skills</a>
          </p>
          <p className="mt-3 text-sm text-[#f6f0e6]/60">
            {person.location} · {person.degree}, {person.school} · class of 2028
            <a className="ml-2 underline decoration-white/30 underline-offset-4 hover:text-[#f6f0e6]" href={person.instagram} target="_blank" rel="noreferrer">
              {person.instagramHandle}
            </a>
          </p>
        </div>

        <div
          ref={stage}
          onMouseMove={onMove}
          onMouseLeave={() => setPos({ x: 0, y: 0 })}
          className="relative hidden h-[440px] min-w-0 lg:block xl:h-[500px]"
        >
          <div
            className="absolute left-1/2 top-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15"
            style={{ transform: `translate(calc(-50% + ${pos.x * 10}px), calc(-50% + ${pos.y * 10}px))` }}
          />
          <div className="orbit size-80 rounded-full border border-dashed border-[#dff25a]/30">
            <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-[#dff25a]" />
          </div>
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ transform: `translate(calc(-50% + ${pos.x * 8}px), calc(-50% + ${pos.y * 8}px))` }}
          >
            <div className="float-a grid size-36 place-items-center rounded-[2rem] bg-[#f6f0e6] shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
              <Image
                src="/saadia.png"
                alt="Saadia's GitHub mark, a pixel dinosaur"
                width={460}
                height={460}
                className="size-24 object-contain"
                priority
              />
            </div>
          </div>
          {stickers.map((sticker) => (
            <div
              key={sticker.label}
              className="absolute"
              style={{
                top: sticker.top,
                left: sticker.left,
                right: sticker.right,
                transform: `translate(${pos.x * sticker.depth}px, ${pos.y * sticker.depth}px)`,
              }}
            >
              <div className={`${sticker.className} ${sticker.tone} w-36 rounded-2xl px-3.5 py-2.5 shadow-2xl xl:w-40 xl:px-4 xl:py-3`}>
                <p className="font-serif text-2xl leading-none">{sticker.label}</p>
                <p className="mt-1 text-xs tracking-wide uppercase opacity-70">{sticker.note}</p>
              </div>
            </div>
          ))}
          <Waveform pos={pos} />
        </div>

        <div className="grid grid-cols-2 gap-3 lg:hidden">
          {stickers.map((sticker) => (
            <div
              key={sticker.label}
              className={`${sticker.className} ${sticker.tone} rounded-2xl px-4 py-3`}
            >
              <p className="font-serif text-xl leading-none">{sticker.label}</p>
              <p className="mt-1 text-[11px] tracking-wide uppercase opacity-70">{sticker.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Waveform({ pos }: { pos: Pointer }) {
  return (
    <div
      className="absolute bottom-2 left-1/2 flex h-14 w-max -translate-x-1/2 items-end gap-1 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 backdrop-blur"
      style={{ transform: `translate(calc(-50% + ${pos.x * -12}px), ${pos.y * 14}px)` }}
      aria-hidden
    >
      {Array.from({ length: 12 }).map((_, index) => (
        <span
          key={index}
          className="wave-bar w-1.5 rounded-full bg-[#ff8a55]"
          style={{ animationDelay: `${index * 0.08}s` }}
        />
      ))}
    </div>
  );
}
