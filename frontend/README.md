# Frontend Academy Aziendale

Frontend React TypeScript per dipendenti e referenti Academy.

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
VITE_API_URL=http://localhost:5000/api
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

## Pagine principali

- Landing Academy Aziendale.
- Login dipendente.
- Login referente Academy.
- Dashboard dipendente.
- I miei corsi, scadenze, completati, dettaglio assegnazione.
- Dashboard Academy.
- Catalogo corsi, nuovo/modifica/dettaglio corso.
- Dipendenti.
- Assegnazioni, nuova/modifica/dettaglio/annulla.
- Statistiche.
- Referenti Academy.
