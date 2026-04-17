"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Dumbbell } from "lucide-react";

export default function WorkoutsPage() {
  const [workouts, setWorkouts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/workouts").then(res => res.json()).then(data => { setWorkouts(data); setLoading(false); });
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">My Workouts</h1>
        <Link href="/workouts/new" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center">
          <Plus className="h-5 w-5 mr-2" /> Create New
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {workouts.map((w) => (
          <div key={w.id} className="bg-gray-800 border border-gray-700 rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-2">{w.name}</h3>
            <p className="text-gray-400 text-sm mb-4">{w.description}</p>
            <div className="text-gray-500 text-xs uppercase">{w.exercises.length} Exercises</div>
          </div>
        ))}
      </div>
    </div>
  );
}
