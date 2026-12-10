-- =========================================================================
-- Quiz Assinatura Magnética — segurança (RASCUNHO 10/12/2026, NÃO RODADO)
-- Rodar no SQL Editor do Supabase (projeto Lamirrer Brand Boutique), em duas fases.
-- A FASE A é segura para rodar antes de mexer no quiz. Seguro rodar mais de uma vez.
-- A FASE B está comentada de propósito: só descomentar e rodar DEPOIS que o quiz
-- publicado estiver usando a função da fase A e a trava da força continuar funcionando.
-- =========================================================================

-- ============================ FASE A ====================================

-- 1) Deixa o WhatsApp comparável: só dígitos, sem o 55 do país quando sobra número.
create or replace function public.normaliza_whatsapp(p text)
returns text
language sql
immutable
as $$
  select case
    when length(regexp_replace(coalesce(p, ''), '\D', '', 'g')) > 11
     and left(regexp_replace(coalesce(p, ''), '\D', '', 'g'), 2) = '55'
    then substr(regexp_replace(coalesce(p, ''), '\D', '', 'g'), 3)
    else regexp_replace(coalesce(p, ''), '\D', '', 'g')
  end;
$$;

-- 2) O quiz pergunta a força do Mini Espelho por aqui, sem ler a tabela inteira.
--    Devolve só o código da força (N, A ou C), nunca nome nem WhatsApp.
create or replace function public.forca_mini_espelho_por_whatsapp(p_whatsapp text)
returns text
language sql
stable
security definer
set search_path = public
as $$
  select forca_codigo
  from public.mini_espelho_respostas
  where public.normaliza_whatsapp(whatsapp) = public.normaliza_whatsapp(p_whatsapp)
  order by created_at desc
  limit 1;
$$;

revoke execute on function public.forca_mini_espelho_por_whatsapp(text) from public, anon;
grant  execute on function public.forca_mini_espelho_por_whatsapp(text) to authenticated;

-- 3) A inserção anônima no quiz pago não é mais usada (o quiz exige login).
drop policy if exists "quiz_pago_insert_publico" on public.quiz_pago_respostas;

-- ============================ FASE B ====================================
-- NÃO RODAR ainda. Fecha a leitura pública da tabela de leads do Mini Espelho.
-- Pré-requisito: quiz-pago.html chamando forca_mini_espelho_por_whatsapp (rpc)
-- e já publicado, com a trava da força conferida em teste.
--
-- drop policy if exists "mini_espelho_select_publico" on public.mini_espelho_respostas;
-- drop policy if exists "mini_espelho_select_logada"  on public.mini_espelho_respostas;
