import { Metadata } from "next"
import { CompanyStory } from "@/components/about/company-story"
import { Leadership } from "@/components/about/leadership"
import { Partnerships } from "@/components/about/partnerships"
import { Values } from "@/components/about/values"
import { SectionWrapper } from "@/components/section-wrapper"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata: Metadata = {
  title: "About | Tier 4 Intelligence",
  description:
    "From the flight deck to the data center — Tier 4 Intelligence brings enterprise AI discipline to home services. Meet our team and learn our story.",
  openGraph: {
    title: "About Tier 4 Intelligence",
    description:
      "Enterprise AI discipline meets home services operational expertise.",
    url: "https://tier4intelligence.com/about",
  },
  alternates: { canonical: "https://tier4intelligence.com/about" },
}

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <SectionWrapper variant="navy">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-cream-100">
            About Tier 4 Intelligence
          </h1>
          <p className="mt-6 text-lg text-cream-300/80">
            We build and operate AI systems for PE-backed home services
            platforms. Not consult. Not advise. Build and operate.
          </p>
        </div>
      </SectionWrapper>

      <CompanyStory />
      <Leadership />
      <Partnerships />
      <Values />

      {/* CTA */}
      <SectionWrapper variant="cream">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-semibold">
            Want to Learn More?
          </h2>
          <p className="mt-4 text-muted-foreground">
            We&apos;d love to hear about your portfolio and explore how the AI
            Growth Flywheel can drive results.
          </p>
          <div className="mt-8">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-primary px-8 text-primary-foreground hover:bg-primary/90"
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </main>
  )
}
