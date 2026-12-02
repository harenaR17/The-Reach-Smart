// EN site copy. Loaded per language: the server sends only the visitor's
// language, and MainPage fetches another one on demand when the language is switched.
const en = {
  nav: {
    services: "Services",
    howItWorks: "How We Work",
    results: "Results",
    whyUs: "Why Reach Smart",
    faq: "Questions",
    cta: "Book a Free Diagnostic",
  },
  hero: {
    eyebrow: "AI Automations for SaaS & E-commerce",
    headline: "AI automations for SaaS and e-commerce",
    subheadline: "Free your team from repetitive work. Turn saved hours into growth.",
    body: "Reach Smart builds AI systems that handle customer support, lead finding, personalized outreach, ad creative production, and post-purchase communication.\n\nYou don't get another AI tool that someone on your team has to manage. You get a working process, built around your business and connected to the tools you already use.",
    cta: "Book a Free Diagnostic",
    microcopy: "30 minutes. No commitment. You'll walk away with a concrete plan for which automation can deliver the biggest result first.",
    highlights: [
      { label: "AI Support", desc: "answers in seconds", icon: "💬" },
      { label: "Lead Finder", desc: "the right companies and people", icon: "🎯" },
      { label: "Outreach", desc: "personalized follow-up", icon: "✉" },
      { label: "UGC Content", desc: "more ad tests", icon: "🎥" },
      { label: "Post-Purchase", desc: "more repeat purchases", icon: "🔄" },
    ],
  },
  problem: {
    eyebrow: "THE PROBLEM",
    headline: "Manual work grows faster than your business.",
    intro: "Your team isn't overloaded with important work. It's overloaded with work that repeats.",
    bullets: [
      "Support answers the same questions over and over.",
      "Salespeople spend hours on LinkedIn and spreadsheets instead of talking to prospects.",
      "Marketing waits for new creatives while winning ads run out.",
      "Customers who already bought and know your brand go without proper follow-up.",
    ],
    summary: "Each of these processes looks like a small operational problem. Together, they cost dozens of hours, delayed sales, and missed revenue every month.",
    option1: "You can add more people to the process.",
    option2: "Or you can remove from it the work that doesn't require a human.",
    punchline: "The problem isn't your team's capacity. The problem is where that capacity goes.",
  },
  solution: {
    eyebrow: "THE SOLUTION",
    headline: "Automation with a business reason",
    subheadline: "Every system must return time, revenue, or both.",
    notQuestion: "We don't start with the question: 'Where can we use AI?'",
    startQuestion: "We start with the more important questions:",
    questions: [
      "Where does your team lose the most time?",
      "Where are prospects waiting too long?",
      "Where are already-paid ad budgets leaking?",
      "Where is a lack of follow-up costing you repeat sales?",
    ],
    transition: "Then we build automation around the process with the highest return potential.\n\nYou don't see the complexity behind the system. You see the result:",
    results: [
      "fewer repetitive tickets",
      "more precise contacts",
      "more started conversations",
      "more ad variations",
      "more customers who come back",
    ],
  },
  services: {
    eyebrow: "SERVICES",
    headline: "Automated systems for growth",
    subheadline: "Choose the area where the most time and revenue leak today.",
    tabSaaS: "For SaaS Businesses",
    tabEcom: "For E-commerce Brands",
    lineup: "Our lineup keeps growing. If the process you want to automate isn't listed here, bring it up on the call.",
    custom: {
      eyebrow: "CUSTOM AUTOMATIONS",
      headline: "Don't see your process in the list?",
      subheadline: "That doesn't mean it can't be automated.",
      desc: "In the diagnostic call, we'll look at how the process works today, how often it repeats, what systems it uses, and what result it needs to produce.",
      directHeader: "Then we'll tell you directly:",
      bullets: [
        "whether it can be automated",
        "whether it's worth automating",
        "what should remain under human control"
      ],
      cta: "Discuss your process",
    },
    saas: [
      {
        title: "AI Chat Support Agent",
        hook: "Stop solving the same problem a hundred times.",
        desc: "We build an AI agent trained on your documentation, knowledge base, previous conversations, and internal procedures. The agent doesn't just send a link to the help center. It understands the question, asks clarifying questions, and walks the user step by step to a resolution.",
        extra: "When a case requires human judgment, the system transfers it to the right person along with the conversation context. After your team resolves a new problem, the solution can be added to the knowledge base. Next time the same issue comes up, the agent already knows how to handle it.",
        result: "Your support team deals with new and complex cases instead of rewriting already-given answers.",
        btnText: "See how it works",
        icon: "chat",
        caseStudy: {
          title: "How an HR SaaS company cut 45% of its tickets without hiring",
          client: "B2B HR SaaS, 12-person team, 20,000+ active users",
          problem: "Roughly 70% of tickets were repetitive questions about setup, billing, and basics. First response time was 8 hours, and the support team was constantly drowning.",
          solution: "We built an AI chat agent trained on their documentation and resolved-ticket history. It troubleshoots directly and learns from new resolutions.",
          results: [
            "Around 45% of support inquiries resolved automatically",
            "First response time under 30 seconds (down from 8 hours)",
            "Up to 35% fewer escalations month over month",
            "Scaled through 40% user growth without adding headcount"
          ]
        }
      },
      {
        title: "Lead Finder System",
        hook: "Let your salespeople sell — not organize lists.",
        desc: "The system finds companies that match your ideal customer profile and identifies the people involved in the decision-making process. Filtering can include industry, company size, location, technologies used, new hires, and other buying intent signals.",
        listHeader: "You get a structured, regularly updated list with:",
        bullets: [
          "the right company",
          "the relevant person",
          "position and contact details",
          "the reason the company was included"
        ],
        result: "Your sales team starts the day with prospects, not a blank search field.",
        btnText: "See how it works",
        icon: "target",
        caseStudy: {
          title: "350-500 qualified leads a month for a sales team that stopped research",
          client: "B2B SaaS, selling to mid-sized manufacturers, 5 sales reps",
          problem: "Reps lost 2.5 hours every day searching for companies and decision-makers. Databases were often 25%+ invalid.",
          solution: "We built an AI lead finder scanning for target companies and decision-makers, delivering a clean list daily.",
          results: [
            "350-500 qualified leads delivered every month",
            "Research time reduced from 2.5 hours per day to almost zero",
            "Up to 40% more sales conversations held per week",
            "Cost per qualified lead 30% lower than traditional sources"
          ]
        }
      },
      {
        title: "Lead Finder + Outreach System",
        hook: "From an empty pipeline to replies in your inbox.",
        desc: "We combine prospect finding with automated, personalized outreach. The system researches the specific company and prepares a message based on their business, context, and likely need. It doesn't send the same template to every contact. Follow-up messages are sent automatically. When someone replies, the automation stops and the conversation is handed to your team.",
        listHeader: "The system tracks:",
        bullets: [
          "messages sent",
          "deliverability",
          "replies",
          "positive interest",
          "scheduled conversations"
        ],
        subdesc: "You step in when there's a real reason for a conversation.",
        result: "Qualified opportunities come to the sales team, instead of the team constantly chasing them.",
        btnText: "See how it works",
        icon: "outreach",
        caseStudy: {
          title: "From zero outbound to 20-35 qualified conversations a month, without manual writing",
          client: "Growing B2B SaaS, founder-led sales, no SDR team",
          problem: "Inbound was inconsistent. The founder had no time for outbound prospecting, and hiring an SDR cost €80k+ per year.",
          solution: "An integrated system combining AI lead finder and automated, highly-personalized outreach emails referencing recipient context.",
          results: [
            "Around 2,000 personalized emails sent monthly",
            "Approximately 40% average open rate and 8% reply rate",
            "20-35 qualified conversations booked every month",
            "3-6 new customers closed directly attributable to outbound"
          ]
        }
      },
    ],
    ecom: [
      {
        title: "AI Customer Support",
        hook: "Answer instantly, even when your team is offline.",
        desc: "The AI agent handles the repetitive questions before and after purchase. The system can work with your product catalog, store policies, shipping information, and available order data.",
        listHeader: "The AI agent handles the repetitive questions before and after purchase:",
        bullets: [
          "Where is my order?",
          "What size should I choose?",
          "How can I exchange a product?",
          "When will my order be delivered?",
          "How do I use the product?"
        ],
        subdesc: "When a case is sensitive, unusual, or requires a human decision, the conversation is transferred to your team.",
        result: "Faster answers for customers and fewer repetitive inquiries for your team.",
        btnText: "See how it works",
        icon: "chat",
        caseStudy: {
          title: "How an e-commerce store serves customers at 2 a.m. and saves sales",
          client: "E-commerce brand, 4,000 monthly orders, 10-person team",
          problem: "“Where's my order?” was 70% of messages. After-hours queries waited until morning, increasing refund requests and disputes.",
          solution: "AI assistant integrated with the store database to track orders in real time and capture stock notification details.",
          results: [
            "Around 60% of customer inquiries handled automatically 24/7",
            "Response time reduced from 6 hours to under 30 seconds",
            "Around 40 recovered sales each month through stock alerts",
            "Approximately 20% fewer refund requests from delayed support"
          ]
        }
      },
      {
        title: "UGC Content Engine",
        hook: "More ad variations. Less waiting for the next creative.",
        desc: "We build a system for creating and organizing UGC ad concepts, scripts, hooks, visual directions, and message variations.",
        listHeader: "The system can use:",
        bullets: [
          "product features and benefits;",
          "customer reviews and questions;",
          "the most common objections;",
          "previous winning ads;",
          "different audiences and awareness levels."
        ],
        subdesc: "Instead of one creative being reworked for weeks, you get a constant stream of ideas and variations to test. A member of your team retains control over the final selection and publishing.",
        result: "Marketing tests more messages and faster discovers what makes customers stop, watch, and buy.",
        btnText: "See how it works",
        icon: "video",
        caseStudy: {
          title: "90 UGC creatives a month for the price of 3 creator videos",
          client: "DTC e-commerce brand, €30k/month Meta budget, 6 new products monthly",
          problem: "Ad creatives took 3 weeks and €250-400 each to produce. Creative burnout was fast and testing variations was too expensive.",
          solution: "AI video generator producing talking-to-camera demos and testimonials directly from listings and images.",
          results: [
            "Creative testing increased from 15 to 90 creatives per month",
            "Product launch to first ad reduced from 3 weeks to 1 day",
            "Content production costs reduced by around 80%",
            "Advertising cost per result reduced by 15-25%"
          ]
        }
      },
      {
        title: "Post-Purchase Revenue Flow",
        hook: "The purchase shouldn't be the last message a customer gets from you.",
        desc: "We build an automated follow-up that starts after the order and continues based on the product and the customer's behavior.",
        listHeader: "The system can include:",
        bullets: [
          "useful instructions after purchase;",
          "tips for better product use;",
          "a review request at the right moment;",
          "a reminder for a repeat order;",
          "an offer for a complementary product;",
          "a win-back campaign for inactive customers."
        ],
        subdesc: "Messages adapt based on what the customer bought, when they bought it, and how they responded to previous communication.",
        result: "More value from every already-won customer and less dependence on constantly buying new traffic.",
        btnText: "See how it works",
        icon: "refresh",
        caseStudy: {
          title: "How a brand lifted repeat orders to 24% without spending a dollar more on ads",
          client: "Consumer products brand, 3,000 monthly orders, majority single purchase",
          problem: "Almost all focus went into acquisition. After purchase there was no outreach, leading to few reviews and repeat orders.",
          solution: "Automated post-purchase flows including delivery updates, upsells, cross-sells, and behavior-triggered review requests.",
          results: [
            "Repeat purchase rate improved from 18% to 24% of sales",
            "Reviews increased from 20 to around 80 per month",
            "Post-purchase emails averaging 60%+ open rates",
            "Additional monthly revenue generated on zero additional ad spend"
          ]
        }
      },
    ],
  },
  howItWorks: {
    eyebrow: "Process",
    headline: "From a conversation to a working system, without you writing a line of code.",
    steps: [
      {
        num: "01",
        title: "The Call (free)",
        desc: "30 minutes. You tell us how your business runs. We tell you, honestly, what's worth automating and what isn't.",
      },
      {
        num: "02",
        title: "The Build",
        desc: "We build the system, train it on your business, and test it until it sounds and performs the way it should.",
      },
      {
        num: "03",
        title: "Launch and Tuning",
        desc: "The system goes live. For the first few weeks we monitor everything and fine-tune it against real conversations and real customers.",
      },
      {
        num: "04",
        title: "You Watch the Numbers",
        desc: "Tickets resolved, leads delivered, repeat orders. If you can't see the difference in your dashboard, we haven't done our job.",
      },
    ],
  },
  proof: {
    eyebrow: "Results",
    headline: "No pitch. Just numbers.",
    stats: [
      {
        val: "45%-60%",
        label: "of support inquiries resolved with zero human involvement",
        desc: "SaaS & E-commerce support",
      },
      {
        val: "350-500",
        label: "qualified leads delivered to the sales team in 30 days",
        desc: "Lead outreach automation",
      },
      {
        val: "< 30s",
        label: "response time, down from average 4.5 hours",
        desc: "Speed to lead",
      },
      {
        val: "90",
        label: "ad creatives per month, compared to 15 before automation",
        desc: "Content generation",
      },
    ],
    quote: "“Implementing the chat automation reduced our response times from hours to seconds. It handles all common questions, letting our team focus on closing sales.” (Sarah Jenkins, Founder of Mucci Strength)",
    featuredCase: {
      eyebrow: "CASE STUDY",
      subheadline: "We use the same system we use to help our clients.",
      title: "How Reach Smart reached 30+ qualified conversations per month",
      client: "New brand. New market. No steady stream of inbound inquiries.",
      problem: "To build our first client relationships and practical case studies, we needed a predictable way to reach the right companies.",
      solution: "Ideal customer profile definition, automated decision-maker discovery, personalized outreach, and automatic follow-up.",
      results: [
        "~2,000 emails sent",
        "~8% reply rate",
        "30+ qualified conversations",
        "3\u20136 new clients",
        "0 hours of manual contact research"
      ],
      whyShow: "Why we show our own results: Because the best answer to \"Do you use what you sell?\" isn't a promise. It's a working system and the numbers behind it."
    }
  },
  diagnostic: {
    eyebrow: "FREE DIAGNOSTIC",
    headline: "What you get from the first conversation",
    subheadline: "Not an AI demo. A working plan for your business.",
    bullets: [
      "identify the most repetitive processes;",
      "evaluate where time and revenue are leaking;",
      "prioritize options by potential impact;",
      "point out which automation makes sense to build first;",
      "discuss necessary integrations and human oversight;",
      "provide an indicator of scope, timeline, and next step."
    ],
    reassurance: "Even if we don't work together, you'll walk away with a clearer picture of what makes sense to automate and what's better left unchanged.",
    btnText: "Book a Free Diagnostic",
    microcopy: "30 minutes. No commitment. No technical presentation."
  },
  whyUs: {
    eyebrow: "WHY REACH SMART",
    headline: "Marketing thinking. Technical execution. Financial discipline.",
    body: "We don't automate processes to make them look modern. We automate them when there is a business reason.",
    pillars: [
      {
        title: "We start from the economics",
        desc: "We come from performance marketing and understand that every lead, visit, and customer has a cost. That's why we look for where automation can protect an existing investment or create additional value.",
      },
      {
        title: "We build around your business",
        desc: "We don't ask you to abandon your entire tech stack for a new tool. We connect the system to how you work, changing only what actually needs to be changed.",
      },
      {
        title: "We keep humans where they're needed",
        desc: "Not every decision should be made by AI. We define clear boundaries, escalation triggers, and cases where the system must hand off control to a human.",
      },
      {
        title: "We'll tell you when it's not worth it",
        desc: "Sometimes a process is too rare, variable, or low-cost to justify automation. In that case, we'll tell you directly. Expensive automation without a measurable return is just an expensive toy.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    headline: "Questions we answer directly",
    items: [
      {
        q: "Which automation should we start with?",
        a: "The one that can return the most value with the least unnecessary complexity. For one SaaS business, that might be customer support. For another, it's finding prospects. For an e-commerce brand, it might be creative production or post-purchase communication. In the diagnostic call, we compare the options and rank them by potential impact.",
      },
      {
        q: "How long does the build take?",
        a: "It depends on the number of integrations, the quality of available data, and the complexity of decisions the system needs to make. Most standard automations can be launched within three weeks of scoping. More complex systems are built and launched in phases.",
      },
      {
        q: "Will it work with the tools we already use?",
        a: "That's one of the first checks we do. We build systems around your existing help desk, CRM, online store, knowledge base, and communication channels — when the necessary integrations are available. If there's a technical limitation, we'll point it out before the project starts.",
      },
      {
        q: "Do we need technical expertise on our side?",
        a: "No. We handle design, build, integration, testing, and initial optimization. From your team, we need knowledge of the business, processes, customers, and situations where a human needs to step in.",
      },
      {
        q: "Will customers know they're talking to AI?",
        a: "Some probably will — and that's not necessarily a problem. What matters more is that they get a fast, accurate, and helpful answer. In complex, sensitive, or unusual cases, the system must be able to transfer the conversation to a human. We don't design the automation to deceive. We design it to help.",
      },
      {
        q: "What happens if the system makes a mistake?",
        a: "We define upfront what it can do autonomously and what must be confirmed or handled by a human. After launch, we monitor the system's real-world performance and fine-tune the problematic scenarios. Human control and traceability are preserved for important actions.",
      },
      {
        q: "What data will be needed?",
        a: "It depends on the automation. For a support agent: documentation, FAQs, and previously resolved cases. For lead generation: a description of the ideal customer profile. For a UGC system: product information, customer questions, reviews, and previous ads. We only use the data and access required for the specific process.",
      },
      {
        q: "How much does it cost?",
        a: "The price depends on the complexity of the process, integrations, volume, and required maintenance. After the diagnostic call, you receive a clear scope and price before making any decision. We don't start building before you know exactly what you're getting.",
      },
      {
        q: "How will we know if the automation is worth it?",
        a: "Before starting, we define the metrics that need to change. This could be: response time, number of automatically resolved inquiries, hours of manual work, contacts found, positive replies, conversations scheduled, ad tests run, or repeat purchases. After launch, we compare results against the baseline.",
      },
    ],
  },
  ctaSection: {
    headline: "Where does the most time leak in your business?",
    body: "Let's find the process costing you the most — and check if it can run on its own.\n\nSupport, sales, content, or follow-up — there's almost always a process that started as a small manual task and gradually turned into an ongoing expense.\n\nIn 30 minutes, we'll walk through how your business works, find the most meaningful opportunity, and give you a concrete recommendation.",
    btn: "Book a Free Diagnostic",
    microcopy: "No commitment. No AI jargon. Just a concrete plan.",
  },
  modal: {
    headline: "Book a Free Diagnostic",
    subheadline: "Leave your details and a short description of the process. We'll reach out to schedule a convenient time for the call.",
    nameLabel: "Full Name",
    emailLabel: "Work Email",
    companyLabel: "Company",
    websiteLabel: "Website",
    processLabel: "Which process do you want to automate?",
    messageLabel: "Tell us briefly how the process works today",
    placeholderName: "John Doe",
    placeholderEmail: "john@company.com",
    placeholderCompany: "Company Name",
    placeholderWebsite: "company.com",
    placeholderMessage: "How often does it repeat, who handles it, and where is the most time lost?",
    processOptions: [
      "Customer Support",
      "Lead Generation / Prospecting",
      "Outreach & Follow-Up",
      "UGC & Ad Content",
      "Post-Purchase Communication",
      "Other Process",
      "Not Sure Yet"
    ],
    submit: "Submit Request",
    disclaimer: "We will only use this information to prepare for and arrange the call.",
    successTitle: "Request Submitted.",
    successDesc: "Thank you. We'll reach out to arrange a convenient time for the diagnostic call.",
    error: "Something went wrong. Please try again or contact us directly.",
    loading: "Sending...",
  },
  footer: {
    tagline: "AI automations for SaaS and e-commerce businesses that give team time back and turn repetitive processes into measurable systems.",
    copyright: "© 2026 The Reach Smart. All rights reserved.",
    privacyPolicyLink: "Privacy Policy",
    cookieSettings: "Cookie settings",
  },
  cookieBanner: {
    label: "Cookie consent",
    message:
      "With your consent, we use Google Analytics cookies to measure our site's audience. You can change your choice at any time from the footer.",
    learnMore: "Privacy Policy",
    accept: "Accept",
    decline: "Decline",
  },
  privacyPolicy: {
    title: "Privacy Policy",
    lastUpdatedLabel: "Last Updated:",
    lastUpdatedDate: "August 1, 2026",
    closeBtn: "Close",
    sections: [
      {
        id: "general",
        title: "1. General Information",
        paragraphs: [
          "This Privacy Policy describes how The Reach Smart (Smart Reach Ltd., UIC BG208237010, registered address: 12 Hristo Botev Str., Ent. A, Fl. 4, Ap. 10, Silistra, Bulgaria) (hereinafter referred to as \"we\", \"us\", or \"the Company\") processes personal data of visitors and clients of the website thereachsmart.net (hereinafter referred to as the \"Website\").",
          "We are a controller of personal data within the meaning of Regulation (EU) 2016/679 (General Data Protection Regulation, \"GDPR\") and the Bulgarian Personal Data Protection Act.",
          "For questions regarding the processing of your personal data, you can contact us at:"
        ],
        bullets: [
          "Email: hello@thereachsmart.net",
          "Phone: +359 899 141 901",
          "Address: 12 Hristo Botev Str., Ent. A, Fl. 4, Ap. 10, Silistra, Bulgaria"
        ]
      },
      {
        id: "data-collected",
        title: "2. What Personal Data We Collect",
        paragraphs: [
          "When you fill out the lead form on our Website, we collect the following data:"
        ],
        bullets: [
          "First and last name",
          "Phone number",
          "Email address",
          "Website (optional)",
          "Business/Company name"
        ],
        extraParagraphs: [
          "This data is provided voluntarily by you when you request a consultation, quote, or contact with our team.",
          "In addition, when visiting the Website, limited technical information (e.g., IP address, browser type, operating system) may be automatically collected via technically necessary cookies required for the normal operation of the Website. If in the future we use analytical or marketing cookies (e.g., Google Analytics, Meta Pixel), we will inform you via a separate cookie banner and request your consent where required by law."
        ]
      },
      {
        id: "purposes",
        title: "3. Purposes and Legal Basis for Data Processing",
        paragraphs: [
          "We process your personal data for the following purposes:"
        ],
        table: [
          { purpose: "Processing your request and contacting you", basis: "Taking steps at the request of the data subject prior to entering into a contract (Art. 6(1)(b) GDPR)" },
          { purpose: "Providing quotes and advertising/marketing services", basis: "Performance of a contract (Art. 6(1)(b) GDPR)" },
          { purpose: "Sending marketing messages (if explicit consent is given)", basis: "Consent (Art. 6(1)(a) GDPR)" },
          { purpose: "Compliance with legal obligations (e.g., accounting requirements)", basis: "Legal obligation (Art. 6(1)(c) GDPR)" },
          { purpose: "Improving our services and protection against misuse", basis: "Legitimate interest (Art. 6(1)(f) GDPR)" }
        ]
      },
      {
        id: "retention",
        title: "4. Data Retention Period",
        paragraphs: [
          "We store your personal data only for as long as necessary to fulfill the purposes described above:"
        ],
        bullets: [
          "Lead form data of potential clients with whom no contract is concluded: up to 12 months from the last contact, unless earlier deletion is requested.",
          "Client data with whom we have a contractual relationship: for the duration of the contract plus an additional 5 years after termination, in accordance with accounting and tax legislation."
        ]
      },
      {
        id: "sharing",
        title: "5. Who We Share Your Data With",
        paragraphs: [
          "We do not sell or rent your personal data to third parties for their own marketing purposes. Access to your data may be granted to:"
        ],
        bullets: [
          "Employees and collaborators of the Company bound by confidentiality obligations",
          "Hosting, email, and CRM service providers acting as data processors on our behalf",
          "Accounting and auditing services, where applicable",
          "Competent state authorities when required by law"
        ],
        extraParagraphs: [
          "We have data processing agreements in place with all data processors to ensure an adequate level of protection."
        ]
      },
      {
        id: "transfers",
        title: "6. Data Transfers Outside the EU/EEA",
        paragraphs: [
          "To the extent that we use service providers based outside the EU/EEA — including Google Analytics (Google Ireland Limited / Google LLC, USA) — data transfers take place in compliance with appropriate safeguards, such as Standard Contractual Clauses approved by the European Commission pursuant to Art. 46 GDPR. If we use other non-EU/EEA providers in the future, we will update this section accordingly."
        ]
      },
      {
        id: "rights",
        title: "7. Your Rights as a Data Subject",
        paragraphs: [
          "Under GDPR, you have the following rights regarding your personal data:"
        ],
        bullets: [
          "Right of Access — to obtain confirmation whether we process your data and a copy of it",
          "Right to Rectification — to request correction of inaccurate or incomplete data",
          "Right to Erasure (\"right to be forgotten\") — under certain conditions",
          "Right to Restriction of Processing",
          "Right to Data Portability — to receive your data in a structured, machine-readable format",
          "Right to Object — to processing based on legitimate interest or direct marketing",
          "Right to Withdraw Consent — at any time without affecting the lawfulness of processing prior to withdrawal",
          "Right to Lodge a Complaint — with the Commission for Personal Data Protection (CPDP), address: 2 Prof. Tsvetan Lazarov Blvd., Sofia 1592, Bulgaria, www.cpdp.bg"
        ],
        extraParagraphs: [
          "To exercise these rights, contact us at the details provided above."
        ]
      },
      {
        id: "cookies",
        title: "8. Cookies",
        paragraphs: [
          "The Website uses essential cookies to ensure its normal operation, as well as analytical cookies via Google Analytics.",
          "Google Analytics. We use Google Analytics, a web analytics service provided by Google Ireland Limited (and Google LLC, USA). Google Analytics places cookies on your device to help us analyze how visitors use the Website. The information collected is transmitted to and stored on Google servers, including outside the EU/EEA."
        ],
        bullets: [
          "Legal Basis: Your consent (Art. 6(1)(a) GDPR), given via the cookie banner upon your first visit.",
          "Data processed: IP address (anonymized), device & browser type, page behavior, approximate geolocation.",
          "Retention period: according to our Google Analytics account settings (default up to 14 months).",
          "Consent withdrawal: you can opt out via the cookie banner or by installing the Google Analytics Opt-out Browser Add-on: tools.google.com/dlpage/gaoptout."
        ],
        extraParagraphs: [
          "We place Google Analytics cookies only after obtaining your explicit consent via a cookie banner upon your first visit to the Website."
        ]
      },
      {
        id: "security",
        title: "9. Data Security",
        paragraphs: [
          "We apply appropriate technical and organizational measures to protect personal data against unauthorized access, loss, destruction, or disclosure."
        ]
      },
      {
        id: "changes",
        title: "10. Changes to This Policy",
        paragraphs: [
          "We may update this Privacy Policy periodically. In case of material changes, we will publish the updated version on this page with a new last updated date."
        ]
      },
      {
        id: "contact",
        title: "11. Contact",
        paragraphs: [
          "For questions regarding this Privacy Policy or the processing of your personal data, please contact us:"
        ],
        bullets: [
          "Email: hello@thereachsmart.net",
          "Phone: +359 899 141 901",
          "Address: 12 Hristo Botev Str., Ent. A, Fl. 4, Ap. 10, Silistra, Bulgaria"
        ]
      }
    ]
  },
};

export default en;
