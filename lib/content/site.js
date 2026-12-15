export const siteConfig = {
  name: "Collaborative Action for Childcare",
  shortName: "CAC",
  tagline: "Accelerating quality, affordable childcare for all in Africa",
  description:
    "The Collaborative Action for Childcare brings governments, practitioners, researchers, funders, businesses and communities together to build quality, affordable and accessible childcare systems across Africa and beyond.",
  mission:
    "Cultivate joint, ecosystem-wide action so children are safe, childcare workers thrive, and governments lead the quest for quality, affordable childcare.",
  email: "cac@uthabitiafrica.org",
  phone: "+254714262626",
  phoneDisplay: "(+254) 714 262 626",
  address: {
    line1: "Mwaka Estate, House 3431, Suna Close",
    line2: "Dagoretti Corner",
    line3: "P.O. Box 3493 City Square 00200",
    city: "Nairobi, Kenya",
  },
  hostedBy: "Uthabiti Africa",
  logoPath: "/logos/cac-logos.png",
};

export function getSiteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "http://localhost:3007"
  );
}
