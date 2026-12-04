// Static data sourced from portfolio specification
// Dynamic blog/writing content comes from the database via API

export const identity = {
  fullName: "Neeva Mathema Pradhan",
  displayName: "Neeva M. Pradhan",
  headline: "Author · Lifelong Seeker · Philanthropist",
  subheadline: "A Mind for Brands, A Heart for Stories",
  tagline: "Intention meets attention.",
  location: "Kathmandu, Nepal",
  email: "neeva.pradhan@gmail.com",
  website: "https://neevampradhan.com",
  social: {
    facebook: "https://facebook.com/neeva.pradhan.7",
    instagram: "https://instagram.com/neevapradhan",
    youtube: "https://youtube.com/@neevapradhan",
    linkedin: "https://www.linkedin.com/in/neeva-mathema-pradhan-556b2b30/",
  },
};

export const impactStats = [
  { value: "100+", label: "Corporates Trained", sub: "Art of Living Programs" },
  { value: "750+", label: "Corporate Groups", sub: "Workshops & Trainings" },
  { value: "15+", label: "Years in Banking", sub: "VP, Federal Credit Union" },
  { value: "10+", label: "Years Preserving Culture", sub: "Daya Foundation" },
  { value: "36+", label: "Years of Service", sub: "Rotary Kathmandu Mid-Town" },
];

export const organizations = [
  {
    key: "aolCorporate",
    name: "Art of Living Corporate Programs",
    shortName: "AOL Corporate",
    role: "National Director & International Trainer",
    description:
      "Evidence-based mindfulness and leadership programs. Transforming workplace culture through the Well-Being Model across Nepal and beyond.",
    highlight: "100+ corporates trained · 96% satisfaction",
    externalUrl: "https://corporate.artoflivingnepal.org.np/",
    internalPath: "/aol-corporate-nepal",
    accentColor: "#2C5F2D",
    since: "2020",
    logo: { src: "/images/logo-aol-corporate.webp", width: 268, height: 134 },
  },
  {
    key: "dayaFoundation",
    name: "Daya Foundation",
    shortName: "Daya Foundation",
    role: "Founding Member & Past President",
    description:
      "Preserving Nepal's artistic heritage and empowering communities through education, health, and cultural development.",
    highlight: "Heritage restoration · Artisan support · Scholarships",
    externalUrl: "https://dayafoundation.org.np/",
    internalPath: "/daya-foundation",
    accentColor: "#8B7500",
    since: "2009",
    logo: { src: "/images/logo-daya-foundation.webp", width: 245, height: 83 },
  },
  {
    key: "rotaryMidtown",
    name: "Rotary Club of Kathmandu Mid-Town",
    shortName: "Rotary Mid-Town",
    role: "Past President (2019–20) · Assistant Governor",
    description:
      "36+ years of compassionate action in education, women's empowerment, health awareness, and vocational training.",
    highlight: "100% Paul Harris Fellow Club · 47+ members",
    externalUrl: "https://kathmandu-mid-town.rotarydistrict3292.org.np/",
    internalPath: "/rotary-midtown",
    accentColor: "#C8102E",
    since: "1989",
    logo: { src: "/images/logo-rotary-midtown.webp", width: 352, height: 88 },
  },
];

export const timeline = [
  {
    year: "1989",
    title: "Arrival in America",
    desc: "Moved to the United States, beginning a lifelong navigation between Nepali heritage and American opportunity.",
    icon: "✈️",
  },
  {
    year: "2000s",
    title: "Banking Leadership",
    desc: "Rose to Vice President at a U.S. Federal Credit Union — 15+ years of financial sector leadership.",
    icon: "🏦",
  },
  {
    year: "2009",
    title: "Daya Foundation",
    desc: "Co-founded the Daya Foundation in honor of late Mr. Dayaram Bhakta Mathema, dedicated to culture, education, and health.",
    icon: "🌱",
  },
  {
    year: "2015",
    title: "Published Author",
    desc: "Released 'The Best of Both Worlds' — a memoir of cultural identity, immigrant experience, and belonging.",
    icon: "📖",
  },
  {
    year: "2019",
    title: "Rotary Presidency",
    desc: "Served as President of Rotary Club of Kathmandu Mid-Town, followed by role as Assistant Governor (2021-22).",
    icon: "⚙️",
  },
  {
    year: "2020",
    title: "Art of Living Leadership",
    desc: "Became National Director and International Trainer for Art of Living Corporate Programs Nepal.",
    icon: "🧘",
  },
  {
    year: "Present",
    title: "Continuing the Journey",
    desc: "Training organizations, preserving culture, writing, and deepening the practice of living with intention.",
    icon: "✨",
  },
];

export const testimonials = [
  {
    quote:
      "After this three-day program, I feel so relaxed and empowered. The breathing techniques have changed how I manage pressure at work.",
    author: "Sushil Parajuli",
    role: "Operation Risk Manager",
    org: "Art of Living Program Graduate",
  },
  {
    quote:
      "I feel more positive and my pessimistic attitude has genuinely decreased. The training gave me tools I use every single day.",
    author: "Brijesh Pradhan",
    role: "Deputy Senior Officer",
    org: "Art of Living Program Graduate",
  },
  {
    quote:
      "Learning breathing techniques that allow me to control my mind has been transformative. I manage stress so differently now.",
    author: "Ritu Shrestha",
    role: "Customer Relations Professional",
    org: "Art of Living Program Graduate",
  },
];

export const featuredBook = {
  title: "The Best of Both Worlds",
  subtitle: "A Pioneer's Perspective on Straddling East and West",
  publisher: "Mascot Books",
  year: 2015,
  isbn: "978-1620861100",
  description:
    "A personal journey of the thousands who come to America seeking freedom — balancing heritage with modern life, bridging east and west to forge a hybrid cultural identity. This memoir details the challenges of holding on to one's roots while adapting, growing, and thriving in a new world.",
  themes: ["Cultural Identity", "Immigrant Experience", "East–West Integration", "Family & Heritage", "Personal Growth"],
  amazonUrl: "http://www.amazon.com/The-Best-Both-Worlds-Perspective/dp/1620861100",
  facebookUrl: "https://www.facebook.com/bobw.neeva",
  cover: "/images/book-best-of-both-worlds.webp",
};

export const portfolioProjects = [
  {
    id: "aol-corporate-training",
    title: "Art of Living Corporate Programs",
    category: "Corporate Wellness",
    description:
      "Evidence-based mindfulness and leadership programs transforming workplaces across Nepal. 100+ organizations trained with measurable outcomes in stress resilience and team performance.",
    impact: "100+ corporates · 96% satisfaction · 10,000+ employees reached",
    tags: ["Mindfulness", "Leadership", "Stress Management", "Team Building"],
    link: "/aol-corporate-nepal",
    image: "/images/aol-corporate-discussion.webp",
  },
  {
    id: "daya-culture",
    title: "Daya Foundation — Culture Sector",
    category: "Cultural Preservation",
    description:
      "Preserving Nepal's artistic heritage by uplifting artisans, documenting Newari traditions, restoring heritage sites, and creating economic pathways for traditional craftsmen.",
    impact: "Daya Chhen restoration · Cultural video contests · Artisan marketplace",
    tags: ["Heritage", "Artisans", "Newari Culture", "Community"],
    link: "/daya-foundation",
    image: "/images/daya-courtyard-memorial.webp",
  },
  {
    id: "rotary-youth",
    title: "Rotary Mid-Town: Vocational Training",
    category: "Community Service",
    description:
      "Empowering marginalized youth with practical skills in plumbing, electrical work, hospitality, and beauty services — connecting training directly to employment opportunities.",
    impact: "Youth employment · Skills certification · Community uplift",
    tags: ["Youth", "Vocational Training", "Employment", "Empowerment"],
    link: "/rotary-midtown",
    image: "/images/rotary-midtown-cover.webp",
  },
  {
    id: "memoir",
    title: "The Best of Both Worlds (Memoir)",
    category: "Creative Writing",
    description:
      "A published memoir exploring cultural identity, the immigrant experience, and the art of living fully between two worlds. Featured in literary events across the US and Nepal.",
    impact: "Published by Mascot Books · Literary events in US & Nepal",
    tags: ["Memoir", "Cultural Identity", "Immigration", "Storytelling"],
    link: "/writings",
    image: "/images/neeva-with-her-book.webp",
  },
  {
    id: "adbl-training",
    title: "Ethical Leadership — ADBL Executives",
    category: "Leadership Development",
    description:
      "High-impact training for senior executives at Agricultural Development Bank Limited focused on ethical decision-making, stress resilience, and leading with integrity.",
    impact: "Executive leadership team · Measurable behavioral change",
    tags: ["Ethics", "Executive Training", "Banking Leadership"],
    link: "/aol-corporate-nepal",
    image: "/images/neeva-7-layers-of-existence.webp",
  },
  {
    id: "wfeb-publication",
    title: "WFEB Conference Publication",
    category: "Creative Writing",
    description:
      "Contributing author to 'The Ethical Self and Business Ethics' — documentation of the World Forum for Ethics in Business satellite conference in Kathmandu.",
    impact: "International publication · NGO & business leaders",
    tags: ["Ethics", "Business", "Publication", "WFEB"],
    link: "/writings",
    image: "/images/book-ethical-self-business-ethics.webp",
  },
];

export const dayaFoundationData = {
  founded: 2009,
  mission:
    "Fostering a more resilient Nepalese community with enhanced standards in education, health, and cultural development.",
  vision:
    "To honor the legacy of late Mr. Dayaram Bhakta Mathema by building a better community through collective effort.",
  objectives: [
    { title: "Educational Support", desc: "Financial and technical assistance to promote healthy learning environments." },
    { title: "Scholarship Programs", desc: "Merit and need-based opportunities for diligent students." },
    { title: "Health Collaboration", desc: "Support holistic development of healthcare facilities." },
    { title: "Cultural Heritage", desc: "Identify, restore, and preserve Nepal's rich art and heritage for future generations." },
    { title: "Literature Promotion", desc: "Support programs enriching national literary heritage." },
    { title: "Disaster Relief", desc: "Immediate support during crises and natural disasters." },
    { title: "Entrepreneurship", desc: "Facilitate economic empowerment for youth and women." },
  ],
  cultureInitiatives: [
    { name: "Newari Cultural Video Contest", desc: "Celebrating Newari culture, heritage, and values through youth creativity." },
    { name: "Book Launch: Newah Living Rituals", desc: "Documenting and promoting Newari cultural practices for future generations." },
    { name: "Daya Chhen Restoration", desc: "Restoring a historic 200-year-old ancestral structure in Kathmandu." },
    { name: "Artisan Marketplace", desc: "Creating economic opportunities for traditional craftsmen and women artisans." },
  ],
};

export const aolProgramsData = {
  benefits: [
    "Inspirational Leadership Skills",
    "Heightened Innovation Capacity",
    "Deepened Access to Intuition",
    "People Management Mastery",
    "Sharpened Communication",
    "Emotional Intelligence",
    "Self-Mastery Practices",
    "Work-Life Integration",
  ],
  programs: [
    {
      name: "Holistic Well-being for Professionals",
      duration: "3-Day Workshop",
      format: "In-Person · Virtual",
      desc: "Stress resilience, emotional balance, and enhanced focus through evidence-based mindfulness.",
    },
    {
      name: "Sahaj Samadhi Meditation",
      duration: "4 Sessions",
      format: "In-Person · Virtual",
      desc: "Deep relaxation, mental clarity, and sustained calm through effortless meditation.",
    },
    {
      name: "Youth Leadership Training (YLTP)",
      duration: "2-Day Intensive",
      format: "In-Person",
      desc: "Confidence, ethical decision-making, and purpose clarity for emerging leaders (18-35).",
    },
    {
      name: "Advance Meditation Practices",
      duration: "Ongoing",
      format: "Retreats · Guided Sessions",
      desc: "Advanced self-mastery and leadership presence for program graduates.",
    },
    {
      name: "Custom Corporate Solutions",
      duration: "Flexible",
      format: "Consultative Design",
      desc: "Bespoke wellness strategy and culture transformation for organizations.",
    },
  ],
};

export const rotaryData = {
  chartered: "November 8, 1989",
  clubId: 26776,
  location: "Aloft Hotel, Thamel, Kathmandu",
  meetingTime: "Fridays at 8:00 AM",
  history:
    "Chartered with 26 members, including 3 women — a landmark as Rotary International first opened membership to women. Nepal's first breakfast club. Officially recognized as a 100% Paul Harris Fellow Club in 2011.",
  stats: { years: "36+", members: "47+", paulHarris: "100% of club" },
  serviceFocus: ["Education", "Health Awareness", "Women's Empowerment", "Vocational Training", "Disaster Relief", "Community Development"],
  currentLeadership: {
    riPresident: "Francesco Arezzo (2025–26)",
    districtGovernor: "DG Binod Koirala (2025–26)",
    clubPresident: "Bhim Udas (2025–26)",
  },
};
