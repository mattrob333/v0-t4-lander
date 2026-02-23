import { SectionWrapper } from "@/components/section-wrapper"

export function CompanyStory() {
  return (
    <SectionWrapper variant="cream">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-heading text-3xl md:text-4xl font-semibold">
          From the Flight Deck to the Data Center
        </h2>
        <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
          <p>
            In commercial aviation, AI isn&apos;t a buzzword — it&apos;s the
            reason planes land safely 99.99% of the time. Predictive maintenance
            systems catch failures before they happen. Automated flight
            management systems optimize every route in real-time. And when
            something goes wrong, decision-support AI helps pilots make the right
            call in seconds.
          </p>
          <p>
            Our founder spent a career on the flight deck watching AI transform
            the most safety-critical industry on earth. The discipline was clear:
            build systems that work reliably, measure everything, and never
            deploy anything you can&apos;t explain to a regulator.
          </p>
          <p>
            That same discipline is what home services needs. Not chatbots that
            hallucinate. Not dashboards nobody reads. Working AI systems that
            handle calls, convert leads, and generate reviews — reliably,
            measurably, and at scale. That&apos;s why Tier 4 exists.
          </p>
        </div>
      </div>
    </SectionWrapper>
  )
}
