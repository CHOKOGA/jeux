# Papote

Application de messagerie web originale (React 18 + Vite 5 + Tailwind CSS 3), en français.
Elle reprend les codes classiques d'une messagerie instantanée avec son propre nom, son logo et sa palette.

## Fonctionnalités

- Liste des discussions avec recherche, filtres (Principaux, Non lus, Groupes), épinglage et sourdine
- Stories avec visionneuse et barre de progression
- Conversations : bulles groupées, séparateurs de date, indicateur de frappe, « Vu », réactions emoji (double-clic ou barre au survol)
- Envoi de texte, d'emoji et de photos (aperçu local)
- Réponses automatiques simulées
- Appels audio et vidéo (simulation avec minuterie, micro et caméra)
- Panneau d'informations : membres, fichiers partagés, couleur de discussion
- Mode sombre (mémorisé dans le navigateur)

## Lancer le projet

```bash
npm install
npm run dev      # serveur de développement sur 0.0.0.0:5173
npm run build    # build de production dans dist/
```

## Structure

- `src/App.jsx` : état global et logique (envoi, réactions, nouvelles conversations)
- `src/components/` : barre latérale, liste de messages, saisie, appel, story, panneau d'infos, avatar, emoji
- `src/data.js` : données de démonstration (contacts, discussions, stories)
- `src/icons.jsx` : icônes SVG internes (aucune dépendance externe)
- `src/utils.js` : formatage des dates et durées
