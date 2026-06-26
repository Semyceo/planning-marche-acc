# Planning Marché ACC — Hôpital Saint-Louis

Application web de planification et gestion des interventions des entreprises titulaires de l'accord-cadre de travaux (ACC) de l'Hôpital Saint-Louis.

## Stack technique

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** — design system cyan / vert santé
- **Zustand** avec persistance `localStorage` (pas de base de données)
- **date-fns** — manipulation des dates
- **lucide-react** — icônes

## Fonctionnalités

- Sélection de profil au démarrage (1 manager + 5 chargés d'opérations)
- Gestion des opérations (CRUD pour les CO sur leurs opérations)
- 8 lots métier : Maçonnerie, Plâtrerie, Plomberie, Électricité, CVC, Peinture, Menuiserie, Sols
- Calendrier : vues Mois, Semaine, Jour
- Planning CO : grille chargés d'opérations × jours
- Agenda chronologique
- Dashboard manager avec charge de travail par CO
- Paramètres : bâtiments, étages, services + réinitialisation données démo
- ~35 opérations de démonstration préchargées

## Démarrage local

```bash
# Installation des dépendances
npm install

# Mode développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) — sélectionner un profil.

## Build production

```bash
npm run build
npm start
```

## Déploiement Render

1. Créer un compte sur [Render](https://render.com)
2. Connecter ce dépôt Git
3. Utiliser le fichier `render.yaml` (Blueprint) ou créer un **Web Service** :
   - **Runtime** : Node
   - **Build Command** : `npm install && npm run build`
   - **Start Command** : `npm start`
   - **NODE_VERSION** : `20`
   - **Plan** : Free

> Les données sont stockées côté client (`localStorage`). Chaque navigateur conserve ses propres données.

## Profils de démonstration

| Rôle | Nom | Accès |
|------|-----|-------|
| Manager | Sophie Martin | Vue globale, charge CO, paramètres |
| CO | Thomas Leroy, Marie Dupont, Julien Bernard, Camille Rousseau, Nicolas Petit | Création/édition de leurs opérations |

## Structure du projet

```
src/
├── app/              # Pages Next.js (App Router)
├── components/       # UI, layout, métier
├── data/seed.ts      # Données de démonstration
├── lib/              # Utilitaires, constantes
├── store/            # Zustand store
└── types/            # Types TypeScript
```

## Licence

Usage interne — démonstration Hôpital Saint-Louis.
