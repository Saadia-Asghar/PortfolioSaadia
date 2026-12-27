import { Fragment } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionIntro } from "@/components/work";
import { principles, process, templateSearchText, templates, vyrothon, type DeskChapter } from "@/lib/design";

const folios: { id: DeskChapter; title: string; line: string }[] = [
  { id: "product", title: "Product", line: "CallPilot, tickets, health records, and MoodMaze." },
  { id: "acm", title: "ACM GIKI", line: "Posters, a national competition, sponsors, induction." },
  { id: "mlsa", title: "MLSA", line: "Carousels, sessions, certificates, and signage." },
  { id: "urog", title: "UROG", line: "Council reveal, welcome, inductions, and Research 201." },
  { id: "premed", title: "PreMed.PK", line: "Three education decks from the design seat." },
];

const frameClass = {
  wide: "aspect-video",
  tall: "aspect-[4/5]",
  square: "aspect-square",
} as const;

export function DesignStudio() {
  return (
    <section id="design" className="studio relative border-t border-[#1a1228]/10 bg-[#f6e4cc] py-20 md:py-28">
      <input id="look-none" className="look-radio" type="radio" name="look" defaultChecked />

      <div className="relative overflow-hidden">
      <div className="paper-float pointer-events-none absolute top-7 right-[max(0.75rem,calc((100%-72rem)/2-4.25rem))] hidden h-[4.25rem] w-[3.25rem] rounded-sm bg-[#fffaf3] shadow-lg ring-1 ring-[#1a1228]/10 xl:block" aria-hidden>
        <div className="m-2 h-2.5 bg-[#ff6a2c]" />
        <div className="mx-2 mt-2 h-1 bg-[#1a1228]/15" />
        <div className="mx-2 mt-1 h-1 w-8 bg-[#1a1228]/15" />
      </div>
      <div className="paper-float-late pointer-events-none absolute top-40 left-[max(0.75rem,calc((100%-72rem)/2-3.75rem))] hidden size-11 rounded-full bg-[#dff25a] xl:block" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionIntro
          index="04"
          kicker="Design"
          title="The creative desk, templates included."
          copy="Product screens in Figma. Posters, decks, certificates, and signage from ACM, MLSA, UROG, and PreMed.PK."
        />
        <p className="type-stack type-ink mt-4 font-mono text-sm" aria-hidden>
          <span className="type-line type-f">five collections. click one to open it.</span>
        </p>
        <p className="sr-only">five collections. click one to open it.</p>

        <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <blockquote className="relative overflow-hidden rounded-[1.8rem] bg-[#140f22] p-7 text-[#f6f0e6] md:p-10">
            <p className="font-serif text-3xl leading-[1.15] italic md:text-4xl">
              “I believe the best products feel like good stationery — calm, confident, and quietly delightful.”
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {principles.map((line, index) => (
                <li key={line} className="stamp rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#dff25a]">0{index + 1}</span>
                  <span className="mt-1 block">{line}</span>
                </li>
              ))}
            </ul>
          </blockquote>

          <article className="sheet-still relative rounded-[1.8rem] bg-[#fffaf3] p-4 shadow-[0_18px_50px_rgba(26,18,40,0.08)]">
            <div className="absolute top-0 left-1/2 z-10 h-7 w-16 -translate-x-1/2 -translate-y-1/2 rotate-[-2deg] bg-[#ff6a2c]/85" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.2rem] bg-[#1a1228]">
              <Image
                src={vyrothon.image}
                alt="Vyrothon product design prototype"
                fill
                className="object-cover object-top"
                sizes="(min-width: 1024px) 420px, 100vw"
              />
            </div>
            <p className="mt-4 text-xs tracking-[0.16em] text-[#9a4318] uppercase">{vyrothon.place}</p>
            <h3 className="mt-1 font-serif text-4xl leading-none">{vyrothon.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#3d3650]">{vyrothon.summary}</p>
            <p className="mt-2 text-sm leading-relaxed text-[#3d3650]">{vyrothon.outcome}</p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {vyrothon.metrics.map((metric) => (
                <p key={metric.label} className="rounded-2xl bg-[#f4efe4] px-2 py-3 text-center">
                  <span className="block font-serif text-2xl leading-none">{metric.value}</span>
                  <span className="mt-1 block text-[10px] tracking-[0.12em] uppercase text-[#9a4318]">{metric.label}</span>
                </p>
              ))}
            </div>
            <a
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium underline decoration-[#ff6a2c] underline-offset-4"
              href={vyrothon.href}
              target="_blank"
              rel="noreferrer"
            >
              Open the Figma <ArrowUpRight className="size-3.5" />
            </a>
          </article>
        </div>

        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step) => (
            <li key={step.number} className="process-card rounded-[1.4rem] border border-[#1a1228]/10 bg-[#fffaf3] p-4">
              <p className="font-mono text-xs tracking-[0.16em] text-[#ff6a2c]">{step.number}</p>
              <h3 className="mt-2 font-serif text-2xl">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3d3650]">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="relative font-serif text-4xl leading-none">
              <input id="folio-closed" className="desk-radio" type="radio" name="folio" defaultChecked />
              Five collections
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#3d3650]">
              Product, ACM, MLSA, UROG, and PreMed.PK. Each stack stays closed until it is opened.
            </p>
          </div>
          <label className="flex w-full max-w-xs flex-col gap-1.5 text-xs tracking-[0.14em] text-[#9a4318] uppercase" htmlFor="folio-search">
            Find a piece
            <input
              id="folio-search"
              type="search"
              placeholder="Poster, CallPilot, certificate"
              className="h-11 rounded-full border border-[#1a1228]/15 bg-white px-4 text-sm tracking-normal text-[#1a1228] normal-case outline-none focus:border-[#ff6a2c]"
            />
          </label>
        </div>
        <script
          dangerouslySetInnerHTML={{
            __html: `function bindFolio(){var studio=document.getElementById("design");if(!studio||studio.dataset.folioBound)return;studio.dataset.folioBound="1";studio.addEventListener("input",function(event){if(!event.target||event.target.id!=="folio-search")return;var q=(event.target.value||"").trim().toLowerCase();var sheets=studio.querySelectorAll(".sheet");var first="";for(var i=0;i<sheets.length;i++){var sheet=sheets[i];var miss=!!q&&(sheet.getAttribute("data-text")||"").indexOf(q)===-1;if(miss)sheet.setAttribute("data-miss","");else{sheet.removeAttribute("data-miss");if(!first)first=sheet.getAttribute("data-chapter")||"";}}if(q&&first){var radio=document.getElementById("folio-"+first);if(radio)radio.checked=true;}});}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bindFolio);else bindFolio();`,
          }}
        />

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {folios.map((folio) => {
            const pieces = templates.filter((item) => item.chapter === folio.id);
            const shots = pieces.filter((item) => item.image).slice(0, 3);
            return (
              <label key={folio.id} className="folio-cover">
                <input id={`folio-${folio.id}`} className="desk-radio" type="radio" name="folio" />
                <span className="folio-stack">
                  {shots.length > 0 ? (
                    shots.map((shot) => (
                      <span key={shot.id} className="folio-sheet">
                        <Image src={shot.image!} alt="" fill className="object-cover object-top" sizes="240px" />
                      </span>
                    ))
                  ) : (
                    <span className="folio-sheet">
                      <Stationery item={folio.title} tool="Canva" />
                    </span>
                  )}
                </span>
                <span className="mt-4 flex items-baseline justify-between gap-3 px-1">
                  <span className="font-serif text-3xl leading-none">{folio.title}</span>
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase opacity-70">{pieces.length}</span>
                </span>
                <span className="mt-2 px-1 pb-1 text-sm leading-snug opacity-80">{folio.line}</span>
              </label>
            );
          })}
        </div>

        {folios.map((folio) => {
          const pieces = templates.filter((item) => item.chapter === folio.id);
          return (
            <div key={folio.id} className="folio-stage" data-folio={folio.id}>
              <div className="folio-inner">
                <div className="mt-5 rounded-[1.6rem] border border-[#1a1228]/10 bg-[#fffaf3] p-4 md:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.16em] text-[#9a4318] uppercase">{folio.title}</p>
                      <h3 className="mt-1 font-serif text-4xl leading-none">{pieces.length} pieces</h3>
                    </div>
                    <label htmlFor="folio-closed" className="shrink-0 cursor-pointer rounded-full bg-[#1a1228] px-3 py-1.5 text-xs text-[#f6f0e6]">
                      Close
                    </label>
                  </div>
                  <p className="folio-empty mt-4 text-sm text-[#9a4318]">Nothing in this set matches that word.</p>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {pieces.map((item) => (
                      <article key={item.id} className="sheet rounded-3xl border border-[#1a1228]/10 bg-white p-3" data-chapter={item.chapter} data-text={templateSearchText(item)}>
                        <label htmlFor={`look-${item.id}`} className="block cursor-pointer">
                          <span className="sr-only">Look closer at {item.title}</span>
                          {item.image ? (
                            <span className="relative block aspect-video overflow-hidden rounded-2xl bg-[#1a1228]">
                              <Image src={item.image} alt="" fill className="sheet-img object-cover object-top" sizes="(min-width: 1024px) 480px, 100vw" />
                              {item.award ? (
                                <span className="absolute top-3 left-3 rounded-full bg-[#dff25a] px-2.5 py-1 text-[10px] tracking-[0.12em] text-[#1a1228] uppercase">
                                  {item.award}
                                </span>
                              ) : null}
                            </span>
                          ) : (
                            <Stationery item={item.title} tool={item.tool} />
                          )}
                        </label>
                        <div className="px-1 pt-3 pb-1">
                          <p className="text-[11px] tracking-[0.16em] text-[#9a4318] uppercase">{item.tool}</p>
                          <h3 className="mt-1 font-serif text-3xl leading-none">{item.title}</h3>
                          <p className="mt-2 text-sm text-[#3d3650]">{item.subtitle}</p>
                          {item.href ? (
                            <a className="mt-3 inline-flex items-center gap-1 text-sm font-medium underline decoration-[#ff6a2c] underline-offset-4" href={item.href} target="_blank" rel="noreferrer">
                              Open in {item.tool} <ArrowUpRight className="size-3.5" />
                            </a>
                          ) : null}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      </div>

      {templates.map((item) => (
        <Fragment key={item.id}>
          <input id={`look-${item.id}`} className="look-radio" type="radio" name="look" />
          <div className="lightbox" role="dialog" aria-label={item.title}>
            <label htmlFor="look-none" className="lightbox-back">
              <span className="sr-only">Close {item.title}</span>
            </label>
            <div className="lightbox-panel">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] tracking-[0.16em] text-[#9a4318] uppercase">{item.tool}</p>
                  <h3 className="mt-1 font-serif text-4xl leading-none">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#3d3650]">{item.subtitle}</p>
                </div>
                <label htmlFor="look-none" className="shrink-0 cursor-pointer rounded-full bg-[#1a1228] px-3 py-1.5 text-xs text-[#f6f0e6]">
                  Close
                </label>
              </div>
              {item.image ? (
                <div className={`relative mt-4 overflow-hidden rounded-2xl bg-[#1a1228] ${frameClass[item.frame]}`}>
                  <Image src={item.image} alt={item.title} fill className="object-contain" sizes="900px" />
                </div>
              ) : (
                <Stationery item={item.title} tool={item.tool} />
              )}
              {item.impact ? <p className="mt-4 text-sm leading-relaxed text-[#3d3650]">{item.impact}</p> : null}
              {item.href ? (
                <a
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium underline decoration-[#ff6a2c] underline-offset-4"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open in {item.tool} <ArrowUpRight className="size-3.5" />
                </a>
              ) : null}
            </div>
          </div>
        </Fragment>
      ))}
    </section>
  );
}

function Stationery({ item, tool }: { item: string; tool: string }) {
  return (
    <span className="stationery relative block aspect-video overflow-hidden rounded-[1.1rem] border border-[#1a1228]/10">
      <span className="absolute top-4 right-4 rounded-full bg-[#ff6a2c] px-2 py-1 text-[10px] tracking-[0.14em] text-[#1a1228] uppercase">
        {tool}
      </span>
      <span className="absolute right-0 bottom-5 left-0 px-5 font-serif text-3xl leading-none text-[#1a1228]">{item}</span>
    </span>
  );
}
