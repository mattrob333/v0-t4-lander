import { Metadata } from "next"
import { SectionWrapper } from "@/components/section-wrapper"
import { TimelineStep } from "@/components/timeline-step"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "How It Works | Tier 4 Intelligence",
  description:
    "From consultation to continuous optimization — here's exactly how we deploy the AI Growth Flywheel across your home services portfolio.",
  openGraph: {
    title: "How It Works | Tier 4 Intelligence",
    description:
      "Our proven 5-step process for deploying AI across home services portfolios.",
    url: "https://tier4intelligence.com/how-it-works",
  },
  alternates: { canonical: "https://tier4intelligence.com/how-it-works" },
}

const steps = [
  {
    title: "Consultation",
    description:
      "We start with a focused conversation about your portfolio's operational challenges and growth objectives. No sales pitch — just a candid assessment of where AI can (and can't) move the needle. If we don't think we can help, we'll tell you.",
    deliverables: [
      "Portfolio operations assessment",
      "AI opportunity mapping",
      "Honest feasibility analysis",
    ],
  },
  {
    title: "Discovery & Audit",
    description:
      "Our team embeds with your operations for 2 weeks. We audit call handling, lead flow, technician utilization, and review generation across your portfolio companies. You get a detailed findings report with prioritized opportunities ranked by impact and implementation complexity.",
    deliverables: [
      "Call flow analysis & recording review",
      "Lead pipeline audit across brands",
      "Review & reputation baseline",
      "Prioritized AI opportunity roadmap",
    ],
  },
  {
    title: "Phased Deployment",
    description:
      "We deploy the AI Growth Flywheel in stages, starting with the highest-impact, lowest-risk components. Each phase has clear KPIs and a go/no-go checkpoint before expanding. You see results before you commit to more.",
    deliverables: [
      "Stage-by-stage deployment plan",
      "KPI dashboards for each phase",
      "Go/no-go checkpoints with documented results",
      "Team training & change management",
    ],
  },
  {
    title: "Ongoing Operations",
    description:
      "This isn't a handoff. We manage the AI systems as a retained partner — monitoring performance, tuning models, and expanding capabilities as your portfolio grows. Your operators focus on running their businesses while we focus on making the AI better every month.",
    deliverables: [
      "24/7 system monitoring & support",
      "Monthly performance optimization",
      "Quarterly business reviews",
      "Portfolio expansion playbook",
    ],
  },
  {
    title: "What You Don't Have to Do",
    description:
      "You don't hire an AI team. You don't manage vendors. You don't learn prompt engineering. You don't debug integrations at midnight. We handle the technology so your operators can focus on what they do best — running great home services companies.",
    deliverables: [
      "No AI hiring or team building",
      "No vendor management",
      "No technical maintenance",
      "No integration headaches",
    ],
  },
]

export default function HowItWorksPage() {
  return (
    <main>
      {/* Hero */}
      <SectionWrapper variant="navy">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-cream-100">
            How We Work
          </h1>
          <p className="mt-6 text-lg text-cream-300/80">
            No mystery. No magic. Just a proven process for deploying AI that
            drives measurable growth across your home services portfolio.
          </p>
        </div>
      </SectionWrapper>

      {/* Timeline */}
      <SectionWrapper variant="cream">
        <div className="max-w-3xl mx-auto">
          {steps.map((step, index) => (
            <TimelineStep
              key={step.title}
              stepNumber={index + 1}
              title={step.title}
              description={step.description}
              deliverables={step.deliverables}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper variant="navy">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-cream-100">
            Ready to Start the Conversation?
          </h2>
          <p className="mt-4 text-cream-300/80">
            The first step is a candid conversation about your portfolio. No
            commitment, no pressure — just an honest assessment.
          </p>
          <div className="mt-8">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-teal-500 px-8 text-white hover:bg-teal-600"
            >
              <Link href="/contact">
                Book a Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </main>
  )
}
