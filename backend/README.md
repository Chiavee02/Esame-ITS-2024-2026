# Backend

Backend Express TypeScript con Clean Architecture, JWT, ruoli `USER` e `ADMIN`, Prisma/PostgreSQL e Swagger.

## Setup Windows CMD

Da `C:\Users\chiav\OneDrive\Desktop\Esame ITS 2024-2026`:

```bat
cd backend
npm install
copy .env.example .env
notepad .env
```

Prima di migrazioni e seed:

1. avviare PostgreSQL;
2. verificare la password dell'utente `postgres`;
3. creare il database `its_template`, se non esiste;
4. inserire la password corretta nella `DATABASE_URL`.

Formato corretto:

```env
DATABASE_URL="postgresql://postgres:INSERISCI_PASSWORD_POSTGRES@localhost:5432/its_template?schema=public"
```

Se la password PostgreSQL contiene caratteri speciali come `@`, `:`, `/`, `#` o `%`, deve essere codificata nella `DATABASE_URL`.

Esempio:

```text
@ diventa %40
```

## Comandi Windows

Generazione Prisma:

```bat
npm run prisma:generate
```

Controllo connessione non distruttivo:

```bat
npm run db:check
```

Se il database indicato nella `DATABASE_URL` non esiste:

```bat
npm run db:create
```

Se non esistono ancora migrazioni:

```bat
npx prisma migrate dev --name init
```

Se le migrazioni esistono gia:

```bat
npm run prisma:deploy
```

Seed:

```bat
npm run seed
```

Avvio:

```bat
npm run dev
```

## Script

- `npm run dev`: avvio sviluppo.
- `npm run build`: Prisma generate e build TypeScript.
- `npm run start`: avvio da `dist/server.js`.
- `npm run prisma:validate`: controllo schema Prisma.
- `npm run prisma:generate`: genera Prisma Client.
- `npm run prisma:migrate`: migrazioni locali.
- `npm run prisma:deploy`: migrazioni produzione.
- `npm run prisma:studio`: Prisma Studio.
- `npm run db:check`: verifica non distruttiva della connessione con `SELECT 1`.
- `npm run db:create`: crea il database configurato nella `DATABASE_URL` solo se manca.
- `npm run seed`: seed demo da variabili ambiente.

## API

- Health: `GET /api/health`
- Swagger: `GET /api/docs`
- Auth: `/api/auth`
- Admin: `/api/admin`
- CRUD generico: `/api/generic-entities`

## Architettura

```text
Route -> Controller -> Service -> Repository -> Prisma
```

Ogni nuovo dominio deve seguire la stessa catena e aggiungere schemi Zod per validare sempre lato backend.
