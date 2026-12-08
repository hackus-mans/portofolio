# Portfolio de Joseph NAKORE

Site public : https://hackus-mans.github.io/portofolio/

Ce dépôt et tout son historique sont publics. Ne pas y ajouter de brouillons, de fichiers bruts issus d'un coffre privé, ni de données confidentielles.

## Flux éditorial

Le Studio est une application privée séparée. Les brouillons ne sont pas enregistrés dans ce dépôt. L’auteur examine le texte et confirme l’envoi d’une publication ; GitHub Pages déploie ensuite le commit. Un commit accepté ne garantit pas qu’il est déjà en ligne : consulter l’exécution GitHub Actions.

Le workflow public ne devrait plus servir de destination à une synchronisation automatique depuis Obsidian. Avant la bascule, désactiver l’ancien export ou retirer son droit d’écriture sur ce dépôt. Les branches et le dossier public ne sont pas un coffre : le filtre du déploiement est une protection supplémentaire, pas un contrôle des écritures GitHub.

## Développement

```sh
npm ci
npm run build
node scripts/verify-dist.mjs
```

Les entrées publiées doivent avoir un statut explicite. Les captures publiques existantes et les URL déjà publiées sont conservées sur cette refonte.
