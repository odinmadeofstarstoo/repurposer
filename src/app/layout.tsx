import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { Zap } from "lucide-react";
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
  title: "Repurposer - Turn Any Content Into 10+ Social Posts",
  description:
    "Paste a URL or text. Get ready-to-post content for X, LinkedIn, TikTok, Reddit, and more. Powered by AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#030014] text-gray-200">
        <nav className="sticky top-0 z-50 border-b border-gray-800/50 bg-[#030014]/80 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-blue-600">
                <Zap className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">Repurposer</span>
            </Link>

            <div className="flex items-center gap-6">
              <Link
                href="/"
                className="hidden text-sm text-gray-400 transition-colors hover:text-white sm:block"
              >
                Home
              </Link>
              <Link
                href="/app"
                className="hidden text-sm text-gray-400 transition-colors hover:text-white sm:block"
              >
                App
              </Link>
              <Link
                href="/pricing"
                className="hidden text-sm text-gray-400 transition-colors hover:text-white sm:block"
              >
                Pricing
              </Link>
              <Link
                href="/app"
                className="rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 text-sm font-medium text-white transition-all hover:from-purple-500 hover:to-blue-500"
              >
                Get Started
              </Link>
            </div>
          </div>
        </nav>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-gray-800/50 bg-[#030014]">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-blue-600">
                    <Zap className="h-3.5 w-3.5 text-white" />
                  </div>
                  <span className="font-bold text-white">Repurposer</span>
                </div>
                <p className="text-sm text-gray-500">
                  Turn any content into social media posts in seconds.
                </p>
              </div>
              <div>
                <h4 className="mb-3 text-sm font-semibold text-white">Product</h4>
                <div className="flex flex-col gap-2">
                  <Link href="/app" className="text-sm text-gray-500 hover:text-gray-300">App</Link>
                  <Link href="/pricing" className="text-sm text-gray-500 hover:text-gray-300">Pricing</Link>
                </div>
              </div>
              <div>
                <h4 className="mb-3 text-sm font-semibold text-white">Legal</h4>
                <div className="flex flex-col gap-2">
                  <span className="text-sm text-gray-500">Privacy Policy</span>
                  <span className="text-sm text-gray-500">Terms of Service</span>
                </div>
              </div>
              <div>
                <h4 className="mb-3 text-sm font-semibold text-white">Connect</h4>
                <div className="flex flex-col gap-2">
                  <span className="text-sm text-gray-500">Twitter/X</span>
                  <span className="text-sm text-gray-500">GitHub</span>
                </div>
              </div>
            </div>
            <div className="mt-8 border-t border-gray-800/50 pt-8 text-center text-sm text-gray-600">
              &copy; {new Date().getFullYear()} Repurposer. All rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
