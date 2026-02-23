import { SectionWrapper } from "@/components/section-wrapper"

const values = [
  {
    title: "Practical > Theoretical",
    description:
      "We deploy working systems, not research papers. If it doesn't move a KPI, we don't build it.",
  },
  {
    title: "Build > Advise",
    description:
      "We write code and ship products, not slide decks. Our team builds the AI systems we recommend.",
  },
  {
    title: "Operate > Hand Off",
    description:
      "We run what we build as a managed service. Your success is our retention metric.",
  },
  {
    title: "Compound > One-Off",
    description:
      "Every system we build feeds the next one. That's the flywheel advantage — results accelerate over time.",
  },
]

export function Values() {
  return (
    <SectionWrapper variant="navy">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-heading text-3xl md:text-4xl font-semibold text-cream-100 text-center">
          How We Think
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-2xl border border-cream-200/10 p-6"
            >
              <h3 className="font-heading text-lg font-semibold text-cream-100">
                {value.title}
              </h3>
              <p className="mt-3 text-sm text-cream-300/70 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
