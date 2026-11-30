import { Activity, Prediction } from "./entities";
import { DomainError } from "./errors";

export function validateRegistration(input: {participantName:string; email:string; phone:string}, activity: Activity) {
  if (!input.participantName?.trim() || input.participantName.trim().length < 3) throw new DomainError("Ingresa tu nombre completo (mínimo 3 caracteres).");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email || "")) throw new DomainError("Ingresa un correo electrónico válido.");
  if (!/^[0-9+\s-]{7,15}$/.test(input.phone || "")) throw new DomainError("Ingresa un teléfono válido.");
  if (activity.capacity < 1 || activity.enrolled < 0 || activity.enrolled > activity.capacity) throw new DomainError("La capacidad de la actividad no es válida.");
  if (activity.enrolled >= activity.capacity) throw new DomainError("La actividad ya no tiene cupos disponibles.", 409);
}
export function predictOccupancy(a: Activity, historicalRate = 0.68): Prediction {
  const occupancy = Math.min(1, a.enrolled / Math.max(1, a.capacity));
  const days = Math.max(0, (new Date(`${a.date}T${a.time}:00`).getTime() - Date.now()) / 86400000);
  const urgency = days <= 1 ? 1 : days <= 3 ? .8 : days <= 7 ? .55 : .3;
  const probability = Math.round(Math.min(99, Math.max(4, (occupancy * 55 + historicalRate * 25 + urgency * 20) * 100 / 100)));
  const level = probability > 70 ? "Alto" : probability >= 40 ? "Medio" : "Bajo";
  const projectedOccupancy = Math.min(100, Math.round((occupancy * .65 + historicalRate * .25 + urgency * .1) * 100));
  const availableSeats = Math.max(0, a.capacity - a.enrolled);
  return {
    probability, level, projectedOccupancy, availableSeats,
    message: level === "Alto" ? "Pocos cupos disponibles. Te recomendamos inscribirte pronto." : level === "Medio" ? "La actividad presenta una demanda moderada." : "Hay disponibilidad y baja presión de ocupación por ahora.",
    factors: [
      { label: "Ocupación actual", value: `${Math.round(occupancy * 100)}%` },
      { label: "Tendencia histórica de demostración", value: `${Math.round(historicalRate * 100)}%` },
      { label: "Cercanía de la actividad", value: days <= 1 ? "Muy próxima" : days <= 3 ? "Próxima" : "Con anticipación" }
    ]
  };
}
