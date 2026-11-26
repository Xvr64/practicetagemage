# Déclic — Préparation au TAGE MAGE

**Déclic** est une application web française et indépendante de préparation au TAGE MAGE, prête à déployer sur Vercel. Elle fonctionne sans inscription, sans clé d’API payante et sans génération de questions en direct : toute la progression est sauvegardée localement sur l’appareil (avec export et import JSON).

> Déclic est un outil indépendant, non affilié à la FNEGE. Le format officiel du TAGE MAGE (6 sous-tests dans leur ordre officiel, 15 questions × 20 min, 5 choix, barème sans pénalité) a été vérifié le **26 novembre 2026** sur `tagemage.fr`.

## Ce qui est inclus

- **Aujourd’hui** : diagnostic rapide en 12 questions (reprise auto), séance guidée de 5 minutes sans formulaire, espace de travail adaptatif (5 / 10 / 20 min), constellation des 6 sous-tests et au maximum 3 priorités explicables.
- **Parcours** : moteur « Quoi apprendre en premier ? », feuille de route modifiable en 5 étapes, 18 compétences concrètes et 18 fiches méthode (exemple résolu, méthode en 3 étapes, piège fréquent).
- **Examen blanc** : sous-test chronométré (15 q. / 20 min) et examen blanc complet (90 q. / 2 h 00), chronomètre résistant au rafraîchissement, verrouillage automatique à expiration, corrections différées et simulation de score sur 600.
- **Mes erreurs** : carnet regroupé par compétence distinguant *À revoir*, *Correction revue* et *Méthode validée* (obtenue uniquement après réussite autonome sur un nouvel exercice inédit).
- **Banque originale** : 150 questions au total — 60 en entraînement (dont 12 pour le diagnostic) et 90 réservées à l’examen blanc, strictement séparées.

## Lancer le projet en local

Prérequis : Node.js 20+ et npm.

```bash
npm install
npm run dev
```

Ouvrir ensuite [http://localhost:3000](http://localhost:3000).

## Vérifications et tests

```bash
npm run verify:bank   # Contrôle des 150 questions, séparation des banques et calculs
npm run typecheck     # Vérification TypeScript stricte
npm run test          # Tests unitaires (moteur de recommandation, examen, erreurs, sauvegarde)
npm run lint          # Vérification ESLint
npm run build         # Build de production Next.js
```

## Déployer sur Vercel

### Option 1 : via Vercel CLI

```bash
npm i -g vercel
vercel
# Puis pour mettre en production :
vercel --prod
```

### Option 2 : via Git (GitHub / GitLab / Bitbucket)

1. Pousser le dépôt sur GitHub (ou GitLab / Bitbucket).
2. Importer le dépôt sur [vercel.com/new](https://vercel.com/new).
3. Garder la détection automatique **Next.js** (aucune variable d’environnement n’est requise).
4. Cliquer sur **Deploy**.
