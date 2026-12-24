-- Mais dois clientes atendidos e UP Brasil escondida (Supabase do SITE). Pode ser rodado de novo.
begin;
update public.empresas_parceiras set ativo = false where nome = 'UP Brasil';
insert into public.empresas_parceiras (nome, logo_url, descricao, ordem, ativo)
select n.nome, n.logo_url, n.descricao, n.ordem, true
  from (values
    ('Veloso Eletromóveis', '/clientes/veloso.webp', '', 12),
    ('Rodrigo Eletro', '/clientes/rodrigo-eletro.webp', '', 13)
  ) as n(nome, logo_url, descricao, ordem)
 where not exists (select 1 from public.empresas_parceiras e where e.nome = n.nome);
commit;
select ordem, nome, logo_url, ativo from public.empresas_parceiras order by ativo desc, ordem;
