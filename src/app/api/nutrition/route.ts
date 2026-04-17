import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/route";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ message: "User not found" }, { status: 404 });
  const meals = await prisma.meal.findMany({ where: { userId: user.id }, orderBy: { date: "desc" } });
  return NextResponse.json(meals);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ message: "User not found" }, { status: 404 });
  const { name, calories, protein, carbs, fat } = await req.json();
  const meal = await prisma.meal.create({
    data: { userId: user.id, name, calories: parseInt(calories), protein: parseFloat(protein), carbs: parseFloat(carbs), fat: parseFloat(fat) },
  });
  return NextResponse.json(meal, { status: 201 });
}
