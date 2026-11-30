# Deporte Comunitario – Arequipa

Plataforma web para centralizar actividades deportivas comunitarias, filtrar opciones, consultar una estimación de ocupación e inscribirse.

## Stack
- Next.js 14 + React + TypeScript
- API REST en rutas de Next.js
- PostgreSQL (Neon recomendado para Vercel)
- Arquitectura hexagonal: dominio, aplicación, puertos, adaptadores e infraestructura

## Funcionalidades implementadas
- Catálogo de actividades: Fútbol, Vóley, Yoga, Natación, Ciclismo y Karate.
- Búsqueda y filtros por deporte, distrito y nivel.
- Consulta de probabilidad de ocupación con nivel Bajo / Medio / Alto.
- Semáforo textual y alerta cuando la probabilidad supera 70%.
- Inscripción digital con validación de nombre, correo, teléfono y cupos.
- Confirmación con código de inscripción.
- Vista de mapa general de Arequipa y filtro por distrito. Los puntos exactos se deben completar con sedes y coordenadas verificadas.
- Historial de diez muestras demostrativas para explicar el cálculo predictivo.
- Vista de mis inscripciones en el navegador.

## Ejecutar localmente
Requiere Node.js 18.17 o superior.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre http://localhost:3000.

### Modo demostración
Sin `DATABASE_URL`, la web usa catálogo demostrativo. Las inscripciones se muestran en la sesión del navegador y se guardan en localStorage; no son persistencia multiusuario. La API de demostración confirma la operación, pero no sustituye una base de datos real.

### Activar PostgreSQL
1. Crea una base PostgreSQL en Neon.
2. Copia la cadena de conexión en `DATABASE_URL` (usa SSL).
3. Ejecuta `sql/schema.sql` en el SQL Editor de Neon.
4. Reinicia `npm run dev`.

Con `DATABASE_URL` configurada, la API obtiene actividades de PostgreSQL y guarda inscripciones en una transacción con bloqueo de fila para evitar sobrepasar el aforo.

## Despliegue en Vercel
1. Sube esta carpeta a un repositorio GitHub.
2. En Vercel, importa el repositorio.
3. En Project Settings → Environment Variables, agrega `DATABASE_URL`.
4. Ejecuta `sql/schema.sql` en Neon antes del primer uso.
5. Despliega.

`vercel.json` identifica Next.js y configura la región `gru1`. Puedes cambiar la región en función de la ubicación de tu base de datos.

## Arquitectura hexagonal
```text
src/
  domain/
    entities.ts
    rules.ts
    errors.ts
  application/
    ports.ts
    use-cases.ts
  infrastructure/
    demo-data.ts
    postgres-repository.ts
  app/
    api/
      activities/route.ts
      activities/[id]/prediction/route.ts
      registrations/route.ts
    page.tsx
    layout.tsx
    globals.css
sql/
  schema.sql
```

- **Dominio:** entidades, reglas de validación y cálculo predictivo.
- **Aplicación:** casos de uso `ListActivities`, `PredictActivity` y `RegisterParticipant`.
- **Puerto:** contrato `ActivityRepository`.
- **Adaptador de infraestructura:** `PostgresActivityRepository`.
- **Adaptadores de entrada:** endpoints REST y la interfaz web.

## Predicción: alcance y transparencia
La estimación es una heurística demostrativa ponderada con ocupación actual (55%), tasa media histórica de muestras del mismo deporte (25%) y proximidad de la fecha (20%). Los umbrales son:
- Bajo: menos de 40%.
- Medio: de 40% a 70%.
- Alto: más de 70%.

Las diez muestras incluidas son datos simulados para pruebas, no registros reales. Esta versión no entrena un modelo de machine learning ni debe presentarse como IA validada. Para entrenar y evaluar un modelo real se requieren históricos auténticos de inscripciones, cancelaciones, fechas, horarios, aforos y asistencia.

## Datos y privacidad
La demo usa datos ficticios. Al conectar PostgreSQL, el formulario guarda nombre, correo y teléfono para gestionar la inscripción. Antes de publicar con usuarios reales, agrega política de privacidad, consentimiento informado, controles de acceso administrativos, retención y eliminación de datos, HTTPS y monitoreo.

## Limitaciones pendientes para producción
- Sustituir las sedes referenciales por ubicaciones verificadas y coordenadas oficiales.
- Incorporar autenticación y panel administrativo para organizadores.
- Agregar cancelación de inscripción y notificaciones.
- Entrenar y evaluar el modelo predictivo con datos reales.
- Añadir pruebas automatizadas y auditoría de seguridad.
