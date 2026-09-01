import type { SkillCategory } from "@/lib/types";

export const skills: SkillCategory[] = [
  {
    id: "security",
    label: "SECURITY & AUTH",
    skills: [
      "JWT",
      "RBAC",
      "bcrypt / Argon2",
      "AES-256-GCM encryption",
      "SHA-256 integrity verification",
      "Rate limiting",
      "Helmet",
      "CORS",
      "Input validation",
      "Secure session handling",
    ],
  },
  {
    id: "languages",
    label: "LANGUAGES",
    skills: ["C++", "JavaScript", "TypeScript", "Java", "Python"],
  },
  {
    id: "frontend",
    label: "FRONTEND",
    skills: [
      "React",
      "React Native (Expo)",
      "Next.js",
      "Vite",
      "Tailwind CSS",
    ],
  },
  {
    id: "backend",
    label: "BACKEND",
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "Socket.io",
    ],
  },
  {
    id: "infra",
    label: "DATA & INFRA",
    skills: ["PostgreSQL", "MongoDB", "Supabase (RLS)", "Docker", "Git"],
  },
  {
    id: "tooling",
    label: "SECURITY TOOLING",
    skills: [
      "Burp Suite",
      "OWASP ZAP",
      "Nmap",
      "Postman",
      "Penetration testing",
      "Security auditing",
    ],
  },
];
