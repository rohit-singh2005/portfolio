// Single source of truth for all content.
export const site = {
  name: "Rohit Singh",
  first: "Rohit",
  role: "Cyber Security & ML Engineer",
  tagline: "I build secure systems and smarter search.",
  intro:
    "B.Tech (Cyber Security) student at BML Munjal University. I work across SDN security, information retrieval and full-stack web: simulating attacks on a smart factory, ranking 50,000 passages with hybrid search, and shipping dashboards people actually use.",
  location: "Haryana, India",
  timezone: "Asia/Kolkata",
  email: "rohitsdeopa@gmail.com",
  resume: "/resume.pdf",
  github: "https://github.com/rohit-singh2005",
  socials: [
    { label: "GitHub", href: "https://github.com/rohit-singh2005" },
    { label: "LinkedIn", href: "https://linkedin.com/in/rohit-ba397928b" },
  ],
  stats: [
    ["50,000", "Passages searched"],
    ["88,600×", "Flood load simulated"],
    ["4 s", "Insider quarantine time"],
  ] as [string, string][],
  marquee: ["SDN", "Zero Trust", "FAISS", "BM25", "Mininet", "OpenFlow", "Supabase", "Vue 3", "OpenCV", "PyTorch", "Docker", "Linux"],
};

export type Project = {
  slug: string;
  title: string;
  kind: "Security" | "ML / IR" | "Web";
  period: string;
  blurb: string;
  points: string[];
  tags: string[];
  href: string;
  images: string[];
  featured?: boolean;
  color: string;
};

export const projects: Project[] = [
  {
    slug: "smart-factory-zero-trust",
    title: "Smart Factory Zero Trust",
    kind: "Security",
    period: "2026",
    blurb: "SDN-based IIoT security with a default-deny Zero Trust controller.",
    points: [
      "Simulated an 8-host plant in Mininet; an unprotected PLC flood hit 88,600× normal load.",
      "Controller with default-deny policy, identity binding and anti-spoofing.",
      "Anomaly detection quarantines a compromised insider in 4 s without blocking the PLC.",
    ],
    tags: ["Python", "Mininet", "OpenFlow 1.3", "os-ken", "hping3"],
    href: "https://github.com/rohit-singh2005/smart-factory-zero-trust",
    images: ["/projects/zerotrust/fig0a_topology.png", "/projects/zerotrust/fig1_case_comparison.png", "/projects/zerotrust/fig2_case_d_timeline.png"],
    featured: true,
    color: "#ef4444",
  },
  {
    slug: "adaptive-search-engine",
    title: "Adaptive Search Engine",
    kind: "ML / IR",
    period: "Apr – May 2026",
    blurb: "Personalised, explainable retrieval that learns from your feedback.",
    points: [
      "Hybrid FAISS dense + BM25 keyword retrieval over 50,000 MS MARCO passages.",
      "Rocchio feedback on user profile vectors, explaining each result.",
      "Tracked P@5, P@10, MRR and Recall@10 across feedback rounds.",
    ],
    tags: ["Python", "FAISS", "Sentence Transformers", "BM25", "Streamlit"],
    href: "https://github.com/rohit-singh2005/adaptive-search-engine",
    images: ["/projects/adaptive/results.jpg", "/projects/adaptive/explanations.jpg", "/projects/adaptive/landing.jpg", "/projects/adaptive/preferences.jpg"],
    featured: true,
    color: "#8b5cf6",
  },
  {
    slug: "sentinel",
    title: "Sentinel",
    kind: "Web",
    period: "Sep – Dec 2025",
    blurb: "Real-time uptime monitoring dashboard with secure auth.",
    points: [
      "Live HTTP endpoint tracking with Supabase authentication.",
      "Response-time analytics and Chart.js visualisations.",
      "Google and GitHub OAuth, custom check intervals, up/down badges.",
    ],
    tags: ["Vue 3", "Vite", "Tailwind", "Supabase", "Chart.js"],
    href: "https://github.com/rohit-singh2005/SENTINEL",
    images: ["/projects/sentinel/s3.jpg", "/projects/sentinel/s4.jpg", "/projects/sentinel/s5.jpg", "/projects/sentinel/s6.jpg", "/projects/sentinel/s7.jpg"],
    featured: true,
    color: "#10b981",
  },
  {
    slug: "sansad-saathi",
    title: "Sansad Saathi",
    kind: "ML / IR",
    period: "2026",
    blurb: "RAG chatbot over 1.5M Lok Sabha debate chunks.",
    points: [
      "RAG chatbot over 1,501,518 Lok Sabha debate chunks (2000 to present), searched with FAISS.",
      "Answers come out as formal Minutes of the Meeting, using only the retrieved text and citing sources.",
      "Gemini is the primary LLM with an automatic Groq fallback; installable as a PWA.",
    ],
    tags: ["TypeScript", "FAISS", "Gemini", "Groq"],
    href: "https://github.com/rohit-singh2005/sansad-saathi",
    images: ["/projects/sansad/home.jpg", "/projects/sansad/features.jpg", "/projects/sansad/chat.jpg"],
    color: "#f59e0b",
  },
  {
    slug: "traowl-travel-platform",
    title: "Traowl Travel Platform",
    kind: "Web",
    period: "Jun – Jul 2024",
    blurb: "Full-stack tourism platform with bookings and an admin panel.",
    points: ["Package bookings and travel services.", "Admin panel with role-based access control."],
    tags: ["JavaScript", "Node.js", "Express"],
    href: "https://github.com/rohit-singh2005/TravelAndTourism-Traowl-website",
    images: ["/projects/traowl/home.jpg", "/projects/traowl/experiences.jpg", "/projects/traowl/search.jpg"],
    color: "#3b82f6",
  },
];

export const timeline = [
  { when: "Jun – Jul 2024", title: "Traowl India", body: "Web Developer Intern. Built a full-stack tourism platform and a role-based admin panel.", tag: "Work" },
  { when: "2023 – 2027", title: "B.Tech, Computer Science (Cyber Security)", body: "BML Munjal University.", tag: "Education" },
  { when: "Coursera", title: "Foundation of Cybersecurity", body: "Completed specialised training.", tag: "Certification" },
  { when: "College", title: "TechStorm Hackathon", body: "Core member of the organising committee for the college-level event.", tag: "Responsibility" },
];

export const toolkit = [
  { group: "Languages", items: ["Python", "C++", "Java", "JavaScript"] },
  { group: "Frameworks", items: ["OpenCV", "TensorFlow", "PyTorch", "React", "Node.js", "Express"] },
  { group: "Data & Tools", items: ["MySQL", "MongoDB", "Git", "Docker", "Linux", "Supabase"] },
  { group: "Concepts", items: ["Network Security", "SDN", "Mininet", "OpenFlow", "System Design", "REST APIs"] },
];

export const lab = [
  { title: "Emotion Detection", hint: "OpenCV + DeepFace", href: "https://github.com/rohit-singh2005/Real-Time-Emotion-Detection-", hue: 12 },
  { title: "QuickRoll", hint: "QR attendance app", href: "https://github.com/rohit-singh2005/quickroll", hue: 200 },
  { title: "Habito", hint: "Booking app", href: "https://github.com/rohit-singh2005/habito", hue: 150 },
  { title: "Flood Detection", hint: "SDN packet-in", href: "https://github.com/rohit-singh2005/sdn-packetin-flood-detection", hue: 280 },
  { title: "Hashtag Analysis", hint: "Sentiment + clusters", href: "https://github.com/rohit-singh2005/Hashtag-Driven-Social-Media-Analysis", hue: 40 },
  { title: "Tasteat", hint: "Table booking", href: "https://github.com/rohit-singh2005/Tasteat-table-booking-website", hue: 330 },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
