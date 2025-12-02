"use client";

import { Brain, Zap, Shield, Sparkles, Clock, Target } from "lucide-react";

/**
 * v0 Prompt: "Create a features section with 3+ feature cards, 
 * each with an icon, title, and description. Use a grid layout 
 * that's responsive (1 column mobile, 2 tablet, 3 desktop). 
 * Add hover effects and smooth transitions."
 */
export default function Features() {
  const features = [
    {
      icon: Brain,
      title: "Smart Insights",
      description: "Get intelligent task prioritization and time management suggestions based on your work patterns and preferences.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Experience instant task creation, updates, and synchronization across all your devices in real-time.",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your data is encrypted and stored securely. We never share your information with third parties.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Sparkles,
      title: "Smart Automation",
      description: "Automate repetitive tasks and workflows to focus on what truly matters. Save time with custom rules.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Clock,
      title: "Time Tracking",
      description: "Track time spent on tasks with detailed analytics to understand your productivity patterns.",
      color: "from-indigo-500 to-blue-500",
    },
    {
      icon: Target,
      title: "Goal Setting",
      description: "Set and achieve your goals with smart milestones and progress tracking to stay motivated.",
      color: "from-red-500 to-rose-500",
    },
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Powerful Features
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Everything you need to boost productivity and manage tasks efficiently
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700"
              >
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${feature.color} mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

