import type { Metadata } from "next";
import { DM_Mono, DM_Serif_Display, Manrope } from "next/font/google";
import { portfolioData } from "@/data/portfolio";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Preloader } from "@/components/Preloader";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CursorGlow } from "@/components/CursorGlow";
import "./globals.css";

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-dm-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolioData.seo.siteUrl),
  title: portfolioData.seo.title,
  description: portfolioData.seo.description,
  keywords: portfolioData.seo.keywords,
  authors: [{ name: portfolioData.identity.name }],
  creator: portfolioData.identity.name,
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: portfolioData.seo.siteUrl,
    title: portfolioData.seo.title,
    description: portfolioData.seo.description,
    siteName: `${portfolioData.identity.name} Portfolio`,
    images: [
      {
        url: portfolioData.identity.profileImage,
        width: 600,
        height: 600,
        alt: `${portfolioData.identity.name} — ${portfolioData.identity.headline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioData.seo.title,
    description: portfolioData.seo.description,
    images: [portfolioData.identity.profileImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioData.identity.name,
    url: portfolioData.seo.siteUrl,
    email: portfolioData.identity.email,
    telephone: portfolioData.identity.phone,
    jobTitle: portfolioData.identity.headline,
    description: portfolioData.identity.summary,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Sri Shakthi Institute of Engineering and Technology (Anna University)",
    },
    sameAs: [
      portfolioData.identity.socials.github,
      portfolioData.identity.socials.linkedin,
      portfolioData.identity.socials.leetcode,
    ],
    knowsAbout: [
      "Java",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "Selenium WebDriver",
      "REST API Design",
      "Data Structures and Algorithms",
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${dmSerifDisplay.variable} ${manrope.variable} ${dmMono.variable}`}
    >
      <body className="min-h-screen bg-[#F6F7F9] font-sans text-[#0B1320] antialiased selection:bg-[#E5B869]/25 selection:text-[#0B1320] dark:bg-[#0B1320] dark:text-[#F4F6F9] dark:selection:text-[#E5B869]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Preloader />
          <ScrollProgress />
          <CursorGlow />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
