import { SectionWrapper } from "@/components/section-wrapper"

const theses = [
  {
    title: "The Labor Crisis",
    stat: "500K+",
    statLabel: "unfilled positions",
    description:
      "There are 500,000+ unfilled trade positions in the US. Hiring your way to growth isn't just hard — it's impossible. AI is the only way to scale operations without proportional headcount.",
  },
  {
    title: "The PE Maturity Cycle",
    stat: "$50B+",
    statLabel: "in PE home services deals since 2020",
    description:
      "Home services buy-and-build is entering its second decade. The easy wins from consolidation are gone. The next wave of EBITDA growth comes from operational AI, not more acquisitions.",
  },
  {
    title: "The Data Advantage",
    stat: "10M+",
    statLabel: "data points per portfolio company per year",
    description:
      "Every call, job, review, and search creates data. Most platforms are sitting on a goldmine they can't access. The flywheel turns that data into compounding competitive advantage.",
  },
]

export function MarketThesis() {
  return (
    <SectionWrapper variant="cream">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-heading text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl md:text-5xl">
          The Market Thesis
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-navy-600">
          Three forces are converging to create the largest AI opportunity in
          home services.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl gap-8 md:grid-cols-3">
        {theses.map((thesis) => (
          <div
            key={thesis.title}
            className="rounded-lg border border-cream-300 bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="mb-4 font-mono text-3xl font-medium tracking-tight text-teal-500 md:text-4xl">
              {thesis.stat}
            </div>
            <div className="mb-1 font-heading text-xs uppercase tracking-wider text-navy-400">
              {thesis.statLabel}
            </div>
            <h3 className="mt-4 font-heading text-xl font-semibold text-navy-900 md:text-2xl">
              {thesis.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-navy-600">
              {thesis.description}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
