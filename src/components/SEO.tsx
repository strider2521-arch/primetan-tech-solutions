import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
  type?: "website" | "article";
  image?: string;
}

const SITE_NAME = "PRIMETAN Tech Solutions";
const BASE_URL = "https://primetan.tech";
const DEFAULT_DESC =
  "Premium managed IT services, web development, and digital marketing for UK businesses. 99.9% uptime SLA, 15-minute critical response. Serving London, Birmingham, Manchester.";
const DEFAULT_IMAGE = `${BASE_URL}/og-image.png`;

export default function SEO({
  title,
  description = DEFAULT_DESC,
  path = "/",
  type = "website",
  image = DEFAULT_IMAGE,
}: SEOProps) {
  const fullTitle = title
    ? `${title} | ${SITE_NAME}`
    : `${SITE_NAME} — Managed IT & Web Development for UK Businesses`;
  const url = `${BASE_URL}${path}`;

  return (
    <Helmet>
      {/* Primary Meta */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="en_GB" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Additional Meta */}
      <meta name="robots" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="theme-color" content="#0a0a0f" />
      <meta name="format-detection" content="telephone=no" />

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: SITE_NAME,
          description: DEFAULT_DESC,
          url: BASE_URL,
          telephone: "+442071234567",
          email: "hello@primetan.tech",
          areaServed: ["London", "Birmingham", "Manchester", "United Kingdom"],
          foundingDate: "2024",
          priceRange: "£££",
          image: DEFAULT_IMAGE,
          sameAs: [
            "https://twitter.com/primetan_tech",
            "https://linkedin.com/company/primetan-tech",
          ],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "IT & Web Services",
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Managed IT Services",
                  description:
                    "Enterprise-grade IT infrastructure management, 24/7 monitoring, and on-site support. 99.9% uptime SLA.",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Web Development & Design",
                  description:
                    "High-performance websites, e-commerce platforms, and web applications built with modern frameworks.",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Venture Launchpad Protocol",
                  description:
                    "Zero to fully operational in 7 days. Domain, email, website, security, and IT infrastructure for new ventures.",
                },
              },
            ],
          },
        })}
      </script>
    </Helmet>
  );
}
