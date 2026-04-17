import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({ url: "dev.db" });
const prisma = new PrismaClient({ adapter });

async function main() {
  const exercises = [
    { name: "Push-ups", description: "Chest, shoulders, triceps.", category: "Strength", muscleGroup: "Chest", instructions: "Lower body until chest nearly touches floor." },
    { name: "Squats", description: "Quads, hamstrings, glutes.", category: "Strength", muscleGroup: "Legs", instructions: "Lower hips as if sitting in a chair." },
    { name: "Deadlifts", description: "Posterior chain.", category: "Strength", muscleGroup: "Back", instructions: "Lift bar by extending hips and knees." },
    { name: "Running", description: "Aerobic exercise.", category: "Cardio", muscleGroup: "Full Body", instructions: "Maintain a steady pace." },
    { name: "Jumping Jacks", description: "Heart rate increase.", category: "Cardio", muscleGroup: "Full Body", instructions: "Jump with feet wide and hands overhead." },
    { name: "Downward Dog", description: "Stretches hamstrings, calves.", category: "Flexibility", muscleGroup: "Full Body", instructions: "Lift hips toward ceiling in V-shape." },
    { name: "Cobra Pose", description: "Stretches abdominals.", category: "Flexibility", muscleGroup: "Abdominals", instructions: "Lift chest off floor while keeping hips down." }
  ];
  for (const ex of exercises) { await prisma.exercise.create({ data: ex }); }
}
main().catch(console.error).finally(() => prisma.$disconnect());
