import { projects, type Project } from "@/data/portfolio"

export type ArchitectureStage = {
  label: string
  detail: string
}

export type CaseStudy = {
  role: string
  challenge: string
  overview: string
  stages: ArchitectureStage[]
  designDecisions: { title: string; explanation: string }[]
  engineeringFocus: string
}

const caseStudies: Record<string, CaseStudy> = {
  "inventory-shipment-tracking": {
    role: "Backend & AI Integration Developer",
    challenge:
      "Inventory and shipment workflows need a consistent record of product movements across intake, shipment assignment, transit, and receiving. Unstructured product information also needs to be converted into usable inventory fields.",
    overview:
      "I contributed to the backend for a QR-based inventory tracking system, integrating AI-assisted data capture, location-aware authorization, and scheduled shipment processes. The system was designed around distinct inventory and logistics states.",
    stages: [
      { label: "Product intake", detail: "QR-based product identification and data capture" },
      { label: "Backend validation", detail: "Structured product fields, authorization and state checks" },
      { label: "Inventory & shipment", detail: "MySQL persistence, shipment association and transitions" },
      { label: "Audit & automation", detail: "Event logging, scheduled updates and reconciliation" },
    ],
    designDecisions: [
      {
        title: "Explicit inventory and logistics states",
        explanation:
          "Separate stock, approval, location and shipment concepts so workflows can represent legitimate transitions without conflating different business states.",
      },
      {
        title: "AI-assisted data capture",
        explanation:
          "Use a Gemini integration to map image or document-derived information into structured inventory fields. Backend validation remains important before storing the data.",
      },
      {
        title: "Authorization and auditability",
        explanation:
          "Use token-based authentication, role- and location-level access control, and event records to make operations traceable.",
      },
      {
        title: "Transactional workflow updates",
        explanation:
          "Apply state and duplicate checks and transactional validation during scheduled shipment updates and inventory reconciliation.",
      },
    ],
    engineeringFocus:
      "Data modeling, API validation, secure access, integration boundaries, reconciliation, and maintainable production workflows.",
  },
  "payment-gateway-integration": {
    role: "Backend Integration Developer",
    challenge:
      "An external business platform needed to communicate with a payment service through a dedicated integration without tightly coupling payment logic to the host platform.",
    overview:
      "I developed a standalone Node.js/Express integration for payment initiation and transaction communication and deployed the application on a Linux VPS behind Nginx.",
    stages: [
      { label: "Host platform", detail: "Initiates a payment request" },
      { label: "Integration service", detail: "Coordinates backend API communication" },
      { label: "Payment provider", detail: "Processes the payment through its approved flow" },
      { label: "Platform response", detail: "Communicates the transaction response" },
    ],
    designDecisions: [
      {
        title: "Isolate integration logic",
        explanation:
          "Keep third-party payment communication in a dedicated backend service so the host application and gateway have a clear integration boundary.",
      },
      {
        title: "Structured request and response flow",
        explanation:
          "Use REST APIs to coordinate payment initiation, transaction processing and communication between the participating systems.",
      },
      {
        title: "Production deployment",
        explanation:
          "Run the Node.js application on Linux with Nginx as a reverse proxy.",
      },
    ],
    engineeringFocus:
      "External API integration, backend service boundaries, transaction communication and deployment.",
  },
  "flight-review-automation": {
    role: "Backend & Automation Developer",
    challenge:
      "Travel booking information needs to be mapped consistently and post-travel review invitations need to be scheduled without relying on manual processing.",
    overview:
      "I built booking-related backend endpoints and webhook processing, with relational data models for airline and airport information and scheduled review jobs.",
    stages: [
      { label: "Booking event", detail: "Booking-related API or webhook input" },
      { label: "Data mapping", detail: "Airline and airport information" },
      { label: "Job scheduling", detail: "Store scheduled review workflow data" },
      { label: "Review workflow", detail: "Post-travel invitation processes" },
    ],
    designDecisions: [
      {
        title: "Relational reference data",
        explanation:
          "Model airline and airport information in MySQL to support consistent booking-related lookups and mapping.",
      },
      {
        title: "Decouple input from scheduled execution",
        explanation:
          "Represent scheduled review work separately from the incoming booking-related event so the process can be handled at the appropriate time.",
      },
      {
        title: "Webhook and API integration",
        explanation:
          "Implement booking-related endpoints and webhook communication, and deploy through a Git-based Linux workflow.",
      },
    ],
    engineeringFocus:
      "Relational schema design, data mapping, webhook integration, scheduled automation and API deployment.",
  },
  smartflow: {
    role: "Computer Vision Developer — Academic Project",
    challenge:
      "Raw traffic video does not directly provide actionable vehicle counts, tracking information or speed estimates.",
    overview:
      "SmartFlow explores computer-vision-based traffic analytics using object detection, multi-object tracking, speed estimation and a dashboard for visualization.",
    stages: [
      { label: "Video input", detail: "Traffic monitoring footage" },
      { label: "Detection", detail: "YOLOv8 vehicle detections" },
      { label: "Tracking", detail: "DeepSORT object association" },
      { label: "Analytics", detail: "Speed estimation and Streamlit visualization" },
    ],
    designDecisions: [
      {
        title: "Detection and tracking",
        explanation:
          "Use a detector to identify vehicles and a multi-object tracking algorithm to associate them across sequential video frames.",
      },
      {
        title: "Traffic analytics",
        explanation:
          "Implement vehicle speed estimation and surface traffic statistics for analysis.",
      },
      {
        title: "Interactive visualization",
        explanation:
          "Use a Streamlit dashboard to present monitoring results and traffic statistics.",
      },
    ],
    engineeringFocus:
      "Computer vision pipelines, multi-object tracking, Python-based analytics and visualization.",
  },
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return Object.prototype.hasOwnProperty.call(caseStudies, slug) ? caseStudies[slug] : undefined
}

export function projectHref(slug: string): string {
  return `/projects/${slug}/`
}
