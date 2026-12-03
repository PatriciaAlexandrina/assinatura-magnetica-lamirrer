-- =========================================================================
-- Quiz Assinatura Magnética — tabela + RLS + sincronização com o CRM
-- Rodar isso inteiro no SQL Editor do Supabase (projeto Lamirrer Brand Boutique)
-- =========================================================================

create table if not exists public.quiz_pago_respostas (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  whatsapp text not null,
  area_atuacao text not null,
  o_que_faz text not null,
  respostas_arquetipicas jsonb not null,
  nucleo_alma text not null,
  complementares_alma jsonb not null,
  nucleo_persona text not null,
  complementares_persona jsonb not null,
  balde_autoral jsonb not null,
  texto_autoral text,
  balde_ancestral jsonb not null,
  texto_ancestral text,
  balde_afetiva jsonb not null,
  modo_artificial text not null,
  forca_mini_espelho text,
  created_at timestamptz not null default now()
);

alter table public.quiz_pago_respostas enable row level security;

drop policy if exists "quiz_pago_insert_publico" on public.quiz_pago_respostas;
create policy "quiz_pago_insert_publico"
  on public.quiz_pago_respostas
  for insert
  to anon
  with check (true);

-- Sincroniza com o CRM, igual ao padrão já usado pelo MPM oficial
-- (sync_mpm_resposta_para_crm): nunca rebaixa quem já está em
-- "compradora" ou "aluna_ativa".
create or replace function public.sync_quiz_pago_para_crm()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_org_id uuid := 'efbc6757-2434-4999-9a59-74fd4f550471'; -- Lamirrer Brand Boutique
  v_pessoa_id uuid;
begin
  select id into v_pessoa_id
  from public.pessoas
  where organization_id = v_org_id and whatsapp = new.whatsapp
  limit 1;

  if v_pessoa_id is null then
    insert into public.pessoas (organization_id, nome, whatsapp, canal_aquisicao)
    values (v_org_id, new.nome, new.whatsapp, 'quiz')
    returning id into v_pessoa_id;
  end if;

  insert into public.jornadas (organization_id, pessoa_id, frente, estagio)
  values (v_org_id, v_pessoa_id, 'consultoria', 'quiz_pago')
  on conflict (pessoa_id, frente) do update
    set estagio = case when jornadas.estagio = 'isca' then excluded.estagio else jornadas.estagio end;

  return new;
end;
$$;

drop trigger if exists on_quiz_pago_resposta_sync_crm on public.quiz_pago_respostas;
create trigger on_quiz_pago_resposta_sync_crm
  after insert on public.quiz_pago_respostas
  for each row execute function public.sync_quiz_pago_para_crm();
