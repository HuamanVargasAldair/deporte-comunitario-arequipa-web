import { Pool } from "pg";
import { Activity, Registration } from "@/domain/entities";
import { ActivityRepository } from "@/application/ports";
import { demoActivities } from "./demo-data";

let pool: Pool | null = null;
function db() {
  if (!process.env.DATABASE_URL) return null;
  if (!pool) pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.DATABASE_URL.includes("localhost") ? false : { rejectUnauthorized: false }, max: 3 });
  return pool;
}
export class PostgresActivityRepository implements ActivityRepository {
  async list(): Promise<Activity[]> {
    const p=db(); if (!p) return demoActivities;
    const r=await p.query("SELECT id,title,sport,district,venue,date::text,time,level,capacity,enrolled,price,description,organizer,image FROM activities ORDER BY date,time");
    return r.rows.length ? r.rows : demoActivities;
  }
  async findById(id:string): Promise<Activity|null> {
    const p=db(); if (!p) return demoActivities.find(a=>a.id===id) ?? null;
    const r=await p.query("SELECT id,title,sport,district,venue,date::text,time,level,capacity,enrolled,price,description,organizer,image FROM activities WHERE id=$1",[id]);
    return r.rows[0] ?? null;
  }
  async saveRegistration(x:Registration): Promise<void> {
    const p=db();
    if (!p) return;
    const client=await p.connect();
    try {
      await client.query("BEGIN");
      const locked=await client.query("SELECT capacity,enrolled FROM activities WHERE id=$1 FOR UPDATE",[x.activityId]);
      if (!locked.rowCount) throw new Error("ACTIVITY_NOT_FOUND");
      if (locked.rows[0].enrolled >= locked.rows[0].capacity) throw new Error("NO_SEATS");
      await client.query("INSERT INTO registrations(id,activity_id,participant_name,email,phone,created_at) VALUES($1,$2,$3,$4,$5,$6)",[x.id,x.activityId,x.participantName,x.email,x.phone,x.createdAt]);
      await client.query("UPDATE activities SET enrolled=enrolled+1 WHERE id=$1",[x.activityId]);
      await client.query("COMMIT");
    } catch(e) { await client.query("ROLLBACK"); throw e; } finally { client.release(); }
  }
}
