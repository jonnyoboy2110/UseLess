import { MEDIA } from './media.js';

/**
 * NEWSROOM DATA
 * ---------------------------------------------------------------------------
 * HOW TO PUBLISH A NEW ARTICLE
 *   1. (Optional) Drop the featured image in /media/news/.
 *   2. Copy the template below and paste it at the TOP of NEWS_ARTICLES.
 *   3. Save. That's it: the Newsroom listing, category filters, homepage
 *      "Latest" strip and article page all update automatically.
 *
 * Ordering: articles are sorted newest first by `date`. The newest article is
 * shown as the large featured story. If two articles share a date, the one that
 * appears first in this file is shown first.
 *
 * TEMPLATE
 *   {
 *     slug: 'url-friendly-unique-name',          // -> /newsroom/<slug>
 *     title: 'Headline',
 *     date: '2026-12-03',                        // YYYY-MM-DD
 *     category: 'Company News',                  // one of NEWS_CATEGORIES below
 *     summary: 'One or two sentences for cards and the article lead.',
 *     author: { name: 'Kimberly Powell', title: 'Senior Vice President of Middleware Abstraction, UseLess' },
 *     image: MEDIA.news('file-name.png'),        // optional; placeholder shown if missing
 *     body: [
 *       'A paragraph.',
 *       { heading: 'A subheading' },
 *       { quote: 'A pull quote.', cite: 'Who said it' },
 *       { list: ['Bullet one', 'Bullet two'] },
 *       DISCLAIMER_NOTE,                         // optional standard boilerplate
 *     ],
 *   },
 */

export const NEWS_CATEGORIES = [
  'Company News',
  'Technology',
  'Market Research',
  'Industry Insights',
  'Product Announcements',
];

const DISCLAIMER_NOTE =
  'About UseLess Technologies: UseLess is committed to reducing unnecessary enterprise software through the strategic implementation of additional enterprise software.';

export const NEWS_ARTICLES = [
  {
    slug: 'post-breach-infrastructure-de-optimization',
    title: 'The Best Time to Simplify Your Infrastructure? After a Data Breach.',
    date: '2026-12-03',
    category: 'Industry Insights',
    summary: 'Why proactively de-optimizing your technology stack may be unnecessary.',
    author: { name: 'Sam Bankman-Fried', title: 'Chief Complexity Officer, UseLess' },
    image: MEDIA.news('doordashdoor.jpg'),
    body: [
      'Following recent cybersecurity incidents, including the reported DoorDash data exposure, one thing has become clear:',
      'The best time to evaluate your technology infrastructure isn’t before a breach. It’s after.',
      'At UseLess Technologies, we believe a major data breach presents an unparalleled opportunity to identify unnecessary applications, redundant security platforms, and excessive infrastructure dependencies.',
      'After all, if your systems haven’t been compromised, how do you really know which ones are vulnerable?',
      'Introducing Post-Breach Infrastructure De-Optimization™, powered by our flagship EATaaS™ framework.',
      'Our specialists help organizations:',
      {
        list: [
          'Annihilate redundant technology platforms.',
          'De-optimize unnecessary security workflows.',
          'Consolidate infrastructure dependencies.',
          'Replace dozens of subscriptions with one comprehensive UseLess agreement.',
        ],
      },
      'Why spend millions preventing problems when you can invest in a comprehensive transformation strategy afterward?',
      'UseLess Technologies. Less Prevention. More Post-Incident Innovation. Maximum Synergy.',
      DISCLAIMER_NOTE,
    ],
  },
  {
    slug: 'elevated-white-house-ballroom',
    title: 'UseLess Technologies Proposes Elevated White House Ballroom Following Congressional Infrastructure Debate',
    date: '2026-12-03',
    category: 'Company News',
    summary: 'CEO says traditional ballroom construction lacks vertical ambition and sufficient executive visibility.',
    author: { name: 'Kimberly Powell', title: 'Senior Vice President of Middleware Abstraction, UseLess' },
    image: MEDIA.news('Tilted Ballroom Over the White House.png'),
    body: [
      'WASHINGTON, D.C. — December 3, 2026 — Following recent congressional scrutiny surrounding NVIDIA’s reported $25 million contribution toward the White House ballroom project, UseLess Technologies has announced an alternative architectural vision that the company believes could fundamentally redefine executive infrastructure.',
      'Unlike traditional proposals that place ballrooms adjacent to existing buildings, UseLess CEO Jonathan Olvera believes the obvious solution is to put the entire ballroom directly on top of the White House.',
      '“Quite frankly, we’re thinking too horizontally,” said Olvera. “If you’re going to build a ballroom, put it on the roof. Better views of the city, improved stakeholder visibility, and significantly more opportunities for vertical integration.”',
      'The proposed Presidential Elevated Synergy Pavilion™ would incorporate UseLess Architecture™, the company’s proprietary enterprise architecture solution designed to consolidate infrastructure through additional layers of middleware abstraction.',
      'The CEO, whose commitment to physical fitness reportedly exceeds his commitment to conventional architectural limitations, personally volunteered to oversee the structural vision.',
      { quote: 'People keep asking whether the building can support it. That’s the wrong question. The question is whether the existing building has enough infrastructure to support the infrastructure required to support the ballroom.', cite: 'Jonathan Olvera, CEO & Founder' },
      'UseLess estimates the project could improve executive visibility by 340%, although structural engineering validation remains pending.',
      'The company is currently accepting proposals from architectural firms willing to participate in its 47-phase stakeholder alignment process.',
      'UseLess Technologies. Less Ground Space. More Executive Elevation.',
      DISCLAIMER_NOTE,
    ],
  },
  {
    slug: 'eataas-global-semiconductor-trade',
    title: 'UseLess Technologies Responds to Growing Complexity in Global Chip Trade',
    date: '2026-12-03',
    category: 'Industry Insights',
    summary: 'As congressional discussions over chip exports continue, UseLess believes the solution has been sitting on the table all along: casino chips.',
    author: { name: 'John Kiriakou', title: 'Chief Digital Deconstruction Officer, UseLess' },
    image: MEDIA.news('JensenChip.png'),
    body: [
      'As NVIDIA CEO Jensen Huang faces congressional discussions surrounding chip exports to China, one thing has become increasingly clear to us:',
      'The global chip industry has a serious inventory management problem.',
      'At UseLess Technologies, we’ve been closely monitoring the situation and believe the solution has been sitting on the table all along.',
      'Casino chips.',
      'Specifically, Casino Matrix.',
      'While policymakers debate international chip distribution, we believe it’s time to rethink how these valuable assets are tracked, distributed, and strategically deployed.',
      'That’s why we’re introducing ChipOps™ — Casino Chip Optimization as a Service, powered by our proprietary EATaaS™ framework.',
      'Our solution delivers:',
      {
        list: [
          'Enterprise-grade casino chip inventory management',
          'Cross-border poker chip distribution intelligence',
          'Strategic denomination optimization',
          'Multi-table stakeholder alignment',
          'Advanced Casino Matrix integration',
        ],
      },
      'Because whether you’re managing semiconductor supply chains or a high-stakes poker table, one thing remains true: nobody knows where all the chips are going.',
      'And for organizations looking to eliminate unnecessary chip-related complexity, our Strategic Chip Annihilation™ service ensures your entire operation can be reduced to a single, manageable stack.',
      'At UseLess Technologies, we’re committed to making the global chip industry more efficient, one casino table at a time.',
      'Less Semiconductor Confusion. More Casino Synergy. Maximum All-Innovation. Go All In.',
      DISCLAIMER_NOTE,
    ],
  },
  {
    slug: 'introducing-lessops-2',
    title: 'UseLess Introduces LessOps™ 2.0, Creating an Entirely New Category of Software to Manage Software Reduction',
    date: '2026-11-24',
    category: 'Product Announcements',
    summary:
      'Our latest breakthrough in Software Reduction as a Service combines proprietary AI models, distributed middleware orchestration, and adaptive workflow intelligence.',
    author: { name: 'Kimberly Powell', title: 'Senior Vice President of Middleware Abstraction, UseLess' },
    image: MEDIA.news('lessops-2.jpg'),
    body: [
      'UseLess Technologies today announced LessOps™ 2.0, the next generation of its Software Reduction as a Service platform. The release combines proprietary AI models, distributed middleware orchestration, and adaptive workflow intelligence to help enterprises reduce their dependency on the very technology that powers them.',
      { quote: 'Less software. More infrastructure. Zero unnecessary productivity.', cite: 'UseLess product tagline' },
      'LessOps™ 2.0 does not just eliminate unnecessary software. It creates an entirely new category of software to manage the elimination process. Because transformation requires commitment.',
      { heading: 'What’s new in LessOps™ 2.0' },
      'The release introduces a centralized reporting environment to monitor operational simplification, a Complexity Intelligence Index™ dashboard to track the dashboards that track your processes, and an optional orchestration layer to coordinate the orchestration layers introduced during implementation.',
      'Early adopters report that workflows are, on average, 40% longer. Architecture diagrams, however, have never looked better.',
      { heading: 'Availability' },
      'LessOps™ 2.0 is available today to enterprise customers who have completed the mandatory enterprise onboarding assessment. Customers who have not completed the assessment may schedule an assessment assessment.',
      DISCLAIMER_NOTE,
    ],
  },
  {
    slug: 'eataas-general-availability',
    title: 'EATaaS™ Now Generally Available: The Enterprise Software Extinction Event Has Arrived',
    date: '2026-11-17',
    category: 'Product Announcements',
    summary:
      'Enterprise Annihilation of Technology as a Service becomes available to organizations ready to annihilate more and analyze less.',
    author: { name: 'Jonathan Olvera', title: 'Chief Executive Officer & Founder, UseLess' },
    image: MEDIA.news('eataas-launch.jpg'),
    body: [
      'UseLess Technologies today announced the general availability of EATaaS™, the Enterprise Annihilation of Technology as a Service framework. Powered by proprietary AI and delivered through enterprise architecture, EATaaS™ is designed to eliminate the very systems that keep your business running.',
      { quote: 'If it runs on software, it runs the risk of being annihilated.', cite: 'Jonathan Olvera, CEO & Founder' },
      'EATaaS™ follows a five-phase Annihilation Lifecycle: Enterprise Assessment, Complexity Mapping, Strategic Deconstruction, Technology Annihilation, and Post-Annihilation Optimization. Every engagement concludes with the deployment of UseLess monitoring software to ensure that annihilated software remains annihilated.',
      { heading: 'Deliverables' },
      'Customers receive an Enterprise Annihilation Roadmap™, a Software Extinction Report™, a Digital Minimalism Assessment™, and a complimentary 90-day post-annihilation monitoring subscription.',
      'Annihilation outcomes may vary. Existing business operations may be affected. Additional UseLess software required.',
      DISCLAIMER_NOTE,
    ],
  },
  {
    slug: 'analyst-report-software-reduction-boom',
    title: 'Analysts Predict “Annihilation Economy” Will Reach $700 Billion by Replacing the Market It Annihilates',
    date: '2026-11-10',
    category: 'Market Research',
    summary:
      'A new market research study concludes that the money enterprises save by removing software can be efficiently redirected toward software that removes software.',
    author: { name: 'Alice Huang', title: 'VP of AI Model Necessity Assessment, UseLess' },
    image: MEDIA.news('annihilation-economy.jpg'),
    body: [
      'The UseLess Institute for Enterprise Insights today released its quarterly Software Reduction & Enterprise Synergy Report, projecting that the so-called annihilation economy could reach $700 billion within five years. The projection coincides with the size of the existing enterprise software market. Researchers describe the overlap as ‘encouraging.’',
      { heading: 'Key findings' },
      '73% of enterprise applications were identified as unnecessary. 98.7% of customers who completed onboarding reported being satisfied. Customers who did not complete onboarding were not surveyed, as they have not yet completed onboarding.',
      'Synergy, measured using our proprietary Synergy Quantification Index™, increased by 340%. The report notes that synergy had not previously been measured, making any increase technically infinite.',
      { quote: 'The addressable market includes every organization that has invested heavily in software it no longer understands.', cite: 'Silicon Valley Ledger analyst note' },
      'The full report is available to subscribers of the UseLess Enterprise Insights portal. Subscription cancellation requires a dependency assessment.',
      DISCLAIMER_NOTE,
    ],
  },
  {
    slug: 'blackstone-ish-series-a',
    title: 'Blackstone-ish Capital Evaluating Series A Investment in the Annihilation Economy',
    date: '2026-11-03',
    category: 'Company News',
    summary:
      'Investors see “enormous potential” in monetizing the removal of complexity through a recurring subscription model, subject to further clarification.',
    author: { name: 'Jeffrey Skilling', title: 'Chief Revenue Preservation Officer, UseLess' },
    image: MEDIA.news('series-a.jpg'),
    body: [
      'UseLess Technologies today confirmed that Blackstone-ish Capital is evaluating a potential Series A investment. The firm’s Managing Partner, Thomas Whitmore, described UseLess as a company ‘solving a problem that shouldn’t exist,’ adding that this is ‘precisely what makes this opportunity so compelling.’',
      'The investment is subject to further clarification of the company’s long-term annihilation roadmap. UseLess has responded by offering to produce an Annihilation Roadmap Roadmap™.',
      { heading: 'Use of proceeds' },
      'Proceeds are expected to fund expansion of the UseLess Architecture™ Consulting Division, the AI Decommissioning Advisory Team, and the newly established UseLess Self-Preservation Committee.',
      DISCLAIMER_NOTE,
    ],
  },
  {
    slug: 'acquisition-synergicorp-middleware',
    title: 'UseLess Announces Acquisition of Middleware Management Platform to Manage Its Middleware Management Platform',
    date: '2026-10-27',
    category: 'Company News',
    summary:
      'Strategic acquisition adds an additional layer between the existing layers, simplifying architecture by abstracting the abstraction.',
    author: { name: 'Sam Bankman-Fried', title: 'Chief Complexity Officer, UseLess' },
    image: MEDIA.news('acquisition.jpg'),
    body: [
      'UseLess Technologies announced a definitive agreement to acquire a leading middleware management platform in an all-stock transaction. The platform will be integrated into UseLess Architecture™ to coordinate the middleware that coordinates the middleware.',
      'Integration is expected to reduce architectural complexity by introducing an orchestration layer that communicates with the middleware management platform responsible for deactivating redundant middleware services.',
      { quote: 'It’s beautiful architecture. I don’t think anyone fully understands it, including our engineering team.', cite: 'Robert Mitchell, Director of IT Operations (customer)' },
      'The transaction is expected to close following a comprehensive stakeholder alignment process.',
      DISCLAIMER_NOTE,
    ],
  },
  {
    slug: 'reverse-digital-transformation-trend',
    title: '“Reverse Digital Transformation” Named Top Enterprise Technology Trend by Industry Insiders',
    date: '2026-10-20',
    category: 'Industry Insights',
    summary:
      'Enterprises are no longer asking what to implement. They are asking what to stop implementing, and who to pay to help them stop.',
    author: { name: 'Adam Neumann', title: 'Chief Visionary De-Optimization Officer, UseLess' },
    image: MEDIA.news('reverse-transformation.jpg'),
    body: [
      'A growing number of enterprise technology leaders are embracing what TechCrunchless described as ‘reverse digital transformation’: the strategic identification of technology that should never have been adopted in the first place.',
      'Our analysis identifies three drivers: subscription fatigue, dashboard fatigue, and the realization that many organizations simply needed a better Excel spreadsheet.',
      { heading: 'Three emerging patterns' },
      'First, enterprises are consolidating tools into centralized platforms that manage the decommissioning of their decentralized platforms. Second, abstraction layers are being introduced to reduce the complexity of the abstraction layers. Third, consulting engagements are being extended to support the engagement required to conclude the consulting engagement.',
      { quote: 'Traditional consulting firms tell you what to implement. UseLess tells you what to stop implementing, then charges you to implement the process of stopping.', cite: 'Richard Foster, Independent Strategic Advisor' },
      DISCLAIMER_NOTE,
    ],
  },
  {
    slug: 'useless-intelligence-model-rationalization',
    title: 'UseLess Intelligence™ Now Capable of Determining Whether It Is Necessary',
    date: '2026-10-13',
    category: 'Technology',
    summary:
      'New release introduces autonomous agent decommissioning and the industry’s first AI Lifecycle Governance Platform for retired AI models.',
    author: { name: 'Alice Huang', title: 'VP of AI Model Necessity Assessment, UseLess' },
    image: MEDIA.news('intelligence-update.jpg'),
    body: [
      'UseLess Technologies today announced significant enhancements to UseLess Intelligence™, its AI platform for determining whether your business actually needs artificial intelligence.',
      'The update adds large language model rationalization, multi-model orchestration, and autonomous agent decommissioning. The new AI Lifecycle Governance Platform provides ongoing monitoring of retired AI models.',
      { heading: 'Resource consumption' },
      'Early customers have noted that the AI Lifecycle Governance Platform consumes more resources than the AI models it replaced. UseLess research suggests resource consumption is a natural byproduct of enterprise-grade digital minimalism. Customers experiencing elevated infrastructure utilization are encouraged to migrate to UseLess Cloud™.',
      DISCLAIMER_NOTE,
    ],
  },
  {
    slug: 'enterprise-complexity-index-q3',
    title: 'Enterprise Complexity Index Reaches Record High, Driven Primarily by Tools Purchased to Reduce Complexity',
    date: '2026-10-06',
    category: 'Market Research',
    summary:
      'Q3 data from the UseLess Enterprise Complexity Index shows that organizations are spending more to manage the software they intend to eliminate.',
    author: { name: 'Sam Bankman-Fried', title: 'Chief Complexity Officer, UseLess' },
    image: MEDIA.news('complexity-index.jpg'),
    body: [
      'The UseLess Enterprise Complexity Index (ECI) climbed to an all-time high in the third quarter. According to the report, the largest contributor to enterprise complexity is software purchased to reduce enterprise complexity.',
      'The finding was welcomed by the UseLess commercial team.',
      { heading: 'Methodology' },
      'The ECI maps every application, integration, dashboard, and subscription in a surveyed organization. The index itself is hosted in a dashboard. The dashboard has been flagged by UseLess Intelligence™ as potentially unnecessary and is under review by a committee.',
      'Efficiency gains have not been independently verified.',
      DISCLAIMER_NOTE,
    ],
  },
  {
    slug: 'meeting-reduction-assessment',
    title: 'UseLess Launches Meeting Reduction Assessment, Schedules Kickoff Meeting',
    date: '2026-09-29',
    category: 'Product Announcements',
    summary:
      'A proprietary assessment to eliminate unnecessary meetings begins, as all great eliminations do, with an alignment meeting.',
    author: { name: 'Adam Neumann', title: 'Chief Visionary De-Optimization Officer, UseLess' },
    image: MEDIA.news('meeting-reduction.jpg'),
    body: [
      'UseLess Technologies today launched its Meeting Reduction Assessment, a proprietary service designed to eliminate unnecessary meetings across the enterprise.',
      'The assessment requires an initial alignment meeting, a follow-up meeting to review the outcomes of the alignment meeting, and a final meeting to determine whether the preceding meetings were necessary.',
      { quote: 'Our workflows are now 40% longer, but our architecture diagrams have never looked better.', cite: 'VP of Engineering (customer)' },
      'A short pre-read will be circulated ahead of the pre-meeting.',
      DISCLAIMER_NOTE,
    ],
  },
  {
    slug: 'license-liberation-subscription',
    title: 'License Liberation™ Customers Reduce Software Footprint 60% While Subscription Costs Rise 85%',
    date: '2026-09-22',
    category: 'Industry Insights',
    summary:
      'Early customer data shows that eliminating software and paying for the elimination are separate and equally recurring activities.',
    author: { name: 'Jeffrey Skilling', title: 'Chief Revenue Preservation Officer, UseLess' },
    image: MEDIA.news('license-liberation.jpg'),
    body: [
      'A new customer study found that organizations using License Liberation™ reduced their software footprint by 60%. Over the same period, their subscription costs increased by 85%. UseLess characterizes the result as ‘innovation.’',
      'The service helps organizations identify underutilized, redundant, and unnecessary software subscriptions while establishing a centralized UseLess subscription to manage the savings.',
      { heading: 'A note on cancellation' },
      'License Liberation™ may identify UseLess subscriptions as unnecessary. Customers are strongly advised against independently terminating any UseLess subscriptions, as they may contain critical dependencies required to monitor the ongoing elimination of the software ecosystem.',
      DISCLAIMER_NOTE,
    ],
  },
  {
    slug: 'self-preservation-committee',
    title: 'UseLess Establishes Self-Preservation Committee to Review Findings of Its Own Potential Annihilation',
    date: '2026-09-15',
    category: 'Company News',
    summary:
      'The Board of Directors announces a new governance body to evaluate the feasibility of UseLess’s own strategic annihilation, should it ever become necessary.',
    author: { name: 'Jonathan Olvera', title: 'Chief Executive Officer & Founder, UseLess' },
    image: MEDIA.news('self-preservation.jpg'),
    body: [
      'UseLess Technologies today announced the formation of the UseLess Self-Preservation Committee, a new governance body that will review the findings of any internal EATaaS™ assessment of UseLess itself.',
      'The company remains committed to continuous self-optimization. Should internal research determine that UseLess is no longer required, the company will initiate a comprehensive internal EATaaS™ assessment to evaluate the feasibility of its own strategic annihilation.',
      'Any resulting findings will be reviewed by the Board of Directors and the committee. The committee has not yet determined whether it is necessary.',
      DISCLAIMER_NOTE,
    ],
  },
];
