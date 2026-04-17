import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../../auth/[...nextauth]/route";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ message: "User not found" }, { status: 404 });
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const logs = await prisma.log.findMany({ where: { userId: user.id, date: { gte: sevenDaysAgo } } });
  const totalCalories = logs.reduce((sum, log) => sum + (log.calories || 0), 0);
  const uniqueWorkouts = new Set(logs.map((log) => log.workoutId).filter(Boolean)).size;
  const dailyStats = [];
  for (let i = 0; i < 7; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];
    const dayLogs = logs.filter(log => log.date.toISOString().split("T")[0] === dateStr);
    dailyStats.push({ date: dateStr, calories: dayLogs.reduce((sum, log) => sum + (log.calories || 0), 0) });
  }
  return NextResponse.json({ totalCalories, totalWorkouts: uniqueWorkouts, dailyStats: dailyStats.reverse() });
}
