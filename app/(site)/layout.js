import Navbar from "@/components/layouts/Header";
import Footer from "@/components/layouts/Footer";
import { getSiteUrl, siteConfig } from "@/lib/content/site";

export default function SiteLayout({ children }) {
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteUrl,
    logo: `${siteUrl}${siteConfig.logoPath}`,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
      addressLocality: "Nairobi",
      postalCode: "00200",
      addressCountry: "KE",
    },
    parentOrganization: {
      "@type": "Organization",
      name: siteConfig.hostedBy,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
