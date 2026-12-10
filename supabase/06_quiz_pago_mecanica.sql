-- =========================================================================
-- Quiz Assinatura Magnética — mecânica (RASCUNHO 10/12/2026, NÃO RODADO)
-- Só adiciona; não remove nada. Rodar inteiro no SQL Editor do Supabase.
-- Seguro para rodar mais de uma vez.
-- =========================================================================

-- 1) Versão do quiz, resultado e o que a cliente vê na área dela.
alter table public.quiz_pago_respostas
  add column if not exists quiz_versao text,
  add column if not exists tentativa int not null default 1,   -- 1, 2, 3... (quem preenche é o gatilho)
  add column if not exists atual boolean not null default true, -- só a tentativa mais recente é a atual
  add column if not exists respostas_exibicao jsonb,          -- foto das perguntas e respostas como ela viu
  add column if not exists respostas_desempate jsonb,         -- perguntas extras de desempate, se houve empate
  add column if not exists resultado_texto text,
  add column if not exists resultado_status text not null default 'pendente'
    check (resultado_status in ('pendente', 'gerando', 'pronto', 'erro')),
  add column if not exists resultado_prompt_versao text,
  add column if not exists resultado_gerado_em timestamptz,
  add column if not exists resultado_erro text;

-- As 2 linhas de teste de 04/12 vieram de uma versão anterior das perguntas.
update public.quiz_pago_respostas
   set quiz_versao = 'legado-2026-12-04'
 where quiz_versao is null;

-- 2) Histórico de tentativas: ela pode refazer quando quiser. Cada tentativa
--    fica guardada; só a mais recente é a "atual" (a que alimenta o resultado
--    e o agente). Teto anti-abuso: 3 tentativas a cada 30 dias. Para mudar o
--    teto, troque v_limite / v_janela na função abaixo e rode de novo.
--    As linhas antigas, sem user_id, não entram na regra.
create unique index if not exists quiz_pago_respostas_uma_atual_por_conta
  on public.quiz_pago_respostas (user_id)
  where user_id is not null and atual;

create or replace function public.quiz_pago_nova_tentativa()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_limite   int      := 3;
  v_janela   interval := interval '30 days';
  v_recentes int;
  v_proxima  int;
begin
  if new.user_id is null then
    return new;
  end if;

  select count(*) into v_recentes
  from public.quiz_pago_respostas
  where user_id = new.user_id
    and created_at > now() - v_janela;

  if v_recentes >= v_limite then
    raise exception 'limite_tentativas' using errcode = 'P0001';
  end if;

  update public.quiz_pago_respostas
     set atual = false
   where user_id = new.user_id and atual;

  select coalesce(max(tentativa), 0) + 1 into v_proxima
  from public.quiz_pago_respostas
  where user_id = new.user_id;

  new.tentativa := v_proxima;   -- o que o navegador mandar aqui é ignorado
  new.atual := true;
  return new;
end;
$$;

drop trigger if exists quiz_pago_antes_de_inserir on public.quiz_pago_respostas;
create trigger quiz_pago_antes_de_inserir
  before insert on public.quiz_pago_respostas
  for each row execute function public.quiz_pago_nova_tentativa();

-- 3) A cliente grava só as respostas. O resultado quem grava é o servidor.
--    (a leitura da própria linha já existe: quiz_pago_select_propria, do SQL 04)
drop policy if exists "quiz_pago_insert_logada" on public.quiz_pago_respostas;
create policy "quiz_pago_insert_logada"
  on public.quiz_pago_respostas
  for insert
  to authenticated
  with check (
    user_id = auth.uid()
    and resultado_status = 'pendente'
    and resultado_texto is null
  );

-- 4) Progresso: onde ela parou, para retomar e para mostrar na área dela.
create table if not exists public.quiz_pago_progresso (
  user_id uuid primary key references auth.users (id) on delete cascade,
  quiz_versao text not null,
  passo text not null,
  estado jsonb not null,
  atualizado_em timestamptz not null default now()
);

alter table public.quiz_pago_progresso enable row level security;

drop policy if exists "progresso_select_proprio" on public.quiz_pago_progresso;
create policy "progresso_select_proprio" on public.quiz_pago_progresso
  for select to authenticated using (user_id = auth.uid());

drop policy if exists "progresso_insert_proprio" on public.quiz_pago_progresso;
create policy "progresso_insert_proprio" on public.quiz_pago_progresso
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "progresso_update_proprio" on public.quiz_pago_progresso;
create policy "progresso_update_proprio" on public.quiz_pago_progresso
  for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "progresso_delete_proprio" on public.quiz_pago_progresso;
create policy "progresso_delete_proprio" on public.quiz_pago_progresso
  for delete to authenticated using (user_id = auth.uid());
