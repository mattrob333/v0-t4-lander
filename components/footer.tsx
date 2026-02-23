import Link from "next/link"
import { Mail, MapPin, ArrowRight } from "lucide-react"

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Growth Flywheel", href: "/growth-flywheel" },
  { name: "How It Works", href: "/how-it-works" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
]

const FLYWHEEL_STAGES = [
  { name: "SEO & Content Engine", href: "/growth-flywheel#seo-content" },
  { name: "AI Call Handling", href: "/growth-flywheel#call-handling" },
  { name: "Lead Conversion", href: "/growth-flywheel#lead-conversion" },
  { name: "Job Execution & Upsell", href: "/growth-flywheel#job-execution" },
  { name: "Review & Reputation", href: "/growth-flywheel#reviews" },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-navy-900 text-cream-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-16">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            {/* Logo & Company Info */}
            <div className="lg:col-span-1">
              <Link href="/" className="inline-block mb-6">
                <span className="font-mono text-[11px] font-normal uppercase tracking-[0.18em] text-teal-400">
                  Tier 4 Intelligence
                </span>
              </Link>
              <p className="text-cream-300/70 text-sm leading-relaxed mb-6">
                We build and operate AI systems that compound growth across PE-backed home services platforms.
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="mailto:info@tier4intelligence.com"
                  className="flex items-center gap-3 text-cream-300/70 hover:text-cream-100 transition-colors text-sm"
                >
                  <Mail className="h-4 w-4 text-teal-400" />
                  info@tier4intelligence.com
                </a>
                <div className="flex items-center gap-3 text-cream-300/70 text-sm">
                  <MapPin className="h-4 w-4 text-teal-400" />
                  Alpharetta, GA
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-cream-100 mb-6">Pages</h3>
              <nav className="flex flex-col gap-3">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-cream-300/70 hover:text-cream-100 transition-colors text-sm flex items-center gap-2 group"
                  >
                    {link.name}
                    <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </nav>
            </div>

            {/* Flywheel Stages */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-cream-100 mb-6">The Flywheel</h3>
              <nav className="flex flex-col gap-3">
                {FLYWHEEL_STAGES.map((stage) => (
                  <Link
                    key={stage.href}
                    href={stage.href}
                    className="text-cream-300/70 hover:text-cream-100 transition-colors text-sm flex items-center gap-2 group"
                  >
                    {stage.name}
                    <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </nav>
            </div>

            {/* Industries (keep some SEO links to existing pages) */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-cream-100 mb-6">Industries</h3>
              <nav className="flex flex-col gap-3">
                <Link href="/ai-solutions/healthcare" className="text-cream-300/70 hover:text-cream-100 transition-colors text-sm">Healthcare</Link>
                <Link href="/ai-solutions/finance" className="text-cream-300/70 hover:text-cream-100 transition-colors text-sm">Financial Services</Link>
                <Link href="/ai-solutions/manufacturing" className="text-cream-300/70 hover:text-cream-100 transition-colors text-sm">Manufacturing</Link>
                <Link href="/ai-solutions/retail" className="text-cream-300/70 hover:text-cream-100 transition-colors text-sm">Retail</Link>
                <Link href="/ai-solutions" className="text-cream-300/70 hover:text-cream-100 transition-colors text-sm font-medium">View All</Link>
              </nav>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cream-200/10 py-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-cream-300/50 text-sm">
              &copy; {currentYear} Tier 4 Intelligence. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-cream-300/50">
              <Link href="/privacy" className="hover:text-cream-100 transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-cream-100 transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
