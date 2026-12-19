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

## Pour Marthe

- **Zone bleue d'un jour** : grande fenêtre du jour, avec les médicaments 💊 MATIN / MIDI / SOIR à cocher (le jour même) et le message du jour.
- **✉️ ENVOYER UN MAIL** : une tuile par personne (onglet CONTACTS), puis « MESSAGE POUR … ».
- **📞 NUMÉROS** : les numéros de l'onglet TELEPHONES, plus le 15, le 18 et le 112.
- **📹 APPELER DOM** : ouvre le lien Google Meet et prévient Dom par e-mail (onglet REGLAGES).
- **📬 MES MAILS** : les 8 derniers mails reçus par marthe.rouille@gmail.com venant des contacts, lecture page par page, photos jointes (une par page, touche = plein écran), bouton RÉPONDRE. Visible seulement sur les appareils autorisés (onglet APPAREILS).

## Modifier depuis l'agenda

Roue dentée ⚙️ → code → bandeau orange **MODIFICATION** :
- **+ Ajouter** sous chaque jour, ou toucher un rendez-vous pour le modifier ou le supprimer ;
- toucher l'en-tête d'un jour pour écrire **le message du jour** (même plusieurs semaines à l'avance) ;
- **🏷️ Types** : intitulé, icône (ou « Aa » = intitulé en grand), couleur, ordre ;
- **👥 Contacts** : prénom, e-mail, couleur des tuiles ;
- **📞 Téléphones** : nom, numéro, couleur ;
- **📹 Visio** : lien Google Meet, nom affiché, adresse à prévenir ;
- **📬 Mails** : autoriser cet appareil à afficher les mails (ou retirer les autorisations) ;
- **🔒 Déconnexion** reverrouille tout.

Onglets de la feuille : RDV, TYPES, JOURNEE, CONTACTS, TELEPHONES, REGLAGES, MESSAGES, APPAREILS.

## Le code

Le code est vérifié par le script de la feuille : il n'est pas écrit dans ce dépôt.
Pour le changer : modifier `var CODE` dans le script, puis Déployer → Gérer les déploiements → ✏️ → Nouvelle version.

## Types disponibles

`MEDECIN` 🩺 · `ORTHOPHONISTE` 🗣️ · `ERGOTHERAPEUTE` 🖐️ · `ADMR` 🤝 · `KINE` 💪 · `INFIRMIERE` 👩‍⚕️ · `DENTISTE` 🦷 · `PHARMACIE` 💊 · `FAMILLE` ❤️ · `COIFFEUR` 💇‍♀️ · `COURSES` 🛒 · `TELEPHONE` 📞 · `A_FAIRE` 📝
