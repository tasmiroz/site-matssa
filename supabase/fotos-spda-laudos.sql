-- Fotos reais de SPDA e Laudos (Supabase do SITE). Pode ser rodado de novo.
insert into public.servico_imagens (servico_id, imagem_url, legenda, ordem)
select s.id, f.url, f.legenda, f.ordem from public.servicos s
  join (values
    ('SPDA - Para-Raios', '/obras/spda-continuidade-cobertura.webp', 'Ensaio de continuidade em cobertura metálica', 2),
    ('SPDA - Para-Raios', '/obras/aterramento-conexao.webp', 'Conexão do condutor de aterramento', 1),
    ('SPDA - Para-Raios', '/obras/spda-continuidade-estrutura.webp', 'Ensaio de continuidade em estrutura metálica', 3),
    ('Laudos Técnicos', '/obras/medicao-aterramento.webp', 'Medição da resistência de aterramento', 1),
    ('Laudos Técnicos', '/obras/medicao-eletrica.webp', 'Medição elétrica em sistema solar', 2),
    ('Laudos Técnicos', '/obras/vistoria-transformador.webp', 'Vistoria de transformador a seco', 3)
  ) as f(servico, url, legenda, ordem) on f.servico = s.titulo
 where not exists (select 1 from public.servico_imagens x where x.servico_id = s.id and x.imagem_url = f.url);
select s.titulo, i.ordem, i.imagem_url from public.servico_imagens i join public.servicos s on s.id = i.servico_id order by s.ordem, i.ordem;
