const stops = [
  { href: "#review", label: "Overview" },
  { href: "#work", label: "Work" },
  { href: "#design", label: "Design" },
  { href: "#reels", label: "Reels" },
  { href: "#experience", label: "Experience" },
  { href: "#research", label: "Research" },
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
