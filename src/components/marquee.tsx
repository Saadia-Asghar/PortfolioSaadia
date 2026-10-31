import { marquee } from "@/lib/profile";

export function Marquee() {
  const loop = [...marquee, ...marquee];
  return (
    <div className="marquee border-y border-[#1a1228]/10 bg-[#dff25a] py-3 text-[#1a1228]">
      <div className="marquee-track">
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} className="px-5 text-sm font-medium tracking-wide">
            {item}
            <span className="ml-5 inline-block size-1.5 translate-y-[-1px] rounded-full bg-[#1a1228]" />
          </span>
        ))}
      </div>
    </div>
  );
}
