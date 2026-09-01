import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#0a0e0a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Abhijith PN | Junior Security Analyst",
  description:
    "Junior Security Analyst and security-minded full-stack developer. Portfolio covering authentication, encryption, access control, audit logging, and secure-by-design development with projects like SecureGuard and Secure File Sharing.",
  keywords: [
    "Abhijith PN",
    "Junior Security Analyst",
    "Cybersecurity Portfolio",
    "Full-Stack Developer",
    "Secure-by-Design",
    "SecureGuard",
  ],
  authors: [{ name: "Abhijith PN" }],
  creator: "Abhijith PN",
  openGraph: {
    title: "Abhijith PN | Junior Security Analyst",
    description:
      "Security-minded full-stack developer building software that is secure by design. Interactive terminal portfolio.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhijith PN | Junior Security Analyst",
    description:
      "Interactive cybersecurity terminal portfolio of a security-minded full-stack developer.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-black"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
