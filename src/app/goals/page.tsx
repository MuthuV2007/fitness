"use client";
import { useState, useEffect } from "react";
import { Target, Plus, CheckCircle2 } from "lucide-react";

export default function GoalsPage() {
  const [goals, setGoals] = useState<any[]>([]);
  const [target, setTarget] = useState<number>(0);
  const [category, setCategory] = useState("Calories");

  useEffect(() => {
    fetch("/api/goals").then(res => res.json()).then(setGoals);
  }, []);

  const addGoal = async () => {
    const res = await fetch("/api/goals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "Weekly", category, target, endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) }),
    });
    if (res.ok) {
      const newGoal = await res.json();
      setGoals([...goals, newGoal]);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 text-white max-w-4xl">
      <h1 className="text-3xl font-bold mb-8 flex items-center">
        <Target className="mr-3 text-green-500" /> Fitness Goals
      </h1>

      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 mb-8 flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1">
          <label className="block text-gray-400 text-sm mb-2">Goal Category</label>
          <select className="w-full bg-gray-900 border border-gray-700 p-2 rounded" value={category} onChange={e => setCategory(e.target.value)}>
            <option>Calories</option>
            <option>Workouts</option>
            <option>Weight</option>
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-gray-400 text-sm mb-2">Target Value</label>
          <input type="number" className="w-full bg-gray-900 border border-gray-700 p-2 rounded" value={target} onChange={e => setTarget(parseFloat(e.target.value))} />
        </div>
        <button onClick={addGoal} className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded font-bold flex items-center h-10">
          <Plus className="mr-2 h-4 w-4" /> Add Goal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {goals.map(goal => (
          <div key={goal.id} className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold uppercase tracking-wider text-gray-300">{goal.category}</h3>
              {goal.isCompleted ? <CheckCircle2 className="text-green-500" /> : <Target className="text-blue-500" />}
            </div>
            <div className="flex items-end gap-2 mb-4">
              <span className="text-3xl font-bold">{goal.current}</span>
              <span className="text-gray-500 mb-1">/ {goal.target}</span>
            </div>
            <div className="w-full bg-gray-900 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-full transition-all" style={{ width: `${Math.min(100, (goal.current / goal.target) * 100)}%` }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
