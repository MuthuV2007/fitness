import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const where: any = {};
    if (category && category !== "All") where.category = category;
    if (search) where.name = { contains: search };
    const exercises = await prisma.exercise.findMany({ where });
    return NextResponse.json(exercises);
  } catch (error: any) {
    return NextResponse.json({ message: "Error fetching exercises", error: error.message }, { status: 500 });
  }
}
