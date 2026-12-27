import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist_Mono, Instrument_Serif, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const title = "Saadia Asghar | AI product builder, open to remote and on-site roles";
const description =
  "Saadia Asghar builds AI agents, RAG systems, and full-stack products with Python, Next.js, and AWS. 1st at AWSome Build, Top 10 at MIT Hack-Nation. Based in Islamabad, open to remote, on-site, and research roles in Pakistan and abroad.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["Saadia Asghar", "AI engineer in Pakistan", "AI agents", "RAG", "knowledge graphs", "Next.js developer", "AWS", "data science", "product design", "Islamabad", "GIKI", "remote"],
  authors: [{ name: "Saadia Asghar" }],
  metadataBase: new URL("https://portfoliosaadia.vercel.app"),
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    type: "website",
    url: "https://portfoliosaadia.vercel.app/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Saadia Asghar, open to remote, on-site, and research roles" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Saadia Asghar",
  email: "mailto:saadianigah@gmail.com",
  telephone: "+92-315-912-7771",
  jobTitle: "AI Product Builder",
  description,
  knowsAbout: ["AI agents", "Retrieval-augmented generation", "Knowledge graphs", "Python", "SQL", "React", "Next.js", "TypeScript", "AWS", "Azure", "Data science", "Product design", "Video editing"],
  seeks: { "@type": "Demand", description: "Remote, on-site, and research roles in AI and product, in Pakistan or abroad" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Islamabad",
    addressCountry: "PK",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Ghulam Ishaq Khan Institute of Engineering Sciences and Technology",
  },
  sameAs: [
    "https://portfoliosaadia.vercel.app/",
    "https://github.com/Saadia-Asghar",
    "https://www.linkedin.com/in/saadia-asghar",
    "https://www.instagram.com/saadiaasghar_",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${instrument.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#f6f0e6] font-sans text-[#1a1228]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
