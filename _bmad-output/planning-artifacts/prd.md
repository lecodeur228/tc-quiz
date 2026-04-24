---
stepsCompleted: ["step-01-init", "step-02-discovery", "step-02b-vision", "step-02c-executive-summary", "step-03-success", "step-04-journeys", "step-05-domain", "step-06-innovation", "step-07-project-type", "step-08-scoping", "step-09-functional", "step-10-nonfunctional", "step-11-polish"]
inputDocuments: ["product-brief-tc-quiz.md"]
workflowType: 'prd'
briefCount: 1
researchCount: 0
brainstormingCount: 0
projectDocsCount: 0
classification:
  projectType: web_app
  domain: edtech
  complexity: medium
  projectContext: greenfield
---

# Product Requirements Document - LexiQuiz

**Author:** irin
**Date:** 2026-04-24

## Executive Summary

LexiQuiz est une application de micro-apprentissage conçue pour aider les francophones à acquérir rapidement un socle de vocabulaire anglais opérationnel. En se concentrant sur la **loi de Pareto** (les 1000 mots les plus fréquents), l'application transforme l'apprentissage intimidant en une série de **micro-victoires quotidiennes**. Grâce à une interface "Laser" épurée et un algorithme de répétition espacée (SRS), LexiQuiz garantit une rétention maximale pour un effort minimal.

### Ce qui rend LexiQuiz unique
*   **Focus Pareto** : Acquisition ciblée des 20% de vocabulaire permettant 80% de la compréhension quotidienne.
*   **Simplicité Radicale** : Élimination de toute distraction pédagogique (grammaire complexe, gamification excessive) pour se concentrer sur l'efficacité pure.
*   **Approche Multisensorielle** : Utilisation systématique du triptyque Mot-Image-Son pour ancrer le vocabulaire.

## Project Classification
*   **Type** : Web App (Single Page Application - SPA)
*   **Domaine** : EdTech (Éducation)
*   **Complexité** : Moyenne
*   **Contexte** : Greenfield (Nouveau produit)

## Success Criteria

### Succès Utilisateur
*   **Rétention J7** : > 30% des utilisateurs reviennent après une semaine.
*   **Efficacité** : Capacité à comprendre 75% du vocabulaire d'une conversation de base après 30 jours (10 min/jour).
*   **Engagement** : Moyenne de 3 à 5 sessions de quiz par semaine.

### Succès Technique
*   **Performance** : Temps de chargement initial < 2 secondes.
*   **Offline** : 100% des fonctions de quiz disponibles sans connexion.
*   **Fiabilité** : Synchronisation sans conflit en moins de 5 secondes après reconnexion.

## User Journeys

### Parcours 1 : L'apprentissage en mobilité (Marc)
Marc utilise les temps morts (métro, attente) pour progresser. Il lance un quiz rapide de 5 minutes, même sans réseau. Les feedbacks visuels et sonores immédiats renforcent son sentiment de progression.

### Parcours 2 : La révision ciblée (Sarah)
Sarah utilise le mode "SRS" pour consolider ses points faibles. L'application identifie les mots sur lesquels elle hésite et les lui présente plus fréquemment avec des indices visuels renforcés jusqu'à maîtrise complète.

### Parcours 3 : La gestion de contenu (Admin)
L'administrateur peut importer massivement de nouveaux packs thématiques (ex: "Business Travel") via une interface simple, sans intervention technique sur le code.

## Web App Specific Requirements
*   **Architecture** : SPA (React/Vue) avec Service Workers pour le mode offline.
*   **Compatibilité** : Mobile-first, supportant iOS Safari et Android Chrome (versions n-2).
*   **SEO** : Modèle hybride avec Landing Page statique pour l'indexation et App en SPA.
*   **Accessibilité** : Standard WCAG 2.1 Niveau AA (contraste, cibles tactiles > 44px).

## Project Scoping & Phased Development

### Phase 1 : MVP (Cœur du Produit)
*   Authentification et profils.
*   Moteur de quiz (QCM, Traduction) avec support Audio/Image.
*   Algorithme SRS de base et 500 mots essentiels.
*   Mode hors-ligne complet.
*   Système de séries (Streaks) et Admin d'import.

### Phase 2 : Croissance
*   Classements (Leaderboards) et défis sociaux.
*   Packs thématiques spécialisés (Tech, Médical).
*   Mode "Audio-uniquement" pour l'écoute passive.

### Phase 3 : Vision Future
*   IA générative pour créer des packs à partir de textes utilisateurs.
*   Reconnaissance vocale pour la prononciation.

## Functional Requirements

### User Management
*   **FR1** : Création de compte et authentification sécurisée.
*   **FR2** : Gestion des préférences et synchronisation multi-appareils.

### Apprentissage & Quiz
*   **FR3** : Parcours des packs thématiques et aperçu du contenu.
*   **FR4** : Sessions de quiz (QCM, traduction inversée) avec feedbacks sonores/visuels.
*   **FR5** : Algorithme de répétition espacée (SRS) pilotant la fréquence des questions.
*   **FR6** : Mode hors-ligne avec synchronisation asynchrone des progrès.

### Motivation & Stats
*   **FR7** : Affichage des séries (Streaks) quotidiennes.
*   **FR8** : Historique des mots maîtrisés et résumé de fin de session.

### Administration
*   **FR9** : Interface de création de packs et import massif de mots (CSV).
*   **FR10** : Gestion des ressources médias (images et audios) par mot.

## Non-Functional Requirements
*   **Performance** : Réponse tactile < 100ms, chargement initial < 2s.
*   **Sécurité** : Chiffrement HTTPS, authentification JWT, conformité RGPD.
*   **Disponibilité** : Fonctionnement offline garanti pour les packs déjà chargés.
*   **Accessibilité** : Support des lecteurs d'écran et polices adaptées (dyslexie).
