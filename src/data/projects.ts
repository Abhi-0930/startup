export interface ProjectData {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  challenge: string;
  solution: string;
  impact: {
    label: string;
    value: string;
  }[];
  stack: {
    name: string;
    icon?: string;
  }[];
  services: string[];
  liveLink?: string;
  adminLink?: string;
  userLink?: string;
  userLinkLabel?: string;
  adminLinkLabel?: string;
  slug: string;
  year: string;
  heroImage: string;
  gallery: {
    src: string;
    alt: string;
    caption?: string;
    span?: "normal" | "wide";
  }[];
  clientQuote?: {
    text: string;
    author: string;
    role: string;
  };
}

export const projectsData: ProjectData[] = [
  {
    id: "malnadu-kitchen",
    slug: "malnadu-kitchen",
    title: "Malnadu Kitchen",
    category: "Full-Stack Development",
    subtitle: "An online ordering site for a Malnad restaurant, built in 21 days.",
    description: "Malnadu Kitchen is a Bangalore restaurant serving traditional food from Karnataka's Malnad region. As word spread offline, they needed a website and ordering system that could keep up.",
    challenge: "Food delivery in Bangalore is crowded. They needed more than an online menu: a fast, dependable site that could cope with over 1,000 orders at once during the morning and evening rush.",
    solution: "We built an ordering flow that gets customers from browsing to checkout in about 45 seconds. We optimised the food photos so pages load quickly, and built a solid backend that stayed up through their biggest launch.",
    impact: [
      { label: "Launch Time", value: "21 Days" },
      { label: "Peak Orders", value: "1,500/hr" },
      { label: "Check-out Speed", value: "45s" }
    ],
    stack: [
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "Node.js" },
      { name: "PostgreSQL" }
    ],
    services: ["Web Development", "Admin Dashboard", "MVP Prototyping"],
    year: "2024",
    liveLink: "https://malnadu-kitchen.vercel.app/",
    adminLink: "https://malnadukitchen-admin.vercel.app/",
    heroImage: "/project1/img1.png",
    gallery: [
      { src: "/project1/img2.png", alt: "Malnadu Kitchen - Ordering dashboard", span: "wide" },
      { src: "/project1/img3.png", alt: "Malnadu Kitchen - Live delivery tracking", span: "normal" }
    ],
    clientQuote: {
      text: "Code Loom took our idea for a food website and made it real very fast. The site is so quick and easy for our customers to use.",
      author: "Nabin",
      role: "Senior Staff / Guest Relations"
    }
  },
  {
    id: "empathy-ai",
    slug: "empathy-ai",
    title: "Empathy AI",
    category: "AI & Full-Stack Development",
    subtitle: "A mental health platform that helps patients feel heard before their first session.",
    description: "Mind Matters with Ajay is a neuro-psychiatry practice led by Dr. Ajay Kumar Joopaka. They treat depression, anxiety and neuro-behavioural conditions using a mix of medicine and technology.",
    challenge: "A first psychiatric appointment can feel intimidating. The clinic wanted a gentle way for patients to share how they're feeling before they sit down with a doctor.",
    solution: "We built an AI tool that looks at tone of voice and facial expressions to get a quick read on a patient's mood. Dr. Ajay's team sees this before the session, which helps them understand the patient sooner and plan treatment around them.",
    impact: [
      { label: "Assessment Accuracy", value: "94%" },
      { label: "Patient Comfort", value: "+80%" },
      { label: "Response Time", value: "Instant" }
    ],
    stack: [
      { name: "React 19" },
      { name: "Node.js" },
      { name: "Flask" },
      { name: "Vector DB" },
      { name: "Docker" },
      { name: "LangChain" }
    ],
    services: ["AI Applications", "Full-Stack Development", "UX/UI Design"],
    year: "2025",
    liveLink: "https://mindmatterswithajay.com",
    heroImage: "/project2/img1.png",
    gallery: [
      { src: "/project2/img2.png", alt: "Empathy AI - Mood check-in and analysis", span: "wide" },
      { src: "/project2/img3.png", alt: "Empathy AI - Mood history and progress", span: "normal" },
      { src: "/project2/img4.png", alt: "Empathy AI - Care exercises and patient dashboard", span: "normal" }
    ],
    clientQuote: {
      text: "The way this website understands face and voice is amazing. It feels much more human and helpful than other AI tools.",
      author: "Dr. Ajay Kumar",
      role: "Mind Matters with Ajay"
    }
  },
  {
    id: "edrleam-operations",
    slug: "edrleam-operations",
    title: "EDRLEAM Operations",
    category: "Workforce & Training Management",
    subtitle: "One dashboard for running training programmes across several cities.",
    description: "EDRLEAM Operations is a training management system for large education programmes. It gives admins, trainers and colleges one shared place to work from.",
    challenge: "Running training in several cities means keeping track of hundreds of trainers, lots of college timetables and a lot of money moving around. EDRLEAM needed to see how profitable each project was in real time, without making life harder for trainers on the ground.",
    solution: "We built a dashboard with two sides. Admins see revenue, costs and profit for every project at a glance. Trainers get a simple, phone-friendly view of their assignments. Role-based access means everyone only sees what they need.",
    impact: [
      { label: "Ops Efficiency", value: "+60%" },
      { label: "Profit Analytics", value: "Real-time" },
      { label: "Trainer Sat.", value: "95%" }
    ],
    stack: [
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "Framer Motion" },
      { name: "Vercel" }
    ],
    services: ["Operations Software", "Admin Dashboard", "UI/UX Design"],
    year: "2026",
    liveLink: "https://edrleam-operations.vercel.app/",
    heroImage: "/project3/img1.png",
    gallery: [
      { src: "/project3/img2.png", alt: "EDRLEAM Operations - Admin finance dashboard", span: "wide" },
      { src: "/project3/img3.png", alt: "EDRLEAM Operations - Trainer assignments on mobile", span: "normal" }
    ],
    clientQuote: {
      text: "The new dashboard transformed how we track our training projects. We now see our profit margins instantly, and our trainers have everything they need in one place.",
      author: "Srivardhan",
      role: "Founder, EDRLEAM"
    }
  },
  {
    id: "smart-quiz-jr",
    slug: "smart-quiz-jr",
    title: "Smart Quiz JR",
    category: "AI & EdTech Platform",
    subtitle: "AI-written classroom quizzes that students actually enjoy.",
    description: "Smart Quiz JR is a classroom quiz platform. It uses large language models to write questions, run quizzes live and mark answers as students go.",
    challenge: "Teachers were spending hours writing quiz questions for different age groups. The platform had to take that work off their hands without lowering the standard, and run live quizzes without any lag.",
    solution: "We built two portals. Teachers use an AI question generator to put a quiz together in seconds. Students play in a fast, live quiz with a leaderboard. We tuned the syncing so updates reach every screen in under 100ms.",
    impact: [
      { label: "Question Gen", value: "Instant" },
      { label: "Latency", value: "<100ms" },
      { label: "Student Eng.", value: "+85%" }
    ],
    stack: [
      { name: "React" },
      { name: "Vite" },
      { name: "Tailwind CSS" },
      { name: "LLM APIs" },
      { name: "Railway" }
    ],
    services: ["AI Integration", "Real-time Systems", "EdTech Design"],
    year: "2026",
    liveLink: "https://smartquiz-jr-eight.vercel.app/",
    adminLink: "https://smartquiz-jr-eight.vercel.app/templates/teacher_start.html",
    userLinkLabel: "Student Portal",
    adminLinkLabel: "Teacher Portal",
    heroImage: "/project4/hero.png",
    gallery: [
      { src: "/project4/interface.png", alt: "Smart Quiz JR - AI question generator for teachers", span: "wide" },
      { src: "/project4/leaderboard.png", alt: "Smart Quiz JR - Live classroom leaderboard", span: "normal" }
    ],
    clientQuote: {
      text: "Smart Quiz JR has completely revolutionized our assessment workflow. The AI-generated questions are academically rigorous, and the zero-latency competitive environment keeps our students fully engaged.",
      author: "Rajendran Padmanabhan",
      role: "Sunrise International School, Abu Dhabi"
    }
  }
];

