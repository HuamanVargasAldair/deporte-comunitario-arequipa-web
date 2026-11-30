export type Sport = "Fútbol" | "Vóley" | "Yoga" | "Natación" | "Ciclismo" | "Karate";
export type Level = "Principiante" | "Intermedio" | "Avanzado";
export type Activity = {
  id: string; title: string; sport: Sport; district: string; venue: string;
  date: string; time: string; level: Level; capacity: number; enrolled: number;
  price: number; description: string; organizer: string; image: string;
};
export type Registration = {
  id: string; activityId: string; participantName: string; email: string;
  phone: string; createdAt: string;
};
export type Prediction = {
  probability: number; level: "Bajo" | "Medio" | "Alto"; projectedOccupancy: number;
  availableSeats: number; message: string; factors: { label: string; value: string }[];
};
