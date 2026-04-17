"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { UserPlus, Mail, Lock, User } from "lucide-react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    if (res.ok) router.push("/login");
    else setError("Failed to register. User may already exist.");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-white">
      <div className="bg-gray-800 p-10 rounded-2xl border border-gray-700 w-full max-w-md">
        <h1 className="text-3xl font-bold mb-8 text-center flex items-center justify-center">
          <UserPlus className="mr-3 text-purple-500" /> Create Account
        </h1>
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 h-5 w-5" />
            <input type="text" placeholder="Full Name" className="w-full bg-gray-900 pl-10 pr-4 py-3 rounded-lg border border-gray-700" value={name} onChange={e => setName(e.target.value)} required />
          </div>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 h-5 w-5" />
            <input type="email" placeholder="Email" className="w-full bg-gray-900 pl-10 pr-4 py-3 rounded-lg border border-gray-700" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 h-5 w-5" />
            <input type="password" placeholder="Password" className="w-full bg-gray-900 pl-10 pr-4 py-3 rounded-lg border border-gray-700" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-bold transition-all shadow-lg shadow-purple-500/20">Sign Up</button>
        </form>
        <p className="mt-8 text-center text-gray-500">
          Already have an account? <Link href="/login" className="text-purple-500 hover:underline">Log in here</Link>
        </p>
      </div>
    </div>
  );
}
