"use client";

import { useState } from "react";

export type Entry = { kind: string; title: string; detail: string; href: string };

const chips = ["AI agents", "RAG", "Python", "React", "AWS", "SQL", "Research", "Remote", "Figma"];
const LIMIT = 8;

// Match from the start of a word, so "RAG" does not find "storage".
function tokens(text: string) {
  return text.toLowerCase().split(/[^a-z0-9+#]+/).filter(Boolean);
}

export function RecruiterSearch({ entries }: { entries: Entry[] }) {
  const [query, setQuery] = useState("");
  const [all, setAll] = useState(false);

  const words = tokens(query);
  const found = words.length
    ? entries.filter((entry) => {
        const text = tokens(`${entry.kind} ${entry.title} ${entry.detail}`);
        return words.every((word) => text.some((token) => token.startsWith(word)));
      })
    : [];
  const shown = all ? found : found.slice(0, LIMIT);

  function search(value: string) {
    setQuery(value);
    setAll(false);
  }

  return (
    <div className="mt-8">
      <label htmlFor="site-search" className="text-base font-medium">
        Search by skill, tool, or role
      </label>
      <input
        id="site-search"
        type="search"
        value={query}
        onChange={(event) => search(event.target.value)}
        placeholder="Try RAG, AWS, or remote"
        autoComplete="off"
        className="mt-2 h-16 w-full rounded-2xl border-2 border-[#1a1228] bg-white px-5 text-xl outline-none placeholder:text-[#3d3650]/70 focus-visible:border-[#ff6a2c] focus-visible:ring-4 focus-visible:ring-[#ff6a2c]/30"
      />
      <div className="mt-3 flex flex-wrap gap-2">
        {chips.map((chip) => (
          <button
            key={chip}
            type="button"
            aria-pressed={query === chip}
            onClick={() => search(query === chip ? "" : chip)}
            className="min-h-10 cursor-pointer rounded-full border border-[#1a1228]/25 bg-white px-4 text-sm font-medium hover:border-[#1a1228] aria-pressed:bg-[#1a1228] aria-pressed:text-[#f6f0e6]"
          >
            {chip}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-[#3d3650]" role="status">
        {words.length === 0
          ? ""
          : found.length === 0
            ? `Nothing here matches "${query}". Email me and ask.`
            : `${found.length} ${found.length === 1 ? "match" : "matches"} for "${query}"`}
      </p>
      {shown.length > 0 ? (
        <ul className="mt-2 divide-y divide-[#1a1228]/10 rounded-2xl border border-[#1a1228]/10 bg-white px-5">
          {shown.map((entry) => (
            <li key={`${entry.kind}-${entry.title}`}>
              <a href={entry.href} className="flex flex-col gap-1 py-3 hover:text-[#9a4318] sm:flex-row sm:items-baseline sm:gap-4">
                <span className="w-28 shrink-0 text-sm text-[#9a4318]">{entry.kind}</span>
                <span className="font-medium sm:w-64 sm:shrink-0">{entry.title}</span>
                <span className="text-sm leading-relaxed text-[#3d3650]">{entry.detail}</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
      {found.length > shown.length ? (
        <button type="button" onClick={() => setAll(true)} className="mt-3 cursor-pointer text-sm font-medium underline decoration-[#ff6a2c] underline-offset-4">
          Show all {found.length}
        </button>
      ) : null}
    </div>
  );
}
