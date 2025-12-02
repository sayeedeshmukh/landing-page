import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Flow - Smart Productivity Tool for Students & Professionals",
  description: "Manage tasks efficiently with Flow. A powerful productivity tool designed for students and professionals to boost efficiency and achieve more.",
  keywords: ["productivity", "task management", "students", "professionals", "project management"],
  authors: [{ name: "Flow" }],
  openGraph: {
    title: "Flow - Smart Productivity Tool",
    description: "Manage tasks efficiently with Flow. A powerful productivity tool designed for students and professionals.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flow - Smart Productivity Tool",
    description: "Manage tasks efficiently with Flow. A powerful productivity tool designed for students and professionals.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}


