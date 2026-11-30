-- =====================================================================
-- Configuração do painel MATSSA no Supabase
-- Rodar em: Supabase → SQL Editor → New query → colar tudo → Run
-- Pode ser rodado mais de uma vez sem problema.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Pasta de fotos (envio de imagens pelo painel)
--    Fotos ficam públicas para o site exibir; só quem está logado envia/apaga.
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site', 'site', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'])
on conflict (id) do update
  set public = true,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "site: leitura publica" on storage.objects;
create policy "site: leitura publica" on storage.objects
  for select using (bucket_id = 'site');

drop policy if exists "site: envio por usuarios logados" on storage.objects;
create policy "site: envio por usuarios logados" on storage.objects
  for insert to authenticated with check (bucket_id = 'site');

drop policy if exists "site: apagar por usuarios logados" on storage.objects;
create policy "site: apagar por usuarios logados" on storage.objects
  for delete to authenticated using (bucket_id = 'site');

-- ---------------------------------------------------------------------
-- 2. Proteção das tabelas do site (RLS)
--    Visitantes só LEEM. Só usuários logados no painel podem alterar.
--    IMPORTANTE: desligue "Allow new users to sign up" em
--    Authentication → Sign In / Providers, senão qualquer pessoa cria conta e edita.
-- ---------------------------------------------------------------------
do $$
declare
  t text;
begin
  foreach t in array array['secao_textos', 'config_empresa', 'servicos', 'empresas_parceiras', 'servico_imagens', 'servico_faq']
  loop
    execute format('alter table public.%I enable row level security', t);

    execute format('drop policy if exists "leitura publica" on public.%I', t);
    execute format('create policy "leitura publica" on public.%I for select using (true)', t);

    execute format('drop policy if exists "edicao por usuarios logados" on public.%I', t);
    execute format('create policy "edicao por usuarios logados" on public.%I for all to authenticated using (true) with check (true)', t);
  end loop;
end $$;

-- ---------------------------------------------------------------------
-- 3. Conferência: lista as regras de cada tabela.
--    Se aparecer alguma regra para "anon" com INSERT/UPDATE/DELETE/ALL,
--    visitantes conseguem alterar o site: mande print para revisar.
-- ---------------------------------------------------------------------
select tablename, policyname, roles, cmd
from pg_policies
where schemaname = 'public'
  and tablename in ('secao_textos', 'config_empresa', 'servicos', 'empresas_parceiras', 'servico_imagens', 'servico_faq')
order by tablename, policyname;
