---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
inputDocuments: ["prd.md", "product-brief-tc-quiz.md"]
workflowType: 'architecture'
project_name: 'tc-quiz'
user_name: 'techpastor'
date: '2026-04-24'
lastStep: 8
status: 'complete'
completedAt: '2026-04-24'
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**
L'architecture doit supporter un moteur de quiz multimodal (texte, audio, image) piloté par un algorithme SRS. Une interface d'administration pour l'import CSV et la gestion des médias est également requise.

**Non-Functional Requirements:**
Le temps de réponse quasi instantané (< 100ms) et le chargement initial < 2s imposent une architecture optimisée (Lazy loading, pré-chargement des médias). La conformité RGPD et l'accessibilité AA sont des contraintes de conception dès la V1.

**Scale & Complexity:**
*   **Primary domain** : Web SPA
*   **Complexity level** : Moyenne
*   **Estimated architectural components** : 5 (Auth, Quiz Engine, Progress Tracker, Offline Sync, Admin Portal).

### Technical Constraints & Dependencies
*   Dépendance forte sur les APIs Web modernes (Service Workers, IndexedDB) pour le mode hors-ligne.
*   Contrainte de compatibilité large sur les navigateurs mobiles (n-2).

### Cross-Cutting Concerns Identified
*   **Offline State Management** : Gestion de l'état local vs distant.
*   **Media Pre-fetching** : Stratégie de mise en cache intelligente pour les packs de mots.

## Starter Template Evaluation

### Primary Technology Domain
**Web Application (Hybride SSG/SPA)**. Ce choix permet d'avoir un SEO performant pour la landing page tout en offrant une réactivité d'application native pour les quiz.

### Selected Starter: Official Next.js Starter (Simplified)

**Rationale for Selection:**
Utilisation du starter officiel pour minimiser la dette technique et la complexité initiale. L'ajout de Supabase permet de supprimer le besoin d'un serveur backend complexe (API, Prisma, tRPC) tout en offrant des fonctionnalités "Real-time" et "Offline" natives.

**Initialization Command:**
```bash
npx create-next-app@latest ./ --typescript --eslint --app --src-dir --no-tailwind --import-alias "@/*"
```

**Architectural Decisions Provided by Starter:**
*   **Language & Runtime** : TypeScript pour la robustesse des données de quiz.
*   **Styling Solution** : Vanilla CSS pour une esthétique premium et légère.
*   **Build Tooling** : Next.js Turbopack pour un développement ultra-rapide.
*   **Testing Framework** : Prêt pour Playwright (recommandé pour les tests E2E de quiz).
*   **Development Experience** : Hot Reloading natif et gestion simplifiée des routes.

## Core Architectural Decisions

### Data Architecture
*   **Database** : Supabase (PostgreSQL) pour le stockage distant.
*   **Offline Storage** : **Dexie.js** pour la persistance locale des quiz et du progrès.
*   **Sync Strategy** : "Local-first" - On écrit dans Dexie.js immédiatement, et une file d'attente synchronise avec Supabase en arrière-plan.

### Authentication & Security
*   **Provider** : Supabase Auth.
*   **Method** : Magic Link (Email) pour une friction minimale à l'inscription.

### Frontend Architecture
*   **State Management** : **Zustand** pour la logique de session de quiz.
*   **Animations** : **Framer Motion** (version légère) pour le feedback visuel premium ("Juice").

## Implementation Patterns & Consistency Rules

### Naming Patterns
*   **Database** : `snake_case` pour les tables et colonnes (ex: `user_progress`).
*   **Code Frontend (React)** :
    *   Composants : `PascalCase` (ex: `QuizCard.tsx`).
    *   Hooks / Utils : `camelCase` (ex: `useSrsLogic.ts`).
*   **CSS** : Convention **BEM** obligatoire (ex: `.quiz-card__button--active`).

### Structure Patterns
*   **Logic Isolation** : La logique du quiz et du SRS doit résider dans des `hooks` ou des `services` purs, jamais directement dans le composant UI.
*   **Local Storage** : Toutes les interactions avec Dexie.js doivent passer par une couche `repository` unique.

### Format Patterns
*   **API/Service Wrapper** : `{ data, error }` pour toutes les fonctions asynchrones.
*   **JSON** : `camelCase` pour les champs de données circulant dans le frontend.

## Project Structure & Boundaries

### Complete Project Directory Structure
```text
tc-quiz/
├── src/
│   ├── app/                    # Routes Next.js (App Router)
│   │   ├── (auth)/             # Groupe pour Login/Signup
│   │   ├── (app)/              # Groupe pour l'App (Quiz, Dashboard)
│   │   ├── admin/              # Interface d'administration
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/                 # Composants atomiques (Boutons, Inputs)
│   │   ├── quiz/               # Moteur de quiz et cartes
│   │   ├── layout/             # Navigation, Barre de progression
│   │   └── auth/               # Formulaires Magic Link
│   ├── hooks/                  # Logique métier réutilisable
│   │   ├── useQuiz.ts          # Moteur de session
│   │   ├── useSrs.ts           # Logique de répétition espacée
│   │   └── useOffline.ts       # Détection de connexion
│   ├── lib/
│   │   ├── supabase.ts         # Client Supabase
│   │   ├── dexie.ts            # Configuration IndexedDB
│   │   └── srs-engine.ts       # Algorithme pur (sans side-effects)
│   ├── store/                  # Gestion d'état (Zustand)
│   │   └── useQuizStore.ts
│   ├── types/                  # Définitions TypeScript globales
│   └── styles/                 # Fichiers CSS (BEM)
├── public/
│   ├── assets/                 # Images et icônes
│   ├── sounds/                 # Sons de feedback (success/error)
│   └── sw.js                   # Service Worker (Serwist)
├── tests/                      # Tests Playwright (E2E)
├── next.config.js
└── package.json
```

### Architectural Boundaries
*   **Data Boundary** : Le composant UI ne communique jamais directement avec Supabase. Il utilise exclusivement les `hooks` ou le `store`, qui gèrent la persistance locale (Dexie) avant la synchronisation.
*   **Logic Boundary** : La logique de l'algorithme SRS est isolée dans `src/lib/srs-engine.ts` pour être testable unitairement sans dépendances React.
*   **Style Boundary** : Respect strict de la convention **BEM** en Vanilla CSS pour garantir l'indépendance visuelle des composants.

## Architecture Validation Results

### Coherence Validation ✅
L'architecture locale-first (Dexie) couplée à Supabase garantit la réactivité (< 100ms) tout en assurant la persistance cloud. L'utilisation de Next.js App Router permet le mélange SSG/SPA requis.

### Requirements Coverage Validation ✅
Chaque FR (Functional Requirement) est associé à un composant ou un hook spécifique. Les NFR de performance sont adressés par le pré-chargement des ressources et le stockage IndexedDB.

### Implementation Readiness Validation ✅
L'architecture est jugée **prête pour l'implémentation**. Les frontières entre UI, État et Logique métier sont strictement définies.

### Gap Analysis Results
*   **Mineur** : La stratégie de stockage des fichiers audio/images (Supabase Storage) est confirmée mais nécessitera une gestion fine du cache pour éviter de saturer le stockage local de l'utilisateur.

### Architecture Readiness Assessment
*   **Status** : READY FOR IMPLEMENTATION
*   **Confidence Level** : Élevée
*   **Points Forts** : Simplicité de la stack, robustesse du mode hors-ligne, séparation claire des responsabilités.
