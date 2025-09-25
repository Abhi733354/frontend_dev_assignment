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
  title: "Solve Ease — Workers Platform",
  description: "Frontend assignment project built with Next.js, TypeScript, and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-950 text-gray-100 min-h-screen`}
      >
        <header className="py-4 shadow-md bg-gray-900">
          <h1 className="text-center text-2xl font-bold text-green-400">
            Solve Ease Workers Platform
          </h1>
        </header>
        <main className="px-4 sm:px-6 lg:px-8">{children}</main>
        <footer className="py-6 mt-8 text-center text-gray-400 text-sm border-t border-gray-800">
          © {new Date().getFullYear()} Solve Ease. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
