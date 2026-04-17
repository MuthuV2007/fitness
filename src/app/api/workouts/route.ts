import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/route";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ message: "User not found" }, { status: 404 });
  const workouts = await prisma.workout.findMany({ where: { userId: user.id }, include: { exercises: true } });
  return NextResponse.json(workouts);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ message: "User not found" }, { status: 404 });
  const { name, description, exerciseIds } = await req.json();
  const workout = await prisma.workout.create({
    data: { name, description, userId: user.id, exercises: { connect: exerciseIds.map((id: string) => ({ id })) } },
    include: { exercises: true },
  });
  return NextResponse.json(workout, { status: 201 });
}
