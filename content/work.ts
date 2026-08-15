// Case studies. Client names are deliberately anonymized. See README.

export type WorkSection = {
  heading: string;
  body?: string;
  bullets?: readonly string[];
};

export type WorkItem = {
  slug: string;
  title: string;
  kind: "narrative" | "technical";
  teaser: string;
  metric: string;
  metricLabel: string;
  stack: readonly string[];
  sections: readonly WorkSection[];
};

export const work: readonly WorkItem[] = [
  {
    slug: "zero-to-one",
    title: "Building a geospatial platform from zero",
    kind: "narrative",
    teaser:
      "Joined as a founding engineering member, built the platform from scratch, and scaled it to multiple enterprise clients.",
    metric: "0→1",
    metricLabel: "Then multiple enterprise clients",
    stack: ["Python", "Django", "React", "CesiumJS", "AWS", "PostGIS"],
    sections: [
      {
        heading: "The starting point",
        body: "I joined Aereo as one of the founding engineering members. There was no platform yet: no frontend architecture, no processing pipeline, no deployment story. Over the following four years I helped build all three, and the architecture decisions made in those first months are still the ones the team works inside today.",
      },
      {
        heading: "What I built in the first year",
        bullets: [
          "Foundational frontend architecture, later adopted as the team-wide engineering standard.",
          "The team's first shared internal frontend module for scalable geospatial rendering.",
          "Terrain tile generation systems, COG generators, MBTiles extraction workflows, and vector tile servers, benchmarking EC2 instance types for the performance-per-cost tradeoff rather than guessing.",
          "Foundational event-driven AWS Batch job orchestration, and an S3-to-S3 export Lambda enabling ORI/DSM data portability across processing and analytics platforms.",
        ],
      },
      {
        heading: "Then making it survive real customers",
        body: "Building v1 is the easy half. The platform then had to hold up under enterprise procurement, government data residency rules, and customers whose sites had no reliable internet. I single-handedly managed infrastructure communication and the v1 rollout for a major steel enterprise, implementing self-hosted geospatial delivery that satisfied their data residency requirements, a deployment that would otherwise have been blocked outright.",
      },
      {
        heading: "Shipping a second product on top",
        body: "In 2024 I led and shipped the company's first dedicated mobile product, coordinating backend, mobile, and DevOps teams from inception through production launch. Same pattern as the platform itself: no existing product, a cross-functional team, and a launch date.",
      },
      {
        heading: "Why this matters if you're hiring",
        body: "Most engineers you can hire have worked inside a product that already existed. If yours doesn't exist yet, or exists as a prototype that won't survive its first real customer, the relevant question is whether someone has carried that specific weight before: choosing the architecture, building it, and then being there when enterprise customers stress it. I have, once, all the way through.",
      },
    ],
  },
  {
    slug: "air-gapped-deployment",
    title: "Air-gapped enterprise deployment",
    kind: "technical",
    teaser:
      "Enterprise customers who could not touch the public cloud still needed the full platform. So it had to ship to them.",
    metric: "Air-gapped",
    metricLabel: "Full platform, zero public cloud",
    stack: ["Kubernetes", "Docker", "Python", "Django", "Terraform"],
    sections: [
      {
        heading: "Problem",
        body: "Mining customers in the Gulf region needed the full analytics platform, but security policy ruled out any public cloud dependency. The product assumed AWS everywhere: object storage, batch compute, managed databases. Without an answer, these deals could not close.",
      },
      {
        heading: "Constraints",
        bullets: [
          "Fully air-gapped: no outbound internet at runtime, no cloud control plane.",
          "Customer-operated hardware with no cloud-native managed services available.",
          "The same codebase had to keep serving existing cloud customers, so a fork was not acceptable.",
        ],
      },
      {
        heading: "What I built",
        body: "I architected and delivered a self-contained, Kubernetes-based on-premise deployment package with cloud-agnostic runtime abstractions. The centerpiece is a cloud abstraction layer that unifies AWS, Azure, and Kubernetes integrations behind a single backend interface, so application code targets one contract and the deployment target becomes configuration rather than a code path.",
        bullets: [
          "A cloud abstraction layer unifying three cloud backends behind one interface.",
          "Kubernetes-based on-premise infrastructure replacing managed cloud services.",
          "Cloud-agnostic runtime abstractions that removed direct platform coupling from application code.",
        ],
      },
      {
        heading: "Result",
        body: "Secure air-gapped enterprise deployments became possible without forking the product. The same release ships to public-cloud and fully isolated on-premise customers, and platform coupling across the backend dropped substantially as a side effect.",
      },
    ],
  },
  {
    slug: "ai-assistant-workflows",
    title: "Production AI workflows on constrained hardware",
    kind: "technical",
    teaser:
      "LLM features that had to be reliable, explainable, and run on on-premise GPUs with no cloud inference.",
    metric: "RAG + agents",
    metricLabel: "Running on customer on-prem GPUs",
    stack: ["LangChain", "LangGraph", "RAG", "vLLM", "pgvector", "Docker"],
    sections: [
      {
        heading: "Problem",
        body: "Enterprise customers wanted AI assistance over their geospatial data: natural-language querying, automated hazard and risk analysis, detection workflows. Two things made this harder than a typical LLM feature: the answers had to be trustworthy enough to act on operationally, and for on-premise customers there was no cloud inference endpoint to call.",
      },
      {
        heading: "Constraints",
        bullets: [
          "Non-deterministic model output was unacceptable for workflows customers make operational decisions from.",
          "Geospatial context routinely exceeded usable context windows.",
          "On-premise deployments meant constrained GPU hardware and no external inference API.",
        ],
      },
      {
        heading: "What I built",
        body: "I built production AI assistant workflows using LangChain, LangGraph, and RAG pipelines over geospatial datasets, and designed deterministic inference orchestration so that the parts of a workflow requiring reliability are structured graph steps rather than free-form model discretion. Alongside it I designed context management workflows for constrained-context LLM systems, keeping retrieval relevant instead of merely large.",
        bullets: [
          "RAG pipelines over geospatial datasets, with pgvector for retrieval.",
          "LangGraph orchestration with deterministic step boundaries around the parts that must not vary.",
          "Context management for constrained-context systems.",
          "A Docker-outside-Docker GPU proof of concept enabling AI workloads to run on constrained on-premise infrastructure.",
        ],
      },
      {
        heading: "Result",
        body: "I led a cross-functional team of 6 engineers and a Data Science team to deliver two AI features end to end: automated hazard and risk analysis, and an object-detection workflow. Both run in production, including for customers with no cloud connectivity at all.",
      },
    ],
  },
  {
    slug: "distributed-photogrammetry",
    title: "Cutting distributed processing costs by 90%",
    kind: "technical",
    teaser:
      "Terrain processing worked, but the AWS bill scaled with it and 50GB+ jobs were failing in production.",
    metric: "90%",
    metricLabel: "AWS cost reduction",
    stack: ["Python", "AWS Batch", "S3", "Multiprocessing", "PostGIS"],
    sections: [
      {
        heading: "Problem",
        body: "The distributed photogrammetry pipeline handled workflows of 50,000+ high-resolution images, and cost grew in step with usage. Worse, the largest jobs, 50GB+ orthomosaic processing, were failing outright in production, which meant the biggest customers hit the worst reliability.",
      },
      {
        heading: "Constraints",
        bullets: [
          "Existing pipelines depended on EFS as a caching layer, which dominated both cost and I/O contention.",
          "Rewrites had to land without interrupting customer processing already in flight.",
          "Throughput could not regress in exchange for the cost saving.",
        ],
      },
      {
        heading: "What I built",
        body: "I redesigned the distributed synchronization pipelines around multiprocessing, threaded workers, and direct S3 streaming, eliminating the EFS caching layer entirely rather than trying to tune it. Data moves straight between S3 and the workers, so the intermediate storage tier and its cost disappear together.",
        bullets: [
          "Direct S3 streaming replacing EFS-backed caching.",
          "Multiprocessing and threaded worker orchestration for parallel throughput.",
          "Resolved the production failures affecting 50GB+ orthomosaic processing and terrain generation.",
        ],
      },
      {
        heading: "Result",
        body: "AWS terrain-processing costs dropped by 90%, the 50GB+ job class stopped failing, and throughput, scalability, and operational reliability all improved across the production system.",
      },
    ],
  },
  {
    slug: "terraform-platform",
    title: "Infrastructure and CI/CD from scratch",
    kind: "technical",
    teaser:
      "No IaC, manual provisioning, and a deployment pipeline that could not keep up with the team.",
    metric: "97%",
    metricLabel: "Faster environment provisioning",
    stack: ["Terraform", "AWS", "ECS", "GitLab CI/CD", "Docker"],
    sections: [
      {
        heading: "Problem",
        body: "Environments were provisioned by hand, which made every new enterprise deployment slow and inconsistent, and the shared CI runners could not sustain the team's pipeline volume. Both problems compounded as headcount and customer count grew.",
      },
      {
        heading: "Constraints",
        bullets: [
          "Production AWS network was exposed in ways that had to be closed without downtime.",
          "Multiple environments had to be reproducible rather than hand-tuned one-offs.",
          "VAPT findings had to be resolved across distributed backend services.",
        ],
      },
      {
        heading: "What I built",
        bullets: [
          "Terraform IaC from scratch covering ECS, RDS Multi-AZ, EC2, CloudFront, NAT Gateway, and Secrets Manager.",
          "Hardened the production AWS network with private subnets, jump servers, and IAM policies eliminating public access exposure.",
          "Reusable multi-environment provisioning workflows wired into CI/CD deployment.",
          "Autoscaled self-hosted GitLab Runner infrastructure sustaining 10 to 15 parallel pipelines.",
          "End-to-end testing infrastructure with dedicated CI/CD integration, catching regressions before enterprise releases.",
        ],
      },
      {
        heading: "Result",
        body: "Infrastructure provisioning time dropped by 97% and deployment turnaround improved by 50%. New enterprise environments became a repeatable operation instead of a project, and public access exposure was eliminated from the production network.",
      },
    ],
  },
  {
    slug: "engineering-leadership",
    title: "Leading 10 engineers across three pods",
    kind: "narrative",
    teaser:
      "For clients who need someone to run the team, not just write the code.",
    metric: "10",
    metricLabel: "Engineers across 3 pods",
    stack: ["Architecture", "Hiring", "Mentoring", "Delivery"],
    sections: [
      {
        heading: "Scope",
        body: "At SDE-3 I lead engineering execution across three pods (web platform, mobile, and infrastructure) covering 10 engineers plus a Data Science team. That means owning architecture and technical direction across backend, frontend, and platform simultaneously, and being accountable for cross-functional delivery rather than for my own output alone.",
      },
      {
        heading: "How I actually run a team",
        bullets: [
          "Architecture and technical direction set explicitly, so engineers can make local decisions without waiting on me.",
          "Cross-functional delivery coordinated across backend, mobile, frontend, DevOps, and Data Science. The mobile product launch ran this way end to end.",
          "Hiring and interviewing across both SDE and DevOps pipelines.",
          "Structured onboarding built through an internal learning platform, so ramp-up does not depend on who happens to be free that week.",
          "Mentoring across the SDE-1 to SDE-3 range, including engineers who have since taken ownership of their own areas.",
        ],
      },
      {
        heading: "Still hands-on",
        body: "The leadership scope has not replaced the engineering. In the same period I architected the air-gapped deployment package, built the production LangGraph and RAG workflows, and shipped the company's first mobile product. I lead teams as someone who is still writing and reviewing the code, which is usually what clients mean when they say they want a technical lead rather than a manager.",
      },
      {
        heading: "What this looks like for you",
        body: "This is the profile to hire when you have engineers but no technical direction, when a team needs to ship something cross-functional against a deadline, or when you want someone who can both design the architecture and get a team to build it. Fractional tech lead, engineering manager for an in-house team, or lead of an assembled pod. I've done the equivalent of all three.",
      },
    ],
  },
];

export function getWork(slug: string) {
  return work.find((item) => item.slug === slug);
}
