import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Dumbbell, LayoutDashboard, Library, Scale, Utensils, Target } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FitFlow",
  description: "Advanced Personal Fitness Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black text-white`}>
        <nav className="border-b border-gray-800 p-4 sticky top-0 bg-black/50 backdrop-blur-md z-50">
          <div className="container mx-auto flex justify-between items-center">
            <Link href="/" className="text-2xl font-black italic tracking-tighter flex items-center">
              <Dumbbell className="mr-2 text-blue-500 h-8 w-8" /> FITFLOW
            </Link>
            <div className="flex space-x-6 items-center">
              <Link href="/dashboard" className="flex items-center text-xs font-bold text-gray-400 hover:text-white transition-colors">
                <LayoutDashboard className="mr-1 h-3 w-3" /> DASHBOARD
              </Link>
              <Link href="/exercises" className="flex items-center text-xs font-bold text-gray-400 hover:text-white transition-colors">
                <Library className="mr-1 h-3 w-3" /> LIBRARY
              </Link>
              <Link href="/workouts" className="flex items-center text-xs font-bold text-gray-400 hover:text-white transition-colors">
                <Dumbbell className="mr-1 h-3 w-3" /> WORKOUTS
              </Link>
              <Link href="/nutrition" className="flex items-center text-xs font-bold text-gray-400 hover:text-white transition-colors">
                <Utensils className="mr-1 h-3 w-3" /> NUTRITION
              </Link>
              <Link href="/goals" className="flex items-center text-xs font-bold text-gray-400 hover:text-white transition-colors">
                <Target className="mr-1 h-3 w-3" /> GOALS
              </Link>
              <Link href="/bmi" className="flex items-center text-xs font-bold text-gray-400 hover:text-white transition-colors">
                <Scale className="mr-1 h-3 w-3" /> BMI
              </Link>
            </div>
          </div>
        </nav>
        <main className="min-h-[calc(100vh-65px)]">{children}</main>
        <footer className="border-t border-gray-800 p-8 text-center text-gray-500 text-sm">
          &copy; 2025 FitFlow Fitness System. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
