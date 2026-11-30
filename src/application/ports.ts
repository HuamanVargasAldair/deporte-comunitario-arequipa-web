import { Activity, Registration } from "@/domain/entities";
export interface ActivityRepository {
  list(): Promise<Activity[]>;
  findById(id: string): Promise<Activity | null>;
  saveRegistration(registration: Registration): Promise<void>;
}
