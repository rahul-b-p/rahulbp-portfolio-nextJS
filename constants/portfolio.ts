import { IProject } from "@/interfaces/portfolio";

export enum PortfolioCategories {
  ALL = "All",
  FULLSTACK = "Full Stack",
  NODE = "NodeJS",
  REACT = "React",
  MERN = "MERN",
}

const projectSet: IProject[] = [
  {
    id: 1,
    title: "VoiceDesk Web Application",
    category: PortfolioCategories.FULLSTACK,
    image: "/placeholder.svg",
    link: "https://github.com/rahul-b-p/voice-desk-web-application",
    description:
      "Full-stack monorepo featuring a Next.js/React web frontend and a Jest-tested backend API with tenant guards, ticket management, SLA tracking, audio feedback processing, audit scoring, and notifications.",
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "Jest"],
  },
  {
    id: 2,
    title: "Auth Core (@flycatch/auth-core)",
    category: PortfolioCategories.NODE,
    image: "/placeholder.svg",
    link: "https://github.com/rahul-b-p",
    description:
      "Reusable npm authentication package supporting JWT, session management, OAuth2, and two-factor authentication across Express and Next.js applications.",
    techStack: ["TypeScript", "Node.js", "Express", "Next.js", "OAuth2 / 2FA"],
  },
  {
    id: 3,
    title: "Edutrak — Student Progress System",
    category: PortfolioCategories.MERN,
    image: "/images/portfolio/edutrak.webp",
    link: "https://edutrak-student-progress-system.vercel.app/",
    description:
      "MERN stack student progress platform featuring teacher CRUD workflows, student dashboards, Chart.js analytics, PDF report generation, JWT auth, and Nodemailer alerts.",
    techStack: ["MongoDB", "Express", "React", "Node.js", "Chart.js"],
  },
  {
    id: 4,
    title: "Attendance Management System",
    category: PortfolioCategories.NODE,
    image: "/images/portfolio/punching.webp",
    link: "https://github.com/rahul-b-p/AttendanceManagementSystem-Punching",
    description:
      "Node.js and Express backend tracking employee attendance with international clocks, local time-zone recording, custom RBAC roles, and location verification.",
    techStack: ["Node.js", "Express", "MongoDB", "RBAC"],
  },
  {
    id: 5,
    title: "Healthcare Management API",
    category: PortfolioCategories.NODE,
    image: "/images/portfolio/helthcare.webp",
    link: "https://github.com/rahul-b-p/healthcare-management",
    description:
      "RESTful healthcare appointment and medical summary service documented with OpenAPI/Swagger, featuring JWT role-based access and audit logs.",
    techStack: ["Node.js", "Express", "MongoDB", "Swagger", "JWT"],
  },
  {
    id: 6,
    title: "News Admin Dashboard",
    category: PortfolioCategories.REACT,
    image: "/images/portfolio/newsAdmin.webp",
    link: "https://newsadmin-frontend-2x66.vercel.app/",
    description:
      "Category-filtered editorial dashboard built with React for managing and publishing multi-topic news feeds.",
    techStack: ["React", "JavaScript", "REST API"],
  },
  {
    id: 7,
    title: "e-Kart Storefront",
    category: PortfolioCategories.REACT,
    image: "/images/portfolio/eKart.webp",
    link: "https://e-kart-reduxtoolkit-demo.vercel.app/",
    description:
      "E-commerce storefront demonstrating Redux Toolkit state management for product browsing, wishlist, and cart workflows.",
    techStack: ["React", "Redux Toolkit", "Tailwind CSS"],
  },
  {
    id: 8,
    title: "Media Player",
    category: PortfolioCategories.REACT,
    image: "/images/portfolio/mediaPlayer.webp",
    link: "https://mediaplayer-9qzdfqgl3-rahul-b-ps-projects.vercel.app/",
    description:
      "Web media player application supporting categorized video playback, custom playlists, and watch history tracking.",
    techStack: ["React", "JSON Server", "Bootstrap"],
  },
];

export default {
  title: "PORTFOLIO",
  subTitle: "A Showcase of My Production Systems, Packages, and Full-Stack Projects",
  projectSet,
};
