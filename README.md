# Maquettes · Billets d'avion océan Indien

Maquettes statiques (données fictives) du parcours de réservation de vols, en français et en anglais (bouton FR / EN en haut à droite).

## Publier sur GitHub Pages
1. Créez un dépôt GitHub et déposez le contenu de ce dossier à la racine (le fichier `.nojekyll` doit y être).
2. Settings → Pages → Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
3. Le site s'ouvre sur `index.html` (écran d'ouverture, puis accueil).

## Pages
- **Parcours** : `home` → `loading` → `results` (ou `results-empty`) → `checkout` (passagers) → `recap` (assurance, conditions) → `payment` → `billet`
- **Pages légales** (versionnées, textes provisoires à faire valider par un juriste) : `terms` (CGV), `privacy` (confidentialité), `legal` (mentions légales), liées depuis le pied de page, le récapitulatif et la création de compte.
- **Comptes** : `login` (connexion, création de compte, mot de passe oublié), `admin-login` (espace équipe, code à 6 chiffres)
- **Admin** (connexion de démonstration : `admin@demo.test` / `Admin-2027` / code `123456`) : `admin-dashboard` (tableau de bord), `admin-bookings` (réservations), `admin-flights` (ajouter des vols), `admin-airlines` (compagnies et sources), `admin-users` (utilisateurs), `admin` (marges et frais)

Toutes les pages s'adaptent à la taille de l'écran (téléphone, tablette, ordinateur) : il n'y a plus de version mobile séparée.

## Ce qui est interactif
- Calendrier pour choisir les dates ; sélecteur voyageurs et cabine (adultes, enfants, bébés, classe) : les prix, le nombre de formulaires passagers et le récapitulatif suivent.
- Récapitulatif : assurance voyage au choix (y compris « Sans assurance ») et acceptation des conditions obligatoires avant le paiement.
- Paiement : un bloc « MAQUETTE » en bas de la page permet de tester 5 scénarios (paiement accepté, vérification 3-D Secure avec le code `123456`, carte refusée, paiement pris puis échec de la compagnie avec remboursement automatique, session expirée). Après 3 refus, le paiement est suspendu.
- Billet : s'ouvre directement juste après un paiement ou une connexion ; sinon il demande la référence (`MR-4K7Q2D`) et le nom d'un passager. Une demande d'annulation (motif obligatoire, remboursement estimé) peut être envoyée puis retirée.
- Admin, réservations : le remboursement passe par une fenêtre (total ou partiel, motif obligatoire, double validation au-dessus de 500 €, verrou en cas de litige bancaire). Connexion équipe : « Mot de passe oublié ? » disponible, blocage après 5 essais.
- Devise : le menu en haut permet d'afficher les prix en USD ou GBP (indicatif) ; le paiement reste toujours en EUR.
- Les blocs marqués « MAQUETTE » (identifiants de démonstration, scénarios de test) n'existent pas dans le produit final.
- Toutes les données sont fictives ; les textes entre crochets (`[MARQUE]`, `[CGV À FOURNIR]`…) sont à remplacer.

Les choix sont conservés d'une page à l'autre dans le navigateur (localStorage).

## Page résultats (4 déc.)
Les filtres sont cachés derrière le bouton « Filtres » (panneau sur place sur ordinateur, tiroir plein écran sur mobile). « Direct » et « Moins de 600 € » sont des raccourcis. Le tri et les filtres agissent sur les 4 vols de démonstration. Chaque carte a « Détails du tarif ».

## Passagers (4 déc.)
L'étape Passagers demande aussi, pour chaque voyageur : sexe, nationalité, numéro de passeport, date d'expiration (au moins 6 mois après le retour) et pays de délivrance. Ces données restent dans la page (rien n'est enregistré). Les formalités de visa sont à cadrer avec l'agence.
