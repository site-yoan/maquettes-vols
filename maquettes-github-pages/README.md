# Maquettes · billets d'avion océan Indien

Site statique (HTML, CSS, JavaScript simple, sans build). Données fictives.

Ouvrir `index.html` pour la liste des écrans, ou `opener.html` pour démarrer le parcours.

## Publier avec GitHub Pages
1. Créer un dépôt GitHub et y déposer le contenu de ce dossier (à la racine du dépôt).
2. Dépôt > Settings > Pages > Source : "Deploy from a branch", branche `main`, dossier `/ (root)`.
3. L'adresse apparaît en haut de la page Pages, de la forme `https://<compte>.github.io/<dépôt>/`.

## Langues
Chaque page a un bouton FR / EN (en haut à droite). Le choix est mémorisé d'une page à l'autre.
Pour partager directement la version anglaise : `index.html?lang=en`.
Les traductions sont dans `i18n.js` (dictionnaire FR vers EN, à compléter quand un texte change).

Les pages utilisent `dc-lite.js` (petit moteur de gabarits), `i18n.js` (traduction) et des polices Google Fonts.
