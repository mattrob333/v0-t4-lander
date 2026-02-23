import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-navy-900 border-b border-teal-15">
      {/* Grid overlay */}
      <div className="hero-grid-overlay" aria-hidden="true" />
      {/* Radial glows */}
      <div className="hero-radial-glow" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-7xl flex-col justify-center px-6 py-20 md:px-16 md:py-28">
        {/* Eyebrow */}
        <div className="mb-7 flex items-center gap-3">
          <span className="block h-px w-8 bg-teal-400" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-teal-400">
            Tier 4 Intelligence
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-heading text-[clamp(2.5rem,7vw,5.5rem)] font-normal leading-[1.0] tracking-[-0.01em] text-cream-100">
          The <em className="italic text-teal-400">AI</em> Growth Flywheel<br className="hidden md:block" />
          for Home Services
        </h1>

        {/* Subtitle */}
        <p className="mt-3 font-heading text-[clamp(1.25rem,3vw,2rem)] font-normal italic text-cream-400">
          Compounding returns across your portfolio
        </p>

        {/* Descriptor */}
        <p className="mt-10 max-w-xl border-l-2 border-teal-500 pl-5 text-[13px] font-normal leading-[1.8] text-cream-300">
          We build and operate AI systems that compound growth across your
          portfolio — from SEO and call handling to lead conversion and review
          generation. Managed as a service.
        </p>

        {/* CTA buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button
            asChild
            size="lg"
            className="h-12 rounded-none bg-teal-500 px-8 font-mono text-[10px] uppercase tracking-[0.18em] text-navy-900 hover:bg-teal-600"
          >
            <Link href="/contact">Book a Call</Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            size="lg"
            className="h-12 rounded-none border border-teal-500/20 px-8 font-mono text-[10px] uppercase tracking-[0.18em] text-teal-400 hover:bg-teal-500/5"
          >
            <Link href="/growth-flywheel">
              See the Flywheel
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Stat grid — investor-doc style */}
        <div className="mt-14 grid max-w-2xl grid-cols-2 gap-px bg-teal-500/15 border border-teal-500/15 sm:grid-cols-3">
          <div className="flex flex-col gap-1 bg-navy-900 px-5 py-5 transition-colors hover:bg-navy-800">
            <span className="font-heading text-[28px] font-semibold leading-none text-teal-400">+113%</span>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-cream-400">EBITDA Lift</span>
          </div>
          <div className="flex flex-col gap-1 bg-navy-900 px-5 py-5 transition-colors hover:bg-navy-800">
            <span className="font-heading text-[28px] font-semibold leading-none text-teal-400">3.2x</span>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-cream-400">Lead Conversion</span>
          </div>
          <div className="flex flex-col gap-1 bg-navy-900 px-5 py-5 transition-colors hover:bg-navy-800 col-span-2 sm:col-span-1">
            <span className="font-heading text-[28px] font-semibold leading-none text-teal-400">90 Days</span>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-cream-400">To Prove It</span>
          </div>
        </div>
      </div>
    </section>
  )
}
