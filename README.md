# Bip

Petit assistant de tâches pour Mac : un personnage se balade en bas de l'écran avec le nombre de tâches en cours.
On clique dessus pour ajouter, dicter, écouter, cocher ou retirer des tâches.

- **Installer** : prendre le DMG de la [dernière version](https://github.com/INGE-LY-DEV/bip/releases/latest) (Apple Silicon ou Intel). L'app n'est pas notarisée : au premier lancement, passer par Réglages Système > Confidentialité et sécurité > Ouvrir quand même.
- **Vie privée** : les tâches et la voix restent sur le Mac. L'app ne contacte que GitHub (mises à jour) et Hugging Face (téléchargement unique du modèle de dictée).

## Publier une mise à jour

Modifier `src/app/`, augmenter `version` dans `package.json`, pousser sur `main`. GitHub Actions publie la version ; les apps installées la récupèrent au démarrage ou dans les 6 heures et l'appliquent au redémarrage.
`src/amorce.js`, `vendor/` et Electron ne sont livrés que par le DMG : si l'un change, augmenter `AMORCE` dans `src/amorce.js`, et les utilisateurs seront invités à télécharger le nouveau DMG.
Les mises à jour ne sont pas signées : qui peut publier une version sur ce dépôt peut modifier l'app de tout le monde.

## Développer

`npm install`, `node build/vendor.js`, `npm start`.

Police Nunito (licence OFL), Whisper et Transformers.js (MIT, Apache 2.0).
