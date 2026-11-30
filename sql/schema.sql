-- Esquema PostgreSQL para Neon / Vercel.
CREATE TABLE IF NOT EXISTS activities (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  sport TEXT NOT NULL,
  district TEXT NOT NULL,
  venue TEXT NOT NULL,
  date DATE NOT NULL,
  time TEXT NOT NULL,
  level TEXT NOT NULL CHECK (level IN ('Principiante','Intermedio','Avanzado')),
  capacity INTEGER NOT NULL CHECK (capacity > 0),
  enrolled INTEGER NOT NULL DEFAULT 0 CHECK (enrolled >= 0 AND enrolled <= capacity),
  price NUMERIC(8,2) NOT NULL DEFAULT 0 CHECK (price >= 0),
  description TEXT NOT NULL,
  organizer TEXT NOT NULL,
  image TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS registrations (
  id TEXT PRIMARY KEY,
  activity_id TEXT NOT NULL REFERENCES activities(id),
  participant_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_activities_date ON activities(date);
CREATE INDEX IF NOT EXISTS idx_activities_district ON activities(district);
CREATE INDEX IF NOT EXISTS idx_registrations_activity ON registrations(activity_id);

-- Datos de catálogo iniciales demostrativos. Las sedes se marcan como referenciales
-- hasta contar con confirmación y coordenadas verificadas del organizador.
INSERT INTO activities(id,title,sport,district,venue,date,time,level,capacity,enrolled,price,description,organizer,image) VALUES
('act-01','Fulbito amistoso Yanahuara','Fútbol','Yanahuara','Complejo deportivo (referencial)',CURRENT_DATE+2,'18:00','Intermedio',20,16,0,'Partido recreativo para compartir y hacer actividad física.','Comunidad Deportiva Arequipa','⚽'),
('act-02','Vóley mixto comunitario','Vóley','Cayma','Espacio deportivo comunitario',CURRENT_DATE+4,'17:30','Principiante',18,7,0,'Sesión abierta para aprender y jugar en equipo.','Red Deportiva Vecinal','🏐'),
('act-03','Yoga al aire libre','Yoga','Cercado','Parque / espacio público por confirmar',CURRENT_DATE+1,'07:00','Principiante',15,12,0,'Práctica de movilidad, respiración y relajación.','Bienestar Comunitario','🧘'),
('act-04','Natación recreativa','Natación','Cerro Colorado','Piscina deportiva (referencial)',CURRENT_DATE+6,'09:00','Intermedio',12,5,10,'Entrenamiento recreativo de técnica y resistencia.','Comunidad Acuática','🏊'),
('act-05','Ruta ciclista urbana','Ciclismo','Miraflores','Punto de encuentro por confirmar',CURRENT_DATE+3,'08:00','Avanzado',25,20,0,'Recorrido grupal para ciclistas con experiencia.','Pedal Arequipa','🚴'),
('act-06','Karate para principiantes','Karate','Paucarpata','Centro deportivo (referencial)',CURRENT_DATE+8,'16:00','Principiante',16,4,0,'Introducción a fundamentos, disciplina y movimiento.','Dojo Comunitario','🥋')
ON CONFLICT (id) DO NOTHING;
