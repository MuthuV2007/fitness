"use client";
import { useState } from "react";
import { Scale, Info } from "lucide-react";

export default function BMICalculator() {
  const [weight, setWeight] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);
  const [bmi, setBmi] = useState<number | null>(null);

  const calculateBMI = () => {
    if (weight > 0 && height > 0) {
      const heightInMeters = height / 100;
      const score = weight / (heightInMeters * heightInMeters);
      setBmi(score);
    }
  };

  const getCategory = (score: number) => {
    if (score < 18.5) return "Underweight";
    if (score < 25) return "Normal weight";
    if (score < 30) return "Overweight";
    return "Obese";
  };

  return (
    <div className="container mx-auto px-4 py-8 text-white max-w-2xl">
      <h1 className="text-3xl font-bold mb-8 flex items-center">
        <Scale className="mr-3 text-blue-500" /> BMI Calculator
      </h1>
      <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-gray-400 text-sm mb-2">Weight (kg)</label>
            <input type="number" className="w-full bg-gray-900 border border-gray-700 p-3 rounded-lg" value={weight || ""} onChange={(e) => setWeight(parseFloat(e.target.value))} />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-2">Height (cm)</label>
            <input type="number" className="w-full bg-gray-900 border border-gray-700 p-3 rounded-lg" value={height || ""} onChange={(e) => setHeight(parseFloat(e.target.value))} />
          </div>
        </div>
        <button onClick={calculateBMI} className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-bold transition-all">Calculate</button>

        {bmi && (
          <div className="mt-10 p-6 bg-gray-900 rounded-xl border border-blue-500/30 text-center">
            <p className="text-gray-400 mb-1 font-medium">Your BMI Score</p>
            <p className="text-4xl font-bold text-blue-500 mb-2">{bmi.toFixed(1)}</p>
            <p className="text-xl font-semibold">{getCategory(bmi)}</p>
          </div>
        )}

        <div className="mt-10 space-y-4">
          <div className="flex items-start">
            <Info className="h-5 w-5 text-gray-500 mr-3 mt-1 shrink-0" />
            <p className="text-gray-500 text-sm">
              Body Mass Index (BMI) is a simple index of weight-for-height that is commonly used to classify underweight, overweight and obesity in adults.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
