export type Project = {
  slug: string
  name: string
  category: "Professional" | "Academic"
  description: string
  stack: string[]
  contributions: string[]
  repository?: string
}

export const projects = [
  {
    slug: "inventory-shipment-tracking",
    name: "Inventory & Shipment Tracking",
    category: "Professional",
    description: "An inventory and logistics backend with QR tracking, AI-assisted product scanning, and shipment lifecycle automation.",
    stack: ["Node.js", "Express", "MySQL", "Gemini API", "JWT"],
    contributions: [
      "Modeled inventory states and location-level access controls.",
      "Implemented audit events, scheduled updates and transactional reconciliation.",
      "Integrated AI-assisted mapping of unstructured product information.",
    ],
  },
  {
    slug: "payment-gateway-integration",
    name: "Custom Payment Gateway Integration",
    category: "Professional",
    description: "A standalone service connecting payment initiation and transaction processing to an external business platform.",
    stack: ["Node.js", "Express", "REST APIs", "Linux"],
    contributions: [
      "Implemented API communication between payment services and a business platform.",
      "Deployed the service behind an Nginx reverse proxy.",
    ],
  },
  {
    slug: "flight-review-automation",
    name: "Flight Review Automation",
    category: "Professional",
    description: "Booking-related APIs, flight-data mapping and scheduled review invitations.",
    stack: ["Node.js", "MySQL", "Webhooks", "Automation"],
    contributions: [
      "Designed relational airline, airport and scheduled job schemas.",
      "Implemented webhook processing, booking endpoints and deployment workflows.",
    ],
  },
  {
    slug: "smartflow",
    name: "SmartFlow",
    category: "Academic",
    description: "A computer vision system for vehicle detection, multi-object tracking, speed estimation and traffic analysis.",
    stack: ["Python", "YOLOv8", "DeepSORT", "Streamlit"],
    contributions: [
      "Implemented vehicle detection and tracking with computer vision.",
      "Built a dashboard for traffic analytics and speed estimation.",
    ],
    repository: "https://github.com/Anup-Dhakal/SmartFlow",
  },
] satisfies Project[]

export const experience = [
  {
    role: "Web Developer",
    period: "Mar 2026 — Present",
    location: "Kathmandu, Nepal",
    contributions: [
      "Built backend applications, REST APIs, webhook integrations and business automation.",
      "Designed MySQL databases and third-party payment workflows.",
      "Managed Ubuntu VPS, Nginx, DNS, TLS and production deployments.",
    ],
  },
  {
    role: "QA Engineering Intern",
    period: "May — Aug 2025",
    location: "Lalitpur, Nepal",
    contributions: [
      "Performed functional, regression, integration and compatibility testing.",
      "Evaluated GPS tracking accuracy and documented 40+ software defects.",
    ],
  },
]

export const skills = [
  { title: "Backend & APIs", items: ["Node.js", "Express.js", "Django REST Framework", "REST APIs", "Webhooks"] },
  { title: "Data & Security", items: ["MySQL", "PostgreSQL", "JWT", "RBAC", "Database migrations"] },
  { title: "AI & Computer Vision", items: ["Gemini API", "YOLOv8", "DeepSORT", "PyTorch", "Python"] },
  { title: "Infrastructure", items: ["Linux", "Nginx", "systemd", "Cloudflare Workers", "Docker"] },
  { title: "Frontend", items: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS"] },
  { title: "Tools & Testing", items: ["Git", "GitHub", "Postman", "API testing", "Integration testing"] },
]
