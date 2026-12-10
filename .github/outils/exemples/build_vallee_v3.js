const B = require('../build_br_sections.js');
const { menuPhotoSection, producteursCarteSection, montantsCadeauSection, formulesPhotoSection, cb, serialize, P, H, Lead, Muted, Section, Box, Head, Label, List, Cols, Col, Btns, Btn, Arrow, URL, CTA, CTA_LABEL, Img, ouverture, services, avisSection, galerieSection, ctaPhoto, Table, Short } = B;
const ArrowC = (t, url, plein = false) => P(`<a href="${url}">${B.fr(t)}</a>`, 'br-arrow has-text-align-center' + (plein ? ' br-arrow--plein' : ''));
const Details = (q, a) => cb('core/details', { summary: q }, [P(a)]);
const A = (t, slug) => `<a href="${URL(slug)}">${t}</a>`;
const IMGS = {}; let courante = '';
const tete = (titre, chapo, img, alt, bouton = CTA_LABEL) => { IMGS[courante] = [img, alt]; return B.teteSplit(titre, chapo, bouton); };
const teteSimple = (titre, chapo) => Section('br-page-head', [Head([Short('[briise_fil_ariane]'), H(titre, 1, null, { fontSize: 'huge' }), Lead(chapo)])]);
const plats = (cours) => cours.flatMap(([nom, items]) => [Label(nom), List(items)]);
const moment = ({ id, label, titre, texte, plats: pl, prix, img, alt, bg, inverse }) => {
  const txt = Col([Box('br-moment-texte', [Label(label), H(titre, 2), H(prix, 3), P(texte), ...plats(pl), Arrow('Demander une table', CTA)])], { verticalAlignment: 'center', width: '52%' });
  const im = Col([Img(img, '4/3', 'is-style-br-arrondi', alt)], { verticalAlignment: 'center', width: '48%' });
  return Section('br-moment', [Cols(inverse ? [txt, im] : [im, txt], 'br-split', { verticalAlignment: 'center' })], { anchor: id, backgroundColor: bg });
};
const prod = (img, alt, nom, lieu, texte) => Col([Box('br-benefice', [Img(img, '4/3', 'is-style-br-arrondi', alt), H(nom, 3), Muted(`<strong>${lieu}</strong> ${texte}`)])]);
const cta = (titre, texte, img = 'salle-soir', alt = 'La salle le soir') => ctaPhoto({ titre, texte, img, alt });
const out = {};
const lister = (k, f) => { courante = k; return f(); };

/* 1. ACCUEIL */
out.accueil = lister('accueil', () => [
  ouverture({ version: 'diaporama', classe: 'br-ouv--centre br-ouv--flou', logo: true, pastille: 'Bistrot de saison · Beaugency', titre: 'Une cuisine qui suit les saisons', accent: '',
    chapo: 'Maison Vallée, à deux pas de la Loire : des produits de moins de 40 km, une carte renouvelée chaque mois et des prix affichés. Menu du midi dès 19 €.',
    second: ['Voir la carte et les prix', URL('la-carte')], atouts: ['Menu du midi dès 19 €', 'Carte renouvelée chaque mois', 'Terrasse de 24 couverts'],
    photos: [['salle-soir', 'La salle le soir, tables dressées sous les suspensions'], ['plat-sandre', 'Sandre de Loire rôti, beurre blanc et poireaux'], ['terrasse-midi', 'La terrasse ombragée à l’heure du déjeuner'], ['chef-passe', 'Étienne Vallée dressant une assiette au passe']], motsPhotos: [] }),
  Section('br-notre-histoire br-moment', [Cols([
    Col([Img('salle-midi', '4/5', 'is-style-br-arrondi', 'La salle de Maison Vallée au déjeuner')], { width: '42%', verticalAlignment: 'center' }),
    Col([Label('Notre histoire'), H('Deux Beaugenciens, une table au bord de la Loire', 2),
      P('Étienne cuisine, Camille reçoit. Ils ont ouvert Maison Vallée pour faire une cuisine de saison, avec des produits qu’ils connaissent par leur nom : le maraîcher de Tavers, le pêcheur de Loire, le fromager de Cléry-Saint-André.'),
      P('Ici, la carte change chaque mois, les prix sont affichés et la salle est celle d’une maison, pas d’un décor. [Année d’ouverture et parcours à confirmer avec le restaurant.]'),
      P(`Pour un anniversaire ou un déjeuner d’équipe, nous organisons aussi des ${A('repas de groupe', 'repas-de-groupe')}.`),
      P('<em>Étienne et Camille Vallée</em>', 'br-signature'),
      Btns(Btn('Demander une table', CTA), Btn('Découvrir le restaurant', URL('le-restaurant'), 'is-style-outline'))], { width: '58%', verticalAlignment: 'center' }),
  ], 'br-split', { verticalAlignment: 'center' })], { backgroundColor: 'fond' }),
  menuPhotoSection({ label: 'La carte du mois', titre: 'Un menu pour chaque envie', chapo: 'Les prix sont affichés : rien à découvrir à l’addition.',
    items: [
      ['Menu du midi', 'Plat et dessert, ou entrée et plat · du mardi au vendredi', '19 € · 24 €', ''],
      ['Menu de saison', 'Trois temps, chaque soir', '36 €', 'Option végétarienne'],
      ['Menu dégustation', 'Cinq temps, le soir', '54 €', 'Accord mets et vins +24 €'],
      ['Menu famille', 'Le dimanche midi, menu enfant à 11 €', '32 €', ''],
    ], img: 'plat-sandre', alt: 'Sandre de Loire rôti, beurre blanc et poireaux', legende: 'Plat du moment', plat: 'Sandre de Loire, beurre blanc',
    bouton: ['Voir la carte complète', URL('la-carte')], second: ['Réserver une table', CTA], bg: 'nuance' }),
  galerieSection({ version: 'mosaique', label: 'Dans l’assiette', titre: 'Ce qui sort de la cuisine en ce moment', position: 'centre', photos: [
    ['plat-sandre', 'Sandre de Loire rôti, beurre blanc et poireaux'], ['plat-midi', 'Le plat du menu du midi'], ['plat-dessert', 'Tarte tatin et crème fraîche'], ['plat-famille', 'Le plat du menu famille du dimanche'], ['produits-marche', 'Les produits du marché sur le passe'], ['terrasse-midi', 'Un déjeuner sur la terrasse'] ] }),
  // Noms et distances d'exemple (entreprise fictive) : à remplacer par les vrais producteurs.
  producteursCarteSection({ label: 'Nos producteurs', titre: 'Ici, tout vient d’à côté', chapo: 'Légumes, poisson, fromages et vins viennent de producteurs à moins de 40 km. Voici qui ils sont.',
    centre: 'Maison Vallée', rayon: 'À moins de 40 km', riviere: 'la Loire', items: [
      ['Le maraîcher de Tavers', 'Légumes de saison', '3', 40, 61], ['Le pêcheur de Loire', 'Sandre, brochet', '5', 24, 49], ['Le vigneron de Meung-sur-Loire', 'Vins de la carte', '7', 62, 27], ['Le fromager de Cléry-Saint-André', 'Fromages affinés', '13', 76, 43] ],
    bouton: ['Faire connaissance avec la maison', URL('le-restaurant')], bg: 'fond' }),
  avisSection({ version: 'grille', titre: 'Ce qu’en disent nos clients', lien: ['Lire les 138 avis sur Google', '#'], items: [
    ['Le sandre était cuit à la perfection, et le prix annoncé sur le site était celui de l’addition.', 'Hélène R.', 'Dîner de saison', 'plat-sandre'],
    ['Déjeuner entre collègues : servis en quarante minutes, et la tarte tatin vaut le détour.', 'Karim B.', 'Menu du midi', 'plat-dessert'],
    ['On a fêté les 70 ans de ma mère à douze. Camille a tout organisé, rien à redire.', 'Julien M.', 'Repas de groupe', 'salle-groupe'],
  ] }),
  cta('Une table pour ce soir ?', 'Envoyez votre demande en une minute, ou appelez-nous au 02 38 00 45 67.'),
]);

/* 2. LA CARTE */
out.carte = lister('carte', () => [
  tete('La carte du mois et ses prix', 'Quatre moments dans la semaine, chacun avec sa formule. Voici la carte de décembre, renouvelée chaque mois (exemple fictif). Les prix sont ceux de l’addition, boissons exclues.', 'entete-carte', 'Un plat dressé et la carte du mois'),
  B.prixCategories({ version: 'onglets', pdf: ['Télécharger la carte en PDF', 'carte-du-mois'], label: 'La carte de décembre', titre: 'Choisissez votre moment', chapo: 'Chaque moment a son menu et ses prix. Le service, le pain et l’eau en carafe sont compris.', bg: 'surface',
    note: `Prix nets, boissons exclues. La carte change chaque mois selon ce que livrent ${A('nos producteurs', 'le-restaurant')} ; la liste des allergènes est donnée à la demande en salle. Pour huit personnes ou plus, voyez les ${A('repas de groupe', 'repas-de-groupe')}. Exemple fictif.`,
    groupes: [
      { id: 'menu-du-midi', nom: 'Le midi', img: 'plat-midi', alt: 'Le plat du menu du midi', formule: { nom: 'Menu du midi, du mardi au vendredi', texte: 'Servi en moins d’une heure.', prix: [['19 €', 'plat et dessert, ou entrée et plat'], ['24 €', 'entrée, plat et dessert']] },
        cats: [
          { nom: 'Entrées', lignes: [['Velouté de potimarron', '', 'Éclats de noisettes, huile de noix'], ['Œuf parfait', '', 'Poireaux, lard fumé, jus de volaille']] },
          { nom: 'Plats', lignes: [['Volaille fermière', '', 'Jus corsé, légumes de saison'], ['Plat végétarien du jour', '', 'Selon le marché']] },
          { nom: 'Desserts', lignes: [['Tarte tatin', '', 'Crème fraîche épaisse'], ['Fromages de Cléry-Saint-André', '', 'Trois affinages, pain aux noix']] },
        ] },
      { id: 'diner-de-saison', nom: 'Le soir', img: 'plat-sandre', alt: 'Sandre de Loire rôti, beurre blanc et poireaux', formule: { nom: 'Menu de saison, du mardi au samedi', texte: 'Accord mets et vins : 24 € de plus sur le menu cinq temps.', prix: [['36 €', 'trois temps'], ['54 €', 'cinq temps']] },
        cats: [
          { nom: 'Entrées', lignes: [['Rillettes de sandre', '12 €', 'Pickles de betterave'], ['Poireaux vinaigrette', '9 €', 'Œuf mimosa']] },
          { nom: 'Plats', lignes: [['Sandre de Loire rôti', '24 €', 'Beurre blanc, poireaux'], ['Souris d’agneau confite', '26 €', 'Jus au thym, panais']] },
          { nom: 'Desserts', lignes: [['Poire pochée', '9 €', 'Crème de noisette'], ['Mousse au chocolat noir', '8 €', 'Fleur de sel']] },
        ] },
      { id: 'dimanche-midi', nom: 'Le dimanche', img: 'plat-famille', alt: 'Le plat du menu famille du dimanche', formule: { nom: 'Menu famille, de 12 h à 15 h', texte: 'Un menu enfant pour les moins de 12 ans.', prix: [['32 €', 'menu famille, trois temps'], ['11 €', 'menu enfant']] },
        cats: [
          { nom: 'Entrées', lignes: [['Velouté de potimarron', '', 'Éclats de noisettes'], ['Terrine de campagne', '', 'Cornichons, pain grillé']] },
          { nom: 'Plats', lignes: [['Rôti de porc', '', 'Pommes de terre fondantes, jus'], ['Poulet rôti (enfant)', '', 'Pommes de terre, boule de glace']] },
          { nom: 'Desserts', lignes: [['Mousse au chocolat noir', '', 'Fleur de sel'], ['Tarte tatin', '', 'Crème fraîche épaisse']] },
        ] },
    ] }),
  Section('br-prix-savoir', [Cols([
    Col([Label('Ce qu’il faut savoir'), H('Les prix, et ce qu’ils comprennent', 2), Lead(`Pas de supplément caché : le service est compris, le pain et l’eau en carafe aussi. Pour offrir un repas, voyez la ${A('carte cadeau', 'carte-cadeau')} ; pour venir, les ${A('horaires et l’accès', 'infos-pratiques')}.`)], { width: '42%' }),
    Col([Box('br-compris', [P('Compris dans le prix', 'br-compris-titre'), List(['Le pain, l’eau en carafe et le service', 'Une option végétarienne à chaque menu', 'Les modifications pour allergies, signalées à la réservation'], 'br-liste-oui'), P('Non compris', 'br-compris-titre is-non'), List(['Les boissons et le café', 'L’accord mets et vins (24 € de plus)'], 'br-liste-non')])], { width: '58%' }),
  ], 'br-split')], { backgroundColor: 'fond' }),
  cta('Choisissez votre moment, on garde la table', 'Réservation en ligne en une minute. Pour les groupes de plus de 8, passez par la page dédiée.', 'terrasse-midi', 'La terrasse à l’heure du déjeuner'),
]);

/* 3. REPAS DE GROUPE */
out.groupe = lister('groupe', () => [
  tete('Repas de groupe, de 8 à 38 personnes', 'Anniversaire, association, repas de famille ou déjeuner d’équipe : la salle ou la terrasse, un menu choisi ensemble, un prix connu avant de venir.', 'table-groupe', 'La grande table dressée pour douze personnes', 'Demander une proposition'),
  Section('br-faits-section br-titre--centre', [Head([Label('Pour un groupe'), H('Ce qui est prévu pour vous', 2)]), Cols([
    prod('table-groupe', 'La grande table dressée', 'Un seul menu pour tous', 'Dès 38 €.', 'Choisi avec vous, avec les options végétariennes et les allergies.'),
    prod('salle-groupe', 'La salle privatisable', 'Jusqu’à 38 personnes', 'La salle ou la terrasse.', 'Une seule table, ou plusieurs, selon l’ambiance voulue.'),
    prod('camille-portrait', 'Camille Vallée en salle', 'Un interlocuteur', 'Camille.', 'Elle organise votre repas du premier message jusqu’au dessert.'),
  ])], { backgroundColor: 'surface' }),
  formulesPhotoSection({ label: 'Les menus de groupe', titre: 'Trois menus, un prix connu avant de venir', chapo: 'Un seul menu pour toute la table, choisi avec vous. Les prix sont par personne, boissons exclues (exemple fictif).', items: [
    ['plat-midi', 'Le plat du menu du midi', 'Le déjeuner', 'Dès 38 €', 'Pour un déjeuner d’équipe ou d’association, servi en moins d’une heure et demie.', ['Entrée, plat et dessert', 'Une option végétarienne', 'Café compris']],
    ['plat-sandre', 'Sandre de Loire rôti, beurre blanc et poireaux', 'Le dîner de saison', 'Dès 46 €', 'Pour un anniversaire ou un repas de famille : la carte du mois, en trois temps.', ['Entrée, plat et dessert', 'Un seul menu pour la table', 'Service compris']],
    ['plat-dessert', 'Tarte tatin et crème fraîche', 'Le menu dégustation', 'Dès 62 €', 'Pour une grande occasion : cinq temps, avec l’accord mets et vins en option.', ['Cinq temps', 'Accord mets et vins en option', 'Salle privatisée']],
  ], bouton: ['Demander une proposition', CTA], bg: 'nuance' }),
  B.etapesFrise('De la demande au repas, en quatre étapes', [
    ['Vous écrivez', 'Date souhaitée, nombre de personnes, une idée du budget.'],
    ['Nous répondons sous 24 h', 'Avec un menu proposé et un prix par personne.'],
    ['Vous confirmez', 'Nous réservons la salle ou la terrasse à votre nom.'],
    ['Le jour J', 'La table est dressée, vous n’avez plus à vous occuper de rien.'],
  ], [], 'Comment ça se passe', 'fond'),
  avisSection({ version: 'grille', titre: 'Des groupes qui sont revenus', lien: ['Lire les avis sur Google', '#'], items: [
    ['On a fêté les 70 ans de ma mère à douze. Camille a tout organisé, rien à redire.', 'Julien M.', 'Anniversaire', 'salle-groupe'],
    ['Repas d’association à vingt-deux : un menu unique, simple, et un prix qui n’a pas bougé à l’addition.', 'Odile P.', 'Association', 'table-groupe'],
    ['Un déjeuner d’équipe sans stress. Le menu végétarien était vraiment un plat, pas un reste.', 'Mathieu D.', 'Déjeuner d’équipe', 'plat-midi'],
  ] }),
  Section('br-questions br-questions--cote', [Cols([
    Col([Label('Questions fréquentes'), H('Avant d’envoyer votre demande', 2), Arrow('Poser une autre question', CTA)], { width: '38%' }),
    Col([
      Details('À partir de combien de personnes parle-t-on d’un groupe ?', 'À partir de 8 personnes. En dessous, la réservation en ligne suffit.'),
      Details('Quel est le maximum ?', `Nous accueillons jusqu’à 38 personnes, salle et terrasse comprises. Horaires et accès : ${A('infos pratiques', 'infos-pratiques')}.`),
      Details('Combien coûte un repas de groupe ?', `À partir de 38 € par personne, selon le menu choisi dans ${A('la carte du mois', 'la-carte')}. Vous avez le prix exact avant de confirmer.`),
      Details('Peut-on prévoir un régime ou une allergie ?', 'Oui, signalez-le dans votre demande : le menu est adapté.'),
    ], { width: '62%' }),
  ], 'br-split')], { backgroundColor: 'nuance' }),
  cta('Dites-nous la date et le nombre', 'Réponse sous 24 h avec un menu et un prix.', 'table-groupe', 'La grande table dressée'),
]);

/* 4. LE RESTAURANT */
out.restaurant = lister('restaurant', () => [
  tete('Étienne et Camille Vallée, en cuisine et en salle', 'Un bistrot de saison à Beaugency. Lui cuisine, elle reçoit, et tous deux connaissent les producteurs par leur prénom.', 'salle-midi', 'La salle au déjeuner, lumière du jour', 'Réserver une table'),
  Section('br-moment', [Cols([
    Col([Img('etienne-portrait', '4/5', 'is-style-br-arrondi', 'Étienne Vallée, chef, en veste de cuisine')], { width: '40%', verticalAlignment: 'center' }),
    Col([Label('La cuisine'), H('Étienne : une carte qui change avec le marché', 2), P(`La carte est réécrite chaque mois, selon ce que les producteurs livrent (voir ${A('la carte du mois', 'la-carte')}). Quand le sandre manque, il n’y en a pas : le plat change.`), P('Les produits viennent de moins de 40 km. Le chef connaît ceux qui les cultivent, les pêchent ou les affinent.')], { width: '60%', verticalAlignment: 'center' }),
  ], 'br-split', { verticalAlignment: 'center' })], { backgroundColor: 'surface' }),
  Section('br-moment', [Cols([
    Col([Label('La salle'), H('Camille : vous recevoir, simplement', 2), P('Camille tient la salle et la terrasse. Elle conseille un plat, un vin, ou vous dit franchement ce qui est le meilleur ce soir.'), P('Elle gère aussi les repas de groupe et les ' + A('cartes cadeaux', 'carte-cadeau') + ', et vous retrouverez les horaires et le plan sur la page ' + A('infos pratiques', 'infos-pratiques') + '.'), Arrow('Organiser un repas de groupe', URL('repas-de-groupe'))], { width: '60%', verticalAlignment: 'center' }),
    Col([Img('camille-portrait', '4/5', 'is-style-br-arrondi', 'Camille Vallée en salle')], { width: '40%', verticalAlignment: 'center' }),
  ], 'br-split', { verticalAlignment: 'center' })], { backgroundColor: 'fond' }),
  Section('br-benefices br-titre--centre', [Head([Label('Les producteurs'), H('Quatre noms derrière la carte', 2)]), Cols([
    prod('maraicher-tavers', 'Le maraîcher de Tavers', 'Légumes', 'Tavers.', 'Livré la veille ou le matin même.'),
    prod('pecheur-loire', 'Le pêcheur de Loire', 'Poissons', 'La Loire.', 'Sandre, brochet : selon la prise.'),
    prod('fromager-cleri', 'Le fromager de Cléry-Saint-André', 'Fromages', 'Cléry-Saint-André.', 'Affinages courts, au plateau.'),
    prod('produits-marche', 'Le vigneron de Meung-sur-Loire', 'Vins', 'Meung-sur-Loire.', 'Les vins de la carte, du verre à l’accord.'),
  ])], { backgroundColor: 'nuance' }),
  galerieSection({ version: 'mosaique', label: 'Le lieu', titre: 'La salle et la terrasse', photos: ['salle-soir', 'terrasse-midi', 'facade', 'equipe-cuisine', 'plat-dessert', 'salle-midi'], position: 'centre' }),
  cta('Venez voir', 'La table vous attend, en salle ou en terrasse.', 'terrasse-midi', 'La terrasse'),
]);

/* 5. CARTE CADEAU */
out.cadeau = lister('cadeau', () => [
  tete('Offrir un repas chez Maison Vallée', 'Une carte cadeau de 30, 50 ou 100 €, valable un an, à offrir pour un anniversaire, un merci ou un jour de fête.', 'carte-cadeau', 'La carte cadeau posée sur une table, avec une enveloppe', 'Offrir une carte cadeau'),
  montantsCadeauSection({ label: 'Montants', titre: 'Choisissez le montant, un an pour en profiter', chapo: 'La carte est valable un an, sur tous les menus. Le montant choisi s’affiche sur la carte.', carte: 'Maison Vallée, carte cadeau', img: 'carte-cadeau', alt: 'La carte cadeau', bouton: 'Offrir une carte', montants: [
    ['30 €', 'Un déjeuner pour une personne : le menu du midi à 24 €, avec un café.'],
    ['50 €', 'Un dîner de saison : le menu de saison à 36 €, et de quoi trinquer.'],
    ['100 €', 'Un dîner à deux : deux menus de saison, avec un verre.'],
  ], bg: 'surface' }),
  B.etapesFrise('Une carte en trois gestes', [
    ['Vous choisissez le montant', '30, 50 ou 100 €.'],
    ['Nous préparons la carte', 'Remise en main propre au restaurant ou envoyée par courrier.'],
    ['Il ou elle réserve', 'La carte est valable un an, sur tous les menus.'],
  ], [], 'Comment ça marche', 'fond'),
  Section('br-questions br-questions--cote', [Cols([
    Col([Label('Questions fréquentes'), H('Avant d’offrir', 2)], { width: '38%' }),
    Col([
      Details('Combien de temps la carte est-elle valable ?', 'Un an à partir de la date d’achat.'),
      Details('Peut-on l’utiliser en plusieurs fois ?', '[à compléter avec Étienne et Camille]'),
      Details('Comment la recevoir ?', '[à compléter : remise au restaurant ou envoi]'),
    ], { width: '62%' }),
  ], 'br-split')], { backgroundColor: 'nuance' }),
  cta('Offrez une table', 'Appelez-nous au 02 38 00 45 67 ou passez au restaurant.', 'carte-cadeau', 'La carte cadeau'),
]);

/* 6. RÉSERVER */
out.reserver = lister('reserver', () => [
  Section('br-reservation', [Cols([
    Col([Short('[briise_fil_ariane]'), H('Demander une table', 1, null, { fontSize: 'xx-large' }), Lead('Dites-nous quand vous venez et combien vous êtes. Nous vous répondons pour confirmer la table, ou pour vous proposer un autre horaire. Pour les groupes de plus de 8, utilisez la page dédiée.'),
      Box('br-card br-formulaire', [Short('[briise_formulaire type="reservation"]')])], { width: '60%' }),
    Col([Box('br-reservation-cote', [
      Box('br-lieu-media', [Img('terrasse-midi', '4/3', 'is-style-br-arrondi', 'La terrasse à l’heure du déjeuner'), Short('[briise_disponibilite]')]),
      H('Et ensuite ?', 2, 'br-h3'),
      cb('core/list', { ordered: true, className: 'br-ensuite' }, [
        '<strong>À l’envoi</strong> Un message confirme que votre demande est bien partie, et vous en recevez une copie par e-mail.',
        '<strong>Notre réponse</strong> Nous confirmons la table par e-mail ou par téléphone, ou nous proposons un autre horaire. [délai à confirmer avec le restaurant]',
        '<strong>Le jour J</strong> Votre table vous attend. En cas d’empêchement, un appel suffit.',
      ].map((c) => cb('core/list-item', { content: B.fr(c) }))),
      Short('[briise_appel]'),
    ])], { width: '40%' }),
  ], 'br-split')], { backgroundColor: 'fond' }),
]);

/* 7. INFOS PRATIQUES */
out.infos = lister('infos', () => [
  teteSimple('Infos pratiques et questions fréquentes', 'Les horaires, l’adresse, comment venir, et les réponses aux questions qu’on nous pose le plus.'),
  Section('', [Cols([
    Col([Label('Horaires'), H('Quand nous trouver', 2), Short('[briise_horaires]'), P('Fermé le lundi, et deux semaines en janvier.', 'br-muted'), H('Adresse', 3), P('6 rue du Pont, 45190 Beaugency'), Btns(Btn('Réserver une table', CTA))], { width: '40%' }),
    Col([Img('plan', '16/9', 'is-style-br-arrondi', 'Plan : le restaurant rue du Pont, le pont de Beaugency et la Loire')], { width: '60%', verticalAlignment: 'center' }),
  ], 'br-split')], { backgroundColor: 'surface' }),
  Section('br-faits-section br-titre--centre', [Head([Label('Venir'), H('Comment venir', 2)]), Cols([
    prod('velos-loire', 'Des vélos devant le restaurant', 'À vélo', 'Sur la Loire à Vélo.', 'Un arrêt déjeuner à quelques minutes de la Loire. [Arceaux à confirmer]'),
    prod('facade', 'La façade, rue du Pont', 'À pied', 'Au centre de Beaugency.', 'Rue du Pont, à deux pas du pont sur la Loire.'),
    prod('terrasse-midi', 'La terrasse', 'En voiture', 'Stationnement.', '[à compléter : parking le plus proche]'),
  ])], { backgroundColor: 'fond' }),
  Section('br-questions br-questions--cote', [Cols([
    Col([Label('Questions fréquentes'), H('Vos questions, nos réponses', 2), Muted('Vous ne trouvez pas votre réponse ?'), Arrow('Appelez-nous', 'tel:+33238004567')], { width: '38%' }),
    Col([
      Details('Faut-il réserver ?', 'C’est conseillé le soir et le dimanche. Le midi en semaine, nous gardons quelques tables.'),
      Details('Avez-vous des plats végétariens ?', 'Oui, à chaque service, pour tous les menus.'),
      Details('Prenez-vous en charge les allergies ?', 'Signalez-les à la réservation : le chef adapte le plat.'),
      Details('Peut-on venir avec des enfants ?', 'Oui. Un menu enfant à 11 € est proposé le dimanche midi, et des chaises hautes sont disponibles sur demande.'),
      Details('La terrasse est-elle ouverte toute l’année ?', '[à compléter avec Étienne et Camille]'),
      Details('Prenez-vous les cartes bancaires et les titres-restaurant ?', '[à compléter avec Étienne et Camille]'),
    ], { width: '62%' }),
  ], 'br-split')], { backgroundColor: 'nuance' }),
]);

/* ===== Site ===== */
const GOOGLE = 'https://www.google.com/maps/search/Maison+Vallée+Beaugency';
const SLUG = { accueil: 'accueil', carte: 'la-carte', groupe: 'repas-de-groupe', restaurant: 'le-restaurant', cadeau: 'carte-cadeau', reserver: 'reserver', infos: 'infos-pratiques' };
const META = {
  accueil: ['Accueil', 'Restaurant de saison à Beaugency, dès 19 € | Maison Vallée', 'Maison Vallée, bistrot de saison à Beaugency : produits à moins de 40 km, carte renouvelée chaque mois, prix affichés. Menu du midi dès 19 €.', false],
  carte: ['La carte', 'La carte et les prix, menu du midi dès 19 € | Maison Vallée', 'La carte du mois de Maison Vallée à Beaugency : menu du midi dès 19 €, dîner de saison 36 €, menu famille du dimanche 32 €. Tous les prix affichés.', true],
  restaurant: ['Le restaurant', 'Restaurant de saison à Beaugency, Étienne et Camille Vallée', 'Étienne cuisine, Camille reçoit : un bistrot de saison à Beaugency, des producteurs locaux nommés, une salle de 38 couverts et une terrasse de 24.', true],
  groupe: ['Repas de groupe', 'Repas de groupe à Beaugency, 8 à 38 | Maison Vallée', 'Anniversaire, association, repas de famille ou d’équipe à Beaugency : salle ou terrasse, de 8 à 38 personnes, dès 38 € par personne. Réponse sous 24 h.', true],
  cadeau: ['Carte cadeau', 'Carte cadeau restaurant à Beaugency | Maison Vallée', 'Offrez un repas à Beaugency : carte cadeau de 30, 50 ou 100 € valable un an, utilisable sur tous les menus de Maison Vallée.', true],
  reserver: ['Réserver', 'Réserver une table à Beaugency | Maison Vallée', 'Demandez une table chez Maison Vallée à Beaugency en une minute : midi, dîner ou dimanche en famille. Nous confirmons par e-mail ou par téléphone.', false],
  infos: ['Infos pratiques', 'Horaires, accès et questions fréquentes | Maison Vallée', 'Horaires, adresse et accès de Maison Vallée à Beaugency, avec les réponses aux questions fréquentes : réservation, végétarien, allergies, enfants.', true],
};
const pages = []; const TROP = [];
for (const k of Object.keys(META)) {
  const [titre, st, sd, menu] = META[k];
  if (st.length > 60) TROP.push(`titre ${st.length} ${k}`);
  if (sd.length > 155) TROP.push(`description ${sd.length} ${k}`);
  pages.push({ slug: SLUG[k], titre, seo_titre: st, seo_description: sd, markup: serialize(out[k]).split('[note]').join('4,7').split('[nombre]').join('138'), menu, ...(menu ? { menu_description: '' } : {}), ...(IMGS[k] ? { image: IMGS[k][0] } : {}) });
}
const ordre = ['accueil', 'carte', 'restaurant', 'groupe', 'cadeau', 'infos', 'reserver'];
pages.sort((a, b) => ordre.indexOf(Object.keys(SLUG).find((x) => SLUG[x] === a.slug)) - ordre.indexOf(Object.keys(SLUG).find((x) => SLUG[x] === b.slug)));
const jour = (o, p) => (o ? { ouvert: true, plages: p } : { ouvert: false, plages: [['', ''], ['', '']] });
const site = {
  entreprise: {
    name: 'Maison Vallée', slogan: 'Bistrot de saison à Beaugency', type: 'Restaurant',
    description: 'Bistrot de saison à Beaugency, au bord de la Loire : produits à moins de 40 km, carte renouvelée chaque mois, menu du midi dès 19 € (entreprise fictive).',
    email: 'contact@maison-vallee.example', telephone: '02 38 00 45 67',
    street: '6 rue du Pont (adresse fictive)', postal_code: '45190', city: 'Beaugency', country: 'FR',
    areas: ['Beaugency', 'Meung-sur-Loire', 'Cléry-Saint-André', 'Orléans'],
    instagram: '', google: GOOGLE, note_google: '4.7', avis_google: '138',
    person_name: 'Étienne Vallée', person_job: 'Chef',
    precision_telephone: 'On décroche pendant les heures d’ouverture', precision_email: 'Réponse sous 24 h (fictif)', precision_adresse: 'Rue du Pont, au centre de Beaugency',
  },
  legal: { raison_sociale: 'Maison Vallée SARL (fictif)', forme: 'SARL', siren: '000 000 000 (fictif)', siege: '6 rue du Pont, 45190 Beaugency (adresse fictive)', directeur: 'Étienne Vallée', hebergeur_nom: 'Hébergeur à définir (fictif)', realisation: 'Briise' },
  annonces: {
    jours: { 1: jour(false), 2: jour(true, [['12:00', '14:00'], ['19:00', '21:30']]), 3: jour(true, [['12:00', '14:00'], ['19:00', '21:30']]), 4: jour(true, [['12:00', '14:00'], ['19:00', '21:30']]), 5: jour(true, [['12:00', '14:00'], ['19:00', '21:30']]), 6: jour(true, [['12:00', '14:00'], ['19:00', '21:30']]), 7: jour(true, [['12:00', '15:00'], ['', '']]) },
    note: 'Fermé le lundi et deux semaines en janvier.', dispo_texte: 'Prochaine table libre',
  },
  fonctions: { realisations: false },
  couleurs: { fond: '#fbf6ee', clair: '#ffffff', surface: '#f2e8d8', nuance: '#e8dcc5', texte: '#2a2018', 'texte-doux': '#5d5043', accent: '#a2432a', secondaire: '#3a281c', deco: '#efc4a8', sombre: '#241912' },
  polices: { titres: 'Cormorant Garamond', texte: 'DM Sans' },
  entete: 'transparent', pied: 'carte', mobile: 'barre', cartes: 'photo-haut', cartes_mobile: 'defilement', titres: 'tete-lien',
  angles: 'doux', photos: 'standard', relief: 'ombre', grain: 'fin', fleches: 'non', etiquettes: 'texte', surlignage: 'couleur', capitales: 'non',
  logo: 'vallee-logo', logo_clair: 'vallee-logo-clair', pictogramme: 'vallee-picto', pictogramme_clair: 'vallee-picto-clair',
  cta: 'reserver', cta_label: 'Réserver une table', accueil: 'accueil', faq: 'infos-pratiques', personne: 'le-restaurant', blog: '',
  liens: { services: 'la-carte' },
  reservation_lieux: ['Déjeuner', 'Dîner', 'Dimanche midi en famille'],
  statut: 'publish',
  realisations: [],
  pages,
};
if (TROP.length) { console.error('Trop long :', TROP); process.exit(1); }
require('fs').writeFileSync(require('path').join(__dirname, 'site-vallee-v3.json'), JSON.stringify(site, null, 1));
console.log(pages.length, 'pages ;', pages.map((p) => p.slug).join(', '));
console.log(JSON.stringify(IMGS));

require('fs').writeFileSync('/home/claude/vallee/pages/pages_v3.json', JSON.stringify(Object.fromEntries(pages.map((p) => [p.slug, p.markup]))));
