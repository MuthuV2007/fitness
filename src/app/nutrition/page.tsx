"use client";
import { useState, useEffect } from "react";
import { Utensils, Plus, PieChart } from "lucide-react";

export default function NutritionPage() {
  const [meals, setMeals] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");

  useEffect(() => {
    fetch("/api/nutrition").then(res => res.json()).then(setMeals);
  }, []);

  const addMeal = async () => {
    const res = await fetch("/api/nutrition", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, calories, protein: protein || 0, carbs: 0, fat: 0 }),
    });
    if (res.ok) {
      const newMeal = await res.json();
      setMeals([newMeal, ...meals]);
      setName(""); setCalories(""); setProtein("");
    }
  };

  const totalToday = meals.reduce((sum, m) => sum + m.calories, 0);

  return (
    <div className="container mx-auto px-4 py-8 text-white max-w-4xl">
      <h1 className="text-3xl font-bold mb-8 flex items-center">
        <Utensils className="mr-3 text-orange-500" /> Nutrition Tracker
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 md:col-span-1">
          <h2 className="text-xl font-bold mb-4">Log Meal</h2>
          <div className="space-y-4">
            <input placeholder="Meal Name" className="w-full bg-gray-900 p-2 rounded border border-gray-700" value={name} onChange={e => setName(e.target.value)} />
            <input type="number" placeholder="Calories" className="w-full bg-gray-900 p-2 rounded border border-gray-700" value={calories} onChange={e => setCalories(e.target.value)} />
            <input type="number" placeholder="Protein (g)" className="w-full bg-gray-900 p-2 rounded border border-gray-700" value={protein} onChange={e => setProtein(e.target.value)} />
            <button onClick={addMeal} className="w-full bg-orange-600 hover:bg-orange-700 p-2 rounded font-bold flex items-center justify-center">
              <Plus className="mr-2" /> Log Meal
            </button>
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 md:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Daily Summary</h2>
            <div className="text-2xl font-black text-orange-500">{totalToday} kcal</div>
          </div>
          <div className="space-y-4 max-h-[400px] overflow-y-auto">
            {meals.map(meal => (
              <div key={meal.id} className="flex justify-between items-center p-4 bg-gray-900 rounded-lg border border-gray-700">
                <div>
                  <div className="font-bold">{meal.name}</div>
                  <div className="text-xs text-gray-500">{new Date(meal.date).toLocaleTimeString()}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-orange-400">{meal.calories} kcal</div>
                  <div className="text-xs text-gray-500">{meal.protein}g Protein</div>
                </div>
              </div>
            ))}
            {meals.length === 0 && <p className="text-center text-gray-600 py-10">No meals logged yet today.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
