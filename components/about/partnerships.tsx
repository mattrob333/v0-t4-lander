import { SectionWrapper } from "@/components/section-wrapper"
import { Handshake, Phone, Cog } from "lucide-react"

const partners = [
  {
    name: "Tier 4 Advisors",
    subtitle: "Jake & Nate Sherrill",
    description:
      "Strategic advisory connecting PE-backed home services platforms with operational AI. Deep relationships across the home services PE landscape.",
    icon: Handshake,
  },
  {
    name: "RingCentral",
    subtitle: "Enterprise Communications",
    description:
      "Enterprise communications infrastructure powering our AI call handling system. Carrier-grade reliability meets AI intelligence.",
    icon: Phone,
  },
  {
    name: "ServiceTitan",
    subtitle: "Home Services Platform",
    description:
      "Deep integration with the leading home services management platform. Our AI systems read and write ServiceTitan data natively.",
    icon: Cog,
  },
]

export function Partnerships() {
  return (
    <SectionWrapper variant="cream">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-heading text-3xl md:text-4xl font-semibold text-center">
          Strategic Partnerships
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((partner) => {
            const Icon = partner.icon
            return (
              <div
                key={partner.name}
                className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/10">
                  <Icon className="h-6 w-6 text-teal-500" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold">
                  {partner.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-teal-600">
                  {partner.subtitle}
                </p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {partner.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
