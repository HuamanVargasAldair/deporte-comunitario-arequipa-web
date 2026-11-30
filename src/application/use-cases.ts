import { ActivityRepository } from "./ports";
import { validateRegistration, predictOccupancy } from "@/domain/rules";
import { DomainError } from "@/domain/errors";
import { Registration } from "@/domain/entities";

export class ListActivities {
  constructor(private repo: ActivityRepository) {}
  execute() { return this.repo.list(); }
}
export class PredictActivity {
  constructor(private repo: ActivityRepository) {}
  async execute(id: string) {
    const activity = await this.repo.findById(id);
    if (!activity) throw new DomainError("No encontramos esa actividad.", 404);
    return predictOccupancy(activity);
  }
}
export class RegisterParticipant {
  constructor(private repo: ActivityRepository) {}
  async execute(input: {activityId:string; participantName:string; email:string; phone:string}) {
    const activity = await this.repo.findById(input.activityId);
    if (!activity) throw new DomainError("No encontramos esa actividad.", 404);
    validateRegistration(input, activity);
    const registration: Registration = {
      id: `ARE-${Date.now().toString(36).toUpperCase()}`,
      activityId: activity.id, participantName: input.participantName.trim(),
      email: input.email.trim().toLowerCase(), phone: input.phone.trim(),
      createdAt: new Date().toISOString()
    };
    await this.repo.saveRegistration(registration);
    return registration;
  }
}
