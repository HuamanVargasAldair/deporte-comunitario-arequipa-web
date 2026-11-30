import { NextResponse } from "next/server";
import { PostgresActivityRepository } from "@/infrastructure/postgres-repository";
import { RegisterParticipant } from "@/application/use-cases";
import { DomainError } from "@/domain/errors";
export async function POST(req:Request) {
  try {
    const body=await req.json();
    const result=await new RegisterParticipant(new PostgresActivityRepository()).execute(body);
    return NextResponse.json({registration:result,mode:process.env.DATABASE_URL?"postgresql":"demo"}, {status:201});
  } catch(e) {
    const err=e as Error;
    const status=e instanceof DomainError?e.status:err.message==="NO_SEATS"?409:500;
    return NextResponse.json({error:status===500?"No se pudo completar la inscripción. Inténtalo nuevamente.":err.message},{status});
  }
}
