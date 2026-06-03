-- Esegui questo SQL nell'editor di Supabase (SQL Editor)

-- Tabella atlete
create table atlete (
  id uuid default gen_random_uuid() primary key,
  nome text not null,
  cognome text not null,
  ruolo text,
  data_nascita date,
  email text,
  telefono text,
  created_at timestamp default now()
);

-- Tabella allenamenti
create table allenamenti (
  id uuid default gen_random_uuid() primary key,
  data date not null,
  note text,
  created_at timestamp default now()
);

-- Tabella presenze
create table presenze (
  id uuid default gen_random_uuid() primary key,
  atleta_id uuid references atlete(id) on delete cascade,
  allenamento_id uuid references allenamenti(id) on delete cascade,
  presente boolean default false,
  created_at timestamp default now(),
  unique(atleta_id, allenamento_id)
);

-- Tabella quote
create table quote (
  id uuid default gen_random_uuid() primary key,
  atleta_id uuid references atlete(id) on delete cascade,
  mese text not null,
  importo numeric default 60,
  pagata boolean default false,
  data_pagamento date,
  metodo text,
  created_at timestamp default now(),
  unique(atleta_id, mese)
);

-- Abilita Row Level Security (lettura pubblica per ora)
alter table atlete enable row level security;
alter table allenamenti enable row level security;
alter table presenze enable row level security;
alter table quote enable row level security;

create policy "Tutti possono leggere" on atlete for select using (true);
create policy "Tutti possono scrivere" on atlete for all using (true);
create policy "Tutti possono leggere" on allenamenti for select using (true);
create policy "Tutti possono scrivere" on allenamenti for all using (true);
create policy "Tutti possono leggere" on presenze for select using (true);
create policy "Tutti possono scrivere" on presenze for all using (true);
create policy "Tutti possono leggere" on quote for select using (true);
create policy "Tutti possono scrivere" on quote for all using (true);
