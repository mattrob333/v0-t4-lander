import Link from "next/link"
import { SectionWrapper } from "@/components/section-wrapper"

export function FlywheelCta() {
  return (
    <SectionWrapper variant="navy" className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
          Ready to See the Flywheel in Action?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-cream-300">
          Book a planning call. We&apos;ll walk through how the AI Growth
          Flywheel would work for your specific portfolio.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg bg-teal-500 px-8 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-teal-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
          >
            Book a Planning Call
          </Link>
          <a
            href="#"
            className="inline-flex items-center justify-center rounded-lg border-2 border-cream-200/30 px-8 py-3 text-base font-semibold text-cream-200 transition-colors hover:border-cream-200/60 hover:bg-cream-200/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
          >
            Download the Flywheel Brief
          </a>
        </div>
      </div>
    </SectionWrapper>
  )
}
