import Link from "next/link"
import { SectionWrapper } from "@/components/section-wrapper"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const stages = [
  { number: 1, name: "SEO & Content", description: "Drive organic discovery" },
  { number: 2, name: "Call Handling", description: "Never miss a lead" },
  { number: 3, name: "Lead Conversion", description: "Close more jobs" },
  { number: 4, name: "Job Execution", description: "Maximize ticket value" },
  { number: 5, name: "Review Engine", description: "Build reputation" },
]

export function FlywheelPreview() {
  return (
    <SectionWrapper>
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
          One System. Five Stages. Compounding Returns.
        </h2>
      </div>

      <div className="relative mt-16">
        {/* Desktop: horizontal flow */}
        <div className="hidden md:flex md:items-start md:justify-between md:gap-2">
          {stages.map((stage, i) => (
            <div key={stage.number} className="flex items-start">
              <div className="flex flex-col items-center text-center" style={{ width: "160px" }}>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-500 text-lg font-semibold text-white">
                  {stage.number}
                </div>
                <h3 className="mt-3 text-sm font-semibold text-navy-900">
                  {stage.name}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {stage.description}
                </p>
              </div>
              {i < stages.length - 1 && (
                <div className="mt-5 flex items-center px-1">
                  <div className="h-0.5 w-6 bg-teal-300 lg:w-10" />
                  <ArrowRight className="h-4 w-4 text-teal-500" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop: loop-back arrow */}
        <div className="relative mx-auto mt-6 hidden max-w-3xl md:block">
          <svg
            viewBox="0 0 800 50"
            className="w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M720 5 C 750 5, 770 25, 770 40 L 770 40 C 770 45, 760 48, 750 48 L 50 48 C 40 48, 30 45, 30 40 L 30 40 C 30 25, 50 5, 80 5"
              stroke="#0d9488"
              strokeWidth="2"
              strokeDasharray="6 4"
              opacity="0.5"
            />
            <polygon points="75,0 85,5 75,10" fill="#0d9488" opacity="0.5" />
          </svg>
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream-200 px-3 py-0.5 text-xs font-medium text-teal-700">
            Flywheel loops back
          </span>
        </div>

        {/* Mobile: vertical flow */}
        <div className="flex flex-col items-center gap-2 md:hidden">
          {stages.map((stage, i) => (
            <div key={stage.number} className="flex flex-col items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-500 text-sm font-semibold text-white">
                  {stage.number}
                </div>
                <div className="text-left">
                  <h3 className="text-sm font-semibold text-navy-900">
                    {stage.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {stage.description}
                  </p>
                </div>
              </div>
              {i < stages.length - 1 && (
                <div className="my-1 flex flex-col items-center">
                  <div className="h-4 w-0.5 bg-teal-300" />
                  <ArrowRight className="h-3 w-3 rotate-90 text-teal-500" />
                </div>
              )}
            </div>
          ))}
          {/* Loop-back indicator on mobile */}
          <div className="mt-2 flex flex-col items-center">
            <div className="h-4 w-0.5 bg-teal-300" />
            <div className="rounded-full border border-dashed border-teal-400 px-3 py-1 text-xs text-teal-700">
              Loops back to Stage 1
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <Button asChild variant="link" className="text-teal-600 hover:text-teal-700">
          <Link href="/growth-flywheel">
            Explore the Full Flywheel
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </SectionWrapper>
  )
}
