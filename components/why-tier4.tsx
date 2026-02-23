import { SectionWrapper } from "@/components/section-wrapper"
import { Wrench, Cog, Plug, Shield } from "lucide-react"

const differentiators = [
  {
    icon: Wrench,
    title: "We Build & Operate",
    description:
      "Other firms hand you a strategy deck. We deploy production AI systems and manage them ongoing. If it breaks at 2am, that's our problem, not yours.",
  },
  {
    icon: Cog,
    title: "OpenClaw Framework",
    description:
      "Our proprietary AI orchestration framework connects every stage of the flywheel. Each system feeds data to the next, creating compounding returns over time.",
  },
  {
    icon: Plug,
    title: "ServiceTitan Native",
    description:
      "Deep integration with ServiceTitan means your AI systems work with your existing workflows — not against them. No rip-and-replace required.",
  },
  {
    icon: Shield,
    title: "Managed Retainer",
    description:
      "Predictable monthly investment. No surprise bills, no scope creep. We align our incentives with your EBITDA growth.",
  },
]

export function WhyTier4() {
  return (
    <SectionWrapper variant="navy">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-heading text-3xl font-semibold tracking-tight text-cream-100 sm:text-4xl md:text-5xl">
          Why Tier 4
        </h2>
        <p className="mt-4 text-lg text-cream-300">
          We&apos;re not consultants. We build AI systems and operate them as a
          managed service.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {differentiators.map((item) => (
          <div
            key={item.title}
            className="rounded-lg bg-navy-800 p-6"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-teal-500/10">
              <item.icon className="h-5 w-5 text-teal-400" />
            </div>
            <h3 className="text-lg font-semibold text-cream-100">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-cream-400">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
