-- Mapa comercial Sicredi: entrar também com e-mail e senha (sem conta no GitHub)
-- Cole no Supabase > SQL Editor > New query e clique em Run (pode rodar mais de uma vez).
-- Vale o e-mail cadastrado na tabela "equipe", desde que a pessoa tenha confirmado esse e-mail pelo link.

-- Quem está logado (GitHub ou e-mail confirmado) e o e-mail/usuário que a equipe reconhece
create or replace function public.minhas_chaves()
returns setof text language sql stable security definer set search_path = public, auth
as $$
  select lower(i.identity_data->>'user_name') from auth.identities i
   where i.user_id = auth.uid() and i.provider = 'github' and i.identity_data->>'user_name' is not null
  union
  select lower(i.identity_data->>'email') from auth.identities i
   where i.user_id = auth.uid() and i.provider = 'github' and i.identity_data->>'email' is not null
  union
  select lower(u.email) from auth.users u
   where u.id = auth.uid() and u.email is not null and u.email_confirmed_at is not null;
$$;
revoke execute on function public.minhas_chaves() from public, anon;
grant execute on function public.minhas_chaves() to authenticated;

create or replace function public.sou_da_equipe()
returns boolean language sql stable security definer set search_path = public, auth
as $$
  select exists (select 1 from public.equipe e where lower(e.github) in (select public.minhas_chaves()));
$$;
grant execute on function public.sou_da_equipe() to authenticated;

create or replace function public.sou_admin()
returns boolean language sql stable security definer set search_path = public, auth
as $$
  select exists (select 1 from public.equipe e where e.papel = 'admin' and lower(e.github) in (select public.minhas_chaves()));
$$;
grant execute on function public.sou_admin() to authenticated;
