import Script from 'next/script'

export function OrganizationSchema() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://tier4intelligence.com/#organization",
    "name": "Tier 4 Intelligence",
    "alternateName": "T4I",
    "url": "https://tier4intelligence.com",
    "logo": {
      "@type": "ImageObject",
      "url": "https://tier4intelligence.com/images/optimized/tier4-logo-horizontal-640w.webp",
      "width": 640,
      "height": 64,
      "caption": "Tier 4 Intelligence Logo"
    },
    "image": {
      "@type": "ImageObject",
      "url": "https://tier4intelligence.com/images/optimized/tier4-hero-1024w.webp",
      "width": 1024,
      "height": 576,
      "caption": "Tier 4 Intelligence - AI Growth Flywheel for Home Services"
    },
    "description": "Tier 4 Intelligence builds and operates AI systems that compound growth across PE-backed home services platforms — from SEO and call handling to lead conversion and review generation.",
    "slogan": "The AI Growth Flywheel for Home Services",
    "foundingDate": "2023",
    "email": "info@tier4intelligence.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "925 North Point Parkway",
      "addressLocality": "Alpharetta",
      "addressRegion": "GA",
      "postalCode": "30005",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 34.0754,
      "longitude": -84.2941
    },
    "areaServed": [
      {
        "@type": "Country",
        "name": "United States"
      }
    ],
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "contactType": "customer service",
        "email": "info@tier4intelligence.com",
        "availableLanguage": ["English"]
      }
    ],
    "sameAs": [
      "https://www.linkedin.com/company/tier4intelligence",
      "https://twitter.com/tier4intel"
    ],
    "knowsAbout": [
      "AI Growth Flywheel",
      "Home Services AI",
      "PE Portfolio Optimization",
      "AI Call Handling",
      "Lead Conversion AI",
      "Review Generation AI",
      "ServiceTitan Integration"
    ],
    "founder": {
      "@type": "Person",
      "name": "Mike Robertson",
      "jobTitle": "Founder & CEO",
      "description": "Former airline captain turned AI specialist, bringing systematic operational excellence to home services AI automation."
    },
    "legalName": "Tier 4 Intelligence LLC",
    "naics": "541611"
  }

  return (
    <Script
      id="organization-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organizationSchema, null, 0)
      }}
    />
  )
}
