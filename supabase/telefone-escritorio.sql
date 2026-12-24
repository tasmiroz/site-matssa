-- Telefone do escritório (Supabase do SITE). Pode ser rodado de novo.
begin;
select setval(pg_get_serial_sequence('public.config_empresa', 'id'), max(id)) from public.config_empresa having max(id) is not null;
insert into public.config_empresa (chave, valor, tipo)
select 'telefone_escritorio', '5586999155950', 'numero'
 where not exists (select 1 from public.config_empresa where chave = 'telefone_escritorio');
commit;
select id, chave, valor, tipo from public.config_empresa order by id;
