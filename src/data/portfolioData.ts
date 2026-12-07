import { Project, Service, ProcessStep, Testimonial, Stat } from '../types/portfolio';

export const PERSONAL_INFO = {
  name: "Krishal Balami",
  profession: "Web Designer",
  title: "Creative • Digital",
  eyebrow: "WEB DESIGNER • CREATIVE • DIGITAL",
  headline: "I design digital experiences that make brands impossible to ignore.",
  shortBio: "I'm Krishal Balami, a web designer focused on creating modern, engaging, and conversion-driven digital experiences.",
  aboutBio: "I'm Krishal Balami, a web designer passionate about turning ideas into thoughtful digital experiences. I combine visual design, usability, typography, and interaction to create websites that look great and work even better.",
  statusText: "Available for select projects",
  email: "krishbalami101@gmail.com",
  socials: [
    { name: "Instagram", url: "https://instagram.com/krishalbalami" },
    { name: "Behance", url: "https://behance.net/krishalbalami" },
    { name: "Dribbble", url: "https://dribbble.com/krishalbalami" },
    { name: "LinkedIn", url: "https://linkedin.com/in/krishalbalami" },
  ]
};

export const STATS: Stat[] = [
  { label: "Completed Projects", value: "20+", subtext: "Handcrafted web experiences" },
  { label: "Years Experience", value: "3+", subtext: "In visual & UI/UX design" },
  { label: "Creative Focus", value: "100%", subtext: "Bespoke digital solutions" },
];

export const SKILLS = [
  "Web Design",
  "UI/UX Design",
  "Responsive Design",
  "Design Systems",
  "Typography",
  "Branding",
  "Prototyping",
  "Interaction Design"
];

export const PROJECTS: Project[] = [
  {
    id: "aura",
    name: "AURA",
    category: "Brand Website • Web Design / UI",
    shortDesc: "A luxury digital showcase for a high-fashion house featuring immersive editorial grid layouts and fluid motion design.",
    fullDesc: "AURA represents a complete digital transformation for an international high-fashion label. Designed around high-contrast typography, dark luxury aesthetics, and seamless micro-interactions, the website elevates brand perception and increases e-commerce engagement.",
    year: "2025",
    isFeatured: true,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1200&auto=format&fit=crop"
    ],
    tags: ["Web Design", "UI/UX", "Editorial Layout", "Fashion"],
    challenge: "The brand needed a website that felt like an interactive coffee table book while maintaining ultra-fast load times and flawless mobile responsiveness.",
    approach: "We created a minimalist visual language using generous whitespace, custom typography scaling, and subtle scroll-triggered image reveals.",
    result: "Achieved a 45% increase in user session duration and a 30% boost in boutique visit bookings within two months of launch.",
    tools: ["Figma", "Webflow", "Three.js", "GSAP"],
    liveUrl: "https://example.com/aura"
  },
  {
    id: "nova",
    name: "NOVA",
    category: "SaaS Website • UI/UX / Web Design",
    shortDesc: "High-converting landing platform for a next-generation AI developer tool with interactive product demos.",
    fullDesc: "NOVA is a sleek, developer-first SaaS platform designed to present complex AI capabilities through intuitive data visualizations, dark translucent cards, and crisp micro-copy.",
    year: "2025",
    isFeatured: false,
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop"
    ],
    tags: ["SaaS", "UI/UX", "AI Platform", "Dark Mode"],
    challenge: "Explaining complex machine learning pipelines to enterprise buyers without overwhelming non-technical visitors.",
    approach: "Designed modular feature blocks with interactive inline previews and clean tabular comparison sections.",
    result: "Increased free trial signups by 62% in the first quarter post-redesign.",
    tools: ["Figma", "React", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://example.com/nova"
  },
  {
    id: "mono",
    name: "MONO",
    category: "Creative Studio • Art Direction / Web Design",
    shortDesc: "Experimental portfolio and digital experience for an award-winning Tokyo-based creative direction agency.",
    fullDesc: "MONO explores brutalist minimalism paired with silky smooth WebGL transitions. Built to highlight high-impact visual artwork with zero noise.",
    year: "2024",
    isFeatured: false,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop"
    ],
    tags: ["Art Direction", "WebGL", "Agency Portfolio", "Minimalism"],
    challenge: "Designing a showcase that stands out in the crowded creative studio market while preserving instant page speeds.",
    approach: "Utilized asynchronous image preloading and custom shader displacement transitions on mouse interaction.",
    result: "Featured on SiteInspire and Awwwards Site of the Day nominee.",
    tools: ["Figma", "Three.js", "GLSL", "React"],
    liveUrl: "https://example.com/mono"
  },
  {
    id: "vertex",
    name: "VERTEX",
    category: "Architecture Portfolio • Web Design / Interactive",
    shortDesc: "Spacious multi-dimensional digital monograph showcasing sustainable architectural designs and urban planning.",
    fullDesc: "VERTEX combines precise mathematical grid systems with warm monochromatic imagery to reflect structural integrity and spatial harmony.",
    year: "2024",
    isFeatured: false,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop"
    ],
    tags: ["Architecture", "Interactive", "Minimalist", "3D"],
    challenge: "Presenting large architectural blueprints and high-res project renders effortlessly on mobile viewports.",
    approach: "Developed full-screen lightboxes with pan-and-zoom capabilities alongside split-screen text storytelling.",
    result: "Secured international design client inquiries totaling $2M+ in project volume.",
    tools: ["Figma", "Next.js", "Tailwind CSS"],
    liveUrl: "https://example.com/vertex"
  },
  {
    id: "flow",
    name: "FLOW",
    category: "Digital Product • UI/UX Design",
    shortDesc: "Intuitive financial dashboard interface enabling seamless asset management and real-time telemetry.",
    fullDesc: "FLOW transforms complex financial analytics into visual clarity. Featuring dynamic dark charts, customizable widgets, and instant keyboard shortcuts.",
    year: "2024",
    isFeatured: false,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop"
    ],
    tags: ["Fintech", "Dashboard", "UI/UX System", "Data Vis"],
    challenge: "Streamlining thousands of data points into a readable, non-fatiguing dark interface for traders.",
    approach: "Designed custom color-coded micro indicators and high-contrast typography hierarchy.",
    result: "Adopted by 50,000+ daily active fintech users with 99.4% user satisfaction score.",
    tools: ["Figma", "Design Systems", "React", "D3.js"],
    liveUrl: "https://example.com/flow"
  },
  {
    id: "lumen",
    name: "LUMEN",
    category: "Creative Brand • Branding / Web Design",
    shortDesc: "Complete visual identity and digital web experience for an ambient lighting and acoustic design studio.",
    fullDesc: "LUMEN captures the ethereal qualities of light and sound. The digital platform uses soft ambient gradients and fluid layout shifts to evoke atmosphere.",
    year: "2023",
    isFeatured: false,
    image: "https://images.unsplash.com/photo-1507499739999-097706ad8914?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1507499739999-097706ad8914?q=80&w=1200&auto=format&fit=crop"
    ],
    tags: ["Branding", "Web Design", "Lighting", "Identity"],
    challenge: "Conveying lighting ambiance digitally through screen RGB pixels.",
    approach: "Crafted soft glowing UI boundaries and interactive light control toggles on project preview cards.",
    result: "Won German Design Award for Brand Communications 2024.",
    tools: ["Figma", "Webflow", "CSS Shaders"],
    liveUrl: "https://example.com/lumen"
  }
];

export const SERVICES: Service[] = [
  {
    id: "web-design",
    title: "Web Design",
    description: "Modern websites designed around brand identity, usability, and conversion.",
    iconName: "Layout",
    highlights: ["Custom Typography", "Conversion Optimization", "Editorial Aesthetics", "Brand Integration"]
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    description: "Thoughtful interfaces and user experiences that make products intuitive and enjoyable.",
    iconName: "Figma",
    highlights: ["User Journey Mapping", "Wireframing & Prototyping", "Design Systems", "Usability Testing"]
  },
  {
    id: "creative-direction",
    title: "Creative Direction",
    description: "Visual systems and digital experiences that give brands a distinct personality.",
    iconName: "Compass",
    highlights: ["Art Direction", "Visual Identity", "Digital Strategy", "Interactive Concepts"]
  },
  {
    id: "responsive-design",
    title: "Responsive Design",
    description: "Interfaces that look and feel great across desktop, tablet, and mobile.",
    iconName: "Smartphone",
    highlights: ["Mobile-First Approach", "Fluid Layouts", "Touch Optimization", "Performance Tuning"]
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description: "Understand the brand, audience, goals, and requirements.",
    details: [
      "Stakeholder interviews & goal alignment",
      "Competitor analysis & visual positioning",
      "Audience persona identification",
      "Technical scope definition"
    ]
  },
  {
    step: "02",
    title: "Strategize",
    description: "Develop the visual direction, structure, and user experience.",
    details: [
      "Information architecture & sitemaps",
      "Wireframing & user flow optimization",
      "Moodboards & creative concepts",
      "Interactive strategy roadmap"
    ]
  },
  {
    step: "03",
    title: "Design",
    description: "Create the interface, visual system, and responsive layouts.",
    details: [
      "High-fidelity UI mockups",
      "Design tokens & typography hierarchy",
      "Motion design & micro-interactions",
      "Responsive component building"
    ]
  },
  {
    step: "04",
    title: "Refine",
    description: "Polish interactions, details, responsiveness, and final presentation.",
    details: [
      "Cross-device & browser testing",
      "Performance & accessibility audit",
      "Final interaction refinement",
      "Seamless launch preparation"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote: "Risih brought a completely fresh perspective to our website. The final design felt premium, intuitive, and exactly aligned with our brand.",
    author: "Elena Rostova",
    role: "Founder & Creative Director",
    company: "Aura Atelier",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    rating: 5
  },
  {
    id: "t2",
    quote: "Working with Risih was seamless from day one. He doesn't just design pretty screens; he understands user experience and business conversion deeply.",
    author: "Marcus Vance",
    role: "Head of Product",
    company: "Nova AI Labs",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    rating: 5
  },
  {
    id: "t3",
    quote: "The level of craft and attention to visual detail is remarkable. Our new architectural portfolio has already landed us major international clients.",
    author: "Sophie Lindqvist",
    role: "Principal Architect",
    company: "Vertex Design Studio",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop",
    rating: 5
  }
];
