# Clareia

Plataforma educacional gratuita (Next.js 14 + TypeScript + Tailwind) com aulas do 6º ao 9º ano, quizzes, tutor de IA e trilhas de concursos/ENEM.

## O que está no projeto
- **Ensino fundamental (6º–9º):** matérias, aulas com vídeo do YouTube, quiz por aula, favoritos, anotações, progresso/pontos/conquistas (localStorage).
- **Concursos/ENEM:** categorias e matérias com videoaulas mapeadas; páginas de questões/simulado ficam como “em breve” até o banco de questões ser cadastrado (sem rota quebrada).
- **Tutor de IA:** chat via Groq (`GROQ_API_KEY`).
- **Conta/comunidade (opcional):** login, chat e ranking via Supabase.
- **Rifa:** módulo isolado em `/rifa` (não faz parte do fluxo principal de estudo).

## Rodar localmente
```powershell
cd C:\Users\luizb\clareia
npm install
npm run dev
# build de produção
npm run build
npm run start
```
Requer Node.js 18+.

## Variáveis de ambiente
Crie `.env.local` (veja `.env.example` / `.env.example.rifa`):

```env
# Tutor de IA (Groq)
GROQ_API_KEY=...

# Supabase (auth/chat/ranking/sync) — opcional, app funciona local sem isso
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...

# Rifa/pagamentos — só se for usar o módulo /rifa
# (ver .env.example.rifa)
```

Sem `GROQ_API_KEY` o tutor mostra fallback “não configurado”. Sem Supabase, login/chat/ranking ficam indisponíveis mas o estudo (aulas, quiz, progresso local) funciona.

## Estrutura (principal)
- `app/` — rotas (subjects, concursos, tutor, perfil, search, chat, ranking, rifa)
- `components/` — UI
- `lib/data.ts` — aulas/quizzes do fundamental
- `lib/concursos-data.ts` — categorias/materiais/vídeos de concursos
- `hooks/` — progresso, perfil, auth, quiz
- `docs/status/` — relatórios/notes antigos

## Verificação rápida (smoke)
1. `/` → escolher matéria → abrir aula (`/subjects/matematica/6º%20ano/mat-6-1`), dar play, marcar concluída, fazer quiz, favoritar/anotar.
2. `/concursos/estadual/informatica/est-info-1` e `/concursos/militar/geografia/mil-geo-1` (player + fallback YouTube).
3. Página de matéria de concurso → botões Questões/Simulado abrem (placeholder, sem 404).
4. `/search?q=fração`, `/tutor`, `/perfil`, `/favoritas`, `/conquistas`, `/ranking`.

## Notas
- Vídeos são embeds do YouTube; se o autor bloquear incorporação, o player exibe atalho “Abrir no YouTube”.
- Progresso local fica no navegador; use a exportação de backup no perfil.

Licença: MIT.