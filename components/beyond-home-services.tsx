import Link from "next/link"
import { SectionWrapper } from "@/components/section-wrapper"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const industries = [
  {
    name: "Healthcare",
    description:
      "Patient scheduling, intake automation, and review management for multi-location practices.",
  },
  {
    name: "Financial Services",
    description:
      "Lead qualification, compliance-aware follow-up, and client onboarding at scale.",
  },
  {
    name: "Manufacturing",
    description:
      "Quote automation, supplier coordination, and service request routing across facilities.",
  },
]

export function BeyondHomeServices() {
  return (
    <SectionWrapper>
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
          Beyond Home Services
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          While our flywheel was built for home services, the same AI systems
          drive results across any service-based business with high call volume
          and local operations.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {industries.map((industry) => (
          <div
            key={industry.name}
            className="rounded-lg border border-cream-300 bg-white p-6 dark:border-navy-700 dark:bg-navy-800"
          >
            <h3 className="text-lg font-semibold text-navy-900 dark:text-cream-100">
              {industry.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {industry.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Button asChild variant="link" className="text-teal-600 hover:text-teal-700">
          <Link href="/contact">
            Let&apos;s talk about your industry
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </SectionWrapper>
  )
}
