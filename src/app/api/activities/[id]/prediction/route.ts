
import { NextResponse } from "next/server";
import { PostgresActivityRepository } from "@/infrastructure/postgres-repository";
import { PredictActivity } from "@/application/use-cases";
import { DomainError } from "@/domain/errors";

export async function GET(
  _req: Request,
  {params}: { params: Promise <{ id: string }> }
) {
  try {
    const { id } = await params;

    const prediction = await new PredictActivity(
      new PostgresActivityRepository()
    ).execute(id);

    return NextResponse.json(prediction);
  } catch (e) {
    const err = e as Error;

    return NextResponse.json(
      { error: err.message },
      { status: e instanceof DomainError ? e.status : 500 }
    );
  }
}