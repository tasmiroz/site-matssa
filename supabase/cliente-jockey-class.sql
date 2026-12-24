-- Mais um cliente atendido (Supabase do SITE). Pode ser rodado de novo.
insert into public.empresas_parceiras (nome, logo_url, descricao, ordem, ativo)
select 'Jockey Class Hotel', '/clientes/jockey-class.webp', '', 14, true
 where not exists (select 1 from public.empresas_parceiras where nome = 'Jockey Class Hotel');
select ordem, nome, logo_url, ativo from public.empresas_parceiras order by ordem desc;
