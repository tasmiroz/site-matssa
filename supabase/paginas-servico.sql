-- =====================================================================
-- Páginas de serviço da MATSSA: seções novas e conteúdo inicial
-- Rodar no Supabase do SITE (site-matssa): SQL Editor → New query → Run
-- Pode ser rodado de novo: só preenche o que está vazio e não apaga nada.
-- =====================================================================
begin;

-- Acerta os contadores de id (linhas antigas foram criadas com id fixo e o
-- próximo id automático repetia um existente: erro "duplicate key")
select setval(pg_get_serial_sequence('public.' || t, 'id'), m)
  from (select 'servicos' as t, max(id) as m from public.servicos
        union all select 'servico_faq', max(id) from public.servico_faq
        union all select 'servico_imagens', max(id) from public.servico_imagens) x
 where m is not null;

alter table public.servicos add column if not exists itens    text;  -- "O que fazemos" (um item por linha)
alter table public.servicos add column if not exists sinais   text;  -- "Quando chamar a MATSSA"
alter table public.servicos add column if not exists entregas text;  -- "O que você recebe"
alter table public.servicos add column if not exists etapas   text;  -- "Como funciona"

-- Corrige o título que ficou com texto de teste
update public.servicos set titulo = 'Instalações Elétricas Prediais' where id = 2 and titulo ilike '%iggual%';

-- 1. Instalações Elétricas Prediais
update public.servicos set
  ordem = case when itens is null then 1 else ordem end,
  itens = coalesce(itens, 'Manutenção preventiva e corretiva das instalações
Retrofit de quadros e circuitos antigos
Readequação do padrão de entrada de energia
Organização e identificação de circuitos'),
  sinais = coalesce(sinais, 'Disjuntores que desarmam com frequência
Cheiro de queimado ou aquecimento em quadros e tomadas
Luzes que piscam ou oscilam
O prédio é antigo e a carga aumentou'),
  entregas = coalesce(entregas, null),
  etapas = coalesce(etapas, null)
where id = 2;
insert into public.servico_faq (servico_id, pergunta, resposta, ordem)
select s.id, f.pergunta, f.resposta, f.ordem from public.servicos s,
  (values
    ('Quando o quadro elétrico precisa ser trocado?', 'Aquecimento, disjuntores que desarmam sem motivo aparente, falta de identificação e falta de espaço para novos circuitos são os sinais mais comuns. Uma avaliação no local mostra se basta adequar ou se é preciso trocar.', 1),
    ('É preciso desligar a energia do prédio inteiro?', 'Depende do serviço. Quando o desligamento é necessário, ele é combinado antes com o responsável.', 2)
  ) as f(pergunta, resposta, ordem)
where s.id = 2 and not exists (select 1 from public.servico_faq x where x.servico_id = s.id);

-- 2. Laudos Técnicos
insert into public.servicos (titulo, descricao, ordem, ativo)
select 'Laudos Técnicos', 'Laudos elétricos com ART, emitidos por engenheiro responsável, para condomínios, empresas e indústrias.', 2, true
where not exists (select 1 from public.servicos where titulo = 'Laudos Técnicos');
update public.servicos set
  ordem = case when itens is null then 2 else ordem end,
  itens = coalesce(itens, 'SPDA (para-raios): inspeção e conformidade com a NBR 5419
Instalações elétricas: avaliação conforme a NBR 5410
Subestação: condições dos equipamentos e da instalação
Medição de aterramento: resistência medida em campo
Termografia de quadros elétricos: encontra pontos de aquecimento antes que causem uma falha'),
  sinais = coalesce(sinais, 'A seguradora, o Corpo de Bombeiros ou uma auditoria pediu
O laudo anterior venceu ou não existe
Houve queda de raio, curto-circuito ou aquecimento em quadros
O condomínio trocou de síndico ou vai fazer uma reforma'),
  entregas = coalesce(entregas, 'Laudo técnico assinado, com ART
Lista do que está conforme e do que precisa ser corrigido
Orçamento das correções, se quiser que a MATSSA execute'),
  etapas = coalesce(etapas, null)
where titulo = 'Laudos Técnicos';
insert into public.servico_faq (servico_id, pergunta, resposta, ordem)
select s.id, f.pergunta, f.resposta, f.ordem from public.servicos s,
  (values
    ('O que é a ART?', 'É a Anotação de Responsabilidade Técnica, registrada no CREA. Identifica o engenheiro que responde pelo serviço.', 1),
    ('Vocês também fazem as correções?', 'Sim. Podemos corrigir o que o laudo apontar.', 2)
  ) as f(pergunta, resposta, ordem)
where s.titulo = 'Laudos Técnicos' and not exists (select 1 from public.servico_faq x where x.servico_id = s.id);

-- 3. Fabricação de Quadros Elétricos
insert into public.servicos (titulo, descricao, ordem, ativo)
select 'Fabricação de Quadros Elétricos', 'Quadros elétricos, quadros de comando e bancos de capacitores fabricados conforme a necessidade do cliente.', 3, true
where not exists (select 1 from public.servicos where titulo = 'Fabricação de Quadros Elétricos');
update public.servicos set
  ordem = case when itens is null then 3 else ordem end,
  itens = coalesce(itens, 'Quadros elétricos de distribuição
Quadros de comando elétrico
Quadros para banco de capacitores
Montagem sob medida, conforme a necessidade de cada cliente'),
  sinais = coalesce(sinais, 'Uma obra ou ampliação precisa de um quadro novo
O quadro atual não tem espaço para novos circuitos
Motores ou bombas precisam de um comando próprio
A conta de energia traz cobrança de energia reativa'),
  entregas = coalesce(entregas, null),
  etapas = coalesce(etapas, null)
where titulo = 'Fabricação de Quadros Elétricos';
insert into public.servico_faq (servico_id, pergunta, resposta, ordem)
select s.id, f.pergunta, f.resposta, f.ordem from public.servicos s,
  (values
    ('O quadro é feito sob medida?', 'Sim. Fabricamos conforme a necessidade do cliente: carga, número de circuitos, tipo de comando e espaço disponível.', 1),
    ('Para que serve um banco de capacitores?', 'Ele corrige o fator de potência da instalação e ajuda a evitar a cobrança de energia reativa excedente na conta de energia.', 2)
  ) as f(pergunta, resposta, ordem)
where s.titulo = 'Fabricação de Quadros Elétricos' and not exists (select 1 from public.servico_faq x where x.servico_id = s.id);
insert into public.servico_imagens (servico_id, imagem_url, legenda, ordem)
select s.id, f.url, f.legenda, f.ordem from public.servicos s,
  (values
    ('/obras/quadro-barramento.webp', 'Quadro de distribuição com barramento e disjuntores', 1),
    ('/obras/quadro-protecao.webp', 'Quadro de proteção com medidor', 2)
  ) as f(url, legenda, ordem)
where s.titulo = 'Fabricação de Quadros Elétricos' and not exists (select 1 from public.servico_imagens x where x.servico_id = s.id);

-- 4. Projetos Elétricos e BIM
insert into public.servicos (titulo, descricao, ordem, ativo)
select 'Projetos Elétricos e BIM', 'Projetos elétricos planejados em 3D: a obra começa com tudo dimensionado, compatibilizado e com a lista de materiais pronta.', 4, true
where not exists (select 1 from public.servicos where titulo = 'Projetos Elétricos e BIM');
update public.servicos set
  ordem = case when itens is null then 4 else ordem end,
  itens = coalesce(itens, 'Projeto elétrico predial, comercial e industrial
Projeto de SPDA (para-raios) e aterramento
Projeto de quadros elétricos e de comando
Modelo 3D em BIM das instalações
Compatibilização com arquitetura, estrutura e hidráulica'),
  sinais = coalesce(sinais, 'Você vai construir, ampliar ou reformar
O prédio não tem projeto elétrico ou ele está desatualizado
Você quer saber o custo dos materiais antes de começar
Já teve retrabalho porque uma tubulação cruzou com outra'),
  entregas = coalesce(entregas, 'Plantas e diagramas para a execução
Modelo 3D (BIM) das instalações
Lista de materiais
Memorial descritivo
ART do projeto'),
  etapas = coalesce(etapas, 'Você envia a planta ou o projeto de arquitetura. Se não existir, fazemos o levantamento no local.
Definimos juntos as cargas, os pontos e as necessidades de uso.
Modelamos as instalações em 3D e resolvemos as interferências com os outros projetos.
Você revisa e aprova. Depois entregamos a documentação para a obra.')
where titulo = 'Projetos Elétricos e BIM';
insert into public.servico_faq (servico_id, pergunta, resposta, ordem)
select s.id, f.pergunta, f.resposta, f.ordem from public.servicos s,
  (values
    ('O que é BIM?', 'É uma forma de projetar em um modelo 3D com informações de cada componente. Permite ver a instalação antes da obra e gerar plantas e lista de materiais a partir do mesmo modelo.', 1),
    ('Qual a vantagem em relação ao projeto em 2D?', 'No modelo 3D fica visível quando um eletroduto cruza com uma viga ou uma tubulação. O ajuste é feito no computador, antes de virar quebra e retrabalho na obra.', 2),
    ('A MATSSA também executa o projeto?', 'Sim. Fazemos a instalação e fabricamos os quadros elétricos, conforme a necessidade de cada obra.', 3)
  ) as f(pergunta, resposta, ordem)
where s.titulo = 'Projetos Elétricos e BIM' and not exists (select 1 from public.servico_faq x where x.servico_id = s.id);

-- 5. SPDA - Para-Raios
update public.servicos set
  ordem = case when itens is null then 5 else ordem end,
  itens = coalesce(itens, 'Inspeção de captores, descidas e aterramento
Medição de aterramento
Manutenção e correção do sistema
Laudo de conformidade com a NBR 5419'),
  sinais = coalesce(sinais, 'O prédio não tem laudo ou o laudo venceu
Houve queda de raio na edificação ou por perto
Há cabos soltos, rompidos ou com corrosão
A cobertura passou por obra ou recebeu novos equipamentos'),
  entregas = coalesce(entregas, 'Laudo técnico assinado, com ART
Lista do que está conforme e do que precisa ser corrigido'),
  etapas = coalesce(etapas, null)
where id = 3;
insert into public.servico_faq (servico_id, pergunta, resposta, ordem)
select s.id, f.pergunta, f.resposta, f.ordem from public.servicos s,
  (values
    ('De quanto em quanto tempo o SPDA deve ser inspecionado?', 'A NBR 5419 define os prazos conforme o tipo de edificação e o ambiente. Também é recomendado inspecionar depois de reformas ou de uma descarga atmosférica. Consulte nossa equipe sobre o prazo do seu prédio.', 1),
    ('O para-raios protege os aparelhos eletrônicos?', 'O para-raios protege a estrutura do prédio. Para os aparelhos, são necessários também dispositivos de proteção contra surtos (DPS) nos quadros.', 2)
  ) as f(pergunta, resposta, ordem)
where s.id = 3 and not exists (select 1 from public.servico_faq x where x.servico_id = s.id);

-- 6. Bombas Hidráulicas
update public.servicos set
  ordem = case when itens is null then 6 else ordem end,
  itens = coalesce(itens, 'Manutenção preventiva e corretiva
Alinhamento de bomba e motor
Verificação do quadro de comando
Instalação de bombas solares'),
  sinais = coalesce(sinais, 'Ruído ou vibração fora do normal
Falta de água ou queda de pressão
Vazamento na bomba
A bomba liga e desliga o tempo todo'),
  entregas = coalesce(entregas, null),
  etapas = coalesce(etapas, null)
where id = 4;
insert into public.servico_faq (servico_id, pergunta, resposta, ordem)
select s.id, f.pergunta, f.resposta, f.ordem from public.servicos s,
  (values
    ('Por que fazer manutenção preventiva nas bombas?', 'Porque a parada costuma acontecer quando o prédio mais precisa de água. A preventiva identifica o desgaste antes e permite programar o reparo.', 1),
    ('O que é uma bomba solar?', 'É uma bomba alimentada por painéis fotovoltaicos. É uma opção para poços e locais onde a energia é cara ou não chega.', 2)
  ) as f(pergunta, resposta, ordem)
where s.id = 4 and not exists (select 1 from public.servico_faq x where x.servico_id = s.id);

-- 7. Sistemas de Incêndio
update public.servicos set
  ordem = case when itens is null then 7 else ordem end,
  itens = coalesce(itens, 'Quadros de comando das bombas de incêndio
Sistemas de detecção e alarme
Bombas de incêndio
Hidrantes e sprinklers'),
  sinais = coalesce(sinais, 'A vistoria do Corpo de Bombeiros está próxima
O sistema está há muito tempo sem teste
A central de alarme indica falha
A bomba não parte ou a rede perde pressão'),
  entregas = coalesce(entregas, null),
  etapas = coalesce(etapas, null)
where id = 5;
insert into public.servico_faq (servico_id, pergunta, resposta, ordem)
select s.id, f.pergunta, f.resposta, f.ordem from public.servicos s,
  (values
    ('O que é verificado na manutenção?', 'O comando e a partida das bombas, a detecção e o alarme, os hidrantes e os sprinklers. O que não estiver funcionando é apontado para correção.', 1),
    ('Vocês emitem o AVCB?', 'O AVCB é emitido pelo Corpo de Bombeiros. O nosso trabalho é deixar os sistemas em condições de funcionamento para a vistoria.', 2)
  ) as f(pergunta, resposta, ordem)
where s.id = 5 and not exists (select 1 from public.servico_faq x where x.servico_id = s.id);

-- 8. Energia Solar
update public.servicos set
  ordem = case when itens is null then 8 else ordem end,
  itens = coalesce(itens, 'Instalação de sistemas fotovoltaicos
Limpeza dos módulos
Inspeção e manutenção do sistema
Monitoramento da geração
Sistemas zero grid, sem injetar energia na rede
Sistemas híbridos com bateria'),
  sinais = coalesce(sinais, 'A geração caiu e a conta voltou a subir
Os módulos estão sujos
O inversor mostra erro ou desliga
O sistema nunca passou por uma inspeção'),
  entregas = coalesce(entregas, null),
  etapas = coalesce(etapas, null)
where id = 6;
insert into public.servico_faq (servico_id, pergunta, resposta, ordem)
select s.id, f.pergunta, f.resposta, f.ordem from public.servicos s,
  (values
    ('O que é um sistema zero grid?', 'É um sistema solar que gera só o que o local consome naquele momento, sem enviar energia para a rede. Um equipamento mede o consumo e ajusta a geração.', 1),
    ('O que é um sistema híbrido?', 'É o sistema solar que também trabalha com baterias. A energia guardada pode ser usada à noite ou quando falta luz, nas cargas previstas no projeto.', 2),
    ('A limpeza dos módulos faz diferença?', 'Sim. Poeira e sujeira diminuem a luz que chega às células e reduzem a geração. A frequência ideal depende do local.', 3),
    ('Vocês atendem sistemas instalados por outra empresa?', 'Fale com a nossa equipe e conte como é o seu sistema. Avaliamos a situação e indicamos o que precisa ser feito.', 4)
  ) as f(pergunta, resposta, ordem)
where s.id = 6 and not exists (select 1 from public.servico_faq x where x.servico_id = s.id);
insert into public.servico_imagens (servico_id, imagem_url, legenda, ordem)
select s.id, f.url, f.legenda, f.ordem from public.servicos s,
  (values
    ('/obras/telhado-metalico.webp', 'Sistema fotovoltaico em telhado metálico', 1),
    ('/obras/inversor-quadro.webp', 'Inversor e quadro de proteção de um sistema zero grid', 2),
    ('/obras/epm-zero-grid.webp', 'EPM: o equipamento que controla a injeção de energia na rede', 3),
    ('/obras/medidor-tc.webp', 'Medidor inteligente e transformadores de corrente', 4),
    ('/obras/telhado-ceramico.webp', 'Sistema fotovoltaico em telhado cerâmico', 5)
  ) as f(url, legenda, ordem)
where s.id = 6 and not exists (select 1 from public.servico_imagens x where x.servico_id = s.id);

-- 9. Eficiência Energética e Automação
update public.servicos set
  ordem = case when itens is null then 9 else ordem end,
  itens = coalesce(itens, 'Troca da iluminação por LED
Sensores de presença e de luminosidade
Automação da climatização
Integração de sistemas'),
  sinais = coalesce(sinais, 'A conta de energia sobe sem motivo claro
Luzes e ar-condicionado ficam ligados sem ninguém
A iluminação ainda usa lâmpadas antigas
Os equipamentos são ligados e desligados à mão'),
  entregas = coalesce(entregas, null),
  etapas = coalesce(etapas, null)
where id = 7;
insert into public.servico_faq (servico_id, pergunta, resposta, ordem)
select s.id, f.pergunta, f.resposta, f.ordem from public.servicos s,
  (values
    ('Em quanto tempo o investimento se paga?', 'Depende do consumo atual, das horas de uso e da tarifa. Com a conta de energia e uma visita, dá para estimar o retorno antes de começar.', 1),
    ('Por onde começar?', 'Normalmente pelo que fica mais tempo ligado: iluminação das áreas comuns e climatização.', 2)
  ) as f(pergunta, resposta, ordem)
where s.id = 7 and not exists (select 1 from public.servico_faq x where x.servico_id = s.id);

-- 10. Mobilidade Elétrica
update public.servicos set
  ordem = case when itens is null then 10 else ordem end,
  itens = coalesce(itens, 'Instalação de wallboxes (carregadores)
Infraestrutura elétrica para as vagas
Gestão de carga entre vários carregadores
Avaliação da capacidade elétrica do prédio'),
  sinais = coalesce(sinais, 'Um morador ou funcionário comprou um carro elétrico
O condomínio quer definir uma solução para todas as vagas
A empresa vai oferecer recarga a clientes ou à frota
O carro está sendo carregado em tomada comum'),
  entregas = coalesce(entregas, null),
  etapas = coalesce(etapas, null)
where id = 8;
insert into public.servico_faq (servico_id, pergunta, resposta, ordem)
select s.id, f.pergunta, f.resposta, f.ordem from public.servicos s,
  (values
    ('O prédio aguenta vários carregadores?', 'É preciso avaliar a carga disponível. Com a gestão de carga, os carregadores dividem a potência entre si para não sobrecarregar a instalação.', 1),
    ('Posso carregar o carro em uma tomada comum?', 'O recomendado é um circuito exclusivo, dimensionado para a recarga, que mantém corrente alta por muitas horas.', 2)
  ) as f(pergunta, resposta, ordem)
where s.id = 8 and not exists (select 1 from public.servico_faq x where x.servico_id = s.id);
insert into public.servico_imagens (servico_id, imagem_url, legenda, ordem)
select s.id, f.url, f.legenda, f.ordem from public.servicos s,
  (values
    ('/obras/carregador-veicular.webp', 'Carregador veicular instalado, com quadro de proteção próprio', 1)
  ) as f(url, legenda, ordem)
where s.id = 8 and not exists (select 1 from public.servico_imagens x where x.servico_id = s.id);

-- 11. Gestão de Energia com BESS
update public.servicos set
  ordem = case when itens is null then 11 else ordem end,
  itens = coalesce(itens, 'Baterias que guardam energia fora do horário de ponta
Uso da energia guardada no horário de ponta, quando a tarifa é mais cara
Redução dos picos de demanda
Integração com energia solar'),
  sinais = coalesce(sinais, 'O consumo no horário de ponta pesa na conta
A empresa usa gerador só para fugir da ponta
A demanda contratada é ultrapassada com frequência
Sobra energia solar durante o dia'),
  entregas = coalesce(entregas, null),
  etapas = coalesce(etapas, null)
where id = 9;
insert into public.servico_faq (servico_id, pergunta, resposta, ordem)
select s.id, f.pergunta, f.resposta, f.ordem from public.servicos s,
  (values
    ('O que é BESS?', 'É a sigla em inglês para sistema de armazenamento de energia em baterias. Na prática, guarda energia quando ela é mais barata para usar quando é mais cara.', 1),
    ('Para quem compensa?', 'Principalmente para empresas com tarifa horária e consumo relevante no horário de ponta. A análise da conta de energia mostra se vale a pena.', 2)
  ) as f(pergunta, resposta, ordem)
where s.id = 9 and not exists (select 1 from public.servico_faq x where x.servico_id = s.id);

commit;

select s.ordem, s.titulo, s.ativo, s.itens is not null as tem_itens,
       (select count(*) from public.servico_faq f where f.servico_id = s.id) as perguntas,
       (select count(*) from public.servico_imagens i where i.servico_id = s.id) as fotos
  from public.servicos s order by s.ordem;
