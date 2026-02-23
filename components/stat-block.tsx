import { cn } from "@/lib/utils"

interface StatBlockProps {
  value: string
  label: string
  className?: string
}

export function StatBlock({ value, label, className }: StatBlockProps) {
  return (
    <div className={cn("text-center", className)}>
      <div className="font-heading text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
        {value}
      </div>
      <div className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </div>
    </div>
  )
}
