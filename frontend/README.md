# Frontend

Frontend React TypeScript con Vite, React Router, Axios, Context API, React Hook Form, Zod e CSS tradizionale.

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

## Script

- `npm run dev`: avvio sviluppo.
- `npm run build`: controllo TypeScript e build Vite.
- `npm run preview`: anteprima build.
- `npm run typecheck`: controllo TypeScript.

## Variabili Ambiente

```env
VITE_API_URL=http://localhost:3000/api
```

Non usare URL backend hardcodati nel codice: cambiare sempre `VITE_API_URL`.

## Struttura

```text
src/
  api/
  components/
  context/
  hooks/
  pages/
  router/
  schemas/
  styles/
  types/
  utils/
```

Le pagine specifiche di una consegna futura vanno aggiunte senza modificare il flusso di autenticazione e routing esistente.
