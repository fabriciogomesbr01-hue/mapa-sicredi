-- Mapa comercial Sicredi: gerenciar a equipe pela própria página
-- Cole no Supabase > SQL Editor > New query e clique em Run (pode rodar mais de uma vez).

-- Papel de cada pessoa: admin adiciona e remove membros; membro só usa o mapa
alter table public.equipe add column if not exists papel text not null default 'membro';
alter table public.equipe add column if not exists adicionado_por text;
alter table public.equipe add column if not exists adicionado_em timestamptz not null default now();
do $$ begin
  alter table public.equipe add constraint equipe_papel_ok check (papel in ('admin','membro'));
exception when duplicate_object then null; end $$;
update public.equipe set papel = 'admin' where lower(github) = 'fabriciogomesbr01-hue';

-- Diz se quem está logado é administrador
create or replace function public.sou_admin()
returns boolean language sql stable security definer set search_path = public, auth
as $$
  select exists (
    select 1 from auth.identities i
    join public.equipe e on lower(e.github) in (lower(i.identity_data->>'user_name'), lower(i.identity_data->>'email'))
    where i.user_id = auth.uid() and i.provider = 'github' and e.papel = 'admin'
  );
$$;
grant execute on function public.sou_admin() to authenticated;

-- Quem é da equipe vê a lista; só admin adiciona, muda papel e remove (admins não podem ser removidos pela página)
grant select, insert, update, delete on public.equipe to authenticated;
drop policy if exists "equipe ve equipe" on public.equipe;
drop policy if exists "admin adiciona"  on public.equipe;
drop policy if exists "admin altera"    on public.equipe;
drop policy if exists "admin remove"    on public.equipe;
create policy "equipe ve equipe" on public.equipe for select to authenticated using (public.sou_da_equipe());
create policy "admin adiciona"  on public.equipe for insert to authenticated with check (public.sou_admin());
create policy "admin altera"    on public.equipe for update to authenticated using (public.sou_admin()) with check (public.sou_admin());
create policy "admin remove"    on public.equipe for delete to authenticated using (public.sou_admin() and papel <> 'admin');
