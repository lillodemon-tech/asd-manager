# ASD Manager

Piattaforma di gestione per associazioni sportive dilettantistiche.

## Funzionalità
- 📋 Rosa atleti (aggiungi, modifica, elimina)
- ✅ Registro presenze allenamenti
- 💶 Gestione quote mensili
- 📊 Dashboard con statistiche

## Setup in 4 passi

### 1. Crea il database su Supabase
1. Vai su [supabase.com](https://supabase.com) e crea un account gratuito
2. Crea un nuovo progetto
3. Vai su **SQL Editor** e incolla il contenuto di `supabase_schema.sql`
4. Clicca **Run**

### 2. Copia le credenziali
1. In Supabase vai su **Settings → API**
2. Copia **Project URL** e **anon public key**
3. Crea un file `.env` nella root del progetto:
```
REACT_APP_SUPABASE_URL=https://xxxx.supabase.co
REACT_APP_SUPABASE_ANON_KEY=eyJ...
```

### 3. Avvia in locale
```bash
npm install
npm start
```

### 4. Deploy su Vercel (gratis)
1. Carica il progetto su GitHub
2. Vai su [vercel.com](https://vercel.com), collega il repository
3. Aggiungi le variabili d'ambiente (le stesse del `.env`)
4. Clicca **Deploy** — la web app è online!

## Stack
- React 18
- Supabase (database + backend)
- React Router 6
- Vercel (hosting)
# asd-manager
