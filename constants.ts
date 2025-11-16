import { Experience, Project, SkillCategory, Education } from './types';

export const NAME = "Ganga Dinesh";
export const TITLE = "Python Developer";
export const LOCATION = "Chennai, India";

export const CONTACT_INFO = {
  phone: "9645453569",
  email: "gangadinesh95@gmail.com",
  linkedin: "https://www.linkedin.com/in/ganga-dinesh-b37006133",
};

export const PROFESSIONAL_SUMMARY = "Accomplished Python Developer with over 3 years of experience architecting and delivering high-performance backend systems. Expert in Django and FastAPI, with a strong command of RESTful API design and microservices. Proven ability to drive technical projects from concept to deployment, integrate complex ML pipelines, and optimize database performance to support scalable, enterprise-grade applications.";

export const EXPERIENCES: Experience[] = [
  {
    role: "Senior Python Developer",
    company: "DSAT Global",
    period: "October 2024 – Present",
    location: "Chennai",
    description: [
      "Architected and maintained mission-critical logistics systems, significantly improving delivery workflow efficiency.",
      "Engineered scalable microservices using FastAPI and Docker, deployed on AWS to handle high-volume traffic.",
      "Developed and secured RESTful APIs for real-time integration with inventory and third-party tracking systems.",
      "Spearheaded initiatives for performance tuning and code optimization, reducing latency and enhancing system stability."
    ],
    technologies: ["Python", "FastAPI", "Docker", "AWS", "PostgreSQL", "REST APIs"]
  },
  {
    role: "Python Developer",
    company: "Retech Solutions",
    period: "January 2022 – July 2024",
    location: "Chennai",
    description: [
      "Delivered robust Python backend solutions for a diverse portfolio of client projects in a fast-paced, service-based environment.",
      "Developed and maintained full-featured, enterprise-grade applications using Django and FastAPI.",
      "Successfully integrated machine learning models into production environments to automate complex analytics workflows.",
      "Optimized data models and queries in PostgreSQL and MySQL, leading to measurable improvements in application speed and reliability.",
      "Collaborated with client-side teams to architect scalable backend systems and ensure timely project delivery."
    ],
    technologies: ["Python", "Django", "FastAPI", "PostgreSQL", "MySQL", "ML Integration", "Celery"]
  }
];

export const PROJECTS: Project[] = [
  {
    name: "PlanD",
    subtitle: "Route Optimization Application",
    description: "Engineered a comprehensive delivery optimization system featuring a React-based frontend and a scalable backend powered by REST APIs and MongoDB. The application leverages Here Maps and Open Street Maps for advanced geospatial analysis to dynamically plan routes, minimizing transit time and improving logistics efficiency.",
    technologies: ["React", "FastAPI", "MongoDB", "REST APIs", "Here Maps", "Open Street Maps"],
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    name: "Alkanz",
    subtitle: "Gold Sales Application",
    description: "Developed the backend infrastructure for a secure gold sales application using REST APIs. The robust stack includes PostgreSQL for data persistence, Redis for caching, and Celery for handling asynchronous tasks, ensuring secure transaction management and user authentication.",
    technologies: ["Python", "PostgreSQL", "Redis", "Celery", "REST APIs", "Security"],
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    name: "DMS",
    subtitle: "Dock Management System",
    description: "Designed and implemented a real-time Dock Management System as a microservice for scheduling vehicle arrivals and departures. This event-driven architecture, built with FastAPI and Kafka, ensures efficient dock utilization and minimizes wait times. PostgreSQL provides a reliable data store for all scheduling information.",
    technologies: ["FastAPI", "Kafka", "PostgreSQL", "Microservice", "Event-driven Architecture", "Docker"],
    liveUrl: "#",
    sourceUrl: "#"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming & Frameworks",
    skills: ["Python", "Django", "FastAPI", "Flask (basic)", "REST API Design"]
  },
  {
    title: "Databases & ORMs",
    skills: ["PostgreSQL", "MySQL", "SQLAlchemy", "Django ORM", "MongoDB"]
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS (EC2, S3, Lambda)", "Docker", "Kubernetes (basic)", "CI/CD"]
  },
  {
    title: "Messaging, Caching & Processing",
    skills: ["Redis", "Kafka", "Celery", "Event-driven Architecture"]
  },
  {
    title: "Machine Learning",
    skills: ["Model Integration", "ML Pipelines", "Data Analysis"]
  }
];

export const EDUCATION: Education = {
  institution: "Government Engineering College, Thrissur",
  degree: "Bachelor of Technology (B.Tech) in Computer Science",
  period: "2014 – 2018",
  cgpa: "CGPA: 6.4"
};

export const LANGUAGES = ["English", "Malayalam", "Tamil"];