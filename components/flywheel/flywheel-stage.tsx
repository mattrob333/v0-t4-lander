import { StatBlock } from "@/components/stat-block"
import type { LucideIcon } from "lucide-react"

interface FlywheelStageProps {
  stageNumber: number
  name: string
  description: string
  metric: string
  metricLabel: string
  feedsInto: string
  icon: LucideIcon
  id: string
}

export function FlywheelStage({
  stageNumber,
  name,
  description,
  metric,
  metricLabel,
  feedsInto,
  icon: Icon,
  id,
}: FlywheelStageProps) {
  const isEven = stageNumber % 2 === 0

  return (
    <div
      id={id}
      className="border-b border-cream-300 py-12 last:border-b-0 md:py-16"
    >
      <div
        className={`flex flex-col gap-8 md:flex-row md:items-center md:gap-12 ${
          isEven ? "md:flex-row-reverse" : ""
        }`}
      >
        {/* Content side */}
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-500 text-sm font-semibold text-white">
              {stageNumber}
            </span>
            <Icon className="h-5 w-5 text-teal-600" />
          </div>
          <h3 className="mt-4 font-heading text-2xl font-semibold text-navy-900 md:text-3xl">
            {name}
          </h3>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-navy-600">
            {description}
          </p>
          <div className="mt-4 flex items-center gap-2 text-sm text-teal-600">
            <svg
              className="h-4 w-4 flex-shrink-0"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M3 8h7m0 0L7 5m3 3L7 11"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-medium">Feeds into:</span>{" "}
            <span className="text-navy-500">{feedsInto}</span>
          </div>
        </div>

        {/* Metric side */}
        <div className="flex flex-shrink-0 items-center justify-center md:w-64">
          <div className="rounded-lg border border-cream-300 bg-white px-8 py-6 shadow-sm">
            <StatBlock value={metric} label={metricLabel} />
          </div>
        </div>
      </div>
    </div>
  )
}
