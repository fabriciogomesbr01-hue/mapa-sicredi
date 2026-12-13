-- Mapa comercial Sicredi: banco de dados no Supabase (plano gratuito)
-- Cole tudo no Supabase > SQL Editor > New query e clique em Run.

-- 1) Quem da equipe pode ver e editar (usuário do GitHub, sem @)
create table if not exists public.equipe (
  github text primary key
);

-- 2) Estágio, contatos e anotações de cada cooperativa (id = 8 primeiros dígitos do CNPJ)
create table if not exists public.status (
  id         text primary key,
  data       jsonb not null,
  updated_by text,
  updated_at timestamptz not null default now()
);

-- 3) Diz se quem está logado é da equipe.
--    Usa a identidade do GitHub registrada no login (a pessoa não consegue alterá-la).
--    Na tabela "equipe" vale o usuário do GitHub ou o e-mail principal da conta GitHub.
create or replace function public.sou_da_equipe()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1
    from auth.identities i
    join public.equipe e on lower(e.github) in (lower(i.identity_data->>'user_name'), lower(i.identity_data->>'email'))
    where i.user_id = auth.uid() and i.provider = 'github'
  );
$$;
grant execute on function public.sou_da_equipe() to authenticated;

-- 4) Regras de acesso: só quem está na tabela "equipe" lê e grava os status.
alter table public.equipe enable row level security;   -- sem regras: ninguém lê pela página
alter table public.status enable row level security;
-- Projetos novos do Supabase não liberam tabelas criadas por SQL para a página; libera só o necessário.
grant usage on schema public to authenticated;
grant select, insert, update on public.status to authenticated;

drop policy if exists "equipe le status"      on public.status;
drop policy if exists "equipe cria status"    on public.status;
drop policy if exists "equipe altera status"  on public.status;
create policy "equipe le status"     on public.status for select to authenticated using (public.sou_da_equipe());
create policy "equipe cria status"   on public.status for insert to authenticated with check (public.sou_da_equipe());
create policy "equipe altera status" on public.status for update to authenticated using (public.sou_da_equipe()) with check (public.sou_da_equipe());

-- 5) Atualização ao vivo entre as pessoas da equipe
do $$ begin
  alter publication supabase_realtime add table public.status;
exception when duplicate_object then null; end $$;

-- 6) Libere as pessoas da equipe: usuário do GitHub ou e-mail principal da conta GitHub, um por linha
insert into public.equipe (github) values
  ('fabriciogomesbr01-hue')
  -- ,('usuario-de-outra-pessoa')
  -- ,('pessoa@empresa.com.br')
on conflict do nothing;

-- 7) Depois rode também o arquivo equipe.sql: ele cria os papéis (admin/membro)
--    e deixa os administradores adicionarem e removerem pessoas pela própria página (botão "Equipe").
