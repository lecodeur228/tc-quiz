---
title: '1.1 Initialisation du projet Next.js & PWA'
type: 'feature'
created: '2026-04-24'
status: 'done'
baseline_commit: 'NO_VCS'
context: ["_bmad-output/implementation-artifacts/epic-1-context.md"]
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Le projet LexiQuiz n'a pas encore de socle technique. Nous avons besoin d'une structure Next.js 15+ robuste, optimisée pour le mobile et prête pour une utilisation hors-ligne (PWA).

**Approach:** Initialiser le projet avec `create-next-app` selon les spécifications architecturales, configurer Serwist pour la gestion de la PWA et mettre en place la structure de dossiers et les conventions de style (Vanilla CSS/BEM).

## Boundaries & Constraints

**Always:**
- Utiliser Next.js 15+ avec App Router, TypeScript et ESLint.
- Utiliser `src/` directory.
- Configurer la PWA pour être installable (manifest + service worker).
- Respecter la convention BEM pour le CSS.
- Maintenir une structure de dossiers propre (ui/, components/, hooks/, lib/).

**Ask First:**
- Choix de la bibliothèque d'icônes si nécessaire (mais pas requis pour cette story).
- Initialisation d'un dépôt Git si non présent.

**Never:**
- Ne pas utiliser Tailwind CSS (sauf demande explicite ultérieure).
- Ne pas ajouter de bibliothèques lourdes non nécessaires au socle.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| HAPPY_PATH | Installation via CLI | Projet fonctionnel, installable en PWA | N/A |
| PWA_CHECK | Accès offline | L'application affiche au moins une page de secours ou le shell | Service worker fallback |

</frozen-after-approval>

## Code Map

- `package.json` -- Dépendances et scripts de build.
- `next.config.js` -- Configuration Next.js et plugin Serwist.
- `src/app/` -- Routes et layouts de l'application.
- `public/manifest.json` -- Configuration de l'installation PWA.
- `src/styles/globals.css` -- Styles globaux et variables CSS (BEM).

## Tasks & Acceptance

**Execution:**
- [x] `./` -- Exécuter `npx create-next-app@latest ./ --typescript --eslint --app --src-dir --no-tailwind --import-alias "@/*"` -- Initialisation du projet.
- [x] `next.config.js` -- Configurer Serwist -- Activer les capacités PWA.
- [x] `public/manifest.json` -- Créer le manifeste -- Permettre l'installation mobile.
- [x] `src/styles/globals.css` -- Initialiser les variables CSS et la structure BEM -- Socle de design.
- [x] `src/app/layout.tsx` -- Ajouter les méta-tags PWA et SEO -- Visibilité et installabilité.

**Acceptance Criteria:**
- [x] Given a fresh installation, when running `npm run dev`, then the application starts without errors.
- [x] Given the application is running, when checking the "Application" tab in DevTools, then a Service Worker is registered and a Manifest is detected.
- [x] Given the file structure, when browsing `src/`, then it follows the organized pattern (components, hooks, lib).

## Design Notes

L'initialisation doit être la plus légère possible. Serwist sera configuré avec une stratégie de cache simple pour le moment (StaleWhileRevalidate pour les assets statiques).

## Verification

**Commands:**
- `npm run dev` -- expected: App starts on localhost:3000
- `npx serwist build` -- expected: Service worker generated successfully

**Manual checks (if no CLI):**
- Vérifier la présence du bouton d'installation (ou le flag "Installable" dans Chrome DevTools).
- Vérifier que `globals.css` contient les variables de base (--primary-color, etc.).

## Suggested Review Order

**Foundations**

- Configuration du layout racine avec les méta-tags PWA et la typographie Inter.
  [layout.tsx:1](../../src/app/layout.tsx#L1)

- Définition du manifeste PWA pour l'installabilité mobile.
  [manifest.json:1](../../public/manifest.json#L1)

- Implémentation du Service Worker source pour la gestion du cache offline.
  [sw.ts:1](../../src/sw.ts#L1)

**Configuration & Style**

- Intégration de Serwist dans la configuration Next.js.
  [next.config.ts:1](../../next.config.ts#L1)

- Mise en place des Design Tokens et de la structure CSS BEM.
  [globals.css:1](../../src/app/globals.css#L1)

- Mise à jour des scripts de build pour forcer l'usage de Webpack (requis par Serwist).
  [package.json:6](../../package.json#L6)
