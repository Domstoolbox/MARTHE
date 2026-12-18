# Agenda de Marthe

Agenda de la semaine pour l'iPad, avec de grosses icônes et des textes très lisibles.

- **Adresse :** https://domstoolbox.github.io/MARTHE/
- **Pour tester un autre jour :** ajouter `?date=2027-01-06` à la fin de l'adresse.

## Où sont les données ?

Les rendez-vous sont dans la Google Sheet du compte donnees.joliverie@gmail.com, onglet **RDV**
(une ligne par rendez-vous : id, date AAAA-MM-JJ, heure, type, avec, lieu, details).
Heure : `14:45` (début seul) ou `14:45-15:45` (début-fin) ; `9h30` ou `9h30 à 11h` sont aussi compris.
On peut les modifier directement dans la feuille, ou depuis l'agenda.
L'agenda les lit grâce au script de la feuille (Extensions → Apps Script), publié en « Application Web ».
Son adresse est écrite dans `index.html` (`ADRESSE_SCRIPT`).

## Modifier depuis l'agenda

1. Appuyer sur la roue dentée ⚙️ en haut à droite et taper le code.
2. Le bandeau orange **MODE MODIFICATION** apparaît :
   - **+ Ajouter** sous chaque jour (avec répétition chaque semaine possible) ;
   - toucher un rendez-vous pour le modifier ou le supprimer.
3. **🔒 Déconnexion** reverrouille l'agenda.

L'agenda se reverrouille aussi tout seul après 10 minutes sans toucher l'écran, ou quand l'iPad se rallume.
L'iPad de Marthe récupère les changements toutes les 5 minutes.

## Le code

Le code est vérifié par le script de la feuille : il n'est pas écrit dans ce dépôt.
Pour le changer : modifier `var CODE` dans le script, puis Déployer → Gérer les déploiements → ✏️ → Nouvelle version.

## Types disponibles

`MEDECIN` 🩺 · `ORTHOPHONISTE` 🗣️ · `ERGOTHERAPEUTE` 🖐️ · `ADMR` 🤝 · `KINE` 💪 · `INFIRMIERE` 👩‍⚕️ · `DENTISTE` 🦷 · `PHARMACIE` 💊 · `FAMILLE` ❤️ · `COIFFEUR` 💇‍♀️ · `COURSES` 🛒 · `TELEPHONE` 📞 · `A_FAIRE` 📝
