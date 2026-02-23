import { cn } from "@/lib/utils"

interface SectionWrapperProps {
  children: React.ReactNode
  variant?: "cream" | "navy" | "white"
  className?: string
  id?: string
}

export function SectionWrapper({ children, variant = "cream", className, id }: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-16 md:py-24",
        variant === "cream" && "bg-background text-foreground",
        variant === "navy" && "bg-navy-900 text-cream-200 overflow-hidden",
        variant === "white" && "bg-white text-navy-900 dark:bg-navy-800 dark:text-cream-200",
        className
      )}
    >
      {variant === "navy" && (
        <>
          <div className="hero-grid-overlay" aria-hidden="true" />
          <div className="hero-radial-glow" aria-hidden="true" />
        </>
      )}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  )
}
