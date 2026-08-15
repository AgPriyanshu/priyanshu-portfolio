// Single source of truth for every fact on the site. Edit here, not in components.

// TODO(priyanshu): fill these in — placeholders are clearly marked and must not ship.
export const SITE_URL = "https://priyanshuagarwal.dev";

export const profile = {
  name: "Priyanshu Agarwal",
  role: "Senior Full-Stack AI Engineer",
  location: "Bengaluru, India",
  availability: "Available for contract and consulting engagements",
  email: "priyanshu81212@gmail.com",
  phone: "+91-9997371300",
  headshot: "/priyanshu-agarwal.jpg",
  headshotWebp: "/priyanshu-agarwal.webp",
  resume: "/priyanshu-agarwal-resume.pdf",
  // Headline: the outcome, not the job title.
  headline:
    "I build AI products end to end — LLM orchestration, distributed backends, and the cloud infrastructure under them.",
  // The line that actually sells.
  pitch:
    "Founding engineer at Aereo — built the platform from scratch, scaled it to multiple enterprise clients, and now lead a team of 10 engineers across web, mobile, and platform.",
  credentials: [
    "5+ years",
    "Aereo SDE-3",
    "Granted patent",
    "Bengaluru, India — remote-friendly",
  ],
} as const;

export const links = {
  github: "https://github.com/", // TODO(priyanshu): real GitHub URL
  linkedin: "https://linkedin.com/in/", // TODO(priyanshu): real LinkedIn URL
  toptal: "", // TODO(priyanshu): Toptal profile URL once live
  call: "", // TODO(priyanshu): Cal.com or similar booking link
} as const;

export const metrics = [
  {
    value: "0→1",
    label: "Product built as founding engineer",
    detail: "Aereo platform, from nothing to multiple enterprise clients",
  },
  {
    value: "10",
    label: "Engineers led",
    detail: "Across web, mobile, and infrastructure platform pods",
  },
  {
    value: "90%",
    label: "AWS cost reduction",
    detail: "Redesigned distributed terrain-processing pipelines",
  },
  {
    value: "50K+",
    label: "Images per workflow",
    detail: "Production distributed photogrammetry systems",
  },
  {
    value: "1",
    label: "Granted patent",
    detail: "Geospatial data analytics architecture, Oct 2025",
  },
] as const;

export const services = [
  {
    title: "0→1 product delivery",
    body: "Taking a product from nothing to paying enterprise customers — frontend, backend, infrastructure, mobile launch, and the DevOps to keep it running. I've done this once end to end and then scaled it.",
    tags: ["Product architecture", "Full-stack", "Enterprise rollout"],
  },
  {
    title: "AI systems that survive production",
    body: "RAG pipelines, LangGraph agent orchestration, deterministic inference orchestration, and context management for constrained-context LLM systems — built to run reliably, not just demo well.",
    tags: ["LangChain", "LangGraph", "RAG", "vLLM", "pgvector"],
  },
  {
    title: "Distributed backends & data platforms",
    body: "Python, Django, and FastAPI services with async workflows, event-driven processing, and AWS Batch orchestration — designed for throughput at 50,000+ item scale without the cost curve to match.",
    tags: ["Python", "Django", "FastAPI", "AWS Batch", "PostgreSQL"],
  },
  {
    title: "Cloud infrastructure & deployment",
    body: "Terraform from scratch, Kubernetes, hardened AWS networking, and CI/CD that holds up — including fully air-gapped on-premise deployments for enterprises that can't use public cloud.",
    tags: ["Terraform", "Kubernetes", "AWS", "Docker", "GitLab CI/CD"],
  },
  {
    title: "Engineering leadership",
    body: "Leading 10 engineers across three pods: architecture and technical direction, cross-functional delivery, hiring and interviewing across SDE and DevOps pipelines, and structured onboarding and mentoring from SDE-1 to SDE-3.",
    tags: ["Tech leadership", "Hiring", "Mentoring", "Delivery"],
  },
] as const;

export const experience = [
  {
    company: "Aereo",
    role: "Senior Software Development Engineer (SDE-3)",
    period: "Jul 2024 — Present",
    location: "Bengaluru, Karnataka",
    summary:
      "Lead engineering execution across Aereo Cloud Web, Aereo Go Mobile, and the Infrastructure Platform team — 10 engineers plus a Data Science team — driving architecture, technical direction, and cross-functional delivery.",
    highlights: [
      "Led and shipped Aereo Go v1, the company's first dedicated mobile product, from inception to production launch.",
      "Architected Aereo Cloud-in-a-Box for secure air-gapped enterprise deployments on Kubernetes-based on-premise infrastructure.",
      "Built production AI assistant workflows using LangChain, LangGraph, and RAG pipelines over geospatial datasets.",
      "Established structured onboarding through Aereo LMS; conducted interviews and mentored engineers across SDE-1 to SDE-3 and DevOps hiring pipelines.",
    ],
  },
  {
    company: "Aereo",
    role: "Software Development Engineer (SDE-2)",
    period: "May 2022 — Jul 2024",
    location: "Bengaluru, Karnataka",
    summary:
      "Scaled the platform to major enterprise customers while rebuilding the infrastructure and processing pipelines underneath it.",
    highlights: [
      "Delivered 10+ major features in 3 months for enterprise onboarding of a state-owned mining enterprise.",
      "Reduced terrain-processing AWS costs by 90% by redesigning distributed synchronization pipelines.",
      "Architected and deployed Terraform IaC from scratch covering ECS, RDS Multi-AZ, EC2, CloudFront, NAT Gateway, and Secrets Manager.",
      "Improved deployment turnaround by 50% with autoscaled GitLab Runner infrastructure sustaining 10–15 parallel pipelines.",
    ],
  },
  {
    company: "Aereo",
    role: "Software Development Engineer (SDE-1) — founding engineering member",
    period: "Sep 2021 — May 2022",
    location: "Bengaluru, Karnataka",
    summary:
      "Joined at the start and built the platform from scratch, establishing the architecture the team still works in.",
    highlights: [
      "Unblocked a major steel enterprise deployment with self-hosted geospatial delivery satisfying government data residency requirements.",
      "Built terrain tile generation systems, COG generators, MBTiles extraction workflows, and vector tile servers.",
      "Designed foundational event-driven AWS Batch job orchestration systems.",
      "Architected foundational frontend systems adopted as team-wide engineering standards; published the team's first private npm module (@aus-platform/cesium).",
    ],
  },
  {
    company: "SalesHandy",
    role: "Software Engineer",
    period: "Jan 2021 — Aug 2021",
    location: "Ahmedabad, Gujarat",
    summary:
      "Backend APIs and distributed campaign management workflows for a high-traffic SaaS product.",
    highlights: [
      "Built backend APIs and distributed campaign workflows using NestJS, TypeORM, and PostgreSQL.",
      "Optimized high-traffic SQL queries, reducing production database load and improving API responsiveness.",
      "Introduced automated testing infrastructure with Jest, improving deployment reliability.",
    ],
  },
] as const;

export const patent = {
  title: "A System For Geospatial Data Analytics And A Method Thereof",
  detail:
    "Co-invented the core backend architecture of a distributed geospatial analytics platform.",
  date: "Granted Oct 2025",
  // Must be shared as "anyone with the link" in Drive, or visitors hit a request-access wall.
  url: "https://drive.google.com/file/d/1gI2dCuYT05N34-kX-UQguY1Gpa0Cb_jk/view",
} as const;

export const award = {
  title: "Spotlight Award — Aereo",
  detail:
    "Recognized for contributions to backend scalability, distributed systems reliability, and enterprise platform delivery.",
  date: "Sep 2022",
  url: "",
} as const;

export const techStack = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL"] },
  {
    group: "Backend",
    items: ["Django", "FastAPI", "NestJS", "REST APIs", "Microservices"],
  },
  {
    group: "Distributed systems",
    items: [
      "AWS Batch",
      "Async workflows",
      "Distributed processing",
      "Event-driven systems",
    ],
  },
  {
    group: "Cloud & infrastructure",
    items: ["AWS", "Kubernetes", "Terraform", "Docker", "GitLab CI/CD"],
  },
  { group: "Databases", items: ["PostgreSQL", "PostGIS", "Redis", "pgvector"] },
  { group: "AI / LLM systems", items: ["LangChain", "LangGraph", "RAG", "vLLM", "PyTorch"] },
  { group: "Frontend", items: ["React", "TypeScript", "Redux", "CesiumJS"] },
] as const;

export const education = {
  school: "S.G.T.B Khalsa College, Delhi",
  degree: "B.Sc (Hons) Computer Science",
  period: "Jul 2017 — Oct 2020",
} as const;
