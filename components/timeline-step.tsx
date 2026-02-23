interface TimelineStepProps {
  stepNumber: number
  title: string
  description: string
  deliverables?: string[]
  isLast?: boolean
}

export function TimelineStep({
  stepNumber,
  title,
  description,
  deliverables,
  isLast = false,
}: TimelineStepProps) {
  return (
    <div className="relative flex gap-6 md:gap-10 pb-12 last:pb-0">
      {/* Left column: line + circle */}
      <div className="flex flex-col items-center">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-500 text-white font-mono text-sm font-semibold">
          {stepNumber}
        </div>
        {!isLast && (
          <div className="mt-2 w-px flex-1 bg-teal-500/30" />
        )}
      </div>

      {/* Right column: content */}
      <div className="flex-1 pb-2">
        <h3 className="font-heading text-xl font-semibold md:text-2xl">
          {title}
        </h3>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          {description}
        </p>
        {deliverables && deliverables.length > 0 && (
          <ul className="mt-4 space-y-2">
            {deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
