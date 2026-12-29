# 30 Apps Challenge

Le site du défi : https://zayqode.github.io/30-apps-challenge/

## Les apps

| Jour | App | Ce qu'elle fait | Télécharger |
| --- | --- | --- | --- |
| 1 | **Flocolune** | Fait tomber la neige, la pluie ou des pétales de cerisier sur le bureau Windows | [Installateur Windows](https://github.com/zayqode/30-apps-challenge-apps/releases/download/flocolune-v1.0.0-beta.1/Flocolune_1.0.0-beta.1_x64-setup.exe) |
| 2 | **Dropause** | Coupe automatiquement les silences des vidéos | [Installateur Windows](https://github.com/zayqode/30-apps-challenge-apps/releases/download/dropause-v1.0.0-beta.1/Dropause_1.0.0_x64-setup.exe) |
| 3 | **DaPluck** | Transforme la liste d'un site en tableau pour Excel | [Installateur Windows](https://github.com/zayqode/30-apps-challenge-apps/releases/download/dapluck-v1.0.0-beta.1/DaPluck_1.0.0_x64-setup.exe) |
| 4 | **InkTell** | Estime si un texte a été écrit par une IA, sans l'envoyer sur internet | [Installateur Windows](https://github.com/zayqode/30-apps-challenge-apps/releases/download/inktell-v1.0.0-beta.1/InkTell_1.0.0_x64-setup.exe) |
| 5 | **Refnce** | Transforme la vidéo d'une app en carte de ses écrans, pour un agent de code | [Installateur Windows](https://github.com/zayqode/30-apps-challenge-apps/releases/download/refnce-v1.0.0-beta.1/Refnce_1.0.0_x64-setup.exe) |

## Ajouter une app (moins de deux minutes)

### 1. Déposer le logo

Mets-le dans `public/logos/` : carré, PNG, SVG ou WebP, 256 px de côté suffisent. Exemple : `mon-app.png`.

### 2. Ajouter l'entrée

Dans `src/data/apps.ts`, ajoute ce bloc avant le `]` final :

```ts
  {
    day: 3,
    name: 'Mon App',
    description: {
      en: 'What the app does, in one or two short sentences.',
      fr: 'Ce que fait mon app, en une ou deux phrases courtes.',
    },
    logo: 'mon-app.png',
    release: 'https://github.com/zayqode/mon-app/releases/latest',
  },
```

- **Description** : obligatoire dans les deux langues, 120 caractères environ. Écris les apostrophes `’` et non `'`, qui fermerait le texte.
- **`release`** : facultatif. Sans cette ligne, l'app porte le badge « Bientôt disponible », son bouton affiche un message et elle ne compte pas dans la progression.

### 3. Pousser

```powershell
git add .
git commit -m "Add Mon App"
git push
```

Le site se met à jour tout seul. Tu peux suivre l'avancement dans l'onglet **Actions** du dépôt.

**Si l'étape devient rouge dans Actions**, le site en ligne ne change pas. Ouvre-la : le message dit quoi corriger (logo introuvable, jour en double ou hors de 1 à 30, description vide, lien qui n'est pas une release de `zayqode`). Pour vérifier avant de pousser : `npm run build`.

## Activer le téléchargement d'une app

1. Dans le dépôt GitHub public de l'app (par exemple `zayqode/mon-app`), clique sur **Releases**, puis **Draft a new release**.
2. Dans **Choose a tag**, écris `v1.0.0`, puis clique sur **Create new tag**.
3. Glisse le fichier `.exe` ou `.msi` dans la zone des fichiers, puis clique sur **Publish release**.
4. Dans `src/data/apps.ts`, ajoute la ligne `release` à l'app et pousse :

```ts
    release: 'https://github.com/zayqode/mon-app/releases/latest',
```

Le badge disparaît, le bouton ouvre la page de release et la progression avance. Ce lien mène toujours à la dernière version.

Si plusieurs apps partagent le même dépôt, comme `zayqode/30-apps-challenge-apps`, mets plutôt le lien direct du fichier `.exe` ou `.msi` (`…/releases/download/<tag>/<fichier>`). Le bouton lance alors le téléchargement, mais il faut changer ce lien à chaque nouvelle version.

## Remplacer un logo ou retirer une app

- **Remplacer un logo** : dépose le nouveau fichier dans `public/logos/`, mets son nom dans `logo`, puis supprime l'ancien.
- **Retirer une app** : supprime son bloc et son logo, puis pousse.

## Lancer le défi

Dans `src/config.ts`, mets la date du jour 1 dans `startDate`, par exemple `'2027-01-01'`, puis pousse. Cette date n'est jamais affichée : elle fait avancer « Jour X » à minuit, heure de Nouméa. Tant qu'elle est vide, le site affiche « Bientôt ».

## Travailler sur le site

Il faut Node 22 ou plus récent.

| Commande | Effet |
| --- | --- |
| `npm install` | Installe les dépendances |
| `npm run dev` | Ouvre le site en local |
| `npm test` | Lance les tests |
| `npm run build` | Vérifie les données et construit le site |

Le style vient de `DESIGN.md`, reporté dans `src/index.css`.
