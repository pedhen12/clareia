# Estado do projeto — handoff

> Documento para retomar o trabalho depois de compactar contexto, trocar de
> sessão ou passar o projeto para outra pessoa/agente.
> Última atualização: 18/12/2026.

## Onde está

| | |
|---|---|
| Repo | `pedhen12/clareia` (público) — https://github.com/pedhen12/clareia |
| Produção | https://clareia-eight.vercel.app |
| Banco | Supabase `hvnulhfewebxxrwxvlor` ("projeto clareia", região sa-east-1) |
| CI | `.github/workflows/ci.yml` — lint + build em todo push/PR |
| Último estado | working tree limpo, CI verde, deploy ok |

## O que foi resolvido (não refazer)

1. **Deploy quebrado 12x seguidas** — erro de tipo `'stripe' is possibly 'null'`
   em `app/api/rifa/checkout/route.ts`. Corrigido com guardas de null.
2. **Supabase pausado** — projeto estava `INACTIVE`, derrubando auth/DB.
   Restaurado. **Projetos free pausam sozinhos** após dias sem uso: se "login
   parou de funcionar", é isso.
3. **Vazamento de e-mail** — a policy de `profiles` era `USING (true)`, então a
   chave publishable listava e-mail de todo mundo. Migration
   `supabase/migrations/20261218000000_profiles_privacy.sql`. O ranking continua
   funcionando porque lê a view `leaderboard` (owner rights).
4. **3 bugs de schema** — `study_days.date` → `study_date`; `quiz_attempts`
   ordenava por `completed_at` (não existe) → `attempted_at`; `completed_lessons`
   precisa de `subject`/`grade` (NOT NULL).
5. **313 vídeos em áreas erradas** — auditoria por oEmbed comparando título da
   aula com título real do vídeo. Sem relação: 258 (71%) → 57 (14%).
6. **Build sem variáveis de ambiente** — `next build` morria com
   `supabaseUrl is required` / `GROQ_API_KEY missing`. Centralizado em
   `lib/supabase-env.ts` (com fallback) e Groq instanciado sob demanda.
7. **UI nova** — ícones lucide (`components/SubjectIcon.tsx`), navbar, home e
   `/subjects` redesenhados; `SUBJECT_TINT` em `lib/subject-meta.ts`.

## Pendências conhecidas

- **~20 aulas ainda com vídeo sem relação** (quase todas em "Ciências da
  Natureza/ENEM"). Ver método de auditoria abaixo antes de mexer.
- **3 clientes Supabase** (`lib/supabase.ts`, `lib/supabase-client.ts`,
  `AuthButton.tsx`) → warning `Multiple GoTrueClient instances`. Unificar.
- **Páginas internas no visual antigo**: `/concursos`, `/chat`, `/perfil`,
  `/quiz`, `/ranking`, rodapé.
- **Next 14.2.35** tem CVE; upgrade para 15/16 é breaking. `npm audit` local
  acusa 2, mas o Dependabot no GitHub acusa **36 (3 críticas, 13 altas)** —
  contagens divergem porque ele inclui dependências transitivas de dev. Conferir
  antes de decidir o escopo do upgrade.
- Projeto Supabase antigo `woxalysjzshbdrilifsh` ("clareia", 18/03) pausado e sem
  uso — pode ser deletado.
- PR #1 (draft, gerado pelo Copilot em março) aberto, provavelmente obsoleto.

## Decisões tomadas e o porquê

- **Continuar no projeto, não recriar.** O difícil (modelo de dados, auth,
  deploy, SEO, conteúdo estruturado) já existe; os problemas são de manutenção.
- **Curadoria de vídeo é automática mas validada**: busca no YouTube → exige
  sobreposição de título > 0.34 → descarta Shorts (< 3 min) → não reusa vídeo já
  usado. Nunca substituir sem essa checagem, senão volta o problema.
- **Fallback em vez de quebra**: sem env/DB, as telas caem no localStorage
  (comportamento que o app já tinha).
- **Não adicionar `.md` de status na raiz** — o repo já teve 30 e isso passou
  impressão de projeto gerado por IA sem revisão.

## Próximos passos combinados

Plano de 30 dias, sem reescrever:

1. Trocar os ~30 `.md` de status por um `README.md` de verdade.
2. Fazer **Matemática 6º ano** profundo (7 aulas revisadas + quiz decente).
3. Uma feature diferenciada: **quadro branco** (explicação desenhada, gerada
   uma vez e cacheada como estático) ou "refaz o passo que o aluno errou".
4. Colocar na frente de 5 alunos reais.

O quadro branco foi **explicitamente adiado** pelo autor — não implementar sem
pedido.

## Como auditar os vídeos de novo

1. Extrair `id`, `titulo`/`title`, `videoId` de `lib/data.ts` e
   `lib/concursos-data.ts` (atenção: em `concursos-data.ts` há 243 entradas com
   `videoId`, o split ingênuo por `},\n  {` pega só 193 — divida por `^\s+id:`).
2. Buscar o título real: `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<id>&format=json`.
3. Pontuar por sobreposição de palavras (Jaccard) ignorando stopwords e emojis.
4. `jac < 0.2` = candidato a vídeo errado.

## Gotchas operacionais

- `gh` logado como `pedhen12`; escopos incluem `workflow` (necessário para
  commitar `.github/workflows/*`).
- CLI da Vercel local está com token inválido (`vercel whoami` falha). Deploy
  funciona pela integração GitHub; para usar a CLI, `vercel login`.
- Não há memória entre sessões: este arquivo + `git log` são a fonte da verdade.

## Protocolo de checkpoint

Objetivo: sobreviver a compactação de contexto sem depender de memória.
Não existe medidor confiável de "contexto cheio" — por isso o checkpoint é
disparado por **marco de trabalho**, não por limite.

**Quando atualizar:**

- antes de começar algo longo (batch, migração, refactor, geração em massa);
- depois de um push que muda estado;
- quando uma decisão for tomada, revertida ou adiada;
- quando descobrir algo que contradiz o que está escrito aqui.

**Como:** entrada de até 5 linhas no topo do Diário — data, o que mudou, qual é
a próxima ação exata. O que for permanente sobe para as seções de cima.

**Poda:** no máximo 10 entradas; o resto sai. Documento longo ninguém lê.

**Ao retomar:** ler este arquivo, `git log --oneline -10` e conferir se
produção responde. Se o documento divergir do repo ou do site, **o repo e a
produção ganham** — e a divergência é o primeiro item a corrigir.

## Diário

### 18/12/2026

- Auditoria de vídeos concluída (313 recolocados), UI nova no ar, CI verde.
- `docs/ESTADO.md` criado; regra de handoff registrada.
- Próxima ação: trocar os `.md` de status da raiz por um `README.md` de verdade.
