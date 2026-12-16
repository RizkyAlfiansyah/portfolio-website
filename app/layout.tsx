import type { Metadata } from "next";
import { Bebas_Neue, DM_Mono, Instrument_Sans } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap"
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap"
});

const title = "Rizky Alfiansyah | Frontend Developer & AI Integration Specialist";
const description =
  "I’m a Frontend Developer & AI Integration Specialist in Bali. I build scalable web apps with React, Next.js and TypeScript, integrate LLM APIs, design prompt workflows and parse structured AI outputs.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: title,
    template: "%s | Rizky Alfiansyah"
  },
  description,
  keywords: [
    "Rizky Alfiansyah",
    "Frontend Developer",
    "AI Integration Specialist",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Web Developer Bali",
    "Remote Frontend Developer",
    "JavaScript Developer"
  ],
  authors: [{ name: "Rizky Alfiansyah", url: siteUrl }],
  creator: "Rizky Alfiansyah",
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    siteName: "Rizky Alfiansyah",
    images: [{ url: "/opengraph-image.png", alt: "Rizky Alfiansyah’s portfolio" }]
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image.png"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 }
  },
  alternates: {
    canonical: siteUrl
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${instrumentSans.variable} ${bebasNeue.variable} ${dmMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{const t=localStorage.getItem('theme');document.documentElement.classList.toggle('dark',t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches)}catch{}`
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
