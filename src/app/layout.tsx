import type { Metadata, Viewport } from "next";
import React from "react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/ui/MotionProvider";
import "./globals.css";
import localFont from "next/font/local";

const satoshi = localFont({
  src: [
    { path: "./fonts/Satoshi-Variable.woff2", weight: "300 900", style: "normal" },
    { path: "./fonts/Satoshi-VariableItalic.woff2", weight: "300 900", style: "italic" },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://codeloom.in"),
  title: {
    default: "Code Loom | Software Development & AI Company",
    template: "%s | Code Loom"
  },
  description: "Code Loom is a software development and AI company building websites, mobile apps, SaaS platforms, AI agents, automation, ERP systems, cloud infrastructure, cybersecurity and blockchain solutions.",
  keywords: ["software development company", "AI development", "web development", "mobile app development", "SaaS development", "AI automation", "ERP development", "cloud and DevOps", "cybersecurity services", "blockchain development", "MVP development", "Bangalore software company", "Code Loom"],
  authors: [{ name: "Code Loom Team" }],
  creator: "Code Loom",
  publisher: "Code Loom",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  verification: {
    google: "NqXlkx9OuXG32XYtf5DVJbUIgW88Y831FYmOMWm-WLU",
  },
  alternates: {
    canonical: "https://codeloom.in",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Code Loom",
    title: "Code Loom | Software Development & AI Company",
    description: "We build websites, apps, SaaS products, AI tools, automations, ERP systems, cloud setups, security and blockchain projects.",
    images: [
      {
        url: "/logo.png",
        width: 1536,
        height: 1024,
        alt: "Code Loom Agency Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Code Loom | Software Development & AI Company",
    description: "We build websites, apps, SaaS products, AI tools, automations, ERP systems, cloud setups, security and blockchain projects.",
    images: ["/logo.png"],
    creator: "@codeloom_in",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/web-logo.png", type: "image/png" }
    ],
    apple: [
      { url: "/web-logo.png", sizes: "180x180", type: "image/png" }
    ],
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${satoshi.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-surface text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          <div id="main" className="flex-1 flex flex-col">
            {children}
          </div>
          <Footer />
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://codeloom.in/#website",
                  "url": "https://codeloom.in",
                  "name": "Code Loom",
                  "description": "Software Development & AI Company",
                  "inLanguage": "en-US"
                },
                {
                  "@type": "ProfessionalService",
                  "@id": "https://codeloom.in/#organization",
                  "name": "Code Loom",
                  "url": "https://codeloom.in",
                  "logo": "https://codeloom.in/logo.png",
                  "image": "https://codeloom.in/logo.png",
                  "description": "Code Loom is a full-spectrum software development and AI company building websites, mobile apps, SaaS platforms, AI and automation, ERP systems, cloud infrastructure, cybersecurity and blockchain solutions.",
                  "knowsAbout": ["Web development", "Mobile app development", "SaaS development", "Artificial intelligence", "Workflow automation", "ERP systems", "CRM systems", "Cloud computing", "DevOps", "Cybersecurity", "Blockchain", "UI/UX design"],
                  "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "Bangalore",
                    "addressCountry": "IN"
                  },
                  "contactPoint": {
                    "@type": "ContactPoint",
                    "email": "hello@codeloom.in",
                    "contactType": "customer service"
                  },
                  "sameAs": [
                    "https://x.com/codeloom_in",
                    "https://github.com/codeloom-in",
                    "https://www.linkedin.com/company/codeloom-in",
                    "https://www.instagram.com/codeloom.in/"
                  ],
                  "priceRange": "$$$"
                },
                {
                  "@type": "ItemList",
                  "@id": "https://codeloom.in/#sitenavigation",
                  "name": "Code Loom Main Navigation",
                  "itemListElement": [
                    {
                      "@type": "SiteNavigationElement",
                      "position": 1,
                      "name": "About",
                      "url": "https://codeloom.in/about"
                    },
                    {
                      "@type": "SiteNavigationElement",
                      "position": 2,
                      "name": "Services",
                      "url": "https://codeloom.in/#services"
                    },
                    {
                      "@type": "SiteNavigationElement",
                      "position": 3,
                      "name": "Projects",
                      "url": "https://codeloom.in/#work"
                    },
                    {
                      "@type": "SiteNavigationElement",
                      "position": 4,
                      "name": "Careers",
                      "url": "https://codeloom.in/career"
                    },
                    {
                      "@type": "SiteNavigationElement",
                      "position": 5,
                      "name": "Contact",
                      "url": "https://codeloom.in/contact"
                    },
                    {
                      "@type": "SiteNavigationElement",
                      "position": 6,
                      "name": "Book a Call",
                      "url": "https://codeloom.in/book"
                    }
                  ]
                }
              ]
            }),
          }}
        />
      </body>
    </html>
  );
}
