# Agenda de Marthe

Agenda de la semaine pour l'iPad, avec de grosses icônes et des textes très lisibles.

- **Adresse :** https://domstoolbox.github.io/MARTHE/
- **Pour tester un autre jour :** ajouter `?date=2027-01-06` à la fin de l'adresse.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | L'agenda (affichage, code, modification) |
| `rdv.json` | Les rendez-vous (modifiés par l'agenda lui-même) |
| `icone.png` | L'icône sur l'écran d'accueil de l'iPad |

## Modifier l'agenda

1. Appuyer sur la roue dentée ⚙️ en haut à droite et taper le code **1405**.
2. Le bandeau orange **MODE MODIFICATION** apparaît :
   - **+ Ajouter** sous chaque jour : nouveau rendez-vous, avec répétition chaque semaine possible ;
   - toucher un rendez-vous : le modifier ou le supprimer.
3. **🔒 Déconnexion** reverrouille l'agenda.

L'agenda se reverrouille aussi tout seul après 10 minutes sans toucher l'écran, ou quand l'iPad se rallume.
Les changements apparaissent sur les autres appareils en quelques minutes.

## Connexion GitHub (une fois par appareil qui modifie)

Pour enregistrer en ligne, l'appareil a besoin d'une clé GitHub :

1. github.com → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token.
2. Repository access : **Only select repositories** → `MARTHE`.
3. Permissions : **Contents → Read and write**.
4. Copier la clé (`github_pat_…`) et la coller dans **🔑 Connexion GitHub** de l'agenda.

La clé reste dans le navigateur de l'appareil. Elle n'est jamais écrite dans le dépôt.
L'iPad de Marthe n'a pas besoin de clé s'il sert seulement à consulter l'agenda.

## Sécurité

- Le code 1405 empêche seulement les modifications par erreur : il est lisible dans `index.html`, qui est public.
  Sans clé GitHub, personne ne peut enregistrer de modification.
- Le dépôt est public : quelqu'un qui connaît l'adresse peut lire les rendez-vous.

## Types disponibles

`MEDECIN` 🩺 · `ORTHOPHONISTE` 🗣️ · `ERGOTHERAPEUTE` 🖐️ · `ADMR` 🤝 · `KINE` 💪 · `INFIRMIERE` 👩‍⚕️ · `DENTISTE` 🦷 · `PHARMACIE` 💊 · `FAMILLE` ❤️ · `COIFFEUR` 💇‍♀️ · `COURSES` 🛒 · `TELEPHONE` 📞 · `A_FAIRE` 📝
