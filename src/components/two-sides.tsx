import Image from "next/image";

const techLayers = [
  { kicker: "Voice", title: "Awaaz Order", note: "1st · AWSome Build" },
  { kicker: "Products", title: "CallPilot", note: "Top 10 · MIT Hack-Nation" },
  { kicker: "Learning", title: "Skill Issue", note: "2nd · Hack@GIKI" },
];

const designLayers = [
  { src: "/design/vyrothon.png", title: "Vyrothon" },
  { src: "/design/premed-edu-1.png", title: "PreMed.PK" },
  { src: "/design/acm-wic.png", title: "ACM" },
];

const lanes = [
  { href: "#work", label: "Tech roles", tone: "bg-[#140f22] text-[#f6f0e6]" },
  { href: "#research", label: "Research roles", tone: "bg-[#c9b6ff] text-[#1a1228]" },
  { href: "#design", label: "Graphic roles", tone: "bg-[#ff6a2c] text-[#1a1228]" },
  { href: "#roles", label: "Marketing roles", tone: "bg-[#dff25a] text-[#1a1228]" },
];

export function TwoSides() {
  return (
    <div className="mt-8">
      <div className="grid gap-4 lg:grid-cols-2">
        <a href="#work" className="side-card side-tech">
          <p className="font-mono text-[11px] tracking-[0.18em] text-[#ffb089] uppercase">Technical side</p>
          <h3 className="mt-2 font-serif text-3xl leading-none sm:text-4xl">Agents, data, and products.</h3>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#f6f0e6]/75">
            Python, React, and the models behind them. Internships and technical roles.
          </p>
          <span className="side-stack" aria-hidden>
            {techLayers.map((layer) => (
              <span key={layer.title} className="side-layer side-layer-tech">
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#ff6a2c] uppercase">{layer.kicker}</span>
                <span className="mt-1 block font-serif text-2xl leading-none">{layer.title}</span>
                <span className="mt-1 block text-xs text-[#1a1228]/70">{layer.note}</span>
              </span>
            ))}
          </span>
        </a>

        <a href="#design" className="side-card side-design">
          <p className="font-mono text-[11px] tracking-[0.18em] text-[#9a4318] uppercase">Design side</p>
          <h3 className="mt-2 font-serif text-3xl leading-none sm:text-4xl">Posters, decks, and prototypes.</h3>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#3d3650]">
            Figma and Canva, from Vyrothon to PreMed.PK. Graphic and product design roles.
          </p>
          <span className="side-stack" aria-hidden>
            {designLayers.map((layer) => (
              <span key={layer.title} className="side-layer side-layer-art">
                <Image src={layer.src} alt="" fill className="object-cover object-top" sizes="280px" />
              </span>
            ))}
          </span>
        </a>
      </div>

      <div className="mt-4 flex flex-col gap-3 rounded-[1.6rem] border border-[#1a1228]/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-serif text-2xl leading-none">Jump to the role you are hiring for.</p>
        <div className="flex flex-wrap gap-2">
          {lanes.map((lane) => (
            <a key={lane.label} href={lane.href} className={`lane-chip ${lane.tone}`}>
              {lane.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
