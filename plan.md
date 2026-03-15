# SkillTree AI Learning Platform

## Vision du projet

SkillTree AI est une plateforme **EdTech intelligente** qui permet d’apprendre **n’importe quelle compétence** grâce à un **arbre de progression généré par intelligence artificielle**.

Contrairement aux plateformes classiques où les cours sont figés, la plateforme génère dynamiquement un **parcours d’apprentissage personnalisé** en fonction de l’objectif de l’utilisateur.

Exemple :

Objectif utilisateur :

```
Je veux apprendre la négociation commerciale
```

Skill tree généré :

```
Negotiation
 ├ Fundamentals
 ├ Persuasion
 ├ Objection Handling
 ├ Closing Techniques
```

Chaque compétence contient :

* des ressources
* des exercices générés par IA
* une progression
* un système de déblocage

Durée de réalisation : **3 à 4 semaines**

---

# Stack Technique

Framework principal

* Next.js 15 (App Router)

Langage

* TypeScript

UI

* Tailwind CSS
* shadcnUI

Backend / Base de données

* Firebase Auth
* Firebase Firestore

Intelligence artificielle

* Gemini API

---

# Architecture Générale

Architecture inspirée des standards utilisés dans des grandes entreprises technologiques.

Principes :

* séparation claire des responsabilités
* composants réutilisables
* logique métier isolée
* API routes pour l’IA

---

# Architecture des Routes et Arborescence

L'application utilise l'**App Router** de Next.js pour une séparation claire des responsabilités. Voici l'arborescence des vues et ce que chaque route doit accomplir :

```text
app/
  layout.tsx           # Layout racine (Navigation globale, Providers, SEO de base)
  globals.css          # Styles globaux et variables Tailwind

  (root)/              # Route Group pour l'application principale
    page.tsx           # Route `/` : Landing Page marketing (Hero, Fonctionnalités, CTA)
    dashboard/
      page.tsx         # Route `/dashboard` : Accueil utilisateur (Progression globale, arbres actifs, recommandations)
    skills/
      [skillId]/
        page.tsx       # Route `/skills/[skillId]` : Visualisation détaillée d'un arbre de compétences (nœuds, statut)
    learn/
      [lessonId]/
        page.tsx       # Route `/learn/[lessonId]` : Interface pédagogique (théorie, exercices générés par IA, quiz)
    profile/
      page.tsx         # Route `/profile` : Profil utilisateur (Statistiques, paramètres, récompenses/badges)
    onboarding/
      page.tsx         # Route `/onboarding` : Recueil des informations utilisateur pour devancer la valeur (niveau, objectifs)

  (auth)/              # Route Group pour l'authentification (Partage un layout différent si besoin)
    signin/
      page.tsx         # Route `/signin` : Page de connexion utilisateur
    signup/
      page.tsx         # Route `/signup` : Page de création de compte

  api/
    gemini/
      route.ts         # Endpoint `/api/gemini` : Relais sécurisé vers l'API IA (Génération et évaluation)
```
components/

  landing/
    hero.tsx
    features.tsx
    cta.tsx
    navbar.tsx
    footer.tsx

  dashboard/
    skill-tree.tsx
    skill-circle.tsx
    progress-bar.tsx

  learning/
    exercise-card.tsx
    ai-feedback.tsx

  ui/
    (composants shadcn)

lib/
  firebase.ts
  gemini.ts
  auth.ts

hooks/
  # Contiendront les hooks liés aux actions réutilisables de l'application (ex: useAuth, useSkillTree)

types/
  index.ts
```

---

# Fonctionnalités Principales

## 1 Landing Page (Route `/`)

Objectif : convertir les visiteurs en utilisateurs.

Sections principales :

Hero Section
Explication du produit
Présentation du Skill Tree
Bénéfices de la plateforme
Call To Action

Call To Action principal :

```
Start Learning Smarter
```

Boutons :

* Create Account
* Try Demo

---

## 2 Authentification (Routes `/(auth)/signin` et `/(auth)/signup`)

Gestion des comptes via Firebase Auth.

Méthodes de connexion :

* Email / Password
* Google Login

Structure Firestore :

```
users
  id
  name
  email
  createdAt
  onboardingCompleted (boolean)
  preferences (niveau, temps disponible, objectifs initiaux)
```

---

## 2.5 Onboarding (Route `/(root)/onboarding`)

Objectif : Maximiser la conversion en offrant une expérience personnalisée immédiatement après l'inscription (ou juste avant pour captiver l'utilisateur).

Étapes clés de l'onboarding :
* Sélection du domaine macro (Tech, Business, Design, etc.)
* Évaluation rapide du niveau (Débutant, Intermédiaire, Avancé)
* Définition du temps disponible par semaine
* Présentation d'une première esquisse de Skill Tree ("Aha! moment")
* Call To Action final vers la génération d'un arbre complet (nécessite/crée le compte)

---

## 3 Génération de Skill Tree avec IA

L’utilisateur saisit un objectif d’apprentissage.

Exemple :

```
I want to learn digital marketing
```

La requête est envoyée à :

```
POST /api/gemini
```

Prompt :

```
Generate a structured skill tree for learning digital marketing.
Return JSON format.
```

Réponse :

```
{
  "skills":[
    {"title":"Marketing Fundamentals"},
    {"title":"Content Strategy"},
    {"title":"SEO Basics"},
    {"title":"Analytics"}
  ]
}
```

Stockage dans Firestore :

```
skillTrees
  id
  userId
  goal
  skills[]
```

---

## 4 Visualisation du Skill Tree (Route `/skills/[skillId]`)

Composant principal :

```
skill-tree.tsx
```

Affichage :

* nœuds de compétences
* progression
* compétences verrouillées
* compétences terminées

Structure pédagogique :

```
Skill
 ├ Lesson
 ├ Exercise
 └ Quiz
```

---

## 5 Exercices générés par IA (Route `/learn/[lessonId]`)

Lorsqu’un utilisateur ouvre une compétence, l’IA génère des exercices.

Prompt exemple :

```
Generate 3 exercises to practice persuasion skills.
```

Réponse :

```
Exercise 1
Explain persuasion using a real-life example.

Exercise 2
Write a short persuasive pitch.

Exercise 3
Identify persuasion techniques in advertising.
```

---

## 6 Feedback IA

L’utilisateur soumet sa réponse à un exercice.

Prompt :

```
Evaluate this answer and provide constructive feedback.
```

L’IA renvoie :

* un score
* des conseils
* des améliorations possibles

---

## 7 Dashboard utilisateur

Route :

```
/dashboard
```

Contenu :

* progression globale
* skill tree actif
* compétences complétées
* recommandations IA

---

# Roadmap de Développement

## Step 1 — Initialisation du projet

Créer le projet :

```
npx create-next-app
```

Installer :

* Tailwind CSS
* shadcnUI
* Firebase SDK

Configurer :

* TypeScript
* ESLint
* Prettier

---

## Step 2 — Configuration Firebase

Créer :

```
lib/firebase.ts
```

Configurer :

* Firebase Auth
* Firestore

---

## Step 3 — Landing Page

Créer la page :

```
app/page.tsx
```

Sections :

Hero
Features
CTA
Footer

---

## Step 4 — Authentification

Créer :

```
auth/signin
auth/signup
```

Connecter Firebase Auth.

---

## Step 5 — Dashboard

Créer un layout dashboard.

Afficher :

* progression utilisateur
* skill tree

---

## Step 6 — Intégration IA

Créer l’API :

```
app/api/gemini/route.ts
```

Fonctions principales :

* generateSkillTree
* generateExercises
* evaluateAnswer

---

## Step 7 — Système d’apprentissage

Pages :

```
learn/[lessonId]
```

Affichage :

* contenu pédagogique
* exercice
* feedback IA

---

## Step 8 — Suivi de progression

Structure Firestore :

```
progress
  userId
  skillId
  score
  completed
```

---

# Design System

Palette de couleurs principale.

Primary Blue

```
#2563EB
```

Dark Blue

```
#1E3A8A
```

Light Blue

```
#60A5FA
```

Background

```
#F8FAFC
```

Text

```
#0F172A
```

Contraintes :

* palette dominée par le bleu
* pas de couleurs néon
* style moderne et professionnel
* interface minimaliste

---

# Composants UI

Utiliser la bibliothèque shadcnUI.

Composants recommandés :

* Card
* Button
* Progress
* Tabs
* Dialog
* Input
* Badge

---

# Fonctionnalités Bonus

Leaderboard

Classement des utilisateurs les plus actifs.

Learning Streak

Compteur de jours d’apprentissage consécutifs.

Recommandations IA

Suggestions de nouvelles compétences à apprendre.

---

# Résultat Final Attendu

Une plateforme EdTech complète comprenant :

* landing page marketing
* authentification
* génération de parcours d’apprentissage par IA
* exercices générés par IA
* feedback pédagogique intelligent
* dashboard utilisateur
* progression gamifiée

Durée estimée :

3 à 4 semaines.

Ce projet constitue un excellent **projet portfolio avancé** démontrant :

* développement full-stack moderne
* intégration d’intelligence artificielle
* architecture professionnelle
* conception produit EdTech.
