"use client";
import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Flame, Calendar, Activity } from "lucide-react";

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch("/api/stats/summary").then(res => res.json()).then(setStats);
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 text-white">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <Flame className="text-orange-500 mb-2" />
          <h3 className="text-gray-400 text-sm">Calories (7d)</h3>
          <p className="text-2xl font-bold">{stats?.totalCalories || 0}</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <Calendar className="text-blue-500 mb-2" />
          <h3 className="text-gray-400 text-sm">Workouts (7d)</h3>
          <p className="text-2xl font-bold">{stats?.totalWorkouts || 0}</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <Activity className="text-green-500 mb-2" />
          <h3 className="text-gray-400 text-sm">Status</h3>
          <p className="text-2xl font-bold">Active</p>
        </div>
      </div>
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 h-[300px]">
        <h2 className="text-xl font-bold mb-4">Activity Trend</h2>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={stats?.dailyStats || []}>
            <CartesianGrid stroke="#374151" vertical={false} />
            <XAxis dataKey="date" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip contentStyle={{ backgroundColor: "#1F2937", border: "none" }} />
            <Line type="monotone" dataKey="calories" stroke="#3B82F6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
