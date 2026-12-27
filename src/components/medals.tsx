const medals = [
  { place: "1st", title: "Awaaz Order", event: "AWSome Build Hackathon" },
  { place: "Top 10", title: "CallPilot", event: "MIT Hack-Nation" },
  { place: "2nd", title: "Skill Issue", event: "Hack@GIKI AI Challenge" },
  { place: "1st", title: "Vyrothon", event: "Product design · NSTP" },
  { place: "3rd", title: "ChainTicket", event: "BASE Web3 Nationwide" },
  { place: "Cup", title: "EcoBite", event: "Microsoft Imagine Cup" },
  { place: "#1", title: "Comebck", event: "Pakistan cohort" },
];

export function Medals() {
  return (
    <div className="relative z-20 pt-8">
      <div className="mx-auto min-w-0 max-w-6xl px-5 md:px-8">
        <ul className="medal-rail flex gap-4 xl:gap-2 overflow-x-auto pb-3 xl:justify-between xl:overflow-visible">
          {medals.map((medal, index) => (
            <li key={medal.title} className="shrink-0">
              <div className="mx-auto h-8 w-px bg-[#1a1228]/30" aria-hidden />
              <article
                className={`medal medal-${index} swing w-40 rounded-3xl px-4 py-4 xl:w-[8.9rem] text-[#1a1228]`}
                style={{ animationDelay: `${index * 0.25}s` }}
              >
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase">{medal.place}</p>
                <h2 className="mt-1 font-serif text-[1.7rem] leading-none">{medal.title}</h2>
                <p className="mt-2 text-xs leading-snug opacity-70">{medal.event}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
