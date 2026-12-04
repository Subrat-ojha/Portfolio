import type { Project } from "@/config/types";

export const projectsSectionConfig = {
  title: "Work",
  liveButtonLabel: "Live site",
  sourceButtonLabel: "Source code",
};

export const projectsConfig: Project[] = [
  {
    id: "danni",
    title: "Danni",
    tagline: "Vehicle insurance workflows, end to end",
    description:
      "REST APIs for quotes, policy purchase, renewals, and instalment plans on the Danni platform.",
    content:
      "At IbaseIT I build and maintain the workflows behind Danni: quote generation, policy purchase, renewal, and instalment plans. I have delivered MBI, GAP, and SMART product setups for client implementations, carried a third-party AJR upgrade across eleven modules, and built an AI-assisted RAG pipeline that standardises reusable configuration and API artifacts.",
    image: "/projects/danni.svg",
    imageAlt: "Danni project cover",
    imageTone: "dark",
    year: 2025,
    status: "shipped",
    category: "Insurance",
    tags: ["Java", "Spring Boot", "REST APIs", "RAG"],
    order: 1,
    enabled: true,
  },
  {
    id: "shipcommerce",
    title: "ShipCommerce",
    tagline: "A correctness-first commerce backend",
    description:
      "A 19-module Java system covering catalog, checkout, payments, orders, returns, and settlements.",
    content:
      "ShipCommerce is built across 19 Maven modules with Kafka, transactional outbox and inbox, idempotent checkout, TTL stock reservations, payment reconciliation, and a double-entry ledger. PostgreSQL, Redis, and Kafka run through Docker Compose, with Flyway, JUnit, Testcontainers, ArchUnit, and k6 covering the critical flows.",
    image: "/projects/shipcommerce.svg",
    imageAlt: "ShipCommerce project cover",
    imageTone: "dark",
    year: 2025,
    status: "shipped",
    category: "Commerce",
    tags: ["Java 21", "Spring Boot", "Kafka", "PostgreSQL", "Redis"],
    order: 2,
    enabled: true,
  },
  {
    id: "resumexpert",
    title: "ResumeXpert",
    tagline: "AI that tailors a resume to the job",
    description:
      "A live platform for job-description tailoring, ATS keywords, application tracking, and interview prep.",
    content:
      "ResumeXpert is an AI-powered resume platform built with Spring Boot, Spring AI, LangChain4j, and React. It supports resume upload and management, job discovery and application tracking, ATS-focused keyword recommendations, visible optimisation results, and AI-generated interview preparation.",
    image: "/projects/resumexpert.svg",
    imageAlt: "ResumeXpert project cover",
    imageTone: "dark",
    liveUrl: "https://resumexpert.ai",
    year: 2025,
    status: "shipped",
    category: "AI",
    tags: ["Spring Boot", "Spring AI", "LangChain4j", "React"],
    order: 3,
    enabled: true,
  },
  {
    id: "hospital-management",
    title: "Hospital Management System",
    tagline: "Appointments that respect availability",
    description:
      "Core Java and Spring Boot versions with database-backed patient and doctor records.",
    content:
      "Two implementations, one in Core Java with JDBC and one with Spring Boot and Spring Data JPA, both with database-backed CRUD for patient and doctor records. Appointment scheduling checks doctor availability first to reduce conflicts and improve coordination.",
    image: "/projects/hospital.svg",
    imageAlt: "Hospital Management System project cover",
    imageTone: "dark",
    githubUrl:
      "https://github.com/Subrat-ojha/Hospital-Management-System",
    year: 2024,
    status: "shipped",
    category: "Healthcare",
    tags: ["Java", "Spring Boot", "JPA", "Oracle"],
    order: 4,
    enabled: true,
  },
  {
    id: "multithreaded-web-server",
    title: "MultiThreaded Web Server",
    tagline: "A socket server built for concurrency",
    description:
      "A Java server handling 100+ simultaneous connections with thread-per-connection processing.",
    content:
      "A Java socket server built to understand concurrency from the inside: thread-per-connection processing, explicit synchronisation, and exception handling for the cases that make production servers interesting.",
    image: "/projects/webserver.svg",
    imageAlt: "MultiThreaded Web Server project cover",
    imageTone: "dark",
    githubUrl:
      "https://github.com/Subrat-ojha/MultiThreaded-WebServer",
    year: 2024,
    status: "shipped",
    category: "Systems",
    tags: ["Java", "Sockets", "Concurrency"],
    order: 5,
    enabled: true,
  },
];
