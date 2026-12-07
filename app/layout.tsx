import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: {
    default: "Kuroko Joy | Backend Software Developer",
    template: "%s | Kuroko Joy",
  },
  description:
    "Kuroko Joy is a Nigeria-based software developer focused on backend engineering, API development, PostgreSQL and reliable application systems.",
  icons: {
    icon: "/logo.jpg",
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
  keywords: [
    "Kuroko Joy",
    "Backend Software Developer",
    "Node.js",
    "Express.js",
    "TypeScript",
    "PostgreSQL",
    "Prisma",
    "Nigeria",
  ],
  openGraph: {
    title: "Kuroko Joy | Backend Software Developer",
    description:
      "Backend engineering, API development and database-driven applications by Kuroko Joy.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
