import { Metadata } from "next"
import { FlywheelHero } from "@/components/flywheel/flywheel-hero"
import { MarketThesis } from "@/components/flywheel/market-thesis"
import { FlywheelVisual } from "@/components/flywheel/flywheel-visual"
import { FlywheelStage } from "@/components/flywheel/flywheel-stage"
import { CompoundingEffect } from "@/components/flywheel/compounding-effect"
import { FinancialProjections } from "@/components/flywheel/financial-projections"
import { PilotTimeline } from "@/components/flywheel/pilot-timeline"
import { FlywheelCta } from "@/components/flywheel/flywheel-cta"
import { SectionWrapper } from "@/components/section-wrapper"
import { Search, Phone, Target, Briefcase, Star } from "lucide-react"

export const metadata: Metadata = {
  title: "The AI Growth Flywheel | Tier 4 Intelligence",
  description:
    "A compounding AI system for PE-backed home services platforms. Five interconnected stages — SEO, call handling, lead conversion, job execution, and review generation — that accelerate growth with every cycle.",
  openGraph: {
    title: "The AI Growth Flywheel | Tier 4 Intelligence",
    description:
      "Five interconnected AI stages that compound growth across home services portfolios.",
    url: "https://tier4intelligence.com/growth-flywheel",
    siteName: "Tier 4 Intelligence",
    type: "website",
  },
  alternates: {
    canonical: "https://tier4intelligence.com/growth-flywheel",
  },
}

const STAGES = [
  {
    stageNumber: 1,
    name: "SEO & Content Engine",
    description:
      "AI-generated hyper-local content optimized for every service area, every trade, every season. Automated Google Business Profile management, programmatic landing pages, and technical SEO — all running continuously without human intervention. Your organic footprint grows while your team sleeps.",
    metric: "4x",
    metricLabel: "Organic Traffic Growth in 90 Days",
    feedsInto: "More organic visibility means more inbound calls",
    icon: Search,
    id: "seo-content",
  },
  {
    stageNumber: 2,
    name: "AI Call Handling",
    description:
      "A 24/7 AI receptionist that answers every call within two rings, qualifies the lead, books the appointment, and routes emergencies to the right tech. No more missed calls during peak hours. No more voicemail black holes. Every potential customer gets a human-quality interaction instantly.",
    metric: "93%",
    metricLabel: "Call Answer Rate vs 62% Industry Average",
    feedsInto: "Higher answer rates mean more leads entering the pipeline",
    icon: Phone,
    id: "call-handling",
  },
  {
    stageNumber: 3,
    name: "Lead Conversion System",
    description:
      "AI-powered follow-up sequences that nurture every lead based on intent signals, service type, and urgency. Automated CRM updates, intelligent lead scoring, and real-time alerts to your sales team when a lead is ready to book. No lead falls through the cracks.",
    metric: "3.2x",
    metricLabel: "Lead-to-Job Conversion Rate",
    feedsInto: "More converted leads mean more completed jobs",
    icon: Target,
    id: "lead-conversion",
  },
  {
    stageNumber: 4,
    name: "Job Execution & Upsell",
    description:
      "AI-optimized dispatch routing, technician enablement tools, and real-time upsell recommendations based on job history and customer profile. Your techs arrive prepared, customers get better service, and average ticket value climbs — all driven by the data your flywheel has already collected.",
    metric: "+28%",
    metricLabel: "Average Ticket Size Increase",
    feedsInto: "Better job outcomes drive more positive reviews",
    icon: Briefcase,
    id: "job-execution",
  },
  {
    stageNumber: 5,
    name: "Review & Reputation Engine",
    description:
      "Automated review request sequences triggered at the perfect moment — when the customer is happiest. AI-powered review response management that maintains your brand voice across every platform. Sentiment analysis flags issues before they become trends.",
    metric: "4.8\u2605",
    metricLabel: "Average Portfolio Rating",
    feedsInto: "Better reviews improve SEO rankings, completing the flywheel",
    icon: Star,
    id: "reviews",
  },
]

export default function GrowthFlywheelPage() {
  return (
    <main>
      <FlywheelHero />
      <MarketThesis />
      <FlywheelVisual />
      <SectionWrapper variant="cream">
        <div className="space-y-0">
          {STAGES.map((stage) => (
            <FlywheelStage key={stage.stageNumber} {...stage} />
          ))}
        </div>
      </SectionWrapper>
      <CompoundingEffect />
      <FinancialProjections />
      <PilotTimeline />
      <FlywheelCta />
    </main>
  )
}
