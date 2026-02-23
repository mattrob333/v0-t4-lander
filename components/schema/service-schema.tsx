import Script from 'next/script'

export function ServiceSchema() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://tier4intelligence.com/#service",
    "serviceType": "AI Growth Flywheel",
    "name": "AI Growth Flywheel for Home Services",
    "description": "End-to-end AI system that compounds growth across PE-backed home services platforms — from SEO and call handling to lead conversion, job execution, and review generation.",
    "provider": {
      "@id": "https://tier4intelligence.com/#organization"
    },
    "areaServed": [
      {
        "@type": "Country",
        "name": "United States"
      }
    ],
    "availableChannel": [
      {
        "@type": "ServiceChannel",
        "serviceUrl": "https://tier4intelligence.com"
      }
    ],
    "category": [
      "AI Growth Flywheel",
      "Home Services AI",
      "AI Automation",
      "Revenue Operations",
      "Private Equity Portfolio Optimization"
    ],
    "audience": {
      "@type": "Audience",
      "audienceType": "Private Equity Firms and PE-backed Home Services Platforms",
      "geographicArea": {
        "@type": "Country",
        "name": "United States"
      }
    },
    "serviceOutput": {
      "@type": "Thing",
      "name": "Compounding AI Growth System",
      "description": "Fully managed AI system delivering measurable growth across SEO, call handling, lead conversion, job execution, and review generation."
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "AI Growth Flywheel Stages",
      "description": "Five interconnected AI systems that compound growth across home services operations",
      "itemListElement": [
        {
          "@type": "Offer",
          "@id": "https://tier4intelligence.com/growth-flywheel#seo-content",
          "name": "SEO & Content Engine",
          "description": "AI-generated local content and Google Business optimization driving 4x organic traffic growth across all portfolio locations.",
          "itemOffered": {
            "@type": "Service",
            "name": "SEO & Content Engine",
            "serviceType": "AI Content Generation",
            "description": "Automated local SEO content creation, Google Business Profile optimization, and organic traffic growth engine for home services.",
            "provider": {
              "@id": "https://tier4intelligence.com/#organization"
            }
          },
          "category": "AI SEO"
        },
        {
          "@type": "Offer",
          "@id": "https://tier4intelligence.com/growth-flywheel#call-handling",
          "name": "AI Call Handling",
          "description": "24/7 AI receptionist with intelligent routing achieving 93% answer rate, eliminating missed calls and after-hours revenue leakage.",
          "itemOffered": {
            "@type": "Service",
            "name": "AI Call Handling",
            "serviceType": "AI Voice Agent",
            "description": "24/7 AI-powered call answering, intelligent routing, appointment scheduling, and ServiceTitan integration for home services companies.",
            "provider": {
              "@id": "https://tier4intelligence.com/#organization"
            }
          },
          "category": "AI Call Handling"
        },
        {
          "@type": "Offer",
          "@id": "https://tier4intelligence.com/growth-flywheel#lead-conversion",
          "name": "Lead Conversion System",
          "description": "AI-powered follow-up sequences and lead scoring delivering 3.2x lead-to-job conversion improvement.",
          "itemOffered": {
            "@type": "Service",
            "name": "Lead Conversion System",
            "serviceType": "AI Lead Management",
            "description": "Automated lead nurturing, AI-powered follow-up sequences, predictive lead scoring, and conversion optimization for home services.",
            "provider": {
              "@id": "https://tier4intelligence.com/#organization"
            }
          },
          "category": "AI Lead Conversion"
        },
        {
          "@type": "Offer",
          "@id": "https://tier4intelligence.com/growth-flywheel#job-execution",
          "name": "Job Execution & Upsell",
          "description": "Dispatch optimization and AI upsell recommendations increasing average ticket size by 28%.",
          "itemOffered": {
            "@type": "Service",
            "name": "Job Execution & Upsell",
            "serviceType": "AI Operations Optimization",
            "description": "AI-powered dispatch optimization, technician routing, real-time upsell recommendations, and ticket size maximization.",
            "provider": {
              "@id": "https://tier4intelligence.com/#organization"
            }
          },
          "category": "AI Operations"
        },
        {
          "@type": "Offer",
          "@id": "https://tier4intelligence.com/growth-flywheel#reviews",
          "name": "Review & Reputation Engine",
          "description": "Automated review generation and sentiment analysis achieving 4.8-star portfolio average across all locations.",
          "itemOffered": {
            "@type": "Service",
            "name": "Review & Reputation Engine",
            "serviceType": "AI Reputation Management",
            "description": "Automated post-job review solicitation, sentiment analysis, response generation, and reputation monitoring for home services portfolios.",
            "provider": {
              "@id": "https://tier4intelligence.com/#organization"
            }
          },
          "category": "AI Reputation Management"
        }
      ]
    },
    "termsOfService": "https://tier4intelligence.com/terms-of-service"
  }

  return (
    <Script
      id="service-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(serviceSchema, null, 0)
      }}
    />
  )
}
