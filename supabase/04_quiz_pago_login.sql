-- =========================================================================
-- Quiz Assinatura Magnética — login por e-mail e senha
-- Rodar inteiro no SQL Editor do Supabase (projeto Lamirrer Brand Boutique)
-- Seguro para rodar mais de uma vez.
-- =========================================================================

-- 1) Cada resposta passa a saber de quem é.
alter table public.quiz_pago_respostas
  add column if not exists user_id uuid references auth.users (id) on delete set null,
  add column if not exists email text;

create index if not exists quiz_pago_respostas_user_id_idx
  on public.quiz_pago_respostas (user_id);

-- 2) Quem está logada grava a própria resposta e só enxerga as suas.
drop policy if exists "quiz_pago_insert_logada" on public.quiz_pago_respostas;
create policy "quiz_pago_insert_logada"
  on public.quiz_pago_respostas
  for insert
  to authenticated
  with check (user_id = auth.uid());

drop policy if exists "quiz_pago_select_propria" on public.quiz_pago_respostas;
create policy "quiz_pago_select_propria"
  on public.quiz_pago_respostas
  for select
  to authenticated
  using (user_id = auth.uid());

-- 3) O quiz consulta a força do Mini Espelho pelo WhatsApp. Logada, ela deixa
--    de ser "anon", então a leitura precisa liberar também para "authenticated".
drop policy if exists "mini_espelho_select_logada" on public.mini_espelho_respostas;
create policy "mini_espelho_select_logada"
  on public.mini_espelho_respostas
  for select
  to authenticated
  using (true);

-- A política antiga de inserção anônima (quiz_pago_insert_publico) foi mantida
-- de propósito até o quiz novo estar no ar. Depois do teste, pode ser removida:
--   drop policy "quiz_pago_insert_publico" on public.quiz_pago_respostas;
