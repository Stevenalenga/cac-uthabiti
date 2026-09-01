export const posts = [
  {
    slug: "coordination-missing-link",
    title: "Why Coordination Is the Missing Link in Africa’s Childcare Ecosystem",
    excerpt:
      "Fragmentation across actors continues to limit collective impact. This article explores why coordination is central to delivering quality, affordable childcare.",
    date: "2025-01-12",
    dateDisplay: "12 Jan 2025",
    image: "/images/blog/coordination.jpg",
    body: [
      "Across Africa, childcare systems are rich in commitment and creativity—yet often thin on coordination. Civil society organisations, government agencies, researchers, and enterprises work hard in parallel, but without shared priorities, open information flows, and joint accountability, progress remains fragmented.",
      "The Collaborative Action for Childcare (CAC) was shaped by a practical insight from Kenya: the childcare ecosystem was hampered less by a sheer lack of resources and more by insufficient coordination. When actors compete for the same scarce attention, funding, and policy windows, collective impact suffers—even when individual programmes succeed.",
      "Coordination is not bureaucracy for its own sake. It is the discipline of aligning agendas, pooling learning, and clarifying roles so that governments can lead, local actors can thrive, and children remain at the centre of every intervention. It means agreeing on shared language, respecting organisational niches, and building trust so evidence and practice travel faster than siloed pilots.",
      "For CAC, coordination shows up in Technical Working Groups, joint convenings, and a culture of responsible sharing. Partners bring different strengths—policy reform, enterprise models, inclusion expertise, maternal and child health—and the Collaborative creates space for those strengths to reinforce one another.",
      "The path forward is clear: treat coordination as infrastructure. Invest in the relationships, platforms, and principles that turn isolated effort into ecosystem-wide action. That is how quality, affordable childcare scales with integrity—and how every child gets a better start in life.",
    ],
  },
  {
    slug: "dignified-childcare-work",
    title: "Elevating Childcare Work: From Informality to Dignified Employment",
    excerpt:
      "Childcare workers are the backbone of early childhood development. What does dignified childcare work look like in practice?",
    date: "2024-12-28",
    dateDisplay: "28 Dec 2024",
    image: "/images/blog/childcare-worker.jpg",
    body: [
      "Childcare work is essential infrastructure for families, economies, and early childhood development. Yet across many contexts, the people who provide care—especially women—operate in informal settings with limited recognition, weak protections, and uneven pathways to professional growth.",
      "Dignified childcare work means fair treatment, safe working conditions, skills development, and voice in decisions that shape the sector. It also means recognising childcare enterprises—including women-led micro-enterprises—as legitimate actors who need financing, regulation that enables quality, and access to networks of peer learning.",
      "CAC’s Women in Childcare Technical Working Group advances this agenda by connecting practitioners, policymakers, and partners around leadership, economic empowerment, and gender-responsive models. The goal is not to romanticise care work, but to professionalise and protect it while keeping the best interests of the child at the centre.",
      "In practice, dignity shows up when training is accessible, when standards are clear and supportive rather than punitive, and when contributions of care workers are acknowledged in policy and public narrative. It shows up when local ownership is strengthened and when partners share tools instead of reinventing them in isolation.",
      "Elevating childcare work is inseparable from quality childcare for children. When workers thrive, children receive more consistent nurturing care—and societies unlock the full promise of early childhood systems.",
    ],
  },
  {
    slug: "government-leadership-childcare",
    title: "Policy Matters: Government Leadership in Childcare Systems",
    excerpt:
      "Governments play a critical role in shaping sustainable childcare ecosystems. We explore policy lessons from Kenya and beyond.",
    date: "2024-12-10",
    dateDisplay: "10 Dec 2024",
    image: "/images/blog/policy.jpg",
    body: [
      "Sustainable childcare systems need government leadership. Civil society and enterprises can innovate and deliver, but scale, equity, and lasting quality depend on public policy, regulation, financing, and coordination across levels of government.",
      "CAC’s shared vision is explicit: a future where governments lead the quest for quality, affordable childcare for all. That leadership is not about crowding out partners—it is about setting direction, enabling local actors, and holding the system accountable to children’s best interests.",
      "Lessons from Kenya and peer contexts point to the value of clear regulatory pathways, policy dialogues that include practitioners, and reforms that balance quality standards with affordability and inclusion. When regulation is developed with those who deliver care, it is more likely to be implementable and trusted.",
      "The Childcare Legal, Policy and Regulatory Reforms Technical Working Group creates a structured space for these conversations—linking policymakers, researchers, and sector actors around shared priorities and evidence.",
      "Policy matters because it shapes what is possible for children, workers, and families. Coordinated advocacy, open learning, and government-led frameworks are how Pan-African childcare ambitions become durable public goods.",
    ],
  },
];

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug);
}

export function getAllPostSlugs() {
  return posts.map((post) => post.slug);
}
