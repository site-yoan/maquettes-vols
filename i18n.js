/* i18n.js : FR (source) -> EN runtime translation for the mockup pages, plus the FR/EN toggle. */
(function () {
  var KEY = 'lang';
  var NAVY = '#0B3C75', LINE = '#D5DEE8', INK = '#0F1F33', MUTED = '#4A5D73';

  /* ---------- exact phrases (key = French text, whitespace collapsed) ---------- */
  var D = {
    // titles
    "Mon billet": "My ticket", "Accueil vols": "Flight search home", "Paiement mobile": "Mobile payment",
    "Opener mobile": "Mobile opener", "Résultats de vols": "Flight results", "Admin · Marges et frais": "Admin · Margins and fees",
    "Passagers et paiement": "Passengers and payment", "Chargement des résultats": "Loading results",
    "Accueil mobile": "Mobile home", "Résultats mobile": "Mobile results", "Résultats vides": "Empty results",
    "Maquettes · Billets d'avion océan Indien": "Mockups · Indian Ocean flight tickets",
    // header
    "Vols": "Flights", "Aide": "Help", "Mes billets": "My tickets", "Se connecter": "Sign in",
    // admin
    "Tableau de bord": "Dashboard", "Réservations": "Bookings", "Compagnies et sources": "Airlines and sources",
    "Utilisateurs": "Users", "Marges et frais": "Margins and fees", "Marges et frais de service": "Margins and service fees",
    "Admin agence": "Agency admin", "Réglages par défaut": "Default settings",
    "Valeurs provisoires pour les tests : les taux définitifs seront fixés par la direction.": "Temporary values for testing: final rates will be set by management.",
    "Marge sur le tarif aérien (%)": "Margin on the airfare (%)", "Frais de service par billet (EUR)": "Service fee per ticket (EUR)",
    "Enregistrer les réglages": "Save settings", "Exceptions par compagnie": "Exceptions by airline",
    "Une règle spécifique remplace le réglage par défaut.": "A specific rule overrides the default setting.",
    "Compagnie": "Airline", "Marge": "Margin", "Frais de service": "Service fee",
    "Par défaut (5 %)": "Default (5 %)", "Par défaut (12 €)": "Default (12 €)",
    "Exception : 3 %": "Exception: 3 %", "Exception : 15 €": "Exception: 15 €",
    "Taux de change": "Exchange rates", "Valeurs d'exemple. Saisie manuelle au départ, flux automatique plus tard.": "Sample values. Manual entry at first, automatic feed later.",
    "Devise d'affichage": "Display currency", "Pour 1 EUR": "Per 1 EUR", "Mis à jour": "Last updated",
    "1,08": "1.08", "0,86": "0.86", "Aperçu du prix · 1 adulte": "Price preview · 1 adult", "Aperçu du prix": "Price preview",
    "Tarif de la compagnie": "Airline fare", "Marge 5 %": "Margin 5 %", "Taxes et surcharges": "Taxes and surcharges",
    "Prix public (débité)": "Public price (charged)", "Affiché en devise d'affichage (indicatif)": "Shown in the display currency (indicative)",
    "La marge ne s'applique pas aux taxes. Montants stockés en unités mineures de la devise ; marge et frais sont des réglages, pas des valeurs codées.": "Margin does not apply to taxes. Amounts are stored in the currency's minor units; margin and fees are settings, not hard-coded values.",
    // ticket
    "Billets émis": "Tickets issued", "Confirmation envoyée par e-mail. Référence de réservation : [RÉFÉRENCE]": "Confirmation sent by email. Booking reference: [RÉFÉRENCE]", "Télécharger les billets (PDF)": "Download tickets (PDF)",
    "Économique · 1 bagage cabine + 1 bagage en soute 23 kg par adulte": "Economy · 1 cabin bag + 1 checked bag (23 kg) per adult",
    "Passagers": "Passengers", "N° de billet [N° BILLET]": "Ticket no. [N° BILLET]",
    "Conditions de votre tarif": "Your fare conditions",
    "Modification : [CONDITIONS DU TARIF]. Annulation : [CONDITIONS DU TARIF]. Ces règles sont celles affichées au moment de votre achat.": "Changes: [CONDITIONS DU TARIF]. Cancellation: [CONDITIONS DU TARIF]. These are the rules shown at the time of your purchase.",
    "Modifier mon vol": "Change my flight", "Demander une annulation": "Request a cancellation", "Ajouter au calendrier": "Add to calendar",
    "Paiement": "Payment", "Montant débité": "Amount charged", "Statut": "Status", "Payé": "Paid",
    "Besoin d'aide ? Un conseiller répond à vos questions. [CANAL ET HORAIRES À DÉFINIR]": "Need help? An advisor will answer your questions. [CANAL ET HORAIRES À DÉFINIR]",
    "Contacter un conseiller": "Contact an advisor", "Navigation": "Navigation",
    // checkout
    "1 · Vol": "1 · Flight", "2 · Passagers et paiement": "2 · Passengers and payment", "3 · Billet": "3 · Ticket",
    "← Changer de vol": "← Change flight",
    "Les noms doivent correspondre exactement au passeport ou à la pièce d'identité.": "Names must match your passport or ID exactly.",
    "Prénom": "First name", "Nom": "Last name", "Exactement comme sur le passeport": "Exactly as on your passport",
    "Comme sur le passeport.": "As on your passport.",
    "Date de naissance": "Date of birth", "Format JJ/MM/AAAA": "Format DD/MM/YYYY", "Téléphone": "Phone",
    "Avec l'indicatif, par exemple +33 6 12 34 56 78": "With country code, for example +33 6 12 34 56 78",
    "Adresse e-mail": "Email address", "Même formulaire, à remplir juste après.": "Same form, to fill in right after.",
    "Ajouter le passager 2": "Add passenger 2", "Vous serez débité de": "You will be charged",
    ", la devise de l'offre. Votre banque peut appliquer ses propres frais.": ", the offer's currency. Your bank may apply its own fees.",
    ", devise de l'offre. Votre banque peut appliquer ses frais.": ", the offer's currency. Your bank may apply fees.",
    "Champs de carte hébergés par [PRESTATAIRE DE PAIEMENT À CHOISIR]": "Card fields hosted by [PRESTATAIRE DE PAIEMENT À CHOISIR]",
    "Numéro de carte": "Card number", "Expiration": "Expiry date", "Code de sécurité": "Security code",
    "J'accepte les conditions de vente et les conditions du tarif choisi. [CGV À FOURNIR]": "I accept the terms of sale and the conditions of the selected fare. [CGV À FOURNIR]",
    "Paiement reçu.": "Payment received.", "Nous émettons vos billets, vous les recevrez par e-mail.": "We are issuing your tickets; you will receive them by email.",
    "Voir mon billet": "View my ticket", "Paiement en cours…": "Processing payment…",
    "Votre billet sera envoyé à cette adresse": "Your ticket will be sent to this address",
    "Champ requis": "Required field", "Lettres uniquement, sans chiffres": "Letters only, no digits",
    "Encore une lettre au minimum": "At least one more letter", "Valide": "Valid",
    "Chiffres et « / » uniquement": "Digits and “/” only", "Écrivez la date ainsi : 27/03/1990": "Write the date like this: 27/03/1990",
    "Cette date n'existe pas": "This date doesn't exist", "Pas d'espace dans l'adresse": "No spaces in the address",
    "Il manque encore le @": "The @ is still missing", "Il manque l'extension (.com, .fr…)": "The extension is missing (.com, .fr…)",
    "Adresse valide": "Valid address", "Chiffres, espaces et + uniquement": "Digits, spaces and + only", "Numéro valide": "Valid number",
    "Aller": "Outbound", "Retour": "Return", "Récapitulatif": "Summary", "Total à régler": "Total to pay",
    "Billets (2 × 504 €)": "Tickets (2 × 504 €)", "Taxes et surcharges (2 × 96 €)": "Taxes and surcharges (2 × 96 €)",
    "Frais de service (2 × 12 €)": "Service fees (2 × 12 €)",
    "Air Lagon · 2 adultes · Économique · 1 bagage en soute 23 kg inclus": "Air Lagon · 2 adults · Economy · 1 checked bag (23 kg) included",
    // home
    "Vos billets d'avion pour l'océan Indien, clairs et sans surprise.": "Your flight tickets for the Indian Ocean, clear and with no surprises.",
    "Comparez les vols depuis l'Europe et entre les îles. Bagages, taxes et conditions affichés avant de choisir.": "Compare flights from Europe and between the islands. Baggage, taxes and conditions shown before you choose.",
    "Aller-retour": "Round trip", "Aller simple": "One way", "Plusieurs étapes": "Multi-city",
    "Départ de": "Departing from", "Arrivée à": "Arriving at", "Voyageurs et cabine": "Travelers and cabin",
    "Rechercher des vols": "Search flights",
    "Prix affichés en euros, taxes comprises. Vous réglez dans la devise de l'offre, indiquée avant le paiement.": "Prices shown in euros, taxes included. You pay in the offer's currency, shown before payment.",
    "Au départ de Paris": "Departing from Paris", "Les destinations les plus demandées de l'océan Indien.": "The most popular destinations in the Indian Ocean.",
    "Entre les îles": "Between the islands", "Une recherche en un clic pour vos vols régionaux.": "One-click search for your regional flights.",
    "Pourquoi réserver ici": "Why book here", "Le prix final dès la liste": "The final price right in the list",
    "Taxes et surcharges comprises. Pas de frais cachés au moment de payer.": "Taxes and surcharges included. No hidden fees at checkout.",
    "Des conditions lisibles": "Clear conditions", "Bagages, modification et remboursement affichés pour chaque tarif.": "Baggage, changes and refunds shown for every fare.",
    "Une équipe qui connaît la région": "A team that knows the region",
    "Un conseiller répond si votre trajet est compliqué. [CANAL ET HORAIRES À DÉFINIR]": "An advisor can help if your trip is complicated. [CANAL ET HORAIRES À DÉFINIR]",
    "© [MARQUE] · agence de voyages enregistrée à Madagascar [MENTIONS LÉGALES À FOURNIR]": "© [MARQUE] · travel agency registered in Madagascar [MENTIONS LÉGALES À FOURNIR]",
    "Conditions · Confidentialité · Aide": "Terms · Privacy · Help",
    "Type de voyage": "Trip type", "Inverser départ et arrivée": "Swap departure and arrival",
    "✕ Choisissez deux villes différentes": "✕ Choose two different cities",
    "Vos billets pour l'océan Indien, sans surprise.": "Your tickets for the Indian Ocean, no surprises.",
    "Taxes et bagages affichés dès la liste.": "Taxes and baggage shown right in the list.",
    // opener
    "Votre billet pour l'océan Indien": "Your ticket to the Indian Ocean", "Préparation de votre voyage…": "Preparing your trip…",
    "Entrer sur le site": "Enter the site",
    // loading
    "Nous cherchons vos vols": "We're searching for your flights", "Modifier la recherche": "Edit search",
    "Maquette : cet écran passe seul aux résultats.": "Mockup: this screen moves on to the results by itself.", "Aperçu des résultats": "Results preview",
    // results
    "Filtres · 1": "Filters · 1", "Trier": "Sort", "Bagage inclus": "Baggage included",
    "[N] vols · prix par adulte": "[N] flights · price per adult", "MEILLEUR ÉQUILIBRE": "BEST BALANCE", "LE MOINS CHER": "CHEAPEST",
    "par adulte, taxes incluses": "per adult, taxes included", "Filtres": "Filters", "Réinitialiser": "Reset", "Escales": "Stops",
    "2 escales ou plus": "2 or more stops", "Compagnies": "Airlines", "Bagages": "Baggage", "Bagage en soute inclus": "Checked baggage included",
    "Prix maximum (par personne)": "Maximum price (per person)", "Heure de départ (aller)": "Departure time (outbound)",
    "Prix maximum": "Maximum price", "Heure de départ": "Departure time", "Dates proches": "Nearby dates",
    "Recommandé": "Recommended", "Le moins cher": "Cheapest", "Le plus rapide": "Fastest",
    "Maquette : compagnies, horaires et prix fictifs.": "Mockup: airlines, schedules and prices are fictional.",
    "Bagage cabine + 1 bagage en soute 23 kg inclus · Modification payante": "Cabin bag + 1 checked bag (23 kg) included · Paid changes",
    "Bagage cabine inclus · Bagage en soute en option (à partir de [PRIX])": "Cabin bag included · Checked bag optional (from [PRIX])",
    "Bagage cabine + 2 bagages en soute 23 kg · Annulation avec frais": "Cabin bag + 2 checked bags (23 kg) · Cancellation with a fee",
    "Bagage cabine + 1 bagage en soute 23 kg inclus": "Cabin bag + 1 checked bag (23 kg) included",
    "Choisir ce vol": "Select this flight",
    // empty state
    "Filtre actif : Direct": "Active filter: Direct", "Voir les autres dates": "See other dates",
    "Inclure les vols avec escale": "Include flights with stops", "Retirer le filtre Direct": "Remove the Direct filter",
    "Être prévenu d'un vol direct": "Get notified of a nonstop flight", "Votre e-mail": "Your email", "Créer l'alerte prix": "Create price alert",
    // hub (index)
    "Maquettes interactives": "Interactive mockups", "Billets d'avion · océan Indien": "Flight tickets · Indian Ocean",
    "Parcours voyageur cliquable, écrans mobile et back-office. Les compagnies, horaires et prix sont fictifs ; les mots entre crochets, comme [MARQUE], sont des éléments à définir.": "Clickable traveler journey, mobile screens and back office. Airlines, schedules and prices are fictional; words in square brackets, such as [MARQUE], are items still to be defined.",
    "Lancer le parcours depuis l'opener": "Start the journey from the opener", "Voyageur · desktop": "Traveler · desktop",
    "Écran d'ouverture avec l'avion": "Opening screen with the airplane", "1 · Accueil": "1 · Home",
    "Recherche de vols, inversion départ et arrivée": "Flight search, swap departure and arrival", "2 · Chargement": "2 · Loading",
    "Skeleton et avion sur l'arc": "Skeleton and airplane on the arc", "3 · Résultats": "3 · Results",
    "Filtres à côté, liste en cascade": "Filters alongside, cascading list", "4 · Aucun résultat": "4 · No results",
    "État vide qui propose des actions": "Empty state that offers actions", "5 · Passagers et paiement": "5 · Passengers and payment",
    "Validation en direct, bouton qui charge": "Live validation, button that shows loading", "6 · Mon billet": "6 · My ticket",
    "Confirmation et conditions du tarif": "Confirmation and fare conditions",
    "Mobile (s'affiche dans un cadre de téléphone sur ordinateur)": "Mobile (shown in a phone frame on desktop)",
    "Version mobile": "Mobile version", "Accueil": "Home", "Recherche de vols": "Flight search", "Résultats": "Results",
    "Liste en cascade": "Cascading list", "États de validation": "Validation states",
    "Admin · Marges et frais": "Admin · Margins and fees", "Réglages, exceptions par compagnie, aperçu du prix": "Settings, exceptions by airline, price preview",
    "Astuce : choisissez une destination sur l'accueil, elle se retrouve sur le chargement, les résultats, le paiement et le billet.": "Tip: pick a destination on the home page; it carries over to loading, results, payment and the ticket.",
    "Menu": "Menu"
  };

  /* ---------- phrases with variable parts: [regex, replacement | fn] ---------- */
  var plural = function (n, one, many) { return +n === 1 ? one : many; };
  var R = [
    [/^ALLER · (.+)$/, 'OUTBOUND · $1'],
    [/^RETOUR · (.+)$/, 'RETURN · $1'],
    [/^· (.+)$/, function (m, a) { return '· ' + T(a); }],
    [/^Passager (\d)(?: · Adulte)?$/, function (m, n) { return 'Passenger ' + n + (/Adulte/.test(m) ? ' · Adult' : ''); }],
    [/^Passager (\d) · (.+)$/, 'Passenger $1 · $2'],
    [/^Montant débité : (.+)$/, 'Amount charged: $1'],
    [/^Payer (.+)$/, 'Pay $1'],
    [/^Format JJ\/MM\/AAAA \((\d+\/10)\)$/, 'Format DD/MM/YYYY ($1)'],
    [/^Encore (\d+) chiffres? au minimum$/, function (m, n) { return 'At least ' + n + ' more ' + plural(n, 'digit', 'digits'); }],
    [/^Corrigez (\d+) champs? pour payer\.$/, function (m, n) { return 'Fix ' + n + ' ' + plural(n, 'field', 'fields') + ' to pay.'; }],
    [/^(.+) pour (\d+) adultes?$/, function (m, p, n) { return p + ' for ' + n + ' ' + plural(n, 'adult', 'adults'); }],
    [/^Comparaison des compagnies pour (.+)\. Les premiers résultats arrivent dans quelques secondes\.$/, 'Comparing airlines for $1. The first results arrive in a few seconds.'],
    [/^\[N\] vols (.+)$/, '[N] flights $1'],
    [/^Aucun vol direct le (.+)$/, 'No nonstop flights on $1'],
    [/^Avec le filtre « Direct », nous ne trouvons rien pour (.+) ce jour-là\. Voici trois façons de repartir tout de suite\.$/, 'With the “Direct” filter, we found nothing for $1 on that day. Here are three ways to get going right away.'],
    [/^Le (.+?), un vol direct existe dès (.+) par adulte\.$/, 'On $1, a nonstop flight is available from $2 per adult.'],
    [/^Afficher le (.+)$/, 'Show $1'],
    [/^(\d+) vols avec une escale sont disponibles ce jour-là, dès (.+) par adulte\.$/, '$1 flights with one stop are available that day, from $2 per adult.'],
    [/^Nous vous écrivons dès qu'un vol direct (.+) apparaît à cette date ou à une date voisine\.$/, 'We email you as soon as a nonstop flight $1 appears on this date or a nearby one.'],
    [/^(\d+) escales? · (.+)$/, function (m, n, rest) { return n + ' ' + plural(n, 'stop', 'stops') + ' · ' + rest; }],
    [/^dès (.+)$/, 'from $1']
  ];

  /* ---------- tokens applied to every string ---------- */
  var PH = { '[MARQUE]': '[BRAND]', '[PRIX]': '[PRICE]', '[RÉFÉRENCE]': '[REFERENCE]', '[PRÉNOM NOM]': '[FIRST LAST NAME]', '[N° BILLET]': '[TICKET NO.]', '[CONDITIONS DU TARIF]': '[FARE CONDITIONS]', '[DATE DU PAIEMENT]': '[PAYMENT DATE]', '[CANAL ET HORAIRES À DÉFINIR]': '[CHANNEL AND HOURS TBD]', '[PRESTATAIRE DE PAIEMENT À CHOISIR]': '[PAYMENT PROVIDER TBD]', '[CGV À FOURNIR]': '[TERMS OF SALE TO BE PROVIDED]', '[MENTIONS LÉGALES À FOURNIR]': '[LEGAL NOTICE TO BE PROVIDED]' };
  var MON = { janvier: 'Jan', janv: 'Jan', 'février': 'Feb', 'févr': 'Feb', mars: 'Mar', avril: 'Apr', avr: 'Apr', mai: 'May', juin: 'Jun', juillet: 'Jul', juil: 'Jul', 'août': 'Aug', septembre: 'Sep', sept: 'Sep', octobre: 'Oct', oct: 'Oct', novembre: 'Nov', nov: 'Nov', 'décembre': 'Dec', 'déc': 'Dec' };
  var WD = { lun: 'Mon', mar: 'Tue', mer: 'Wed', jeu: 'Thu', ven: 'Fri', sam: 'Sat', dim: 'Sun' };
  var MR = '(janvier|janv|février|févr|mars|avril|avr|mai|juin|juillet|juil|août|septembre|sept|octobre|oct|novembre|nov|décembre|déc)\\.?(?![A-Za-zÀ-ÿ])';
  var RE_W = new RegExp('(lun|mar|mer|jeu|ven|sam|dim)\\. (\\d{1,2}) ' + MR + '(?: (\\d{4}))?', 'g');
  var RE_R = new RegExp('(\\d{1,2}) → (\\d{1,2}) ' + MR + '(?: (\\d{4}))?', 'g');
  var RE_S = new RegExp('(\\d{1,2}) ' + MR + '(?: (\\d{4}))?', 'g');
  var yr = function (y) { return y ? ', ' + y : ''; };

  function tokens(s) {
    var k;
    for (k in PH) if (s.indexOf(k) >= 0) s = s.split(k).join(PH[k]);
    s = s.replace(RE_W, function (m, w, d, mo, y) { return WD[w] + ', ' + MON[mo] + ' ' + d + yr(y); });
    s = s.replace(RE_R, function (m, a, b, mo, y) { return MON[mo] + ' ' + a + ' → ' + b + yr(y); });
    s = s.replace(RE_S, function (m, d, mo, y) { return MON[mo] + ' ' + d + yr(y); });
    // numbers next to a currency: 1 224,00 -> 1,224.00, then symbol first
    s = s.replace(/(\d{1,3}(?: \d{3})+|\d+)(?:,(\d+))?(?= ?(?:€|\$|£|EUR\b|USD\b|GBP\b))/g, function (m, i, d) { return i.replace(/ /g, ',') + (d ? '.' + d : ''); });
    s = s.replace(/([\d][\d,.]*) ?(€|\$|£)/g, function (m, n, c) { return c + n; });
    s = s.replace(/(\d+) %/g, '$1%');
    s = s.replace(/(\d{1,2}) h (\d{2})(?!\d)/g, '$1h $2m');
    s = s.replace(/\b(\d{2}) h\b/g, '$1:00');
    s = s.replace(/(\d+) escales?/g, function (m, n) { return n + ' ' + plural(n, 'stop', 'stops'); });
    s = s.replace(/(\d+) adultes?/g, function (m, n) { return n + ' ' + plural(n, 'adult', 'adults'); });
    s = s.replace(/\bpar adulte\b/g, 'per adult')
         .replace(/(^|[ ·])aller-retour(?= |$)/g, '$1round trip')
         .replace(/(^|\s)dès(?=\s|$)/g, '$1from')
         .replace(/Économique/g, 'Economy')
         .replace(/\bDirect\b/g, 'Nonstop')
         .replace(/La Réunion/g, 'Réunion')
         .replace(/Maurice/g, 'Mauritius');
    return s;
  }

  function T(src) {
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(src);
    var lead = m[1], core = m[2].replace(/\s+/g, ' ').replace(/’/g, "'"), trail = m[3];
    if (!core) return src;
    var pre = '';
    var pm = /^([✓✕…←→]+ ?)([\s\S]+)$/.exec(core);
    var out;
    if (Object.prototype.hasOwnProperty.call(D, core)) out = D[core];
    else {
      if (pm) { pre = pm[1]; core = pm[2]; }
      if (Object.prototype.hasOwnProperty.call(D, core)) out = D[core];
      else {
        out = core;
        for (var i = 0; i < R.length; i++) {
          var re = R[i][0];
          if (re.test(core)) { out = core.replace(re, R[i][1]); break; }
        }
      }
    }
    return lead + pre + tokens(out) + trail;
  }

  /* ---------- DOM translation ---------- */
  var lang = 'fr';
  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  var tRec = new WeakMap(), aRec = new WeakMap();
  var titleSrc = null;

  function trText(n) {
    var p = n.parentNode;
    if (!p || /^(SCRIPT|STYLE)$/.test(p.nodeName)) return;
    var v = n.nodeValue, r = tRec.get(n);
    if (r && v === r.out) { if (lang === 'fr') { n.nodeValue = r.src; tRec.delete(n); } return; }
    if (lang !== 'en' || !/\S/.test(v)) { if (r) tRec.delete(n); return; }
    var o = T(v);
    if (o !== v) { tRec.set(n, { src: v, out: o }); n.nodeValue = o; } else if (r) tRec.delete(n);
  }
  function trAttr(el, a) {
    var v = el.getAttribute(a);
    if (v == null) return;
    var rec = aRec.get(el) || {}, r = rec[a];
    if (r && v === r.out) { if (lang === 'fr') { el.setAttribute(a, r.src); delete rec[a]; } return; }
    if (lang !== 'en') { if (r) delete rec[a]; return; }
    var o = (a === 'aria-label' && v === 'Retour') ? 'Back' : T(v);
    if (o !== v) { rec[a] = { src: v, out: o }; aRec.set(el, rec); el.setAttribute(a, o); }
  }
  var vRec = new WeakMap();
  function trVal(el) {
    if (el._u || el.type !== 'text' || /\{\{/.test(el.getAttribute('value') || '')) return;
    var v = el.value, r = vRec.get(el);
    if (r && v === r.out) { if (lang === 'fr') { el.value = r.src; vRec.delete(el); } return; }
    if (lang !== 'en') return;
    var o = T(v);
    if (o !== v) { vRec.set(el, { src: v, out: o }); el.value = o; }
  }
  document.addEventListener('input', function (e) { if (e.target) e._u = e.target._u = 1; }, true);

  function trTree(root) {
    if (root.nodeType === 3) { trText(root); return; }
    if (root.nodeType !== 1) return;
    var w = document.createTreeWalker(root, 4 | 1, null), n = root;
    do {
      if (n.nodeType === 3) trText(n);
      else if (n.nodeType === 1) {
        for (var i = 0; i < ATTRS.length; i++) if (n.hasAttribute(ATTRS[i])) trAttr(n, ATTRS[i]);
        if (n.nodeName === 'INPUT') trVal(n);
      }
    } while ((n = w.nextNode()));
  }

  function onMut(list) {
    list.forEach(function (m) {
      if (m.type === 'characterData') trText(m.target);
      else if (m.type === 'attributes') trAttr(m.target, m.attributeName);
      else if (m.type === 'childList') m.addedNodes.forEach(function (n) { trTree(n); });
    });
  }

  function setTitle() {
    if (titleSrc == null) titleSrc = document.title;
    if (lang === 'en') {
      var m = /^(.+) · Maquette$/.exec(titleSrc);
      document.title = m ? T(m[1]) + ' · Mockup' : T(titleSrc);
    } else document.title = titleSrc;
  }

  /* ---------- toggle button ---------- */
  var toggles = [];
  function paint() {
    toggles.forEach(function (b) {
      var s = b.querySelectorAll('[data-l]');
      for (var i = 0; i < s.length; i++) {
        var on = s[i].getAttribute('data-l') === lang;
        s[i].style.background = on ? NAVY : 'transparent';
        s[i].style.color = on ? '#fff' : MUTED;
        s[i].style.fontWeight = on ? '700' : '500';
      }
      var lab = lang === 'fr' ? 'Switch to English' : 'Passer en français';
      b.setAttribute('aria-label', lab); b.setAttribute('title', lab);
    });
  }
  function build(btn) {
    btn.innerHTML = '<span data-l="fr" style="padding:2px 7px;border-radius:5px">FR</span><span data-l="en" style="padding:2px 7px;border-radius:5px">EN</span>';
    btn.style.display = 'inline-flex'; btn.style.alignItems = 'center'; btn.style.gap = '2px';
    btn.setAttribute('type', 'button');
    btn.setAttribute('data-i18n-toggle', '');
    btn.addEventListener('click', function () { set(lang === 'fr' ? 'en' : 'fr'); });
    toggles.push(btn);
  }
  function injectToggle() {
    var found = false;
    document.querySelectorAll('button').forEach(function (b) {
      if (b.textContent.replace(/\s+/g, ' ').trim() === 'FR · EN') { build(b); found = true; }
    });
    if (found) return;
    var b = document.createElement('button');
    b.className = 'i18n-float';
    var tag = Array.prototype.filter.call(document.querySelectorAll('span,div,p'), function (e) { return e.children.length === 0 && e.textContent.trim() === 'Admin agence'; })[0];
    if (tag) {
      b.style.cssText = 'min-height:36px;padding:2px;border:1px solid ' + LINE + ';background:#fff;border-radius:8px;font:500 14px Inter,sans-serif;color:' + INK + ';cursor:pointer';
      build(b);
      var wrap = document.createElement('div');
      wrap.style.cssText = 'display:flex;align-items:center;gap:12px';
      tag.parentNode.insertBefore(wrap, tag);
      wrap.appendChild(b); wrap.appendChild(tag);
      return;
    }
    var root = document.querySelector('[data-dc-root]');
    var framed = root && getComputedStyle(root).maxWidth === '390px';
    var menu = framed && root.querySelector('button[aria-label="Menu"]');
    if (menu) {
      b.style.cssText = 'min-height:44px;padding:0 6px;border:1px solid ' + LINE + ';background:#fff;border-radius:8px;font:500 14px Inter,sans-serif;color:' + INK + ';cursor:pointer';
      build(b);
      menu.parentNode.insertBefore(b, menu.parentNode.firstChild);
      return;
    }
    var pos = framed ? 'position:absolute;' : 'position:fixed;';
    b.style.cssText = pos + 'top:10px;right:10px;z-index:1000;min-height:32px;padding:2px;border:1px solid ' + LINE + ';background:#fff;border-radius:999px;font:600 13px Inter,sans-serif;color:' + INK + ';cursor:pointer;box-shadow:0 2px 8px rgba(15,31,51,.12);transition:transform .15s,box-shadow .15s';
    b.addEventListener('mouseenter', function () { b.style.transform = 'translateY(-1px)'; b.style.boxShadow = '0 6px 14px rgba(15,31,51,.18)'; });
    b.addEventListener('mouseleave', function () { b.style.transform = ''; b.style.boxShadow = '0 2px 8px rgba(15,31,51,.12)'; });
    build(b);
    if (framed) { root.style.position = 'relative'; root.appendChild(b); } else document.body.appendChild(b);
  }

  function set(l) {
    lang = l === 'en' ? 'en' : 'fr';
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    document.documentElement.lang = lang;
    setTitle();
    trTree(document.body);
    paint();
  }

  function initial() {
    var m = /[?&]lang=(fr|en)\b/.exec(location.search);
    if (m) { try { localStorage.setItem(KEY, m[1]); } catch (e) {} return m[1]; }
    try { var v = localStorage.getItem(KEY); if (v === 'en' || v === 'fr') return v; } catch (e) {}
    return 'fr';
  }

  function init() {
    injectToggle();
    new MutationObserver(onMut).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    set(initial());
  }

  window.I18N = { init: init, set: set, T: T, get lang() { return lang; } };
})();
