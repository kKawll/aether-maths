# AetherMaths — v1.3 (Programme complet 100 chapitres · PWA)

Application web installable (**PWA**) d'apprentissage des **Mathématiques** conforme au programme français, de la **Seconde jusqu'aux Classes Préparatoires (MPSI, PCSI, MP, PC, PSI)**, avec rendu **LaTeX (KaTeX)** intégral et **mode hors-ligne**.

🌐 **Version en ligne (GitHub Pages)** : https://kkawll.github.io/aether-maths/

## Installer comme application (PC & Mobile)
- **PC (Chrome / Edge)** : ouvre https://kkawll.github.io/aether-maths/ puis clique sur l'icône **Installer** dans la barre d'adresse (ou via **Paramètres ⚙ → Installer l'application**).
- **Android (Chrome)** : ouvre le lien puis **Menu ⋮ → Installer l'application**.
- **iPhone / iPad (Safari)** : ouvre le lien puis **Partager → Sur l'écran d'accueil**.
- **Mode hors-ligne** : une fois ouverte une première fois, l'appli fonctionne même sans connexion internet grâce au Service Worker (`sw.js`).

## Fonctionnalités principales (v1.3)
- **Programme complet (100 chapitres alignés sur Sésamath, La Martinière MPSI, Monier PCSI, MP4 et Demeslay PC/PSI)** :
  - **Lycée (40 chapitres — 60 XP/chapitre)** : Seconde (12), Première Spé (10), Terminale Spé (12), Terminale Maths Expertes (6).
  - **Prépa (60 chapitres — 200 XP/chapitre par filière)** : Sup (**MPSI** 12, **PCSI** 12) et Spé (**MP** 12, **PC** 12, **PSI** 12).
- **Parcours pédagogique par chapitre** : cours détaillé + astuces/pièges + exemple résolu pas à pas → série de **10 exercices** (validation ≥ 80 %) → **test de conclusion** pour valider le chapitre à 100 %.
- **📐 Démonstrations exigibles** (Maths Expertes & Prépa) : 36 démonstrations rigoureuses pas à pas intégrées dans le Cours et dans l'Espace Révision.
- **Espace Révision complet** : **Flashcards**, **QCM Flash**, **Cartes Mentales**, **Fiches de révision**, **Rédaction attendue en DS/Concours** et **Démonstrations**.
- **Système de Rangs & XP indépendant** (**Fer → Légende**, 2400 XP par parcours, animations de promotion, désactivable dans les paramètres) pour le **Lycée** et chaque filière **Prépa**.
- **Personnalisation & ergonomie** : Français / Anglais, mode Sombre / Clair, **palette de 8 couleurs de thème** (Violet par défaut), effets sonores, format **PC** et **Téléphone**.

## Lancer en local
Aucune dépendance ni build requis :
- Ouvrez directement `index.html` dans votre navigateur, **ou**
- Lancez le serveur local PowerShell :
  ```powershell
  powershell -ExecutionPolicy Bypass -File .\serve.ps1 -Port 8095
  ```
  Puis ouvrez `http://127.0.0.1:8095/`.
