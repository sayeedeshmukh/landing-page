"use client";

import { ArrowRight } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";

/**
 * v0 Prompt: "Create a modern hero section with a bold heading, 
 * short subtext, and a clear CTA button. Include a gradient background 
 * and smooth animations. Make it fully responsive."
 */
export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 px-4 sm:px-6 lg:px-8">
      <ThemeToggle />
      
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6">
          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
            Flow
          </span>
          <br />
          <span className="text-gray-800 dark:text-gray-100">
            Smart Productivity
          </span>
        </h1>
        
        <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          Manage tasks efficiently with powerful tools and insights. Built for students and professionals who want to achieve more.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg flex items-center gap-2">
            Get Started Free
            <ArrowRight className="w-5 h-5" />
          </button>
          
          <button className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-semibold rounded-lg shadow-md border-2 border-gray-200 dark:border-gray-700">
            Watch Demo
          </button>
        </div>
      </div>
    </section>
  );
}


