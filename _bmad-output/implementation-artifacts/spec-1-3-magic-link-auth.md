---
title: '1.3 Inscription/Connexion via Magic Link'
type: 'feature'
created: '2026-04-24'
status: 'done'
baseline_commit: 'NO_VCS'
context: ["_bmad-output/implementation-artifacts/epic-1-context.md", "src/lib/supabase.ts"]
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Les utilisateurs ne peuvent pas encore s'identifier ou créer un compte. Nous voulons une méthode simple (sans mot de passe) pour maximiser le taux de conversion.

**Approach:** Créer une page de connexion (`/login`) avec un champ email. Utiliser la fonction `signInWithOtp` de Supabase pour envoyer un Magic Link. Configurer une route de callback (`/auth/callback`) pour gérer la session après le clic sur le lien.

## Boundaries & Constraints

**Always:**
- Utiliser le client Supabase configuré à l'étape précédente.
- Afficher des messages de succès/erreur clairs à l'utilisateur.
- Gérer la redirection après connexion vers le dashboard (future Epic).
- Sécuriser la route de callback.

**Ask First:**
- Design spécifique du formulaire (sinon, j'utiliserai les tokens BEM définis).

**Never:**
- Ne pas implémenter de système de mot de passe à cette étape.
- Ne pas stocker de données sensibles dans le localStorage de manière non sécurisée (Supabase s'en occupe).

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| HAPPY_PATH | Saisie email valide | Message "Email envoyé" | N/A |
| INVALID_EMAIL | Email mal formé | Erreur de validation côté client | Message d'erreur sous le champ |
| API_ERROR | Erreur Supabase | Message d'erreur général | Affichage de l'erreur retournée par Supabase |
| CALLBACK | Clic sur le lien | Redirection vers le dashboard | Redirection vers login si code invalide |

</frozen-after-approval>

## Code Map

- `src/app/login/page.tsx` -- Page de connexion et formulaire.
- `src/app/auth/callback/route.ts` -- Route handler pour l'échange de code/session.
- `src/styles/globals.css` -- Styles pour le formulaire (BEM).

## Tasks & Acceptance

**Execution:**
- [x] `src/app/login/page.tsx` -- Créer la page de login -- Formulaire avec `useState` et appel à Supabase.
- [x] `src/app/auth/callback/route.ts` -- Créer la route de callback -- Échange du code `PKCE` ou session.
- [x] `src/app/globals.css` -- Ajouter des styles pour les formulaires et messages -- UX Premium.

**Acceptance Criteria:**
- [x] Given a user enters a valid email, when they click "Envoyer le lien", then a call is made to Supabase and a success message is shown.
- [x] Given a user clicks the magic link in their email, when the callback is processed, then they are redirected to `/` (ou dashboard).
- [x] Given a network error, when submitting the form, then a clear error message is displayed.

## Design Notes

Le formulaire sera centré sur la page avec un design épuré utilisant les tokens `--color-primary` et `--shadow-md`. Utilisation de Framer Motion pour un effet d'apparition fluide.

## Verification

**Commands:**
- `npm run build` -- expected: Compilation sans erreur des nouvelles routes.

**Manual checks (if no CLI):**
- Tester l'envoi d'un email (si les clés Supabase sont valides).
- Vérifier la redirection vers `/auth/callback`.

## Suggested Review Order

**Authentication UI**

- Page de connexion avec formulaire réactif et animations Framer Motion.
  [page.tsx:1](../../src/app/login/page.tsx#L1)

- Styles BEM pour les formulaires et les messages d'état (succès/erreur).
  [globals.css:91](../../src/app/globals.css#L91)

**Authentication Backend**

- Gestionnaire de callback SSR pour l'échange de code PKCE contre une session.
  [route.ts:1](../../src/app/auth/callback/route.ts#L1)
