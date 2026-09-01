import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    id: "secureguard",
    name: "SecureGuard",
    tagline: "Automated Device Security Analyzer & Remediation Platform",
    description:
      "A local endpoint security assessment tool for Linux that evaluates a device's security posture and produces a centralized 0–100 security score, supporting safe, confirmation-gated remediation.",
    problem:
      "Devices accumulate insecure configurations over time — open firewall rules, exposed SSH settings, weak user permissions, silent unhandled processes. Manually auditing a machine is error-prone and scattered across many tools and log files.",
    solution:
      "SecureGuard automates a local Linux security assessment with 10 read-only scanners covering firewall, network, users, permissions, SSH, logs, and processes. A centralized risk engine aggregates the results into a single 0–100 security score, and any remediation is confirmation-gated with automatic backups taken before any change.",
    technologies: [
      "Python (FastAPI)",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
    features: [
      "10 read-only scanners (firewall, network, users, permissions, SSH, logs, processes)",
      "Centralized risk engine producing a 0–100 security score",
      "Confirmation-gated remediation with automatic backups before any system change",
      "Safe subprocess calls using argument arrays (no shell=True) to avoid injection risk",
      "Scan history tracking and automated PDF security report generation",
      "FastAPI REST backend with a React dashboard",
    ],
    security: [
      "Read-only scanners prevent accidental system modification during assessment",
      "Automatic backups created before any remediation change",
      "Argument-array subprocess calls (no shell=True) eliminate command-injection risk",
      "Centralized scoring gives an objective, repeatable security baseline",
    ],
    architecture: {
      title: "ASSESSMENT PIPELINE",
      layers: [
        { label: "SELECTOR", caption: "Core", level: 0 },
        { label: "Ready-only scanners", caption: "Firewall · Network · Users · Permissions · SSH · Logs · Processes", level: 1 },
        { label: "Risk engine", caption: "Aggregates findings into 0–100 score", level: 2 },
        { label: "Remediation", caption: "Confirmation-gated · backup first · safe subprocess args", level: 3 },
      ],
    },
    implementation: [
      "Local Linux endpoint assessment with 10 dedicated scanners",
      "Backend exposes scan results via FastAPI REST endpoints",
      "React dashboard renders the security score, findings, and scan history",
      "Automated PDF security report generation",
    ],
    score: 86,
    links: [],
  },
  {
    id: "secure-file-sharing",
    name: "Secure File Sharing Platform",
    tagline: "End-to-end encrypted file sharing",
    description:
      "A file sharing platform architected for end-to-end confidentiality with AES-256-GCM encryption, tamper detection, and hardened share controls.",
    problem:
      "Sharing files over the internet carries confidentiality and integrity risks. Files may be read at rest if the server is compromised, tampered with in transit, or exposed through weak, guessable share links that never expire and cannot be revoked.",
    solution:
      "The platform encrypts files at rest with AES-256-GCM and verifies integrity with SHA-256 hashes on upload and download to detect tampering. Share links are expiring, password-protected, and generated with cryptographically random tokens, with download limits and instant revocation.",
    technologies: [
      "React",
      "Node.js / Express",
      "PostgreSQL / MongoDB",
      "JWT",
      "AES-256-GCM",
    ],
    features: [
      "End-to-end file confidentiality with AES-256-GCM encryption at rest",
      "SHA-256 hash verification on upload/download to detect tampering",
      "Expiring, password-protected share links with cryptographically random tokens",
      "Download limits and instant revocation",
      "API-level authorization to prevent IDOR",
    ],
    security: [
      "AES-256-GCM encryption at rest",
      "SHA-256 integrity verification (tamper detection)",
      "Cryptographically random share tokens",
      "API-level authorization prevents Insecure Direct Object References (IDOR)",
      "Rate limiting, Helmet, CORS hardening",
      "Path-traversal-safe filename sanitization",
      "Full access / audit logging",
      "Simulated penetration testing with Burp Suite, OWASP ZAP, Nmap",
    ],
    architecture: {
      title: "SECURE DATA FLOW",
      diagram: [
        { from: "Client", to: "API Gateway", label: "TLS" },
        { from: "API Gateway", to: "Auth & AuthZ", label: "JWT + RBAC" },
        { from: "API Gateway", to: "File Store", label: "AES-256-GCM at rest" },
        { from: "API Gateway", to: "Audit Log", label: "Access events" },
      ],
    },
    implementation: [
      "AES-256-GCM encryption at rest with SHA-256 integrity check on transfer",
      "Expiring, password-protected share links with random tokens",
      "Instant revocation and download limits enforce share lifetime",
      "API-level authorization prevents IDOR on file access",
      "Hardened with rate limiting, Helmet, CORS, and filename sanitization",
      "Led simulated penetration testing with Burp Suite, OWASP ZAP, Nmap",
    ],
    links: [],
  },
  {
    id: "cookflow",
    name: "Cookflow v3",
    tagline: "Agency & Team Management Platform",
    description:
      "An agency and team management platform with a four-tier RBAC model and parallel authorization enforcement across the UI, Server Action, and database layers.",
    problem:
      "Multi-team agency workflows need granular, role-based access. Authorization enforced only in the UI can be bypassed by manipulating the client, leaving sensitive operations exposed.",
    solution:
      "Cookflow v3 implements a four-tier RBAC model (Admin, Manager, Team Leader, Developer/Agent) enforced in parallel at three layers: the UI, Server Actions, and the database via Supabase Row-Level Security. Server Actions perform independent role verification so authorization cannot be bypassed by client manipulation.",
    technologies: [
      "Next.js 16",
      "React 19",
      "Supabase (PostgreSQL + RLS)",
      "Tailwind CSS v4",
      "TypeScript",
    ],
    features: [
      "Four-tier RBAC model: Admin, Manager, Team Leader, Developer/Agent",
      "Parallel authorization enforcement at UI, Server Action, and database (RLS) layers",
      "Server-side role verification on all mutating Server Actions",
      "Real-time activity logging for accountability",
    ],
    security: [
      "Defense-in-depth: authorization checked at UI, Server Action, and database layers",
      "Server Actions verify roles independently — cannot be bypassed by client manipulation",
      "Database Row-Level Security (RLS) as the final backstop",
      "Real-time activity logging for auditability",
    ],
    architecture: {
      title: "FOUR-TIER RBAC MODEL",
      layers: [
        { label: "ADMIN", level: 0 },
        { label: "MANAGER", level: 1 },
        { label: "TEAM LEADER", level: 2 },
        { label: "DEVELOPER / AGENT", level: 3 },
      ],
    },
    implementation: [
      "Four-tier RBAC model (Admin, Manager, Team Leader, Developer/Agent)",
      "Authorization enforced in parallel at the UI, Server Action, and database (RLS) layers",
      "Server-side role verification on all mutating Server Actions",
      "Real-time activity logging for accountability",
    ],
    links: [],
  },
  {
    id: "hospital-queue",
    name: "Hospital Queue Manager",
    tagline: "Web & Mobile Platform",
    description:
      "A hospital queue management platform with JWT authentication, RBAC across four roles, and secure real-time communication via Socket.io.",
    problem:
      "Hospital settings need efficient patient queues while protecting sensitive health information. Real-time updates and role-based access must coexist without exposing data to unauthorized roles.",
    solution:
      "The platform implements JWT authentication with RBAC across four roles (Patient, Doctor, Admin, Pharmacy), including Socket.io connection authentication, with protected routes on both the frontend and backend, and real-time communication.",
    technologies: [
      "Node.js / Express",
      "MongoDB",
      "Socket.io",
      "React / Vite",
      "React Native (Expo)",
      "JWT",
    ],
    features: [
      "JWT authentication with RBAC across four roles",
      "Roles: Patient, Doctor, Admin, Pharmacy",
      "Socket.io connection authentication",
      "Protected routes on frontend and backend",
      "Real-time queue communication",
    ],
    security: [
      "JWT authentication for sessions",
      "Role-Based Access Control across four roles",
      "Socket.io connection authentication prevents unauthorized real-time access",
      "Protected routes on both frontend and backend",
    ],
    architecture: {
      title: "ROLES & REALTIME",
      layers: [
        { label: "PATIENT", level: 0 },
        { label: "DOCTOR", level: 1 },
        { label: "ADMIN", level: 2 },
        { label: "PHARMACY", level: 3 },
      ],
    },
    implementation: [
      "JWT authentication with RBAC across four roles (Patient, Doctor, Admin, Pharmacy)",
      "Socket.io connection authentication for secure real-time updates",
      "Protected routes enforced on both frontend and backend",
      "Web platform (React/Vite) with a mobile companion (React Native / Expo)",
    ],
    links: [],
  },
];

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
