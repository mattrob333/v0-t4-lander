import { SectionWrapper } from "@/components/section-wrapper"

const phases = [
  {
    number: 1,
    title: "Days 1-30: Foundation",
    items: [
      "SEO audit & content strategy",
      "Call system setup & integration",
      "CRM configuration & data mapping",
    ],
  },
  {
    number: 2,
    title: "Days 31-60: Activation",
    items: [
      "AI content generation begins",
      "Call handling goes live",
      "Lead scoring & follow-up active",
    ],
  },
  {
    number: 3,
    title: "Days 61-90: Optimization",
    items: [
      "Full flywheel running",
      "Performance dashboards live",
      "ROI documentation complete",
    ],
  },
  {
    number: 4,
    title: "Ongoing: Managed Operations",
    items: [
      "Continuous optimization",
      "Monthly executive reporting",
      "Portfolio expansion playbook",
    ],
  },
]

export function PilotTimeline() {
  return (
    <SectionWrapper variant="cream">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-heading text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl md:text-5xl">
          The 90-Day Prove-It Pilot
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-navy-600">
          We don&apos;t ask for a year-long contract. We ask for 90 days to
          prove the flywheel works.
        </p>
      </div>

      {/* Timeline connector line - desktop */}
      <div className="relative mx-auto mt-14 max-w-6xl">
        <div className="absolute left-0 right-0 top-6 hidden h-0.5 bg-gradient-to-r from-teal-500 via-teal-400 to-teal-500 md:block" />

        <div className="grid gap-8 md:grid-cols-4 md:gap-6">
          {phases.map((phase) => (
            <div key={phase.number} className="relative">
              {/* Phase number badge */}
              <div className="flex items-start gap-3 md:flex-col md:items-center">
                <div className="relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-2 border-teal-500 bg-white text-sm font-semibold text-teal-600 shadow-sm">
                  {phase.number}
                </div>
                <div className="md:mt-4 md:text-center">
                  <h3 className="font-heading text-lg font-semibold text-navy-900">
                    {phase.title}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {phase.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-navy-600 md:justify-center"
                      >
                        <svg
                          className="mt-1 h-3 w-3 flex-shrink-0 text-teal-500"
                          viewBox="0 0 12 12"
                          fill="none"
                        >
                          <path
                            d="M2 6l3 3 5-5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Mobile connecting line */}
              {phase.number < phases.length && (
                <div className="ml-6 h-6 w-0.5 bg-teal-300 md:hidden" />
              )}
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
