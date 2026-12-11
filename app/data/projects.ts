export type ProjectCategory = "Professional" | "Personal Project";

export interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
  features: string[];
  category: ProjectCategory;
  company?: string;
}

export const projects: Project[] = [
  // ── Professional Experience Projects (Valoriz Digital) ──
  {
    title: "MAGRABi UAE",
    description:
      "Leading luxury eyewear retail chain in the UAE — developed responsive and interactive web interfaces for the e-commerce platform.",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    github: "#",
    live: "https://www.magrabi.com/ae-en/",
    features: [
      "Developed responsive and interactive web interfaces for the luxury eyewear retail platform.",
      "Converted Figma designs into production-ready user interfaces across devices.",
      "Implemented smooth scrolling, animations, and interactive UI elements.",
      "Integrated frontend interfaces with dynamic data rendering APIs.",
    ],
    category: "Professional",
    company: "Valoriz Digital",
  },

  // ── Personal / Academic Projects ──
  {
    title: "AURA | Anti-Ragging Solution Platform",
    description:
      "Full-stack complaint management system with secure authentication and role-based access control.",
    tech: ["React", "Node.js", "MySQL"],
    github: "#",
    live: "https://antiragging-solution-website-jjep.vercel.app/",
    features: [
      "Full-stack complaint management platform",
      "Secure role-based authentication system",
      "Responsive React dashboard and UI",
      "Node.js APIs for real-time data handling",
      "Efficient complaint tracking and reporting",
    ],
    category: "Personal Project",
  },
  {
    title: "Smart Resume Analyzer",
    description:
      "Resume parsing and skill analysis platform with intelligent recommendations.",
    tech: ["Python", "Django", "PyPDF2", "MySQL"],
    github: "#",
    live: "https://smart-resume-analyzer-ootc.onrender.com/",
    features: [
      "Extracts and analyzes resume data from PDFs",
      "Detects skills using keyword-based matching",
      "Scores resumes based on identified skills",
      "Suggests missing skills and suitable job roles",
      "Built with Django authentication and file upload",
    ],
    category: "Personal Project",
  },

  {
    title: "Dreamscape – An Immersive 3D Interactive Experience",
    description:
      "Dreamscape is a creative, immersive 3D interactive web experience designed to take visitors into a visually rich fantasy world. It focuses on interactive 3D environments, smooth animations, cinematic visual effects, and an engaging user experience.",
    tech: [
      "React",
      "React Three Fiber",
      "Three.js",
      "React Three Drei",
      "GLSL Shaders",
      "WebGL",
      "JavaScript",
      "Tailwind CSS",
    ],
    github: "#",
    live: "https://dreamscape-d5wa.vercel.app",
    features: [
      "Interactive 3D environments.",
      "Immersive visual storytelling.",
      "Custom GLSL shader effects.",
      "Animated 3D elements and environments.",
      "Smooth transitions and visual interactions.",
      "Creative use of Three.js and WebGL.",
    ],
    category: "Personal Project",
  },
  {
    title: "Storly – E-commerce Frontend Website",
    description:
      "Storly is a modern, responsive e-commerce frontend website built using Tailwind CSS. It features a clean shopping interface with visually appealing product layouts, promotional banners, category sections, product cards, and responsive page designs.",
    tech: ["HTML5", "Tailwind CSS", "JavaScript"],
    github: "#",
    live: "https://storly-ecommerce.vercel.app",
    features: [
      "Modern e-commerce UI design.",
      "Responsive layouts for different screen sizes.",
      "Product listing and category sections.",
      "Promotional banners and offer sections.",
      "Clean and consistent styling.",
      "Built using Tailwind CSS utility classes.",
    ],
    category: "Personal Project",
  },
];