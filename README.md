# Maquettes · Billets d'avion océan Indien

Maquettes statiques (données fictives) du parcours de réservation de vols, en français et en anglais (bouton FR / EN en haut à droite).

## Publier sur GitHub Pages
1. Créez un dépôt GitHub et déposez le contenu de ce dossier à la racine (le fichier `.nojekyll` doit y être).
2. Settings → Pages → Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
3. Le site s'ouvre sur `index.html` (écran d'ouverture, puis accueil).

## Pages
- **Parcours** : `home` → `loading` → `results` (ou `results-empty`) → `checkout` (passagers) → `recap` (assurance, conditions) → `payment` → `billet`
- **Comptes** : `login` (connexion, création de compte, mot de passe oublié), `admin-login` (espace équipe, code à 6 chiffres)
- **Admin** (connexion de démonstration : `admin@demo.test` / `Admin-2027` / code `123456`) : `admin-dashboard` (tableau de bord), `admin-bookings` (réservations), `admin-flights` (ajouter des vols), `admin-airlines` (compagnies et sources), `admin-users` (utilisateurs), `admin` (marges et frais)

Toutes les pages s'adaptent à la taille de l'écran (téléphone, tablette, ordinateur) : il n'y a plus de version mobile séparée.

## Ce qui est interactif
- Calendrier pour choisir les dates ; sélecteur voyageurs et cabine (adultes, enfants, bébés, classe) : les prix, le nombre de formulaires passagers et le récapitulatif suivent.
- Récapitulatif : assurance voyage au choix (y compris « Sans assurance ») et acceptation des conditions obligatoires avant le paiement.
- Toutes les données sont fictives ; les textes entre crochets (`[MARQUE]`, `[CGV À FOURNIR]`…) sont à remplacer.

Les choix sont conservés d'une page à l'autre dans le navigateur (localStorage).
