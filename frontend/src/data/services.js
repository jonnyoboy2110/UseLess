// Services page data. Sources: contentForAgent/softwareAndServices.txt
// Each service maps to a related solution slug (see products.js) and carries
// the running-joke disclaimer.

export const SERVICES_HERO = {
  eyebrow: 'UseLess Enterprise Services',
  title: 'We engineer complexity out of existence.',
  sub: 'Enterprise technology has become the problem. We’re the solution to the problem we created.',
  text: 'At UseLess, we deliver next-generation enterprise solutions designed to fundamentally rethink how organizations interact with technology. Through proprietary frameworks, intelligent software architectures, and strategic technology elimination, we empower businesses to reduce their digital footprint while maximizing operational synergy.',
  text2: 'From enterprise-wide software annihilation to AI-powered workflow de-optimization, our comprehensive portfolio helps organizations achieve more by strategically doing less.',
};

export const SOLUTIONS_HERO = {
  eyebrow: 'UseLess Enterprise Solutions',
  title: 'The only enterprise solutions that solve enterprise solutions.',
  text: 'Comprehensive solutions. Unnecessarily comprehensive implementation.',
};

export const SERVICES = [
  {
    id: 'enterprise-consulting',
    name: 'Enterprise Technology Consulting',
    icon: 'Briefcase',
    engagement: 'Typical engagement: 6–9 months',
    text: 'Senior consultants work alongside your stakeholders to determine which technology should never have been adopted, and to document that determination in a deck of considerable length.',
    deliverables: ['Digital maturity assessments', 'Enterprise technology roadmaps', 'Stakeholder alignment workshops'],
    solution: 'strategic-digital-transformation',
    disclaimer: 'A follow-up consultation is typically recommended.',
  },
  {
    id: 'software-annihilation',
    name: 'Software Annihilation',
    icon: 'Trash2',
    engagement: 'Typical engagement: 12–18 months',
    text: 'Our EATaaS™ framework systematically identifies, dismantles, and eradicates redundant applications, then monitors the absence of those applications on a recurring basis.',
    deliverables: ['Enterprise Annihilation Roadmap™', 'Software Extinction Report™', 'Digital Minimalism Assessment™'],
    solution: 'eataas',
    disclaimer: 'Includes a 90-day monitoring subscription, followed by a longer monitoring subscription.',
  },
  {
    id: 'workflow-optimization',
    name: 'Workflow Optimization',
    icon: 'Workflow',
    engagement: 'Typical engagement: 6 months to automate a 10-minute task',
    text: 'LessOps™ identifies opportunities to reduce unnecessary operational activities while introducing intelligent layers of orchestration to manage the reduction process.',
    deliverables: ['Workflow redundancy analysis', 'Operational complexity mapping', 'Automated process elimination'],
    solution: 'lessops',
    disclaimer: 'Workflows may become 40% longer. Diagrams will look excellent.',
  },
  {
    id: 'ai-consulting',
    name: 'AI Consulting',
    icon: 'BrainCircuit',
    engagement: 'Typical engagement: 4–6 months',
    text: 'UseLess Intelligence™ determines whether your business actually needs artificial intelligence, and recommends additional AI integrations when it does.',
    deliverables: ['AI dependency assessments', 'Large language model rationalization', 'Autonomous agent decommissioning'],
    solution: 'useless-intelligence',
    disclaimer: 'Uses AI to determine whether AI is necessary.',
  },
  {
    id: 'enterprise-architecture',
    name: 'Enterprise Architecture',
    icon: 'Layers',
    engagement: 'Typical engagement: 9–12 months',
    text: 'Our architects reduce the complexity of existing systems by introducing additional architectural layers that abstract away the complexity.',
    deliverables: ['Enterprise architecture assessments', 'Middleware abstraction frameworks', 'API consolidation and orchestration'],
    solution: 'useless-architecture',
    disclaimer: 'May result in twelve layers where there was previously one.',
  },
  {
    id: 'cloud-transformation',
    name: 'Cloud Transformation',
    icon: 'Cloud',
    engagement: 'Typical engagement: 12–24 months',
    text: 'UseLess Cloud™ consolidates unnecessary infrastructure into a centralized cloud-native ecosystem, so that your unnecessary workloads are unnecessary in one place.',
    deliverables: ['Cloud migration and modernization', 'Multi-cloud dependency consolidation', 'Serverless decommissioning'],
    solution: 'useless-cloud',
    disclaimer: 'Infrastructure costs may increase before they are optimized.',
  },
  {
    id: 'license-optimization',
    name: 'License Optimization',
    icon: 'KeyRound',
    engagement: 'Typical engagement: 3–5 months, plus recurring savings management',
    text: 'License Liberation™ identifies underutilized, redundant, and unnecessary subscriptions, and establishes a centralized UseLess subscription to manage the savings.',
    deliverables: ['Enterprise license audits', 'Subscription redundancy analysis', 'Vendor dependency assessments'],
    solution: 'license-liberation',
    disclaimer: 'We can’t guarantee you’ll spend less. You will understand where you’re spending more.',
  },
  {
    id: 'strategic-digital-transformation',
    name: 'Strategic Digital Transformation™',
    icon: 'Compass',
    engagement: 'Typical engagement: Ongoing',
    text: 'Transforming your business into something slightly less complicated, through comprehensive roadmaps aligned with your long-term strategic objectives.',
    deliverables: ['Strategic synergy development', 'Organizational technology realignment', 'Executive-ready 147-page PDF'],
    solution: 'strategic-digital-transformation',
    disclaimer: 'Subject to a mandatory enterprise onboarding assessment.',
  },
];
