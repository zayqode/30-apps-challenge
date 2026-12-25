# 30 Apps in 30 Days

Le site du défi : https://zayqode.github.io/30-apps-in-30-days/

## Ajouter une app (moins de deux minutes)

### 1. Publier la release de l'app

Dans le dépôt GitHub de l'app (par exemple `zayqode/mon-app`, en public) :

1. Clique sur **Releases**, puis **Draft a new release**.
2. Dans **Choose a tag**, écris `v1.0.0`, puis clique sur **Create new tag**.
3. Glisse le fichier `.exe` ou `.msi` dans la zone des fichiers.
4. Clique sur **Publish release**.

Le lien à garder est `https://github.com/zayqode/mon-app/releases/latest`. Il mène toujours à la dernière version.

### 2. Déposer le logo

Mets-le dans `public/logos/` : carré, PNG, SVG ou WebP, 256 px de côté suffisent. Exemple : `mon-app.png`.

### 3. Ajouter l'entrée

Dans `src/data/apps.ts`, ajoute ce bloc avant le `]` final :

```ts
  {
    day: 1,
    name: 'Mon App',
    description: {
      en: 'What the app does, in one or two sentences.',
      fr: `Ce que fait l'app, en une ou deux phrases.`,
    },
    logo: 'mon-app.png',
    release: 'https://github.com/zayqode/mon-app/releases/latest',
  },
```

### 4. Pousser

```powershell
git add .
git commit -m "Add Mon App"
git push
```

Le site se met à jour tout seul. Tu peux suivre l'avancement dans l'onglet **Actions** du dépôt.

**Si l'étape devient rouge dans Actions**, le site en ligne ne change pas. Ouvre-la : le message dit quoi corriger (logo introuvable, jour en double ou hors de 1 à 30, description vide, lien qui n'est pas une release de `zayqode`). Pour vérifier avant de pousser : `npm run build`.

**Pour retirer une app**, supprime son bloc et son logo, puis pousse.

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
