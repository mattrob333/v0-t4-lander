import { SectionWrapper } from "@/components/section-wrapper"

const chainSteps = [
  "Better SEO",
  "More Calls",
  "More Leads",
  "More Jobs",
  "More Reviews",
  "Better SEO",
]

export function CompoundingEffect() {
  return (
    <SectionWrapper variant="navy">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
          The Compounding Effect
        </h2>

        {/* Desktop: horizontal flow */}
        <div className="mt-12 hidden items-center justify-center md:flex">
          {chainSteps.map((step, i) => (
            <div key={`${step}-${i}`} className="flex items-center">
              <div
                className={`rounded-lg px-5 py-3 text-sm font-semibold ${
                  i === 0 || i === chainSteps.length - 1
                    ? "border-2 border-teal-500 bg-teal-500/10 text-teal-300"
                    : "border border-cream-200/20 bg-navy-800 text-cream-200"
                }`}
              >
                {step}
              </div>
              {i < chainSteps.length - 1 && (
                <svg
                  width="32"
                  height="16"
                  viewBox="0 0 32 16"
                  className="mx-1 flex-shrink-0"
                >
                  <line
                    x1="0"
                    y1="8"
                    x2="24"
                    y2="8"
                    stroke="#0d9488"
                    strokeWidth="2"
                  />
                  <polygon points="22 3, 30 8, 22 13" fill="#0d9488" />
                </svg>
              )}
            </div>
          ))}
        </div>

        {/* Mobile: vertical flow */}
        <div className="mt-10 flex flex-col items-center md:hidden">
          {chainSteps.map((step, i) => (
            <div key={`${step}-${i}`} className="flex flex-col items-center">
              <div
                className={`rounded-lg px-5 py-3 text-sm font-semibold ${
                  i === 0 || i === chainSteps.length - 1
                    ? "border-2 border-teal-500 bg-teal-500/10 text-teal-300"
                    : "border border-cream-200/20 bg-navy-800 text-cream-200"
                }`}
              >
                {step}
              </div>
              {i < chainSteps.length - 1 && (
                <svg
                  width="16"
                  height="28"
                  viewBox="0 0 16 28"
                  className="my-1"
                >
                  <line
                    x1="8"
                    y1="0"
                    x2="8"
                    y2="20"
                    stroke="#0d9488"
                    strokeWidth="2"
                  />
                  <polygon points="3 18, 8 26, 13 18" fill="#0d9488" />
                </svg>
              )}
            </div>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-lg leading-relaxed text-cream-300">
          Each stage of the flywheel feeds the next. The more data flows through
          the system, the smarter it gets and the faster it grows. This is why
          PE-backed platforms with AI outperform those without — the advantage
          compounds every quarter.
        </p>
      </div>
    </SectionWrapper>
  )
}
