import { Metadata } from "next"
import { SectionWrapper } from "@/components/section-wrapper"
import { ContactForm } from "@/components/contact-form"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, MapPin, Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact | Tier 4 Intelligence",
  description:
    "Let's talk about deploying the AI Growth Flywheel across your home services portfolio. Reach out and we'll respond within 24 hours.",
  openGraph: {
    title: "Contact Tier 4 Intelligence",
    description:
      "Let's talk about AI for your home services portfolio.",
    url: "https://tier4intelligence.com/contact",
  },
  alternates: {
    canonical: "https://tier4intelligence.com/contact",
  },
}

const contactDetails = [
  {
    icon: Mail,
    title: "Email",
    content: "info@tier4intelligence.com",
    description: "We'll respond within 24 hours",
  },
  {
    icon: MapPin,
    title: "Location",
    content: "Alpharetta, GA",
    description: "By appointment",
  },
  {
    icon: Clock,
    title: "Response Time",
    content: "Within 24 hours",
    description: "Usually much faster",
  },
]

export default function ContactPage() {
  return (
    <main>
      {/* Hero */}
      <SectionWrapper variant="navy">
        <div className="text-center">
          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Let&apos;s Talk
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-cream-200/80">
            Whether you&apos;re exploring AI for a single portfolio company or
            planning a platform-wide rollout, we&apos;d like to hear about your
            goals.
          </p>
        </div>
      </SectionWrapper>

      {/* Contact Form + Info */}
      <SectionWrapper variant="cream">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-heading text-2xl font-semibold text-navy-900 mb-8">
              Send us a message
            </h2>
            <ContactForm />
          </div>
          <div className="space-y-6">
            <h3 className="font-heading text-2xl font-semibold text-navy-900">
              Get in Touch
            </h3>
            {contactDetails.map((detail) => {
              const Icon = detail.icon
              return (
                <Card
                  key={detail.title}
                  className="border-cream-200/60 bg-white"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl bg-teal-500/10 p-3">
                        <Icon className="h-5 w-5 text-teal-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-navy-900">
                          {detail.title}
                        </h4>
                        <p className="mt-1 text-sm text-navy-900/80 whitespace-pre-line">
                          {detail.content}
                        </p>
                        <p className="mt-1 text-xs text-navy-900/50">
                          {detail.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </SectionWrapper>
    </main>
  )
}
