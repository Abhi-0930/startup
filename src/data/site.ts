// Site-wide content shared between components and structured data.

export const siteConfig = {
  name: "Code Loom",
  url: "https://codeloom.in",
  email: "hello@codeloom.in",
  location: "Bengaluru, India",
  whatsapp: "https://wa.me/916302160783",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/codeloom-in" },
    { label: "Instagram", href: "https://www.instagram.com/codeloom.in/" },
    { label: "GitHub", href: "https://github.com/codeloom-in" },
    { label: "X", href: "https://x.com/codeloom_in" },
  ],
};

export const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/career" },
  { label: "Contact", href: "/contact" },
];

/**
 * What we build, grouped into capability pillars. Used by the homepage Services
 * section, the footer, the contact form and structured data.
 */
export const capabilities = [
  {
    id: "product",
    title: "Product Engineering",
    summary:
      "Websites, web apps, mobile apps and SaaS products. We can start from a rough idea, or pick up something you've already built and take it further.",
    services: [
      "Websites & web applications",
      "iOS & Android apps",
      "SaaS platforms",
      "MVPs & rapid prototyping",
      "UI/UX & product design",
      "SEO & performance optimisation",
    ],
  },
  {
    id: "ai",
    title: "AI & Automation",
    summary:
      "Chatbots, AI agents and automations that take repetitive work off your team's plate. We build them to work with the tools you already use.",
    services: [
      "AI applications & copilots",
      "AI agents & chatbots",
      "Workflow & process automation",
      "Machine learning models",
      "Data pipelines & analytics",
      "LLM integration & fine-tuning",
    ],
  },
  {
    id: "business",
    title: "Business Systems",
    summary:
      "ERP, CRM and internal tools built around how your team actually works, and connected to the software you already pay for.",
    services: [
      "ERP systems",
      "CRM & customer portals",
      "Internal tools & admin panels",
      "Dashboards & reporting",
      "APIs & third-party integrations",
      "Legacy system modernisation",
    ],
  },
  {
    id: "cloud",
    title: "Cloud, DevOps & Security",
    summary:
      "We set up and look after your servers, deployments and security, so your product stays fast, safe and online.",
    services: [
      "Cloud architecture & migration",
      "DevOps & CI/CD",
      "Cybersecurity audits & hardening",
      "Scalability & performance engineering",
      "Monitoring & incident response",
      "Ongoing maintenance & support",
    ],
  },
  {
    id: "blockchain",
    title: "Blockchain & Web3",
    summary:
      "Smart contracts, dApps and wallet or payment integrations, built and tested with the same care as everything else we ship.",
    services: [
      "Smart contract development",
      "dApps & Web3 platforms",
      "Wallet & payment integrations",
      "Tokenisation & NFTs",
      "Smart contract audits",
      "Blockchain consulting",
    ],
  },
];

/** Options offered in the contact form. */
export const serviceOptions = [
  "Website / Web App",
  "Mobile App",
  "SaaS Platform",
  "AI & Machine Learning",
  "Automation",
  "ERP / CRM",
  "Cloud & DevOps",
  "Cybersecurity",
  "Blockchain",
  "MVP Prototyping",
  "UI/UX Design",
  "SEO",
  "Other",
];

export const faqs = [
  {
    question: "What kinds of projects do you take on?",
    answer:
      "Pretty much anything to do with software. Websites, mobile apps, SaaS products, AI tools and agents, automations, ERP and CRM systems, cloud setups, security work and blockchain projects. If you're not sure whether it's something we do, just ask.",
  },
  {
    question: "Do you build custom software from scratch?",
    answer:
      "Yes, most of what we do is custom. We'll help you plan it, then build it, launch it and look after it once it's live.",
  },
  {
    question: "How long does a project take?",
    answer:
      "A first version (an MVP) usually takes us about 30 days. Bigger systems with a lot of moving parts tend to take three to six months. We'll give you a proper estimate after our first call.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Every project includes three months of free maintenance. After that, we can keep looking after it for you: monitoring, security updates, bug fixes and scaling things up as you grow.",
  },
  {
    question: "Who owns the code?",
    answer:
      "You do. Once the final payment is made, the source code, designs and all the IP belong to you.",
  },
  {
    question: "How does pricing work?",
    answer:
      "We give you a fixed price before we start, with a clear breakdown of what's included. The price doesn't change unless the scope does.",
  },
];

export const testimonials = [
  {
    quote:
      "Code Loom took our vision for Malnadu Kitchen and made it real in record time. The platform handles our 1,500+ peak hour orders with absolute stability. It’s been a game-changer for our digital growth.",
    author: "Nabin",
    role: "Senior Staff, Malnadu Kitchen",
    company: "Malnadu Kitchen",
    stat: "45s",
    statLabel: "Average checkout time",
  },
  {
    quote:
      "The AI sentiment engine developed by Code Loom is incredible. It provides an empathetic first touchpoint for our patients, making them feel heard and understood before their clinical session even begins.",
    author: "Dr. Ajay Kumar",
    role: "Founder, Mind Matters with Ajay",
    company: "Mind Matters with Ajay",
    stat: "94%",
    statLabel: "AI assessment accuracy",
  },
  {
    quote:
      "The new dashboard transformed how we track training projects. We now have real-time visibility into profit margins and trainer assignments across multiple cities. Truly world-class operational intelligence.",
    author: "Srivardhan",
    role: "Founder, EDRLEAM",
    company: "EDRLEAM",
    stat: "+60%",
    statLabel: "Gain in operational efficiency",
  },
  {
    quote:
      "Smart Quiz JR has completely revolutionized our assessment workflow. The AI-generated questions are academically rigorous, and the zero-latency competitive environment keeps our students fully engaged.",
    author: "Rajendran Padmanabhan",
    role: "Sunrise International School, Abu Dhabi",
    company: "Sunrise International School",
    stat: "+85%",
    statLabel: "Rise in student engagement",
  },
  {
    quote:
      "Code Loom captured the essence of Bake To Cherriish perfectly. The platform handles our complex custom cake orders seamlessly, allowing me to focus on baking rather than logistics.",
    author: "Shravani",
    role: "Founder & Lead Pâtissier, Bake To Cherriish",
    company: "Bake To Cherriish",
    stat: "Custom",
    statLabel: "Cake orders, handled online",
  },
];

export const clients = [
  "Malnadu Kitchen",
  "Mind Matters with Ajay",
  "EDRLEAM",
  "Sunrise International School",
  "Bake To Cherriish",
];
