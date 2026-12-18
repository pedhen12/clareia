-- 20261218000000_profiles_privacy.sql
-- Fecha o vazamento de e-mails em public.profiles.
--
-- Antes: a policy "Usuários podem ver perfis de outros (para ranking)" usava
--        USING (true), então qualquer pessoa com a chave publishable conseguia
--        ler id, e-mail e nome de todos os usuários via REST.
--        Comprovado com GET /rest/v1/profiles?select=id,email.
--
-- Depois: cada usuário só enxerga o próprio perfil. O ranking continua
--         funcionando porque app/ranking/page.tsx lê a view public.leaderboard,
--         que é executada com os direitos do owner e expõe apenas
--         id, name, grade, points, completed_lessons, study_days e rank.

drop policy if exists "Usuários podem ver perfis de outros (para ranking)" on public.profiles;
drop policy if exists "Usuários podem ver seu próprio perfil" on public.profiles;
drop policy if exists "Usuários podem atualizar seu próprio perfil" on public.profiles;

create policy "Usuários podem ver seu próprio perfil"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Usuários podem atualizar seu próprio perfil"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);
