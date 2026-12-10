-- Guarda as 3 perguntas "O que você dá conta hoje".
-- Rodar no SQL Editor do Supabase ANTES de publicar o quiz novo.
alter table public.quiz_pago_respostas
  add column if not exists limites_hoje jsonb;
