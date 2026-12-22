import { messages } from "@/lib/messages";
import type { Locale } from "@/lib/locale";
import type { Metadata } from "next";
import { Fragment_Mono, Gluten, Lexend } from "next/font/google";
import Script from "next/script";
import { LocaleContext } from "@/components/locale";
import { siteUrl, languages, ogLocale } from "@/lib/site";
import "@/app/globals.css";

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
export function siteMetadata(locale: Locale): Metadata {
  const { description, og } = messages[locale];
  const urls = languages();
  return {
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
      url: urls[locale],
      locale: ogLocale[locale],
      alternateLocale: [ogLocale[locale === "en" ? "id" : "en"]],
      title,
      description,
      siteName: "Rizky Alfiansyah",
      images: [{ url: "/opengraph-image.png", alt: og }]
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
      canonical: urls[locale], languages: urls
    }
  };
}

export default function RootLayout({
  locale,
  children
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <html
      lang={locale}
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
      <body>
        <Script
          src="https://stats.rencraft.tech/script.js"
          strategy="afterInteractive"
          data-website-id="1c81485d-09ca-49b0-b3e7-62ce5d62e390"
          data-domains="rencraft.tech,www.rencraft.tech"
        />
        <LocaleContext value={locale}>{children}</LocaleContext>
      </body>
    </html>
  );
}
