export function Diorama({ scene }: { scene: string }) {
  if (scene === "voice") return <VoiceScene />;
  if (scene === "skill") return <SkillScene />;
  if (scene === "call") return <CallScene />;
  if (scene === "eco") return <EcoScene />;
  if (scene === "ticket") return <TicketScene />;
  if (scene === "vyro") return <VyroScene />;
  if (scene === "silo") return <SiloScene />;
  return <MoodScene />;
}

function VoiceScene() {
  return (
    <div className="scene scene-voice" aria-hidden>
      <div className="scene-label">live sketch</div>
      <div className="flex h-full flex-col justify-center gap-4 p-5 pt-12">
        <div className="flex h-12 w-fit items-center gap-1 rounded-2xl rounded-bl-sm bg-[#d8f5c4] px-4">
          {Array.from({ length: 22 }).map((_, index) => (
            <span
              key={index}
              className="wave-bar w-1 rounded-full bg-[#0b5b43]"
              style={{ animationDelay: `${index * 0.07}s` }}
            />
          ))}
        </div>
        <div className="ml-auto w-full max-w-64 rounded-2xl rounded-br-sm bg-[#fffaf3] p-4 text-sm text-[#1a1228]">
          <p className="flex justify-between">
            <span>Chai</span>
            <span>2 cartons</span>
          </p>
          <p className="mt-1 flex justify-between">
            <span>Ghee</span>
            <span>5 kg</span>
          </p>
          <p className="mt-3 rounded-full bg-[#dff25a] py-1.5 text-center font-medium">Approve order</p>
        </div>
      </div>
    </div>
  );
}

function SkillScene() {
  return (
    <div className="scene scene-skill" aria-hidden>
      <div className="scene-label">live sketch</div>
      <div className="flex h-full flex-col justify-between p-4">
        <div className="flex max-w-[calc(100%-5.5rem)] flex-wrap gap-2">
          <span className="persona p1">Mr. Viral</span>
          <span className="persona p2">Tech reviewer</span>
          <span className="persona p3">Streamer</span>
        </div>
        <div className="space-y-3">
          <div className="lane">
            <span className="racer racer-a">You</span>
          </div>
          <div className="lane">
            <span className="racer racer-b">Rival</span>
          </div>
        </div>
        <p className="font-mono text-[11px] tracking-widest text-[#dff25a] uppercase">
          1v1 blitz · style that sticks
        </p>
      </div>
    </div>
  );
}

function CallScene() {
  return (
    <div className="scene scene-call" aria-hidden>
      <div className="scene-label">live sketch</div>
      <div className="flex h-full flex-col justify-end gap-3 p-4">
        <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-white/15 px-3 py-2 text-xs text-white">
          Remember what they asked last time.
        </div>
        <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-[#dff25a] px-3 py-2 text-xs text-[#1a1228]">
          Held. Follow-up is on Thursday.
        </div>
        <div className="flex h-10 items-end gap-1">
          {Array.from({ length: 18 }).map((_, index) => (
            <span
              key={index}
              className="wave-bar w-1 rounded-full bg-[#ff8a55]"
              style={{ animationDelay: `${index * 0.07}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function EcoScene() {
  return (
    <div className="scene scene-eco" aria-hidden>
      <div className="scene-label">live sketch</div>
      <div className="map-grid absolute inset-0" />
      <span className="pin pin-a" />
      <span className="pin pin-b" />
      <span className="pin pin-c" />
      <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#f6f0e6]/95 p-3 text-[#1a1228]">
        <div className="flex items-center justify-between text-[11px] tracking-wide uppercase">
          <span>Freshness</span>
          <span>still good</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#1a1228]/10">
          <div className="freshness h-full rounded-full bg-[#2f8f4e]" />
        </div>
      </div>
    </div>
  );
}

function TicketScene() {
  return (
    <div className="scene scene-ticket" aria-hidden>
      <div className="scene-label">live sketch</div>
      <div className="grid h-full place-items-center">
        <div className="ticket">
          <div className="ticket-face ticket-front">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase">Admit one</p>
            <p className="mt-2 font-serif text-3xl leading-none">ChainTicket</p>
            <p className="mt-2 text-xs opacity-70">Gate B · verified</p>
          </div>
          <div className="ticket-face ticket-back">
            <div className="qr">
              <span className="scan" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function VyroScene() {
  return (
    <div className="scene scene-vyro" aria-hidden>
      <div className="scene-label">live sketch</div>
      <div className="grid h-full place-items-center">
        <div className="cube">
          <span>presence</span>
          <span>story</span>
          <span>space</span>
          <span>play</span>
          <span>you</span>
          <span>room</span>
        </div>
      </div>
    </div>
  );
}

function SiloScene() {
  return (
    <div className="scene scene-silo" aria-hidden>
      <div className="scene-label">live sketch</div>
      <svg viewBox="0 0 320 180" className="h-full w-full">
        <line className="edge" x1="70" y1="50" x2="150" y2="90" />
        <line className="edge" x1="150" y1="90" x2="120" y2="140" />
        <line className="edge" x1="230" y1="46" x2="250" y2="110" />
        <line className="edge delay" x1="150" y1="90" x2="230" y2="46" />
        <circle className="node n1" cx="70" cy="50" r="10" />
        <circle className="node n2" cx="150" cy="90" r="14" />
        <circle className="node n3" cx="120" cy="140" r="8" />
        <circle className="node n4" cx="230" cy="46" r="11" />
        <circle className="node n5" cx="250" cy="110" r="8" />
        <circle className="node wander" cx="40" cy="120" r="7" />
      </svg>
    </div>
  );
}

function MoodScene() {
  const moods = ["rainy", "brave", "soft", "loud"];
  return (
    <div className="scene scene-mood" aria-hidden>
      <div className="scene-label">live sketch</div>
      <div className="flex h-full flex-col justify-between p-4">
        <div className="flex max-w-[calc(100%-5.5rem)] flex-wrap gap-2">
          {moods.map((mood, index) => (
            <span key={mood} className={`mood-chip chip-${index}`}>
              {mood}
            </span>
          ))}
        </div>
        <div className="space-y-2">
          <div className="film f1" />
          <div className="film f2" />
          <div className="film f3" />
        </div>
      </div>
    </div>
  );
}
