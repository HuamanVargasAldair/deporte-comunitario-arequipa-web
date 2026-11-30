import { NextResponse } from "next/server";
import { PostgresActivityRepository } from "@/infrastructure/postgres-repository";
import { ListActivities } from "@/application/use-cases";
export const dynamic = "force-dynamic";
export async function GET() {
  try { return NextResponse.json({activities: await new ListActivities(new PostgresActivityRepository()).execute(), mode: process.env.DATABASE_URL ? "postgresql" : "demo"}); }
  catch { return NextResponse.json({error:"No fue posible consultar las actividades."},{status:500}); }
}
