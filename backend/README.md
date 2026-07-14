# Backend Academy Aziendale

API Express TypeScript per gestione percorsi formativi interni.

## Setup Windows CMD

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

## Script

- `npm run dev`: avvio sviluppo.
- `npm run build`: genera Prisma Client e compila TypeScript.
- `npm run start`: avvio produzione.
- `npm run prisma:validate`: valida schema Prisma.
- `npm run prisma:generate`: genera Prisma Client.
- `npm run prisma:deploy`: applica migrazioni.
- `npm run db:check`: verifica connessione con `SELECT 1`.
- `npm run db:create`: crea il database configurato se manca.
- `npm run seed`: crea referenti, dipendenti, categorie, corsi e assegnazioni demo.

## Decisioni Tecniche

- Le assegnazioni scadute vengono aggiornate lato backend da `ASSIGNED` a `EXPIRED` prima di liste/dettagli/statistiche.
- Il dipendente puo completare una assegnazione scaduta se non e annullata.
- `DELETE /api/course-assignments/:id` esegue annullamento logico.
- Un corso con assegnazioni non viene eliminato fisicamente: il backend restituisce `409` e va usata la disattivazione.
- La unique parziale su PostgreSQL impedisce duplicati attivi per stesso corso e dipendente.

## Swagger

Disponibile su:

```text
/api/docs
```

## Migrazioni

La migrazione Academy e:

```text
prisma/migrations/20260714100000_academy_domain/migration.sql
```

Preserva gli utenti esistenti rinominando i ruoli.
