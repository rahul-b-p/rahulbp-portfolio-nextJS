import { IAboutPara } from "@/interfaces/about";

const description: IAboutPara[] = [
  {
    paragraph:
      "I am a Software Engineer with over two years of hands-on experience designing, building, and scaling backend and full-stack web applications. At Flycatch Infotech Pvt. Ltd., I take end-to-end ownership of complex enterprise modules—spanning Java 21, Spring Boot 3, Node.js, TypeScript, and Express on the backend, alongside Next.js and React on the frontend.",
  },
  {
    paragraph:
      "My work focuses on microservice architecture, event-driven workflows, REST API engineering (idempotency, pagination, versioning, rate limiting), N+1 query optimization, and relational/NoSQL databases including PostgreSQL, MySQL, and MongoDB. I also build reusable packages, custom AI agent workflows, and production observability routines with Grafana to keep engineering delivery clean, maintainable, and fast.",
  },
];

export default {
  title: "PROFESSIONAL PROFILE",
  subTitle:
    "Engineering resilient backend systems and modern full-stack web applications.",
  tagLine: "Full-Stack & Backend Software Engineer (Java / Spring Boot / Node.js)",
  image: "/images/profile.webp",
  description,
};
