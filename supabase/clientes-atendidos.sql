-- Clientes já atendidos (Supabase do SITE). Pode ser rodado de novo: não repete nem apaga nada.
begin;
select setval(pg_get_serial_sequence('public.empresas_parceiras', 'id'), max(id)) from public.empresas_parceiras having max(id) is not null;
update public.empresas_parceiras set ativo = false where nome = 'Exemplo Empresa';
insert into public.empresas_parceiras (nome, logo_url, descricao, ordem, ativo)
select n.nome, n.logo_url, n.descricao, n.ordem, true
  from (values
    ('Grupo Hot Sat', '/clientes/hotsat.webp', '', 1),
    ('Ferronorte', '/clientes/ferronorte.webp', '', 2),
    ('Grupo Arrey', '/clientes/arrey.webp', '', 3),
    ('Nutrivita', '/clientes/nutrivita.webp', '', 4),
    ('Simplifit Academia', '/clientes/simplifit.webp', '', 5),
    ('Sinavias', '/clientes/sinavias.webp', '', 6),
    ('Pilar LED', '/clientes/pilar-led.webp', '', 7),
    ('Evans Turismo', '/clientes/evans.webp', '', 8),
    ('Prefeitura de Hugo Napoleão', '/clientes/hugo-napoleao.webp', '', 9),
    ('Câmara Municipal de Campo Maior', '/clientes/camara-campo-maior.webp', '', 10),
    ('UP Brasil', '', 'Grupo Hot Sat', 11)
  ) as n(nome, logo_url, descricao, ordem)
 where not exists (select 1 from public.empresas_parceiras e where e.nome = n.nome);
commit;
select ordem, nome, logo_url, descricao, ativo from public.empresas_parceiras order by ativo desc, ordem;
