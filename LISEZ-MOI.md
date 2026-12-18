# Agenda de Marthe

Agenda de la semaine pour l'iPad, avec de grosses icônes et des textes très lisibles.

- **Adresse :** https://domstoolbox.github.io/MARTHE/
- **Pour tester un autre jour :** ajouter `?date=2027-01-06` à la fin de l'adresse.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | L'agenda (page + rendez-vous) |
| `icone.png` | L'icône affichée sur l'écran d'accueil de l'iPad |
| `LISEZ-MOI.md` | Ce mode d'emploi |

## Ajouter un rendez-vous

1. Sur GitHub, ouvrir `index.html` puis cliquer sur le crayon ✏️.
2. Tout en haut du fichier, dans `var RENDEZ_VOUS = [ ... ];`, copier un bloc existant et le modifier :

```js
  {
    date: "2027-02-03", heure: "10:30", type: "ORTHOPHONISTE",
    avec: "Madame Dupont",
    lieu: "MAISON",
    details: "L'orthophoniste vient à la maison."
  },
```

3. Mettre une **virgule** entre deux blocs `{ ... }`.
4. Cliquer sur **Commit changes**. L'iPad affiche la nouvelle version après une ou deux minutes.

- `lieu: "MAISON"` : la personne vient à la maison (affiché en vert).
- Toute autre adresse : il faut sortir (affiché en orange).
- `heure: ""` : pour une chose à faire sans heure précise.

### Types disponibles

`MEDECIN` 🩺 · `ORTHOPHONISTE` 🗣️ · `ESA` 🧩 · `ADMR` 🤝 · `ERGOTHERAPEUTE` 🖐️ · `KINE` 💪 · `INFIRMIERE` 👩‍⚕️ · `DENTISTE` 🦷 · `PHARMACIE` 💊 · `FAMILLE` ❤️ · `COIFFEUR` 💇‍♀️ · `COURSES` 🛒 · `TELEPHONE` 📞 · `A_FAIRE` 📝

## Rendez-vous de chaque semaine (ADMR…)

Dans `var CHAQUE_SEMAINE = [ ... ];`, enlever les `//` au début des lignes de l'exemple et mettre les bons jours et la bonne heure.

## Installer sur l'iPad

1. Ouvrir l'adresse dans **Safari**.
2. Bouton Partager → **Sur l'écran d'accueil**.
3. L'agenda s'ouvre alors en plein écran, sans barre d'adresse.

## Confidentialité

Ce dépôt est public : quelqu'un qui connaît l'adresse peut lire les rendez-vous. La page demande aux moteurs de recherche de ne pas l'indexer.
Éviter d'y mettre des informations médicales détaillées.
