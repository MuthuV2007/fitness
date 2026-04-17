"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Save, Trash2, Clock, Dumbbell } from "lucide-react";
import { motion } from "framer-motion";

export default function NewWorkout() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [exercises, setExercises] = useState<any[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/exercises").then(res => res.json()).then(data => { setExercises(data); setLoading(false); });
  }, []);

  const handleSave = async () => {
    const res = await fetch("/api/workouts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, description, exerciseIds: selectedIds }),
    });
    if (res.ok) router.push("/workouts");
  };

  return (
    <div className="container mx-auto px-4 py-12 text-white">
      <h1 className="text-4xl font-black mb-12 tracking-tighter italic">DESIGN WORKOUT</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-gray-800 p-8 rounded-3xl border border-gray-700 shadow-2xl">
            <h2 className="text-xl font-bold mb-6 flex items-center"><Plus className="mr-2 text-blue-500" /> Details</h2>
            <div className="space-y-4">
              <input type="text" placeholder="Workout Name" className="w-full bg-gray-900 p-4 rounded-xl border border-gray-700 text-white" value={name} onChange={(e) => setName(e.target.value)} />
              <textarea placeholder="Workout Description" className="w-full bg-gray-900 p-4 rounded-xl border border-gray-700 text-white min-h-[120px]" value={description} onChange={(e) => setDescription(e.target.value)} />
              <button onClick={handleSave} className="w-full bg-blue-600 hover:bg-blue-700 p-4 rounded-xl font-black flex items-center justify-center transition-all shadow-lg shadow-blue-500/20"><Save className="mr-2 h-5 w-5" /> SAVE WORKOUT</button>
            </div>
          </div>
          <div className="bg-gray-800 p-8 rounded-3xl border border-gray-700">
            <h2 className="text-xl font-bold mb-6 flex items-center"><Dumbbell className="mr-2 text-purple-500" /> Selection</h2>
            <div className="space-y-3">
              {selectedIds.length === 0 ? <p className="text-gray-500 text-sm">No exercises selected.</p> : selectedIds.map(id => (
                <div key={id} className="flex justify-between items-center p-4 bg-gray-900 rounded-2xl border border-gray-700">
                  <span className="font-bold text-sm truncate">{exercises.find(ex => ex.id === id)?.name}</span>
                  <button onClick={() => setSelectedIds(prev => prev.filter(i => i !== id))} className="text-gray-500 hover:text-red-500 transition-colors"><Trash2 className="h-4 w-4" /></button>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="lg:col-span-2">
          <div className="bg-gray-800 p-8 rounded-3xl border border-gray-700">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold">Library Selection</h2>
              <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">{exercises.length} Exercises Available</div>
            </div>
            {loading ? <div className="animate-pulse space-y-4">{[1,2,3].map(i => <div key={i} className="h-20 bg-gray-900 rounded-2xl" />)}</div> : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {exercises.map(ex => {
                  const isSelected = selectedIds.includes(ex.id);
                  return (
                    <motion.div key={ex.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setSelectedIds(prev => isSelected ? prev.filter(id => id !== ex.id) : [...prev, ex.id])} className={`p-6 rounded-2xl border cursor-pointer transition-all ${isSelected ? "border-blue-500 bg-blue-900/20 shadow-lg shadow-blue-500/10" : "border-gray-700 bg-gray-900 hover:border-gray-500"}`}>
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="font-bold text-white">{ex.name}</h3>
                          <div className="flex items-center text-[10px] text-gray-500 mt-2 gap-3 uppercase font-black">
                            <span className="flex items-center"><Clock className="h-3 w-3 mr-1" /> 5 MIN</span>
                            <span className="flex items-center text-blue-400">{ex.category}</span>
                          </div>
                        </div>
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center border transition-all ${isSelected ? "bg-blue-600 border-blue-600" : "bg-gray-800 border-gray-700"}`}>
                          <Plus className={`h-4 w-4 ${isSelected ? "text-white" : "text-gray-500"}`} />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
