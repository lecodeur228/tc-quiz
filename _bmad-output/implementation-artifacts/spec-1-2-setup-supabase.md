---
title: '1.2 Configuration de Supabase & Client Auth'
type: 'feature'
created: '2026-04-24'
status: 'done'
baseline_commit: 'NO_VCS'
context: ["_bmad-output/implementation-artifacts/epic-1-context.md"]
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** L'application LexiQuiz a besoin de communiquer avec une base de données et de gérer l'authentification. Supabase a été choisi comme solution Backend-as-a-Service, mais il n'est pas encore configuré dans le projet.

**Approach:** Installer le SDK Supabase, configurer les variables d'environnement nécessaires et créer une instance du client Supabase réutilisable dans l'application.

## Boundaries & Constraints

**Always:**
- Utiliser `@supabase/supabase-js`.
- Stocker les clés API dans un fichier `.env.local`.
- Exposer uniquement `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` au client.
- Placer le client dans `src/lib/supabase.ts`.

**Ask First:**
- Fourniture des clés réelles par l'utilisateur (ou utilisation de placeholders pour le moment).

**Never:**
- Ne pas commiter le fichier `.env.local` (vérifier `.gitignore`).
- Ne pas exposer la `SERVICE_ROLE_KEY` côté client.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| HAPPY_PATH | Initialisation du client | Le client est créé avec succès | Log d'erreur si URL/Key manquants |
| AUTH_CHECK | Tentative d'auth | Communication réussie avec l'API Supabase | Retourne { data, error } standard |

</frozen-after-approval>

## Code Map

- `package.json` -- Ajout de `@supabase/supabase-js`.
- `.env.local` -- Variables d'environnement (URL et Clé anonyme).
- `src/lib/supabase.ts` -- Instance du client Supabase.

## Tasks & Acceptance

**Execution:**
- [x] `./` -- Installer la dépendance `@supabase/supabase-js`.
- [x] `.env.local` -- Créer le fichier avec des placeholders pour `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- [x] `src/lib/supabase.ts` -- Créer l'instance du client Supabase en utilisant les variables d'env.

**Acceptance Criteria:**
- [x] Given the Supabase client is imported, when checking the instance, then it is correctly configured with the provided URL and Key.
- [x] Given a development environment, when looking for `.env.local`, then it contains the required keys.
- [x] Given the build process, when checking `.gitignore`, then `.env.local` is correctly excluded.

## Verification

**Commands:**
- `npm list @supabase/supabase-js` -- expected: Package is installed.
- `cat src/lib/supabase.ts` -- expected: Verification of the client initialization logic.

**Manual checks (if no CLI):**
- Vérifier que le fichier `.env.local` n'est pas suivi par Git.

## Suggested Review Order

**Backend Integration**

- Initialisation du client Supabase avec gestion des erreurs si les clés sont manquantes.
  [supabase.ts:1](../../src/lib/supabase.ts#L1)

- Configuration des variables d'environnement (placeholders).
  [.env.local:1](../../.env.local#L1)

- Installation du SDK Supabase dans les dépendances.
  [package.json:1](../../package.json#L1)
