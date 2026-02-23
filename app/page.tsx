import { HeroSection } from "@/components/hero-section"
import { FlywheelPreview } from "@/components/flywheel-preview"
import { WhoThisIsFor } from "@/components/who-this-is-for"
import { WhyTier4 } from "@/components/why-tier4"
import { BeyondHomeServices } from "@/components/beyond-home-services"
import { HomeContactSection } from "@/components/home-contact-section"
import { StructuredData } from "@/components/schema/structured-data"
import { OrganizationSchema } from "@/components/schema/organization-schema"
import { WebSiteSchema } from "@/components/schema/website-schema"
import { ServiceSchema } from "@/components/schema/service-schema"

export const metadata = {
  title: "AI Growth Flywheel for Home Services | Tier 4 Intelligence",
  description:
    "Tier 4 Intelligence builds and operates AI systems that compound growth across PE-backed home services platforms. SEO, call handling, lead conversion, and review generation — managed as a service.",
  keywords:
    "AI home services, PE portfolio AI, home services AI automation, AI growth flywheel, EBITDA optimization, ServiceTitan AI, private equity home services",
  openGraph: {
    title: "AI Growth Flywheel for Home Services | Tier 4 Intelligence",
    description:
      "We build and operate AI systems that compound growth across PE-backed home services platforms.",
    url: "https://tier4intelligence.com",
    siteName: "Tier 4 Intelligence",
    type: "website",
    images: [
      {
        url: "https://tier4intelligence.com/images/optimized/tier4-hero-1024w.jpg",
        width: 1200,
        height: 630,
        alt: "Tier 4 Intelligence - AI Growth Flywheel",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "AI Growth Flywheel for Home Services | Tier 4 Intelligence",
    description:
      "We build and operate AI systems that compound growth across PE-backed home services platforms.",
    images: [
      "https://tier4intelligence.com/images/optimized/tier4-hero-1024w.jpg",
    ],
  },
  alternates: { canonical: "https://tier4intelligence.com" },
}

export default function Page() {
  return (
    <main>
      <StructuredData pageType="homepage" />
      <OrganizationSchema />
      <WebSiteSchema />
      <ServiceSchema />
      <HeroSection />
      <FlywheelPreview />
      <WhoThisIsFor />
      <WhyTier4 />
      <BeyondHomeServices />
      <HomeContactSection />
    </main>
  )
}
