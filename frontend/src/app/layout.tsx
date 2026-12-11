import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
  title: "PongRL Pro — Deep Reinforcement Learning Pong Agent",
  description:
    "An Intelligent Pong Agent Powered by Deep Reinforcement Learning, Computer Vision, and Gymnasium Atari. Native PyTorch implementation of REINFORCE, DQN, and PPO.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full text-[#1e1b4b] font-sans selection:bg-[#ff7355] selection:text-white">
        <div className="mx-auto max-w-[1440px] p-3 sm:p-5 lg:p-6 flex flex-col lg:flex-row gap-5 lg:gap-6 min-h-screen">
          <Navbar />
          <div className="flex-1 min-w-0 clay-shell flex flex-col overflow-hidden">
            <main className="flex-1 w-full p-5 sm:p-7 lg:p-8">
              {children}
            </main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
