-- =========================================================================
-- Mini Espelho de Presença — tabela + RLS + sincronização com o CRM
-- Rodar isso inteiro no SQL Editor do Supabase (projeto Lamirrer Brand Boutique)
-- =========================================================================

create table if not exists public.mini_espelho_respostas (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  whatsapp text not null,
  pontos_n integer not null default 0,
  pontos_a integer not null default 0,
  pontos_c integer not null default 0,
  forca text not null,          -- texto humano, ex: "nutrir e cuidar"
  forca_codigo text not null,   -- "N" | "A" | "C", usado pelo Quiz pago
  created_at timestamptz not null default now()
);

alter table public.mini_espelho_respostas enable row level security;

drop policy if exists "mini_espelho_insert_publico" on public.mini_espelho_respostas;
create policy "mini_espelho_insert_publico"
  on public.mini_espelho_respostas
  for insert
  to anon
  with check (true);

drop policy if exists "mini_espelho_select_publico" on public.mini_espelho_respostas;
create policy "mini_espelho_select_publico"
  on public.mini_espelho_respostas
  for select
  to anon
  using (true);

-- Sincroniza com o CRM: cria/atualiza a Pessoa e a Jornada em estágio "isca".
-- Nunca rebaixa quem já estiver mais avançada (a trigger só faz "do nothing"
-- em conflito, porque "isca" é o primeiro estágio possível).
create or replace function public.sync_mini_espelho_para_crm()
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
  values (v_org_id, v_pessoa_id, 'consultoria', 'isca')
  on conflict (pessoa_id, frente) do nothing;

  return new;
end;
$$;

drop trigger if exists on_mini_espelho_resposta_sync_crm on public.mini_espelho_respostas;
create trigger on_mini_espelho_resposta_sync_crm
  after insert on public.mini_espelho_respostas
  for each row execute function public.sync_mini_espelho_para_crm();
