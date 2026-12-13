import { IExperience } from "@/interfaces/experience";

const experienceSet: IExperience[] = [
  {
    company: "Flycatch Infotech Pvt. Ltd.",
    position: "Junior Software Engineer",
    location: "Kakkanad, Kochi",
    period: "Nov 2024 - Present",
    description:
      "Leading end-to-end backend and full-stack development across enterprise platforms using Java 21, Spring Boot 3, Node.js, TypeScript, Express, Next.js, and PostgreSQL. Engineered an Integrated Aviation ERP and Air Medical Evacuation system (microservices, ZATCA-integrated invoicing, HRMS, audit history, automated email reporting) and an Educational Listing & Management Platform (Algolia search, queue-based RDBMS sync, Razorpay integration). Optimized slow APIs from 1–1.5s down to 300–500ms, authored reusable authentication modules (JWT, OAuth2, 2FA), and handled production log analysis and RCA via Grafana.",
  },
  {
    company: "Luminar Technolab",
    position: "MEARN Full Stack Developer Trainee",
    location: "Kochi, Kerala",
    period: "Feb 2024 - Aug 2024",
    description:
      "Built full-stack web applications using MongoDB, Express.js, React, Redux Toolkit, and Node.js. Developed RESTful APIs with JWT authentication, role-based access control, media uploads, and cloud deployments on Vercel and Render.",
  },
];

export default {
  title: "EXPERIENCE",
  subTitle: "Delivering Scalable Systems Through End-to-End Engineering",
  experienceSet,
};
