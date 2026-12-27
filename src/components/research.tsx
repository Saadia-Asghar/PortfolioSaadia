import { SectionIntro } from "@/components/work";

export function Research() {
  return (
    <section id="research" className="bg-[#efe8fb] py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:px-8 lg:grid-cols-2">
      <div>
        <SectionIntro
          index="05"
          kicker="Research"
          title="Make the model admit what it does not know."
          copy="Ongoing work with Prof. Shahab Ansari, alongside Zakarya Ahmad. The question is how knowledge graphs change hallucination in multi-hop question answering."
        />
        <ul className="mt-6 space-y-3 text-sm leading-relaxed text-[#2a2540] md:text-base">
          <li className="flex gap-2">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#ff6a2c]" />
            Studying where structural and logical constraints keep an LLM from inventing a bridge between facts.
          </li>
          <li className="flex gap-2">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#ff6a2c]" />
            A public pilot compares KG-RAG and RMF-RAG on biomedical retrieval, so the claim can be rerun.
          </li>
        </ul>
        <a
          href="https://github.com/Saadia-Asghar/kg-rag-rmf-rag-research"
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex text-sm font-medium underline decoration-[#ff6a2c] underline-offset-4"
        >
          Read the research repo
        </a>
      </div>
      <div className="graph-card relative overflow-hidden rounded-[2rem] bg-[#1a1228] p-6 text-[#f6f0e6]">
        <p className="font-mono text-[10px] tracking-[0.2em] text-[#dff25a] uppercase">knowledge graph</p>
        <svg viewBox="0 0 520 340" className="mt-2 w-full" role="img" aria-label="Animated sketch of a query walking a knowledge graph">
          <line className="edge" x1="80" y1="70" x2="200" y2="150" />
          <line className="edge" x1="200" y1="150" x2="150" y2="260" />
          <line className="edge" x1="200" y1="150" x2="340" y2="90" />
          <line className="edge delay" x1="340" y1="90" x2="430" y2="190" />
          <line className="edge delay" x1="200" y1="150" x2="360" y2="250" />
          <line className="edge" x1="360" y1="250" x2="430" y2="190" />
          {[
            ["80", "70", "query"],
            ["200", "150", "hop"],
            ["150", "260", "fact"],
            ["340", "90", "graph"],
            ["430", "190", "check"],
            ["360", "250", "answer"],
          ].map(([x, y, label]) => (
            <g key={label}>
              <circle className="node" cx={x} cy={y} r="22" />
              <text x={x} y={Number(y) + 4} textAnchor="middle" fontSize="11" fill="#1a1228">
                {label}
              </text>
            </g>
          ))}
        </svg>
      </div>
      </div>
    </section>
  );
}
