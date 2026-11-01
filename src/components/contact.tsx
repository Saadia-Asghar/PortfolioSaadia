"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { person } from "@/lib/profile";

export function Contact() {
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const role = String(data.get("role") || "").trim();
    const note = String(data.get("note") || "").trim();
    if (!name || !note) {
      setError("Add your name and a short note so the email is worth opening.");
      return;
    }
    setError("");
    const subject = encodeURIComponent(role ? `${role} — ${name}` : `Hello from ${name}`);
    const body = encodeURIComponent(`${note}\n\n— ${name}${role ? `\nHiring for: ${role}` : ""}`);
    window.location.href = `mailto:${person.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="bg-[#140f22] py-20 text-[#f6f0e6] md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="font-mono text-xs tracking-[0.22em] text-[#dff25a] uppercase">07 — Hire</p>
          <h2 className="mt-3 font-serif text-5xl leading-[0.9] sm:text-6xl md:text-7xl">
            Bring a problem.
            <span className="block italic text-[#ff8a55]">I will ship into it.</span>
          </h2>
          <p className="type-stack mt-4 text-sm text-[#dff25a]" aria-hidden>
            <span className="type-line type-e">saadia is typing a reply</span>
          </p>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[#f6f0e6]/75">
            Learning is already part of how I work. A brand, an interface, an agent, or the campaign around them. Remote, hybrid, or on-site in Pakistan.
          </p>
          <ul className="mt-8 space-y-2 text-sm">
            <li>
              <a className="underline decoration-[#ff6a2c] underline-offset-4" href={`mailto:${person.email}`}>
                {person.email}
              </a>
            </li>
            <li>
              <a className="underline decoration-white/30 underline-offset-4" href={person.phoneHref}>
                {person.phone}
              </a>
            </li>
            <li>
              <a className="underline decoration-white/30 underline-offset-4" href={person.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a className="underline decoration-white/30 underline-offset-4" href={person.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a className="underline decoration-white/30 underline-offset-4" href={person.site} target="_blank" rel="noreferrer">
                portfoliosaadia.vercel.app
              </a>
            </li>
            <li>
              <a className="underline decoration-white/30 underline-offset-4" href={person.instagram} target="_blank" rel="noreferrer">
                Instagram {person.instagramHandle}
              </a>
            </li>
            <li>
              <a className="underline decoration-white/30 underline-offset-4" href={person.resume} download>
                Résumé PDF
              </a>
            </li>
          </ul>
        </div>
        <form
          action={`mailto:${person.email}`}
          method="post"
          encType="text/plain"
          onSubmit={onSubmit}
          className="rounded-[2rem] bg-[#f6f0e6] p-6 text-[#1a1228] md:p-8"
          noValidate
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="name">Your name</Label>
              <Input id="name" name="name" autoComplete="name" placeholder="Areeba Khan" className="h-11 bg-white" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="role">Role you are hiring for</Label>
              <Input id="role" name="role" placeholder="AI intern, summer 2027" className="h-11 bg-white" />
            </div>
          </div>
          <div className="mt-4 grid gap-2">
            <Label htmlFor="note">Note</Label>
            <textarea
              id="note"
              name="note"
              rows={5}
              placeholder="What the team is building, and why you wrote."
              className="w-full rounded-lg border border-input bg-white px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            />
          </div>
          {error ? (
            <p className="mt-3 text-sm text-[#9a4318]" role="alert">
              {error}
            </p>
          ) : null}
          <Button type="submit" className="mt-5 h-12 rounded-full bg-[#ff6a2c] px-6 text-base text-[#1a1228] hover:bg-[#ff8150]">
            Open an email to Saadia
          </Button>
          <p className="mt-3 text-xs text-[#3d3650]">
            This opens your mail app. Nothing is stored on this site.
          </p>
        </form>
      </div>
    </section>
  );
}
