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

const title = "Saadia Asghar — AI products, data science, and design";
const description =
  "Saadia Asghar is a data science undergraduate at GIKI. She builds AI products and designs the work around them. Open to graphic, technical, and marketing roles.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Saadia Asghar" }],
  openGraph: {
    title,
    description,
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Saadia Asghar",
  email: "mailto:saadianigah@gmail.com",
  telephone: "+92-315-912-7771",
  jobTitle: "Data Science Undergraduate",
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
