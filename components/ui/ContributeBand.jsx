import SectionCta from "@/components/ui/SectionCta";

export default function ContributeBand({ variant = "brand" }) {
  return (
    <SectionCta
      variant={variant}
      heading="Contribute to the childcare systems agenda."
      text="Are you working in any of these areas? We welcome opportunities to connect with organisations, practitioners, researchers, policymakers and other stakeholders interested in advancing quality, affordable and accessible childcare."
      href="/contact?intent=join"
      label="Get involved →"
      showMailto
    />
  );
}
