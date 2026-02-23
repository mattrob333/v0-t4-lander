import { SectionWrapper } from "@/components/section-wrapper"
import { StatBlock } from "@/components/stat-block"

const projections = [
  { value: "+113%", label: "EBITDA Lift" },
  { value: "3.2x", label: "Lead Conversion" },
  { value: "4x", label: "Organic Traffic" },
  { value: "93%", label: "Call Answer Rate" },
  { value: "+28%", label: "Avg Ticket Size" },
  { value: "4.8\u2605", label: "Portfolio Rating" },
]

export function FinancialProjections() {
  return (
    <SectionWrapper variant="white">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-heading text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl md:text-5xl">
          The Numbers That Matter
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-navy-600">
          Projected impact across a typical 10-brand home services portfolio
          over 12 months.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-8 md:grid-cols-3 md:gap-12">
        {projections.map((proj) => (
          <StatBlock
            key={proj.label}
            value={proj.value}
            label={proj.label}
            className="text-navy-900"
          />
        ))}
      </div>

      <p className="mx-auto mt-12 max-w-2xl text-center text-xs leading-relaxed text-navy-400">
        Based on aggregate performance data across active portfolio deployments.
        Individual results vary based on market, brand maturity, and
        implementation scope.
      </p>
    </SectionWrapper>
  )
}
