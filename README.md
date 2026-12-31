# AetherMaths — v1.0

Application web d'apprentissage des **Mathématiques** conforme au programme français, de la **Seconde jusqu'aux Classes Préparatoires (MPSI, PCSI, MP, PC, PSI)**, avec rendu **LaTeX (KaTeX)** intégral.

🌐 **Version en ligne (GitHub Pages)** : https://kkawll.github.io/aether-maths/

## Fonctionnalités principales (v1.0)
- **Programme complet (39 chapitres)** :
  - **Lycée (24 chapitres)** : Seconde, Première Spé, Terminale Spé, Terminale Maths Expertes.
  - **Prépa (15 chapitres)** : Sup (**MPSI**, **PCSI**) et Spé (**MP**, **PC**, **PSI**).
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
