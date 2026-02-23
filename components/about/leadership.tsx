import { SectionWrapper } from "@/components/section-wrapper"

export function Leadership() {
  return (
    <SectionWrapper variant="white">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-heading text-3xl md:text-4xl font-semibold">
          Our Team
        </h2>
        <div className="mt-10 flex flex-col sm:flex-row gap-8 items-start">
          {/* Gradient placeholder with initials */}
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-navy-900">
            <span className="font-heading text-2xl font-semibold text-white">
              T4I
            </span>
          </div>
          <div>
            <h3 className="font-heading text-xl font-semibold">
              The T4I Team
            </h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Our team combines deep AI engineering expertise with hands-on
              operational experience in home services, private equity, and
              enterprise technology. We&apos;ve built AI systems for Fortune 500
              companies and deployed them in 50+ home services locations.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We&apos;re not a large consultancy. We&apos;re a tight, senior
              team that builds and operates AI systems. Everyone on our team can
              write code, talk to a plumber, and present to a PE partner.
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
