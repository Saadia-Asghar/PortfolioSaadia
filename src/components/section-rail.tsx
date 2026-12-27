const stops = [
  { href: "#review", label: "Search" },
  { href: "#work", label: "Work" },
  { href: "#research", label: "Research" },
  { href: "#experience", label: "Experience" },
  { href: "#design", label: "Design" },
  { href: "#reels", label: "Reels" },
  { href: "#roles", label: "Roles" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Hire" },
];

export function SectionRail() {
  return (
    <nav className="section-rail" aria-label="On this page">
      <span className="rail-comet" aria-hidden />
      {stops.map((stop) => (
        <a key={stop.href} href={stop.href} className="rail-link">
          <span className="rail-dot" />
          <span className="rail-label">{stop.label}</span>
        </a>
      ))}
    </nav>
  );
}
