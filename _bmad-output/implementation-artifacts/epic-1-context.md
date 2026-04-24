# Epic 1 Context: Foundations & Authentication

<!-- Compiled from planning artifacts. Edit freely. Regenerate with compile-epic-context if planning docs change. -->

## Goal

Cette Epic établit les fondations techniques de LexiQuiz en initialisant le projet avec Next.js et Supabase, et en permettant aux utilisateurs d'accéder à l'application via une authentification sécurisée par Magic Link. C'est le socle sur lequel reposeront toutes les futures fonctionnalités d'apprentissage.

## Stories

- Story 1.1: Initialisation du projet Next.js & PWA
- Story 1.2: Configuration de Supabase & Client Auth
- Story 1.3: Inscription/Connexion via Magic Link
- Story 1.4: Landing Page & SEO

## Requirements & Constraints

- **Authentification** : Utilisation exclusive de Supabase Magic Link (Email) pour une friction minimale.
- **Performance** : L'application doit se charger en moins de 2 secondes.
- **Accessibilité** : Respect des normes WCAG 2.1 AA dès les fondations.
- **Mobile-first** : L'interface doit être optimisée pour une utilisation sur smartphone (PWA installable).
- **SEO** : La landing page doit être indexable et optimisée (SSG).

## Technical Decisions

- **Framework** : Next.js 15+ avec App Router et TypeScript.
- **PWA** : Utilisation de Serwist pour la gestion du Service Worker et de l'installation.
- **Styling** : Vanilla CSS avec la convention de nommage BEM.
- **Patterns** : Séparation stricte entre la logique (hooks personnalisés) et l'UI (composants React).
- **Backend** : Client Supabase initialisé dans `src/lib/`.

## Cross-Story Dependencies

- Story 1.1 est le prérequis indispensable pour toutes les autres.
- Story 1.2 est nécessaire pour l'implémentation de Story 1.3.
- Story 1.3 (Auth) doit être fonctionnelle pour accéder au reste de l'application (Epic 2+).
