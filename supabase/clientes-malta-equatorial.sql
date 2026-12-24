-- Mais dois clientes atendidos (Supabase do SITE). Pode ser rodado de novo.
insert into public.empresas_parceiras (nome, logo_url, descricao, ordem, ativo)
select 'Faculdade Malta', '/clientes/faculdade-malta.webp', '', 15, true
 where not exists (select 1 from public.empresas_parceiras where nome = 'Faculdade Malta');
insert into public.empresas_parceiras (nome, logo_url, descricao, ordem, ativo)
select 'Equatorial Piauí', '/clientes/equatorial-piaui.webp', '', 16, true
 where not exists (select 1 from public.empresas_parceiras where nome = 'Equatorial Piauí');
select ordem, nome, logo_url, ativo from public.empresas_parceiras order by ordem desc;
