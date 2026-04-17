"use client";
import { useState, useEffect } from "react";
import { Search, Info, Play } from "lucide-react";
import { motion } from "framer-motion";

export default function ExerciseLibrary() {
  const [exercises, setExercises] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExercises = async () => {
      setLoading(true);
      const res = await fetch(`/api/exercises?category=${category}&search=${search}`);
      setExercises(await res.json());
      setLoading(false);
    };
    const debounce = setTimeout(fetchExercises, 300);
    return () => clearTimeout(debounce);
  }, [category, search]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-white">Exercise Library</h1>
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input type="text" placeholder="Search exercises..." className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2">
          {["All", "Strength", "Cardio", "Flexibility"].map((cat) => (
            <button key={cat} onClick={() => setCategory(cat)} className={`px-4 py-2 rounded-lg text-sm transition-all ${category === cat ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30" : "bg-gray-800 text-gray-400 hover:bg-gray-700"}`}>{cat}</button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {exercises.map((ex) => (
          <motion.div key={ex.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden hover:border-blue-500 transition-all flex flex-col group">
            <div className="relative h-48 bg-gray-900 flex items-center justify-center border-b border-gray-700 overflow-hidden">
              <Play className="h-12 w-12 text-blue-500/20 group-hover:text-blue-500/50 transition-colors" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="px-3 py-1 bg-blue-600 text-white text-[10px] font-black rounded-full uppercase tracking-widest">{ex.category}</span>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-white mb-2">{ex.name}</h3>
              <p className="text-gray-400 text-sm mb-4 line-clamp-2">{ex.description}</p>

              <div className="mt-auto pt-4 border-t border-gray-700/50">
                <div className="flex items-start gap-2 text-xs text-gray-500">
                  <Info className="h-4 w-4 shrink-0 text-blue-400" />
                  <p className="italic leading-relaxed">"{ex.instructions || 'Select to view full step-by-step instructions.'}"</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
