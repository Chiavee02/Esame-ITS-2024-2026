# ITS CRUD Template

Template full stack professionale per prove pratiche ITS. Il progetto e separato in due applicazioni indipendenti:

- `backend`: Node.js, Express, TypeScript, PostgreSQL, Prisma, JWT, bcrypt, Zod, Swagger.
- `frontend`: React, TypeScript, Vite, React Router, Axios, React Hook Form, Zod, CSS tradizionale.

Non e un monorepo: backend e frontend hanno dipendenze, configurazioni e comandi separati.

## Struttura

```text
project/
  backend/
  frontend/
  README.md
```

## Installazione Windows CMD

Backend:

```bat
cd backend
npm install
copy .env.example .env
notepad .env
```

Frontend:

```bat
cd frontend
npm install
copy .env.example .env
notepad .env
```

Su Windows CMD usare `copy`, non `cp`. Su PowerShell, se `npm` e bloccato dalla policy degli script, usare `npm.cmd`.

## Variabili Ambiente

Backend `backend/.env`:

```env
PORT=3000
NODE_ENV=development
DATABASE_URL="postgresql://postgres:INSERISCI_PASSWORD_POSTGRES@localhost:5432/its_template?schema=public"
JWT_SECRET="inserisci-una-chiave-lunga-e-casuale"
JWT_EXPIRES_IN="1d"
FRONTEND_URL="http://localhost:5173"
```

Se la password PostgreSQL contiene caratteri speciali come `@`, `:`, `/`, `#` o `%`, deve essere codificata nella `DATABASE_URL`.

Esempio:

```text
@ diventa %40
```

Frontend `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

Le password demo del seed sono lette da `backend/.env`.

## Comandi Backend

```bat
cd backend
npm run prisma:generate
npm run db:check
npm run db:create
npm run prisma:deploy
npm run seed
npm run dev
```

Se non esistono ancora migrazioni:

```bat
npx prisma migrate dev --name init
```

Build:

```bat
cd backend
npm run build
npm run start
```

Swagger:

```text
http://localhost:3000/api/docs
```

## Comandi Frontend

```bat
cd frontend
npm run dev
```

Build:

```bat
cd frontend
npm run build
npm run preview
```

## Comandi Prisma

```bat
cd backend
npm run prisma:validate
npm run prisma:generate
npm run db:check
npm run db:create
npm run prisma:migrate
npm run prisma:deploy
npm run prisma:studio
npm run seed
```

## Credenziali Demo

Sono quelle definite in `backend/.env`:

- Admin: `ADMIN_EMAIL` / `ADMIN_PASSWORD`
- Utente 1: `SEED_USER_1_EMAIL` / `SEED_USER_1_PASSWORD`
- Utente 2: `SEED_USER_2_EMAIL` / `SEED_USER_2_PASSWORD`
- Utente 3: `SEED_USER_3_EMAIL` / `SEED_USER_3_PASSWORD`

## Procedura GitHub

```bat
git init
git add .
git commit -m "Create reusable ITS CRUD template"
git branch -M main
git remote add origin <repository-url>
git push -u origin main
```

Non committare file `.env`, password reali, `JWT_SECRET` reale o `DATABASE_URL` reale.

## Deploy Railway

Creare due servizi Railway separati dallo stesso repository.

Backend:

1. Service root: `backend`.
2. Aggiungere PostgreSQL su Railway.
3. Impostare `DATABASE_URL`, `JWT_SECRET`, `FRONTEND_URL`, `NODE_ENV=production`.
4. Build command: `npm run build`.
5. Start command: `npm run start`.
6. Eseguire le migrazioni: `npm run prisma:deploy`.

Frontend:

1. Service root: `frontend`.
2. Impostare `VITE_API_URL` con l'URL pubblico del backend seguito da `/api`.
3. Build command: `npm run build`.
4. Start command: `npm run preview -- --host 0.0.0.0 --port $PORT`.

## Adattamento a Nuovi Domini

Per una nuova consegna e sufficiente aggiungere:

- modello Prisma dedicato;
- repository;
- service;
- controller;
- route;
- schemi Zod;
- pagine e API frontend.

La catena resta: Route -> Controller -> Service -> Repository -> Prisma.
