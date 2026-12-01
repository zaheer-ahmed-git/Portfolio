import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://www.zaheerai.pro";
const SITE_TITLE = "Zaheer Ahmed | AI Engineer (LLM, RAG, Agentic AI)";
const SITE_DESCRIPTION =
  "Zaheer Ahmed is an AI engineer working on LLM systems, retrieval-augmented generation (RAG), agentic AI and explainable AI. M2 Complex Systems Engineering student at EILCO / ULCO, Calais, France.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: ["Zaheer Ahmed", "AI Engineer", "LLM", "RAG", "Agentic AI", "Explainable AI", "LangGraph", "FastAPI", "EILCO", "ULCO", "Calais"],
  authors: [{ name: "Zaheer Ahmed", url: SITE_URL }],
  creator: "Zaheer Ahmed",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Zaheer Ahmed",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: "AI engineer: LLMs, RAG and agentic AI. Explainable AI research at LISIC.",
    creator: "@Zaheer_AhmedA",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Machine-readable identity (schema.org). No phone number, address or e-mail here.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: SITE_URL,
  dateModified: "2026-12-01",
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Zaheer Ahmed",
    jobTitle: "AI Engineer (LLM, RAG, Agentic AI)",
    description: SITE_DESCRIPTION,
    image: `${SITE_URL}/zaheer.png`,
    url: SITE_URL,
    homeLocation: { "@type": "Place", name: "Calais, France" },
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "EILCO - Universite du Littoral Cote d'Opale",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Pir Mehr Ali Shah Arid Agriculture University",
    },
    knowsAbout: [
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "Agentic AI",
      "Explainable AI",
      "Machine Learning",
      "FastAPI",
      "PyTorch",
    ],
    knowsLanguage: ["en", "fr"],
    sameAs: [
      "https://www.linkedin.com/in/zaheerahmedabbasi",
      "https://github.com/zaheer-ahmed-git",
      "https://huggingface.co/ZaheerAA",
      "https://www.kaggle.com/zaheerahmed1122",
      "https://x.com/Zaheer_AhmedA",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-[#F5F5F5]`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        <Toaster
          theme="dark" 
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#222222',
              border: '1px solid #444444',
              color: '#F5F5F5',
            },
          }}
        />
      </body>
    </html>
  );
}
