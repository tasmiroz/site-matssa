-- Textos novos do topo e do "Sobre" (Supabase do SITE). Os demais usam o padrão do código.
update public.secao_textos t set valor = n.valor
  from (values
    ('hero', 'titulo', 'Engenharia elétrica com equipe própria e pós-venda de verdade'),
    ('hero', 'subtitulo', 'Projeto, instalação, manutenção e laudos para condomínios, empresas e indústrias, com quem continua ao seu lado depois da entrega.'),
    ('sobre', 'historia_texto', 'A MATSSA Soluções Sustentáveis nasceu em Teresina para cuidar da energia de condomínios, empresas e indústrias. Hoje trabalhamos com equipes próprias e sede própria, onde projetamos, fabricamos quadros elétricos e damos suporte aos nossos clientes.'),
    ('sobre', 'missao_texto', 'Entregar soluções elétricas e de energia seguras e sustentáveis, executadas por equipes próprias, e acompanhar cada cliente também depois da entrega.'),
    ('sobre', 'visao_texto', 'Ser a empresa de engenharia elétrica em que o Piauí mais confia, reconhecida pela qualidade técnica e pelo melhor pós-venda.'),
    ('sobre', 'valores_texto', 'Compromisso com o cliente do orçamento ao pós-venda. Segurança em primeiro lugar. Qualidade técnica. Ética e transparência. Respeito e valorização da nossa equipe. Sustentabilidade.')
  ) as n(secao, chave, valor)
 where t.secao = n.secao and t.chave = n.chave;

select secao, chave, valor from public.secao_textos where secao in ('hero', 'sobre') order by secao, id;
