export const twgs = [
  {
    slug: "women-in-childcare",
    title: "Women in Childcare TWG",
    shortTitle: "Women in Childcare",
    description:
      "Advancing the dignity, recognition, leadership and economic empowerment of women working across the childcare sector.",
    icon: "Users",
    focusAreas: [
      "Dignified childcare work and professional pathways",
      "Women-led childcare enterprises and economic empowerment",
      "Gender-responsive childcare models and leadership",
      "Peer learning and advocacy that centres care workers",
    ],
    whoShouldJoin: [
      "Women-led childcare enterprises and care workers",
      "Gender and care-economy practitioners",
      "CSOs and programmes advancing women’s economic empowerment",
      "Researchers and policymakers focused on the care workforce",
    ],
    body: [
      "Women form the backbone of childcare provision across Africa—yet their labour is too often informal, undervalued, and under-supported. The Women in Childcare Technical Working Group exists to change that.",
      "The TWG advances dignified work, leadership opportunities, and gender-responsive systems so that women who deliver care can thrive—and children receive consistent, quality nurturing care.",
      "Members collaborate on practical interventions: strengthening enterprises, elevating workforce standards, sharing tools, and aligning advocacy that keeps both children and care workers in view.",
    ],
  },
  {
    slug: "special-needs-inclusion",
    title: "Special Needs & Inclusion TWG",
    shortTitle: "Special Needs and Inclusion",
    description:
      "Promoting inclusive childcare systems that recognise and respond to the diverse needs of all children, including children with disabilities.",
    icon: "Accessibility",
    focusAreas: [
      "Inclusive childcare practice and accessible environments",
      "Support for children with disabilities and special needs",
      "Caregiver and practitioner capacity for inclusion",
      "Policy and programme design that leaves no one behind",
    ],
    whoShouldJoin: [
      "Inclusion and disability-rights practitioners",
      "Childcare providers serving diverse learning needs",
      "Parents’ and caregivers’ advocates",
      "Government and CSO actors designing inclusive ECD systems",
    ],
    body: [
      "Quality childcare must leave no child behind. The Special Needs & Inclusion TWG champions systems that recognise and respond to children with disabilities and other special needs.",
      "The group brings together expertise and lived experience to strengthen inclusive practice, improve referral and support pathways, and influence standards so inclusion is designed in—not added on.",
      "Through coordinated learning and advocacy, members help ensure childcare environments are welcoming, capable, and accountable to every child.",
    ],
  },
  {
    slug: "legal-policy-regulatory",
    title: "Childcare Legal, Policy & Regulatory Reforms TWG",
    shortTitle: "Legal, Policy and Regulatory Reform",
    description:
      "Advancing enabling legal, policy and regulatory frameworks that support quality, affordable and accessible childcare.",
    icon: "Scale",
    focusAreas: [
      "Legal and regulatory frameworks for quality childcare",
      "Policy dialogue with national and county governments",
      "Implementation pathways that balance quality and affordability",
      "Evidence-informed advocacy for enabling environments",
    ],
    whoShouldJoin: [
      "Policy and legal practitioners in ECD and social sectors",
      "Government counterparts at national and subnational levels",
      "CSOs engaged in childcare advocacy and reform",
      "Researchers generating evidence for policy change",
    ],
    body: [
      "Policy and regulation shape what is possible for children, workers, and providers. The Legal, Policy & Regulatory Reforms TWG works with governments and sector actors to strengthen frameworks that enable quality, affordable childcare.",
      "Members focus on reforms that are implementable: clear standards, supportive oversight, and pathways that recognise diverse provision models while protecting children’s best interests.",
      "The TWG is a space for honest policy dialogue, shared evidence, and coordinated advocacy that reinforces government leadership in the childcare ecosystem.",
    ],
  },
  {
    slug: "maternal-child-health",
    title: "Maternal & Child Health Promotion TWG",
    shortTitle: "Maternal and Child Health",
    description:
      "Strengthening connections between childcare, maternal and child health, nutrition and early childhood development.",
    icon: "HeartPulse",
    focusAreas: [
      "Integration of childcare with maternal and child health",
      "Nutrition and nurturing care linkages",
      "Early childhood development practice across sectors",
      "Cross-sector referral and coordination models",
    ],
    whoShouldJoin: [
      "Maternal and child health practitioners",
      "Nutrition and ECD programme teams",
      "Childcare providers seeking stronger health linkages",
      "Government and partners coordinating multi-sector ECD",
    ],
    body: [
      "Children thrive when care, health, and nutrition work together. The Maternal & Child Health Promotion TWG advances integrated approaches that connect childcare with maternal health, nutrition, and early childhood development.",
      "Members share models for cross-sector coordination, strengthen practitioner capacity, and advocate for systems where families do not have to navigate fragmented services alone.",
      "By linking health and childcare actors, the TWG helps turn nurturing care from a principle into everyday practice across the ecosystem.",
    ],
  },
];

export function getTwgBySlug(slug) {
  return twgs.find((twg) => twg.slug === slug);
}

export function getAllTwgSlugs() {
  return twgs.map((twg) => twg.slug);
}
