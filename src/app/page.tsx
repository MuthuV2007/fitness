import Link from "next/link";
import { ArrowRight, Activity, Zap, Target } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
        Level Up Your Fitness
      </h1>
      <p className="text-gray-400 text-lg mb-10 max-w-2xl">
        Track your workouts, set goals, and monitor your progress with our advanced fitness dashboard.
        Designed for athletes, by athletes.
      </p>
      <div className="flex space-x-4">
        <Link href="/dashboard" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold transition-all flex items-center">
          Get Started <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
        <Link href="/exercises" className="border border-gray-700 hover:border-gray-500 text-white px-8 py-3 rounded-full font-bold transition-all">
          Explore Library
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-5xl w-full">
        <div className="p-6 bg-gray-900 rounded-2xl border border-gray-800">
          <Activity className="h-10 w-10 text-blue-500 mb-4 mx-auto" />
          <h3 className="text-xl font-bold mb-2">Track Stats</h3>
          <p className="text-gray-500 text-sm">Visualize your performance with intuitive charts and real-time metrics.</p>
        </div>
        <div className="p-6 bg-gray-900 rounded-2xl border border-gray-800">
          <Zap className="h-10 w-10 text-purple-500 mb-4 mx-auto" />
          <h3 className="text-xl font-bold mb-2">Custom Plans</h3>
          <p className="text-gray-500 text-sm">Create personalized workout routines tailored to your specific fitness goals.</p>
        </div>
        <div className="p-6 bg-gray-900 rounded-2xl border border-gray-800">
          <Target className="h-10 w-10 text-green-500 mb-4 mx-auto" />
          <h3 className="text-xl font-bold mb-2">Goal Setting</h3>
          <p className="text-gray-500 text-sm">Stay motivated by setting and tracking daily, weekly, and monthly targets.</p>
        </div>
      </div>
    </div>
  );
}
