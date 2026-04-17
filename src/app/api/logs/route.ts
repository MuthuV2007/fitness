import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/route";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ message: "User not found" }, { status: 404 });
  const logs = await prisma.log.findMany({ where: { userId: user.id }, include: { exercise: true, workout: true }, orderBy: { date: "desc" } });
  return NextResponse.json(logs);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ message: "User not found" }, { status: 404 });
  const { workoutId, exercises } = await req.json();
  const logs = await Promise.all(exercises.map((ex: any) => prisma.log.create({
    data: { userId: user.id, workoutId, exerciseId: ex.exerciseId, sets: ex.sets, reps: ex.reps, weight: ex.weight, duration: ex.duration, calories: ex.calories },
  })));
  return NextResponse.json(logs, { status: 201 });
}
