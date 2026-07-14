# Academy Aziendale

Applicazione full stack per la gestione dei percorsi formativi interni aziendali.

Il progetto mantiene frontend e backend separati:

- `backend`: Node.js, Express, TypeScript, PostgreSQL, Prisma, JWT, bcrypt, Zod, Helmet, CORS, Rate Limit, Swagger.
- `frontend`: React, TypeScript, Vite, React Router, Axios, React Hook Form, Zod, Context API, CSS tradizionale.

## Ruoli

- `DIPENDENTE`: visualizza le proprie assegnazioni, scadenze, completati e completa i corsi assegnati.
- `REFERENTE_ACADEMY`: gestisce catalogo corsi, dipendenti, referenti, assegnazioni e statistiche.

## Funzionalita

- Login separato dipendente/referente con unico endpoint `POST /api/auth/login`.
- Registrazione pubblica solo per dipendenti.
- Catalogo corsi con categorie, filtri, attivazione/disattivazione.
- Assegnazioni corsi con stati `ASSIGNED`, `COMPLETED`, `EXPIRED`, `CANCELLED`.
- Stato scaduto aggiornato lato backend quando la scadenza e passata.
- Completamento consentito al dipendente proprietario anche dopo la scadenza, se non annullata.
- Annullamento logico delle assegnazioni per preservare storico e statistiche.
- Eliminazione fisica corso consentita solo se non ha assegnazioni; altrimenti va disattivato.
- Statistiche Academy reali da database.

## Installazione Locale Windows CMD

Backend:

```bat
cd backend
npm install
copy .env.example .env
notepad .env
npm run prisma:generate
npm run db:create
npm run prisma:deploy
npm run seed
npm run dev
```

Frontend:

```bat
cd frontend
npm install
copy .env.example .env
notepad .env
npm run dev
```

## Variabili Ambiente

Backend:

```env
PORT=5000
DATABASE_URL="postgresql://postgres:PASSWORD@localhost:5432/its_template?schema=public"
JWT_SECRET="chiave-lunga-e-casuale"
FRONTEND_URL="http://localhost:5173"
```

Frontend:

```env
VITE_API_URL=http://localhost:5000/api
```

Se la password PostgreSQL contiene caratteri speciali come `@`, `:`, `/`, `#`, `%`, codificarli nella URL. Esempio: `@` diventa `%40`.

## Credenziali di Test

Sono lette da `backend/.env` quando disponibili:

- Referente Academy principale: `ADMIN_EMAIL` o `SEED_ADMIN_EMAIL` / `ADMIN_PASSWORD` o `SEED_ADMIN_PASSWORD`
- Referente Academy demo: `referente.academy@example.com` / stessa password admin demo
- Dipendenti demo: `SEED_USER_1_EMAIL`, `SEED_USER_2_EMAIL`, `SEED_USER_3_EMAIL` / rispettive password seed
- Altri dipendenti demo: `sara.neri@example.com`, `paolo.gallo@example.com`

Non usare password demo in produzione.

## Prisma

```bat
cd backend
npm run prisma:validate
npm run prisma:generate
npm run db:check
npm run db:create
npm run prisma:deploy
npm run seed
```

Migrazione Academy creata:

```text
backend/prisma/migrations/20260714100000_academy_domain/migration.sql
```

La migrazione preserva gli utenti esistenti rinominando i ruoli:

- `USER` -> `DIPENDENTE`
- `ADMIN` -> `REFERENTE_ACADEMY`

## Endpoint Principali

- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- Academy: `GET /api/academy/employees`, `GET/POST /api/academy/referents`
- Categorie: `GET /api/categories`
- Corsi: `GET/POST /api/courses`, `GET/PUT/DELETE /api/courses/:id`, `PUT /api/courses/:id/activate`, `PUT /api/courses/:id/deactivate`
- Assegnazioni: `GET/POST /api/course-assignments`, `GET/PUT/DELETE /api/course-assignments/:id`, `PUT /api/course-assignments/:id/complete`, `PUT /api/course-assignments/:id/cancel`
- Statistiche: `GET /api/statistics/academy`
- Swagger: `/api/docs`

## Build

```bat
cd backend
npm run build
```

```bat
cd frontend
npm run build
```

## Railway

Non hardcodare URL Railway nel codice. Mantenere:

- backend compatibile con `process.env.PORT` e ascolto `0.0.0.0`;
- `DATABASE_URL`, `JWT_SECRET`, `FRONTEND_URL` come variabili Railway;
- frontend configurato con `VITE_API_URL`;
- migrazioni applicabili con `npm run prisma:deploy` o comando equivalente nel deploy.

## Git

```bat
git add .
git commit -m "Adapt template to Academy training management"
git push
```

Verificare dopo deploy:

- Frontend Railway
- Backend health: `/api/health`
- Swagger: `/api/docs`
- Login dipendente
- Login referente Academy
- Catalogo corsi
- Assegnazioni
- Statistiche
