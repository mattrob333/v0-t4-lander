import { SectionWrapper } from "@/components/section-wrapper"
import { Building2, MapPin, TrendingUp } from "lucide-react"

const audiences = [
  {
    icon: Building2,
    title: "PE-Backed Platforms",
    description:
      "You've acquired 5-15 home services brands and need operational leverage. Your thesis depends on EBITDA growth, and you can't hire your way there. AI is the multiplier.",
  },
  {
    icon: MapPin,
    title: "Multi-Location Operators",
    description:
      "You're running 10+ locations and drowning in operational complexity. Every missed call is a lost job. Every slow follow-up is revenue left on the table.",
  },
  {
    icon: TrendingUp,
    title: "Home Services Roll-Ups",
    description:
      "You're in active buy-and-build mode and need a tech stack that scales with acquisition. The flywheel deploys to new brands in weeks, not months.",
  },
]

export function WhoThisIsFor() {
  return (
    <SectionWrapper variant="white">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
          Built for Operators Who Think in Multiples
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          The AI Growth Flywheel is designed for home services platforms that
          need scalable, measurable AI — not science projects.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {audiences.map((item) => (
          <div
            key={item.title}
            className="rounded-lg border-l-4 border-teal-500 bg-cream-50 p-6 dark:bg-navy-800"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 dark:bg-teal-900/30">
              <item.icon className="h-5 w-5 text-teal-600 dark:text-teal-400" />
            </div>
            <h3 className="text-lg font-semibold text-navy-900 dark:text-cream-100">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
