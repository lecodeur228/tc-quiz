---
stepsCompleted: [1, 2, 3, 4]
lastStep: 4
status: 'complete'
completedAt: '2026-04-24'
inputDocuments: ["prd.md", "architecture.md", "product-brief-tc-quiz.md"]
---

# LexiQuiz - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for LexiQuiz, decomposing the requirements from the PRD, UX Design if it exists, and Architecture requirements into implementable stories.

## Requirements Inventory

### Functional Requirements

FR1: Inscription et authentification via Supabase Magic Link.
FR2: Dashboard utilisateur affichant les statistiques (mots appris, jours consécutifs).
FR3: Bibliothèque de mots organisée en packs thématiques.
FR4: Moteur de Quiz multimodal (QCM, traduction, audio).
FR5: Algorithme SRS (Spaced Repetition System) pour la gestion des révisions.
FR6: Mode Offline-first avec synchronisation asynchrone (PWA + Dexie.js).
FR7: Feedback utilisateur riche (animations Framer Motion, sons de succès/erreur).
FR8: Interface Administration pour l'import massif de mots via CSV.
FR9: Gestion des médias (images/audio) via Supabase Storage.
FR10: Landing Page optimisée SEO (SSG).

### NonFunctional Requirements

NFR1: Performance : Temps de réponse aux interactions < 100ms.
NFR2: Vitesse : Chargement initial de l'application < 2s.
NFR3: Accessibilité : Conformité WCAG 2.1 niveau AA.
NFR4: Sécurité/Confidentialité : Conformité RGPD et sécurisation des routes via JWT.

### Additional Requirements

- **Starter Template** : Next.js 15+ (App Router) simplifié.
- **Logic Isolation** : Séparation stricte de la logique (Hooks) et de l'UI (Composants).
- **Style Pattern** : Utilisation de Vanilla CSS avec la convention BEM.
- **Data Sync** : Stratégie Local-first avec Dexie.js en tampon devant Supabase.

### UX Design Requirements

(Aucun document UX spécifique fourni, se référer aux principes de design premium du PRD).

### FR Coverage Map

{{requirements_coverage_map}}

## Epic List

{{epics_list}}

### FR Coverage Map

FR1 (Auth) : Epic 1
FR2 (Stats) : Epic 3
FR3 (Library) : Epic 2
FR4 (Quiz) : Epic 2
FR5 (SRS) : Epic 2
FR6 (Offline) : Epic 2
FR7 (Feedback) : Epic 3
FR8 (Admin Import) : Epic 4
FR9 (Media Admin) : Epic 4
FR10 (SEO/Landing) : Epic 1

## Epic List

### Epic 1: Foundations & Authentication
Mise en place du socle technique Next.js + Supabase et de l'accès sécurisé des utilisateurs.
**FRs covered:** FR1, FR10, NFR2, NFR4.

### Epic 2: Core Learning Engine (SRS & Offline)
Le cœur du produit : moteur de quiz local-first avec Dexie.js et algorithme de répétition espacée.
**FRs covered:** FR3, FR4, FR5, FR6, NFR1.

### Epic 3: User Dashboard & Experience
L'aspect motivationnel et premium : statistiques, streaks et feedbacks riches.
**FRs covered:** FR2, FR7, NFR3.

### Epic 4: Content Management (Admin)
L'interface d'administration pour la gestion massive du contenu et des médias.
**FRs covered:** FR8, FR9.

## Epic 1: Foundations & Authentication
Mise en place du socle technique Next.js + Supabase et de l'accès sécurisé des utilisateurs.

### Story 1.1: Initialisation du projet Next.js & PWA
As a **developer**,
I want to **initialize the project with Next.js and Serwist**,
So that **I have a solid foundation for an installable mobile application**.

**Acceptance Criteria:**
**Given** a new project directory
**When** I run the create-next-app command and install Serwist
**Then** the application is configured with App Router, TypeScript, and a working Service Worker
**And** the app is "installable" on a mobile device (manifest present).

### Story 1.2: Configuration de Supabase & Client Auth
As a **developer**,
I want to **configure the Supabase client**,
So that **the application can communicate with the backend and authentication services**.

**Acceptance Criteria:**
**Given** valid Supabase credentials
**When** I initialize the client in src/lib/
**Then** I can perform basic auth calls to the Supabase API
**And** environment variables are correctly managed.

### Story 1.3: Inscription/Connexion via Magic Link
As a **user**,
I want to **authenticate using a link sent to my email**,
So that **I can access my personal space without remembering a password**.

**Acceptance Criteria:**
**Given** I am on the login page
**When** I enter my email and submit the form
**Then** I receive an email with a login link
**And** clicking the link authenticates me and redirects me to the dashboard.

### Story 1.4: Landing Page & SEO
As a **visitor**,
I want to **see a professional and clear homepage**,
So that **I understand LexiQuiz's value proposition and want to sign up**.

**Acceptance Criteria:**
**Given** I am a guest on the homepage
**When** I view the page
**Then** the content is clear, premium-looking, and optimized for search engines (meta-tags)
**And** there is a clear call-to-action towards the login page.

## Epic 2: Core Learning Engine (SRS & Offline)
Le cœur du produit : moteur de quiz local-first avec Dexie.js et algorithme de répétition espacée.

### Story 2.1: Initialisation de la base locale (Dexie.js)
As a **developer**,
I want to **configure Dexie.js (IndexedDB)**,
So that **words and user progress are stored directly on the user's device**.

**Acceptance Criteria:**
**Given** the application is running in a browser
**When** the app initializes
**Then** an IndexedDB database is created with tables for Packs, Words, and Progress
**And** data persists across browser sessions.

### Story 2.2: Bibliothèque de Packs & Liste de mots
As a **user**,
I want to **browse thematic packs and see the words they contain**,
So that **I can choose what I want to learn**.

**Acceptance Criteria:**
**Given** I am on the library page
**When** I view the list of packs
**Then** I can see the title and word count for each pack
**And** clicking a pack displays the detailed list of words inside.

### Story 2.3: Moteur de Quiz Multimodal
As a **user**,
I want to **perform a quiz session (MCQ, translation)**,
So that **I can test my knowledge interactively**.

**Acceptance Criteria:**
**Given** I have started a quiz session
**When** a question is presented
**Then** I can select an answer or type a translation
**And** the system provides immediate visual feedback on the correctness of my answer.

### Story 2.4: Algorithme SRS & Planification
As a **user**,
I want **the system to schedule my reviews intelligently**,
So that **I can memorize words in the long term**.

**Acceptance Criteria:**
**Given** I have answered a quiz question
**When** I submit my answer
**Then** the system calculates the next review date for that word based on its difficulty
**And** the word's progress is updated in the local database.

### Story 2.5: Synchronisation asynchrone Supabase
As a **user**,
I want **my progress to be saved to the cloud**,
So that **I don't lose my data if I change devices**.

**Acceptance Criteria:**
**Given** I have made progress offline
**When** an internet connection becomes available
**Then** the local changes are automatically synchronized with the Supabase database in the background
**And** data conflicts are handled gracefully.

## Epic 3: User Dashboard & Experience
L'aspect motivationnel et premium : statistiques, streaks et feedbacks riches.

### Story 3.1: Dashboard de statistiques & Streaks
As a **user**,
I want to **see a summary of my progress (words learned, streaks)**,
So that **I stay motivated in my learning journey**.

**Acceptance Criteria:**
**Given** I am on the dashboard page
**When** I view my statistics
**Then** I can see the total number of words mastered
**And** my current daily streak is displayed prominently.

### Story 3.2: Animations de transition & Juice (Framer Motion)
As a **user**,
I want **smooth transitions and rewarding animations**,
So that **the application feels "Premium" and high-quality**.

**Acceptance Criteria:**
**Given** I am interacting with the UI
**When** I open a pack, answer a question, or navigate between screens
**Then** micro-animations provide satisfying visual feedback
**And** transitions between routes are smooth.

### Story 3.3: Feedback Audio (Sons de succès/erreur)
As a **user**,
I want to **hear discrete sounds during my interactions**,
So that **I have sensory reinforcement of my actions**.

**Acceptance Criteria:**
**Given** the sound is enabled in settings
**When** I give a correct or incorrect answer in a quiz
**Then** a short, distinct sound is played for each case
**And** I can toggle these sounds on or off.

### Story 3.4: Accessibilité & Design Responsif
As a **mobile user or user with specific needs**,
I want **a perfectly readable and accessible interface**,
So that **I can use the app comfortably anywhere**.

**Acceptance Criteria:**
**Given** the application is viewed on various devices
**When** I browse the app
**Then** the layout adapts perfectly to small screens
**And** contrast ratios meet WCAG AA standards.

## Epic 4: Content Management (Admin)
L'interface d'administration pour la gestion massive du contenu et des médias.

### Story 4.1: Interface d'administration & Sécurisation
As an **administrator**,
I want to **access a protected portal**,
So that **I can securely manage the application's content**.

**Acceptance Criteria:**
**Given** I am logged in
**When** I attempt to access the /admin route
**Then** I am granted access only if my account has the "admin" role
**And** non-admin users are redirected back to the user dashboard.

### Story 4.2: Import massif de mots via CSV
As an **administrator**,
I want to **import word lists via a CSV file**,
So that **I can quickly populate the database**.

**Acceptance Criteria:**
**Given** I am on the admin import page
**When** I upload a valid CSV file
**Then** the system validates the format and creates the corresponding words and packs in Supabase.

### Story 4.3: Gestion des Médias (Images & Audio)
As an **administrator**,
I want to **associate images and audio files with words**,
So that **I can create richer multimodal quizzes**.

**Acceptance Criteria:**
**Given** I am editing a word in the admin panel
**When** I upload a media file
**Then** the file is stored in Supabase Storage and the link is associated with the word in the database.

### Story 4.4: Édition manuelle des packs & mots
As an **administrator**,
I want to **manually edit a word or pack**,
So that **I can correct errors without re-importing a file**.

**Acceptance Criteria:**
**Given** I am on the admin list view
**When** I click to edit a word
**Then** I can modify its text, translation, or media link and save the changes.
