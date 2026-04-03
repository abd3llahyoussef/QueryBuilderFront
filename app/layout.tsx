import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ReduxProvider from "@/ReduxProvider";
import Navbar from "@/src/components/layout/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QueryBuilder - AI Powered SQL Generator",
  description: "Generate SQL/GROQ queries from natural language with ease.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      data-theme="light"
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-base-100 transition-all duration-300 scroll-smooth">
        <ReduxProvider>
          <Navbar />
          <main className="flex-1 overflow-hidden">
            {children}
          </main>
        </ReduxProvider>
      </body>
    </html>
  );
}
