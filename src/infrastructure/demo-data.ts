import { Activity } from "@/domain/entities";
const future = (days:number) => { const d=new Date(); d.setDate(d.getDate()+days); return d.toISOString().slice(0,10); };
export const demoActivities: Activity[] = [
 {id:"act-01",title:"Fulbito amistoso Yanahuara",sport:"Fútbol",district:"Yanahuara",venue:"Complejo deportivo (referencial)",date:future(2),time:"18:00",level:"Intermedio",capacity:20,enrolled:16,price:0,organizer:"Comunidad Deportiva Arequipa",description:"Partido recreativo para compartir y hacer actividad física.",image:"⚽"},
 {id:"act-02",title:"Vóley mixto comunitario",sport:"Vóley",district:"Cayma",venue:"Espacio deportivo comunitario",date:future(4),time:"17:30",level:"Principiante",capacity:18,enrolled:7,price:0,organizer:"Red Deportiva Vecinal",description:"Sesión abierta para aprender y jugar en equipo.",image:"🏐"},
 {id:"act-03",title:"Yoga al aire libre",sport:"Yoga",district:"Cercado",venue:"Parque / espacio público por confirmar",date:future(1),time:"07:00",level:"Principiante",capacity:15,enrolled:12,price:0,organizer:"Bienestar Comunitario",description:"Práctica de movilidad, respiración y relajación.",image:"🧘"},
 {id:"act-04",title:"Natación recreativa",sport:"Natación",district:"Cerro Colorado",venue:"Piscina deportiva (referencial)",date:future(6),time:"09:00",level:"Intermedio",capacity:12,enrolled:5,price:10,organizer:"Comunidad Acuática",description:"Entrenamiento recreativo de técnica y resistencia.",image:"🏊"},
 {id:"act-05",title:"Ruta ciclista urbana",sport:"Ciclismo",district:"Miraflores",venue:"Punto de encuentro por confirmar",date:future(3),time:"08:00",level:"Avanzado",capacity:25,enrolled:20,price:0,organizer:"Pedal Arequipa",description:"Recorrido grupal para ciclistas con experiencia.",image:"🚴"},
 {id:"act-06",title:"Karate para principiantes",sport:"Karate",district:"Paucarpata",venue:"Centro deportivo (referencial)",date:future(8),time:"16:00",level:"Principiante",capacity:16,enrolled:4,price:0,organizer:"Dojo Comunitario",description:"Introducción a fundamentos, disciplina y movimiento.",image:"🥋"}
];
export const historicalSamples = [
 {id:"M-001",sport:"Fútbol",district:"Yanahuara",capacity:20,registrations:19,occupancy:95,status:"Lleno"},
 {id:"M-002",sport:"Vóley",district:"Cayma",capacity:18,registrations:15,occupancy:83,status:"Casi lleno"},
 {id:"M-003",sport:"Yoga",district:"Cercado",capacity:15,registrations:9,occupancy:60,status:"Demanda media"},
 {id:"M-004",sport:"Natación",district:"Cerro Colorado",capacity:12,registrations:11,occupancy:92,status:"Casi lleno"},
 {id:"M-005",sport:"Ciclismo",district:"Miraflores",capacity:25,registrations:21,occupancy:84,status:"Casi lleno"},
 {id:"M-006",sport:"Karate",district:"Paucarpata",capacity:16,registrations:7,occupancy:44,status:"Demanda media"},
 {id:"M-007",sport:"Fútbol",district:"Cayma",capacity:22,registrations:22,occupancy:100,status:"Lleno"},
 {id:"M-008",sport:"Yoga",district:"Yanahuara",capacity:14,registrations:6,occupancy:43,status:"Demanda media"},
 {id:"M-009",sport:"Vóley",district:"Cercado",capacity:20,registrations:12,occupancy:60,status:"Demanda media"},
 {id:"M-010",sport:"Ciclismo",district:"Cerro Colorado",capacity:24,registrations:10,occupancy:42,status:"Demanda media"}
];
