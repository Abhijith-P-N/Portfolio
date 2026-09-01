import type { Profile, ContactInfo } from "@/lib/types";

export const profile: Profile = {
  name: "ABHIJITH PN",
  role: "Junior Security Analyst",
  headline: "Security-minded Full-Stack Developer",
  bio: "Security-minded full-stack developer with hands-on experience designing and implementing authentication, encryption, access-control, and audit-logging systems across web and mobile platforms. Comfortable working in C++, Java, JavaScript/TypeScript, and Python — from RBAC and JWT authentication to AES-256-GCM file encryption, malware analysis fundamentals, and automated endpoint security scanning — with a focus on building software that is secure by design.",
  email: "abhijith.peedikayil.naveen@gmail.com",
  github: "https://github.com/Abhijith-P-N",
  githubHandle: "Abhijith-P-N",
  linkedin: "https://www.linkedin.com/in/abhijith-pn-41a3b0327",
  linkedinHandle: "abhijith-pn-41a3b0327",
  location: "Remote / On-site",
  focus: [
    "Authentication",
    "Encryption",
    "Access Control",
    "Audit Logging",
    "Secure-by-Design Development",
  ],
  status: "ONLINE",
  available: true,
};

export const contact: ContactInfo = {
  email: profile.email,
  github: profile.github,
  linkedin: profile.linkedin,
};
