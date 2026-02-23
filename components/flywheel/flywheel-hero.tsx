import { SectionWrapper } from "@/components/section-wrapper"

export function FlywheelHero() {
  return (
    <SectionWrapper variant="navy" className="pt-24 md:pt-32 pb-16 md:pb-24">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          The AI Growth Flywheel
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-cream-300 md:text-xl">
          A compounding AI system purpose-built for PE-backed home services
          platforms. Five interconnected stages that turn operational data into
          revenue growth — and accelerate with every cycle.
        </p>
        {/* Decorative gradient line */}
        <div className="mx-auto mt-10 h-px w-48 bg-gradient-to-r from-transparent via-teal-500 to-transparent" />
        <div className="mx-auto mt-1 h-px w-32 bg-gradient-to-r from-transparent via-teal-500/50 to-transparent" />
      </div>
    </SectionWrapper>
  )
}
