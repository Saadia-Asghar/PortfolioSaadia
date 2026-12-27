import { Button } from "@/components/ui/button";
import { person } from "@/lib/profile";

const links = [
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

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#140f22]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-[4.5rem] md:px-8">
        <a href="#top" className="group flex items-center gap-2 text-[#f6f0e6]">
          <span className="grid size-9 place-items-center rounded-full bg-[#ff6a2c] font-serif text-sm text-[#1a1228] transition-transform duration-300 group-hover:rotate-12">
            SA
          </span>
          <span className="hidden text-sm tracking-wide sm:inline">Saadia Asghar</span>
        </a>
        <nav className="hidden items-center gap-4 xl:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link text-sm text-[#f6f0e6]/80"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <Button
          nativeButton={false}
          render={<a href={`mailto:${person.email}`} />}
          className="h-10 shrink-0 rounded-full bg-[#dff25a] px-3.5 text-sm text-[#1a1228] hover:bg-[#e9ff8a] sm:px-4 sm:text-base"
        >
          Email Saadia
        </Button>
      </div>
      <nav className="flex flex-wrap gap-x-4 gap-y-2 px-5 pb-3 text-sm leading-none text-[#f6f0e6]/75 xl:hidden" aria-label="Sections">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="nav-link py-1">
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
