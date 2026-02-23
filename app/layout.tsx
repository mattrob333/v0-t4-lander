import type React from "react"
import type { Metadata } from "next"
import { Inter, Cormorant_Garamond, DM_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { NavBar } from "@/components/nav-bar"
import { Footer } from "@/components/footer"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-inter",
  fallback: ["system-ui", "arial"],
})

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  fallback: ["Georgia", "serif"],
})

const dmMono = DM_Mono({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-dm-mono",
  weight: ["400", "500"],
  fallback: ["Menlo", "monospace"],
})

export const metadata: Metadata = {
  title: "AI Growth Flywheel for Home Services | Tier 4 Intelligence",
  description: "Tier 4 Intelligence builds and operates AI systems that compound growth across PE-backed home services platforms. SEO, call handling, lead conversion, and review generation — managed as a service.",
  keywords: "AI home services, PE portfolio AI, home services AI automation, AI growth flywheel, EBITDA optimization AI, ServiceTitan AI integration, home services private equity",
  authors: [{ name: "Tier 4 Intelligence" }],
  creator: "Tier 4 Intelligence",
  publisher: "Tier 4 Intelligence",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://tier4intelligence.com"),
  alternates: {
    canonical: "https://tier4intelligence.com",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Tier 4 Intelligence | AI Growth Flywheel for Home Services",
    description: "We build and operate AI systems that compound growth across PE-backed home services platforms.",
    url: "https://tier4intelligence.com",
    siteName: "Tier 4 Intelligence",
    images: [
      {
        url: "https://tier4intelligence.com/images/optimized/tier4-hero-1024w.jpg",
        width: 1200,
        height: 630,
        alt: "Tier 4 Intelligence - AI Growth Flywheel for Home Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Growth Flywheel for Home Services | Tier 4 Intelligence",
    description: "We build and operate AI systems that compound growth across PE-backed home services platforms.",
    images: ["https://tier4intelligence.com/images/optimized/tier4-hero-1024w.jpg"],
    creator: "@tier4intel",
    site: "@tier4intel",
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
  verification: {
    google: "google-site-verification-code",
  },
  generator: "Next.js",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Resource Hints */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://tier4intelligence.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="preconnect" href="https://vitals.vercel-insights.com" />

        {/* Meta tags for crawlers */}
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="bingbot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="GPTBot" content="index, follow" />
        <meta name="ChatGPT-User" content="index, follow" />
        <meta name="CCBot" content="index, follow" />
        <meta name="anthropic-ai" content="index, follow" />
        <meta name="claude-web" content="index, follow" />

        {/* Structured Data - Schema.org JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://tier4intelligence.com/#organization",
                  "name": "Tier 4 Intelligence",
                  "url": "https://tier4intelligence.com",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://tier4intelligence.com/images/optimized/tier4-logo-horizontal.webp",
                    "width": 600,
                    "height": 60,
                  },
                  "description": "Tier 4 Intelligence builds and operates AI systems that compound growth across PE-backed home services platforms — from SEO and call handling to lead conversion and review generation.",
                  "email": "info@tier4intelligence.com",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "925 North Point Parkway",
                    "addressLocality": "Alpharetta",
                    "addressRegion": "GA",
                    "postalCode": "30005",
                    "addressCountry": "US",
                  },
                  "sameAs": [
                    "https://www.linkedin.com/company/tier4intelligence",
                    "https://twitter.com/tier4intel",
                  ],
                  "knowsAbout": [
                    "AI Growth Flywheel",
                    "Home Services AI Automation",
                    "Private Equity Portfolio Optimization",
                    "AI Call Handling",
                    "AI Lead Conversion",
                    "AI Review Generation",
                    "ServiceTitan Integration",
                    "EBITDA Optimization",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://tier4intelligence.com/#website",
                  "url": "https://tier4intelligence.com",
                  "name": "Tier 4 Intelligence",
                  "publisher": { "@id": "https://tier4intelligence.com/#organization" },
                },
                {
                  "@type": "Service",
                  "serviceType": "AI Growth Flywheel",
                  "provider": { "@id": "https://tier4intelligence.com/#organization" },
                  "areaServed": "United States",
                  "hasOfferCatalog": {
                    "@type": "OfferCatalog",
                    "name": "AI Growth Flywheel Stages",
                    "itemListElement": [
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "SEO & Content Engine",
                          "description": "AI-generated local content and Google Business optimization driving 4x organic traffic growth",
                        },
                      },
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "AI Call Handling",
                          "description": "24/7 AI receptionist with intelligent routing achieving 93% answer rate",
                        },
                      },
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "Lead Conversion System",
                          "description": "AI-powered follow-up and lead scoring delivering 3.2x lead-to-job conversion",
                        },
                      },
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "Job Execution & Upsell",
                          "description": "Dispatch optimization and AI upsell recommendations increasing average ticket by 28%",
                        },
                      },
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "Review & Reputation Engine",
                          "description": "Automated review generation and sentiment analysis achieving 4.8-star portfolio average",
                        },
                      },
                    ],
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${cormorant.variable} ${dmMono.variable} font-body`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <NavBar />
          {children}
          <Footer />
          <Toaster />
        </ThemeProvider>

        {/* Load non-critical scripts deferred */}
        <script defer src="/scripts/analytics.js"></script>

        {/* Temporary: Clear existing service workers */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
                if ('serviceWorker' in navigator) {
                  navigator.serviceWorker.getRegistrations().then(function(registrations) {
                    for(let registration of registrations) {
                      registration.unregister();
                    }
                  });
                }
              }
            `,
          }}
        />

        {/* Service Worker Registration - Only in production */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
                console.log('Service Worker registration skipped in development mode');
              } else if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').then(function(registration) {
                    console.log('Service Worker registered:', registration);
                  }).catch(function(error) {
                    console.log('Service Worker registration failed:', error);
                  });
                });
              }
            `,
          }}
        />
      </body>
    </html>
  )
}
