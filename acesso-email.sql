-- Mapa comercial Sicredi: entrar com e-mail e senha, sem GitHub e sem precisar enviar e-mail.
-- O administrador cadastra o e-mail em "Equipe" e recebe uma SENHA PROVISÓRIA (vale uma vez).
-- No primeiro acesso a pessoa informa e-mail + senha provisória e cria a própria senha.
-- Cole no Supabase > SQL Editor > New query e clique em Run (pode rodar mais de uma vez).
-- No Supabase, em Authentication > Sign In / Providers, deixe "Confirm email" DESLIGADO.

create extension if not exists pgcrypto with schema extensions;

alter table public.equipe add column if not exists user_id uuid;
alter table public.equipe add column if not exists codigo_hash text;
alter table public.equipe add column if not exists pendente boolean generated always as (user_id is null) stored;

-- A equipe vê a lista, mas não o código (nem o hash)
revoke select on public.equipe from authenticated;
grant select (github, papel, adicionado_por, adicionado_em, user_id, pendente) on public.equipe to authenticated;

-- Chaves que identificam quem está logado:
--  * GitHub: usuário e e-mail da conta GitHub (verificados pelo GitHub)
--  * E-mail e senha: só a conta que ativou o acesso com a senha provisória (equipe.user_id)
create or replace function public.minhas_chaves()
returns setof text language sql stable security definer set search_path = public, auth
as $$
  select lower(i.identity_data->>'user_name') from auth.identities i
   where i.user_id = auth.uid() and i.provider = 'github' and i.identity_data->>'user_name' is not null
  union
  select lower(i.identity_data->>'email') from auth.identities i
   where i.user_id = auth.uid() and i.provider = 'github' and i.identity_data->>'email' is not null
  union
  select lower(e.github) from public.equipe e where e.user_id = auth.uid();
$$;
revoke execute on function public.minhas_chaves() from public, anon;
grant execute on function public.minhas_chaves() to authenticated;

-- Admin define (ou redefine) a senha provisória de um e-mail da equipe.
-- Redefinir apaga a conta de e-mail antiga daquela pessoa, para ela criar a senha de novo.
create or replace function public.definir_senha_provisoria(p_email text, p_codigo text)
returns boolean language plpgsql security definer set search_path = public, auth, extensions
as $$
declare v_email text := lower(trim(p_email));
begin
  if not public.sou_admin() then raise exception 'apenas administradores'; end if;
  if v_email not like '%@%' or length(coalesce(p_codigo,'')) < 8 then raise exception 'dados inválidos'; end if;
  update public.equipe set codigo_hash = extensions.crypt(p_codigo, extensions.gen_salt('bf')), user_id = null
   where lower(github) = v_email;
  if not found then raise exception 'e-mail não está na equipe'; end if;
  delete from auth.users u
   where lower(u.email) = v_email and u.id <> auth.uid()
     and not exists (select 1 from auth.identities i where i.user_id = u.id and i.provider <> 'email');
  return true;
end $$;
revoke execute on function public.definir_senha_provisoria(text, text) from public, anon;
grant execute on function public.definir_senha_provisoria(text, text) to authenticated;

-- Primeiro acesso: quem acabou de criar a conta com e-mail e senha informa a senha provisória
create or replace function public.ativar_acesso(p_codigo text)
returns boolean language plpgsql security definer set search_path = public, auth, extensions
as $$
declare v_email text;
begin
  select lower(email) into v_email from auth.users where id = auth.uid();
  if v_email is null then return false; end if;
  update public.equipe set user_id = auth.uid(), codigo_hash = null
   where lower(github) = v_email and codigo_hash is not null
     and codigo_hash = extensions.crypt(coalesce(p_codigo,''), codigo_hash);
  return found;
end $$;
revoke execute on function public.ativar_acesso(text) from public, anon;
grant execute on function public.ativar_acesso(text) to authenticated;
