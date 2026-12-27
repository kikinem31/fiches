# Mes Fiches

Appli web (PWA) de fiches de révision question / réponse : archives par année scolaire, matière et sujet, révision avec score, révision mixte aléatoire, vérification orale, impression recto verso et sauvegarde.

Adresse : https://kikinem31.github.io/fiches/

Les fiches sont enregistrées uniquement sur le téléphone (IndexedDB). Utiliser « Sauvegarde » pour exporter un fichier .json.

## Sauvegarde automatique Google Drive

Dans « Sauvegarde », bouton « Connecter Google Drive » : ensuite le fichier `Mes Fiches - sauvegarde.json` est réécrit sur le Drive 15 s après chaque modification (et quand on quitte l'appli). Drive conserve les anciennes versions. Sur un nouveau téléphone, se connecter permet de récupérer les fiches.

Mise en place (une seule fois) : créer un identifiant OAuth sur https://console.cloud.google.com/
1. Nouveau projet → « API et services » → Bibliothèque → activer **Google Drive API**.
2. « Écran de consentement OAuth » : type Externe, nom « Mes Fiches », ajouter le droit `.../auth/drive.file`, puis **Publier l'application** (pas de validation Google nécessaire pour ce droit).
3. Identifiants → Créer → ID client OAuth → Application Web, origine JavaScript autorisée : `https://kikinem31.github.io`.
4. Copier l'ID client (`xxxx.apps.googleusercontent.com`) dans `GOOGLE_CLIENT_ID` dans `index.html`.

## Présentation, partage et dons

- Page de présentation à partager : https://kikinem31.github.io/fiches/decouvrir/ (aperçu des liens : `apercu.jpg`), affiche A4 avec QR code : `decouvrir/affiche.html`.
- Lien de dons et formulaire de contact : constantes `DON_URL` et `CONTACT_URL`, dans `index.html` **et** `decouvrir/index.html` (dons : ko-fi.com/mesfiches ; contact : https://tally.so/r/aOY0ZX). Le lien de contact est aussi dans `confidentialite.html` et `mentions-legales.html` (liens `class="contact"`).

## Version et nouveautés

À chaque changement visible, ajouter une entrée en tête de `NEWS` dans `index.html` (numéro précédent + 1, date, phrases courtes pour l'élève). La fenêtre « Quoi de neuf ? » s'ouvre alors une fois sur chaque appareil, et les applis restées ouvertes se rechargent d'elles-mêmes au retour sur l'accueil. Le numéro est visible dans Paramètres, cadre « Mes Fiches ».
