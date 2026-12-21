import type { Metadata } from "next";
import { Fragment_Mono, Gluten, Lexend } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const lexend = Lexend({
  weight: ["400", "600"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

const gluten = Gluten({
  subsets: ["latin"],
  weight: "900",
  variable: "--font-display",
  display: "swap"
});

const fragmentMono = Fragment_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-mono",
  display: "swap"
});

const title = "Rizky Alfiansyah | Forward Deployed Engineer";
const description =
  "Rizky Alfiansyah is a Forward Deployed Engineer in Bali who builds and deploys AI products with React, Next.js and LLM APIs.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: title,
    template: "%s | Rizky Alfiansyah"
  },
  description,
  keywords: [
    "Rizky Alfiansyah",
    "Forward Deployed Engineer",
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
      className={`${lexend.variable} ${gluten.variable} ${fragmentMono.variable}`}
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
