// Fichier de site : Perrin Chauffage & Plomberie (client fictif, test du thème Briise 1.21.0).
// Entreprise, prix, avis, labels et lieux de réception sont inventés pour le test et signalés « fictif » sur le site.
const B = require('../build_br_sections.js');
const K = require('../build_br_kits.js');
const {
  cb, serialize, P, H, Lead, Muted, Section, Box, Head, Short, List, fr, CTA, CTA_LABEL, URL, Img, Btn, Btns, Cols, Col, Arrow, Row,
  ouverture, services, avisSection, chiffresSection, comparaison, etapesImages, etapesFil, etapesFrise, ctaPhoto, tarifLigne, zoneListe,
  benefices, modeles, prixCarte, compris, teteSplit, confiance, situations, ETOILES, Table,
} = B;

const IMG = (n) => `{{IMG:${n}}}`;
const A = (t, slug) => `<a href="${URL(slug)}">${t}</a>`;
const Details = (q, a) => cb('core/details', { summary: fr(q) }, [P(a)]);
const TEL = '02 38 00 12 34';
const GOOGLE = 'https://www.google.com/maps/search/Perrin+Chauffage+Plomberie+Saint-Jean-de-Braye';

/* Adresses : une requête principale par page (étude sémantique de novembre 2026). */
const S = {
  depannage: 'depannage-plomberie-chauffage', chaudiere: 'remplacement-chaudiere-gaz', pac: 'pompe-a-chaleur-air-eau',
  sdb: 'salle-de-bain-cle-en-main', entretien: 'entretien-chaudiere',
  g1: 'chaudiere-gaz-ou-pompe-a-chaleur', g2: 'chaudiere-en-panne-que-faire', g3: 'aides-pompe-a-chaleur-2026', g4: 'remplacer-baignoire-par-douche',
};

/* ---------- Sections paramétrées ---------- */
const Label_ = (t) => P(t, "br-label");
// Fixe la place du titre d'une section (sinon la rotation du thème la choisit, et varie d'une page à l'autre).
const place = (b, pos) => { b.attributes.className = ((b.attributes.className || '') + ' br-titre--' + pos).trim(); return b; };
const tetePage = (h1, lead) => Section('br-page-head', [Head([Short('[briise_fil_ariane]'), H(h1, 1, null, { fontSize: 'xx-large' }), Lead(lead)])]);
const faq = (titre, qs, bg) => Section('br-faq', [Cols([
  Col([H(titre, 2), Muted(`Une autre question ? Appelez le ${TEL} : on vous répond en direct.`), Arrow('Poser votre question', CTA)], { width: '38%' }),
  Col(qs.map(([q, a]) => Details(q, a)), { width: '62%' }),
], 'br-split')], bg ? { backgroundColor: bg } : {});
const fin = (titre, texte, img = 'camionnette-perrin') => ctaPhoto({ titre, texte, img, alt: '' });
const realisationsService = () => place(Section('br-section-realisations br-projets br-projets--grille', [
  Row('br-section-head', [H('Nos chantiers pour ce service', 2), Arrow('Tous les chantiers', URL('realisations'))]),
  Short('[briise_realisations service="auto" nombre="3"]'),
]), 'gauche');
const pagesLiees = () => place(Section('br-section-liees', [
  Row('br-section-head', [H('Nos autres services', 2), Arrow('Tous nos services', URL('services'))]),
  Short('[briise_pages_liees]'),
], { backgroundColor: 'surface' }), 'centre');
const article = (blocs) => Section('br-article', [Box('br-article-texte', blocs)]);
const lignePrix = (img, alt, nom, slug, details, prix) => [img, alt, nom, slug, details, prix];

/* ---------- Avis (fictifs) ---------- */
const AV = {
  chaudiere: ['Chaudière en panne un dimanche de décembre. Ils sont venus à 9 h, elle repartait à 10 h 30. Le prix annoncé au téléphone était celui de la facture.', 'Sylvie M.', 'Dépannage chaudière, Fleury-les-Aubrais', 'chantier-chaudiere-fleury'],
  pac: ['On hésitait entre une chaudière neuve et une pompe à chaleur. Mathieu nous a fait deux devis, avec les aides déduites sur chacun. On a pu comparer sans se sentir poussés.', 'Hélène et Bruno D.', 'Pompe à chaleur, Olivet', 'chantier-pac-olivet'],
  sdb: ['La douche à la place de la baignoire : quatre jours, un seul interlocuteur, la salle de bain nettoyée chaque soir. Rien à redire.', 'Claudine P.', 'Salle de bain, Saran', 'chantier-douche-saran'],
  fuite: ['Fuite sous l’évier un samedi matin. Ils ont coupé, réparé, et laissé la cuisine plus propre qu’avant.', 'Karim B.', 'Fuite d’eau, Orléans', 'chantier-fuite-orleans'],
};
const avisCartes = (items, bg) => avisSection({ version: 'grille', titre: 'Ce qu’en disent nos clients', chapo: '', lien: ['Lire les 94 avis sur Google (fictifs)', GOOGLE], items, bg });

/* ---------- Marques installées (fictives) : bande qui défile ---------- */
const MARQUES = { thermalys: 'Thermalys', pyrola: 'Pyrola', calidor: 'Calidor', vestavia: 'Vestavia', norvane: 'Norvane', hydrelle: 'Hydrelle', aquadel: 'Aquadel', ecovanne: 'Ecovanne' };
const marques = (titre, cles) => Section('br-section--tight br-partenaires br-partenaires--defile', [
  P(titre, 'br-label br-center'),
  cb('core/group', { className: 'br-logos', layout: { type: 'flex', flexWrap: 'wrap', justifyContent: 'center' } },
    cles.map((k) => cb('core/image', { url: IMG('marque-' + k), alt: MARQUES[k], sizeSlug: 'full', linkDestination: 'none', width: '140px' }))),
  P('Marques fictives, pour ce site de test.', 'br-muted br-center'),
]);

const pages = [];
const TROP = [];
const page = (slug, titre, seo_titre, seo_description, blocs, extra = {}) => {
  if (seo_titre.length > 60) TROP.push(`titre ${seo_titre.length} ${slug}`);
  if (seo_description.length > 155) TROP.push(`description ${seo_description.length} ${slug}`);
  pages.push({ slug, titre, seo_titre, seo_description, markup: serialize(K.rythmeTout(blocs.flat())), ...extra });
};

/* ================= Accueil ================= */
const URGENCES = [
  lignePrix('urgence-fuite', 'Technicien qui répare une fuite sous un évier', 'Fuite d’eau réparée', S.depannage, 'Coupure, recherche de la fuite, réparation. Pièces courantes comprises.', 'dès 149 €'),
  lignePrix('urgence-chaudiere', 'Technicien devant une chaudière murale ouverte', 'Chaudière en panne', S.depannage, 'Réparation sur place, dans 8 cas sur 10 dès la première visite (chiffre fictif). Pièces en plus.', 'dès 139 €'),
  lignePrix('urgence-bouchon', 'Technicien qui débouche un évier de cuisine', 'WC ou évier bouché', S.depannage, 'Débouchage à la pompe ou au furet, sans casser le carrelage.', 'dès 119 €'),
  lignePrix('urgence-chauffe-eau', 'Chauffe-eau électrique neuf posé dans un cellier', 'Chauffe-eau remplacé', S.depannage, 'Ballon neuf de 150 à 200 litres, posé, raccordé, ancien ballon repris.', 'dès 690 €'),
  lignePrix('urgence-diagnostic', 'Camionnette Perrin garée devant une maison', 'Déplacement et diagnostic', S.depannage, 'Compté une seule fois. Déduit de la réparation si vous la confiez à Perrin le jour même.', '79 €'),
];

page('accueil', 'Accueil', 'Plombier chauffagiste à Orléans, dépannage 7j/7 | Perrin',
  'Perrin Chauffage & Plomberie à Saint-Jean-de-Braye : dépannage 7j/7 de 7 h à 21 h, chaudière, pompe à chaleur, salle de bain. Prix annoncés avant de venir.', [
  ouverture({
    version: 'banniere', pastille: 'Plombier chauffagiste · Orléans et alentours', titre: 'Votre chaudière lâche ? On vient', accent: 'aujourd’hui.',
    chapo: 'Dépannage plomberie et chauffage 7 jours sur 7, de 7 h à 21 h, dans la métropole d’Orléans. Vous connaissez le prix avant que le technicien monte dans la camionnette.',
    second: ['Voir les prix des dépannages', '#prix-urgence'], atouts: ['Appel décroché par une vraie personne', 'Prix annoncé avant le départ', 'Garantie 2 ans sur la pose et les pièces'],
    photos: [['banniere-plombier', 'Technicien Perrin en polo noir, genou à terre, qui règle une chaudière murale']], motsPhotos: [], infos: true,
  }),
  Section('br-prix-urgence', [Cols([
    Col([Img('urgence-camionnette', '4/5', 'is-style-br-arrondi', 'Technicien Perrin qui sort du matériel de sa camionnette équipée')], { width: '38%', verticalAlignment: 'center' }),
    Col([
      H('Le prix, avant même d’appeler.', 2),
      Lead('Voici ce que coûte un dépannage chez Perrin. Pas de « sur devis » pour une fuite ou une panne : le prix de départ est affiché, et confirmé au téléphone.'),
      Table(['Dépannage', 'Ce qui est compris', 'Prix TTC'], [
        ['Déplacement et diagnostic', 'Compté une fois, déduit de la réparation', '79 €'],
        ['Fuite d’eau réparée', 'Coupure, recherche, réparation, pièces courantes', 'dès 149 €'],
        ['Chaudière en panne', 'Réparation sur place, pièces en plus', 'dès 139 €'],
        ['WC ou évier bouché', 'Débouchage sans casser le carrelage', 'dès 119 €'],
        ['Chauffe-eau remplacé', 'Ballon neuf posé, ancien repris', 'dès 690 €'],
      ], 'br-table br-table-prix'),
      Muted('Tarifs TTC, fictifs pour ce site de test. Dimanches et jours fériés : +30 %. Les pièces spécifiques sont chiffrées avant d’être posées.'),
      Btns(Btn('Appeler le ' + TEL, 'tel:0238001234'), Btn('Voir tous les dépannages', URL(S.depannage), 'is-style-outline')),
    ], { width: '62%', verticalAlignment: 'center' }),
  ], 'br-split', { verticalAlignment: 'center' })], { anchor: 'prix-urgence' }),
  services({
    version: 'bento', titre: 'Un projet ? On prend le temps.', chapo: 'Changer de chaudière, passer à la pompe à chaleur, refaire la salle de bain : on vient chez vous, on mesure, et on vous remet un devis qui dit tout.',
    lien: ['Tous nos services', URL('services')], bg: 'surface',
    items: [
      { nom: 'Remplacement de chaudière gaz', texte: 'Une chaudière à condensation posée en une journée, dès 4 900 €. L’ancienne est reprise.', img: 'service-chaudiere', alt: 'Chaudière gaz murale neuve installée dans une buanderie', lien: ['Voir la chaudière gaz', URL(S.chaudiere)] },
      { nom: 'Pompe à chaleur air/eau', texte: 'Dès 12 900 € avant aides. Nous chiffrons les aides pour votre foyer avant le devis.', img: 'service-pac', alt: 'Unité extérieure de pompe à chaleur le long d’un mur de pavillon', lien: ['Voir la pompe à chaleur', URL(S.pac)] },
      { nom: 'Salle de bain clé en main', texte: 'Une douche à la place de la baignoire dès 4 200 €. Un seul interlocuteur, chantier propre chaque soir.', img: 'service-sdb', alt: 'Douche à l’italienne carrelée gris clair avec paroi en verre', lien: ['Voir la salle de bain', URL(S.sdb)] },
      { nom: 'Entretien de chaudière', texte: '119 € la visite, ou 129 € par an avec le contrat. Obligatoire chaque année, et le meilleur moyen d’éviter la panne de janvier.', img: 'service-entretien', alt: 'Technicien qui contrôle la combustion d’une chaudière avec un analyseur', lien: ['Voir l’entretien', URL(S.entretien)] },
    ],
  }),
  marques('Les marques que nous installons', ['thermalys', 'aquadel', 'pyrola', 'vestavia', 'norvane', 'hydrelle', 'calidor', 'ecovanne']),
  avisSection({
    version: 'grand', titre: 'Ce qu’en disent ceux qu’on a dépannés', chapo: 'Note moyenne de 4,8 sur 5 sur Google, 94 avis (fictifs, pour ce site de test).', lien: ['Lire les avis sur Google', GOOGLE], note: false,
    items: [AV.chaudiere, AV.pac, AV.sdb, AV.fuite], bg: 'fond',
  }),
  chiffresSection({
    version: 'photo', label: 'En chiffres', titre: 'Une entreprise de quartier, depuis 2014', chapo: 'Cinq personnes, trois techniciens salariés et Mathieu Perrin, le gérant, qui répond au téléphone.',
    items: [['12 ans', 'de chantiers autour d’Orléans'], ['94 avis', 'sur Google, note de 4,8 sur 5 (fictif)'], ['2 ans', 'de garantie sur la pose et les pièces'], ['48 h', 'pour recevoir votre devis']], photo: 'equipe-perrin',
  }),
  etapesImages({ titre: 'Du premier appel à la mise en service', chapo: 'Quatre étapes, les mêmes pour une fuite ou pour une chaudière neuve.', items: [
    ['etape-appel', 'Mathieu Perrin au téléphone, un carnet à la main', 'Tout de suite', 'Vous appelez', `Vous décrivez la panne ou le projet, on vous donne le prix de départ et l’heure d’arrivée, au ${TEL}.`],
    ['etape-diagnostic', 'Technicien qui examine une chaudière avec une lampe', 'Le jour même ou sous 48 h', 'On vient voir', 'Diagnostic sur place. Si c’est réparable, on répare. Si ça ne l’est pas, on vous le dit et on explique pourquoi.'],
    ['etape-devis', 'Devis posé sur une table à côté d’une tasse', 'Sous 48 h', 'Vous recevez le devis', 'Il liste ce qui est compris, ce qui ne l’est pas, et les aides déjà déduites. Vous le signez quand vous voulez.'],
    ['etape-pose', 'Technicien qui règle une chaudière neuve en fin de chantier', 'Jour J', 'On pose et on règle', 'Pose, mise en service, explication du réglage, évacuation de l’ancien matériel. Vous gardez les documents de garantie.'],
  ] }),
  zoneListe('Zone d’intervention', 'On vient dans toute la métropole d’Orléans', 'Quatorze communes, à moins d’une demi-heure de notre atelier de Saint-Jean-de-Braye. Le déplacement est compris dans les prix affichés.', ['Voir la zone sur un plan', URL('zone-intervention')]),
  faq('Ce qu’on nous demande avant d’appeler', [
    ['Combien coûte un dépannage plomberie ou chauffage ?', `Le déplacement et le diagnostic coûtent 79 €, déduits de la réparation si vous nous la confiez. Une fuite se répare dès 149 €, une chaudière en panne dès 139 € hors pièces. Tous les prix sont sur la page ${A('dépannage plomberie et chauffage', S.depannage)}.`],
    ['Intervenez-vous le dimanche et les jours fériés ?', 'Oui, de 7 h à 21 h, 7 jours sur 7. Les dimanches et jours fériés, le tarif est majoré de 30 %, et ce montant vous est annoncé au téléphone avant que nous partions.'],
    ['Faut-il choisir une pompe à chaleur ou une chaudière gaz ?', `Cela dépend de votre logement, de votre budget et de votre situation face aux aides. Nous avons écrit un guide pour comparer : ${A('chaudière gaz ou pompe à chaleur', S.g1)}.`],
    ['Le devis est-il gratuit ?', 'Oui, la visite et le devis pour un projet (chaudière, pompe à chaleur, salle de bain) sont gratuits. Le devis arrive sous 48 h et indique ce qui est compris et ce qui ne l’est pas.'],
    ['Quelle garantie sur vos travaux ?', 'Deux ans sur la pose et les pièces que nous fournissons, en plus de la garantie du fabricant. Nous restons joignables après le chantier : même numéro, même interlocuteur.'],
  ]),
  fin('Pas d’eau chaude ce soir ? Appelez.', `Une personne décroche au ${TEL}, de 7 h à 21 h, 7 jours sur 7. Pour un projet, laissez-nous votre demande : réponse sous 48 h.`),
], { menu: false, image: 'banniere-plombier' });

/* ================= Nos services (page parente) ================= */
page('services', 'Services', 'Nos services plomberie et chauffage à Orléans | Perrin',
  'Dépannage, chaudière gaz, pompe à chaleur, salle de bain et entretien : chaque service Perrin avec son prix de départ, autour d’Orléans.', [
  tetePage('Nos services de plomberie et de chauffage', 'Cinq services, chacun avec son prix de départ. Pour une urgence, appelez directement. Pour un projet, la visite et le devis sont gratuits.'),
  Section('br-prix-urgence', [Cols([
    Col([
      H('Cinq services, un prix de départ pour chacun', 2),
      Table(['Service', 'Pour quoi', 'Prix de départ TTC'], [
        [A('Dépannage plomberie et chauffage', S.depannage), 'Fuite, panne de chaudière, bouchon, 7j/7', 'dès 79 €'],
        [A('Remplacement de chaudière gaz', S.chaudiere), 'Chaudière à condensation posée en une journée', 'dès 4 900 €'],
        [A('Pompe à chaleur air/eau', S.pac), 'Étude, pose, aides chiffrées avant le devis', 'dès 12 900 €'],
        [A('Salle de bain clé en main', S.sdb), 'Douche à la place de la baignoire, ou salle de bain complète', 'dès 4 200 €'],
        [A('Entretien de chaudière', S.entretien), 'Visite annuelle obligatoire, ou contrat avec dépannage prioritaire', '119 €'],
      ], 'br-table br-table-prix'),
      Muted('Prix TTC de départ, fictifs pour ce site de test. Le prix exact figure sur le devis, après la visite gratuite.'),
    ], { width: '62%', verticalAlignment: 'center' }),
    Col([Img('equipe-chantier', '4/5', 'is-style-br-arrondi', 'Deux techniciens Perrin qui installent une chaudière murale')], { width: '38%', verticalAlignment: 'center' }),
  ], 'br-split', { verticalAlignment: 'center' })]),
  Section('br-section-liees', [H('Chaque service en détail', 2), Short('[briise_pages_liees]')], { backgroundColor: 'surface' }),
  fin('Vous ne savez pas par où commencer ?', `Décrivez-nous votre situation au ${TEL}. On vous dit ce qui est urgent, ce qui peut attendre, et ce que ça coûte.`),
], { menu: true, menu_description: '' });

/* ================= Pages de service ================= */
const servicePage = (c) => page(c.slug, c.titre, c.seo[0], c.seo[1], [
  teteSplit(c.h1, c.lead, CTA_LABEL),
  place(benefices(c.benefices[0], c.benefices[1], c.benefices[2]), 'gauche'),
  place(modeles(c.modeles[0], c.modeles[1], c.modeles[2], c.modeles[3] || []), 'centre'),
  ...(c.marques ? [marques(c.marques[0], c.marques[1])] : []),
  realisationsService(),
  etapesFil(c.etapes[0], c.etapes[1], [prixCarte(c.etapes[2], c.etapes[3], c.etapes[4]), compris(c.compris[0], c.compris[1])]),
  faq(c.faq[0], c.faq[1]),
  pagesLiees(),
  fin(c.fin[0], c.fin[1], c.fin[2]),
], { parent: 'services', menu: true, menu_description: c.menu, image: c.image });

servicePage({
  slug: S.depannage, titre: 'Dépannage plomberie et chauffage', image: 'urgence-chaudiere', menu: 'Fuite, panne de chaudière, bouchon, 7j/7',
  seo: ['Dépannage plomberie et chauffage à Orléans, 7j/7 | Perrin', 'Fuite, chaudière en panne, WC bouché : dépannage 7j/7 de 7 h à 21 h dans la métropole d’Orléans. Diagnostic 79 €, prix annoncé avant le départ.'],
  h1: 'Dépannage plomberie et chauffage à Orléans, 7 jours sur 7',
  lead: `Fuite, chaudière en panne, canalisation bouchée : appelez le ${TEL}. Une personne décroche de 7 h à 21 h, on vous annonce le prix et l’heure d’arrivée, puis on vient.`,
  benefices: ['Ce que ça change quand c’est urgent', [
    ['depannage-prix', 'Technicien qui montre un prix affiché sur sa tablette à une cliente', 'Vous savez combien ça coûte', 'Le prix de départ est annoncé au téléphone et repris par écrit avant le début de la réparation. Pas de mauvaise surprise sur la facture.'],
    ['depannage-camionnette', 'Intérieur d’une camionnette équipée, avec casiers de pièces détachées', 'On répare dès la première visite', 'Nos camionnettes embarquent les pièces courantes : joints, cartouches, circulateurs, sondes. La panne est réparée sans second passage, la plupart du temps.'],
    ['depannage-propre', 'Technicien qui nettoie le sol après une réparation', 'On laisse propre', 'Les protections au sol, les chiffons, l’aspirateur : le chantier est rangé avant de partir. La cuisine est comme vous l’avez laissée.'],
  ], 'Pourquoi nous appeler'],
  modeles: ['Quelle est votre panne ?', 'Les trois dépannages les plus demandés, avec leur prix de départ. Pour toute autre panne, appelez : on vous répond franchement.', [
    ['urgence-fuite', 'Technicien qui répare une fuite sous un évier', 'Une fuite d’eau', [['Prix : ', 'dès 149 € réparée, pièces courantes comprises.'], ['Délai : ', 'le jour même, en général sous 2 heures.'], ['À savoir : ', 'coupez l’arrivée d’eau au compteur en attendant.']]],
    ['urgence-chaudiere', 'Technicien devant une chaudière murale ouverte', 'Une chaudière en panne', [['Prix : ', 'dès 139 € de réparation, hors pièces.'], ['Délai : ', 'le jour même si vous appelez avant 17 h.'], ['À savoir : ', 'si la chaudière a plus de 15 ans, nous vous disons honnêtement si la réparer vaut le coup.']]],
    ['urgence-bouchon', 'Technicien qui débouche un évier de cuisine', 'Un WC ou un évier bouché', [['Prix : ', 'dès 119 €, sans casser ni carrelage ni joints.'], ['Délai : ', 'sous 3 heures en général.'], ['À savoir : ', 'évitez les déboucheurs chimiques, qui abîment les canalisations.']]],
  ]],
  etapes: ['Du coup de téléphone à la facture', [
    ['Vous appelez', `Au ${TEL}, de 7 h à 21 h. On note l’adresse, la panne, on vous donne le prix de départ.`, 'Réponse immédiate'],
    ['On arrive', 'Le technicien confirme le prix avant de commencer et vous montre la panne.', 'Souvent sous 2 h'],
    ['On répare', 'Avec les pièces embarquées. Si une pièce manque, on vous dit quand elle arrive et ce qu’elle coûte.', 'Dès la 1re visite, la plupart du temps'],
    ['Vous payez', 'Facture détaillée remise sur place, paiement par carte, chèque ou espèces. Garantie de 2 ans sur la réparation.', 'À la fin'],
  ], [['Déplacement et diagnostic', '79 €'], ['Fuite d’eau réparée', 'dès 149 €'], ['Chaudière en panne, réparation', 'dès 139 € hors pièces'], ['WC ou évier bouché', 'dès 119 €'], ['Chauffe-eau remplacé, posé', 'dès 690 €']], 'Tarifs TTC fictifs. Dimanches et jours fériés : +30 %. Le diagnostic est déduit si vous nous confiez la réparation.', ['Dépannage', 'Prix TTC']],
  compris: [['Le déplacement, une seule fois', 'La main-d’œuvre de la réparation', 'Les petites pièces courantes (joints, cartouches)', 'Le nettoyage avant de partir'], ['Les pièces spécifiques, chiffrées avant d’être posées', 'La majoration de 30 % les dimanches et jours fériés']],
  faq: ['Dépannage : vos questions', [
    ['Intervenez-vous vraiment le dimanche ?', 'Oui, de 7 h à 21 h, 7 jours sur 7. Le tarif est majoré de 30 % les dimanches et jours fériés. Ce montant est annoncé au téléphone avant que nous partions, il ne change pas à l’arrivée.'],
    ['Combien de temps avant que quelqu’un arrive ?', 'En général sous deux heures dans la métropole d’Orléans. Quand nous avons plusieurs urgences en même temps, nous vous donnons une heure réaliste plutôt qu’une promesse.'],
    ['Je sens une odeur de gaz, que faire ?', `Ne touchez à aucun interrupteur, ouvrez les fenêtres, sortez, puis appelez depuis l’extérieur le numéro d’urgence gaz 0 800 47 33 33 ou les pompiers (18 ou 112). Notre guide ${A('chaudière en panne, que faire', S.g2)} détaille les bons gestes.`],
    ['Réparer ou remplacer : comment décidez-vous ?', `Nous réparons quand c’est raisonnable. Une chaudière de plus de 15 ans qui lâche pour la deuxième fois en deux hivers se remplace souvent plus intelligemment : nous vous le disons, avec les deux prix. Voir ${A('remplacement de chaudière gaz', S.chaudiere)}.`],
    ['Le prix annoncé peut-il augmenter ?', 'Seulement si une pièce spécifique est nécessaire, et dans ce cas vous la validez avant qu’on la pose. Sans votre accord, le prix ne bouge pas.'],
    ['Comment payer ?', 'Sur place, par carte bancaire, chèque ou espèces. La facture détaillée vous est remise à la fin de l’intervention.'],
  ]],
  fin: ['Une fuite ou une panne maintenant ?', `Appelez le ${TEL}. Une personne décroche de 7 h à 21 h, tous les jours.`, 'camionnette-perrin'],
});

servicePage({
  slug: S.chaudiere, titre: 'Remplacement de chaudière gaz', image: 'service-chaudiere', menu: 'Chaudière à condensation, pose comprise',
  seo: ['Remplacement chaudière gaz à Orléans, dès 4 900 € | Perrin', 'Remplacement de chaudière gaz à condensation autour d’Orléans, dès 4 900 € posée. Devis gratuit sous 48 h, pose en une journée, garantie 2 ans.'],
  h1: 'Remplacement de chaudière gaz à Orléans, posée en une journée',
  marques: ['Les marques de chaudières que nous posons', ['thermalys', 'pyrola', 'calidor', 'vestavia', 'norvane', 'hydrelle']],
  lead: 'Votre chaudière a plus de 15 ans ou tombe en panne chaque hiver ? Nous posons une chaudière gaz à condensation dès 4 900 €, en une journée, avec reprise de l’ancienne.',
  benefices: ['Ce que vous gagnez en changeant', [
    ['chaudiere-economie', 'Facture de gaz posée à côté d’une chaudière neuve', 'Une facture de gaz qui baisse', 'Une chaudière à condensation récupère la chaleur des fumées. Par rapport à un modèle ancien, la consommation peut baisser nettement : nous vous donnons une estimation honnête avant le devis.'],
    ['chaudiere-jour', 'Technicien qui branche une chaudière neuve au mur', 'Une seule journée de chantier', 'On arrive le matin, vous avez de l’eau chaude et du chauffage le soir. Le chantier est nettoyé, l’ancienne chaudière est reprise.'],
    ['chaudiere-garantie', 'Documents de garantie remis dans une pochette cartonnée', 'Le sérieux d’un installateur gaz', 'Nos techniciens sont qualifiés pour le gaz (label fictif pour ce site de test). Vous gardez la pochette avec la garantie et les réglages.'],
  ], 'Pourquoi changer'],
  modeles: ['Quelle chaudière pour votre logement ?', 'Trois configurations courantes. Le bon choix dépend de la taille du logement, du nombre de salles de bain et de l’évacuation existante.', [
    ['chaudiere-mixte', 'Chaudière murale mixte, modèle compact', 'Murale mixte', [['Idéal pour : ', 'un appartement ou une maison jusqu’à 100 m².'], ['Prix : ', 'dès 4 900 € posée.'], ['À savoir : ', 'une seule douche à la fois à plein débit.']]],
    ['chaudiere-ballon', 'Chaudière murale avec ballon d’eau chaude à côté', 'Murale avec ballon', [['Idéal pour : ', 'une famille avec deux salles d’eau.'], ['Prix : ', 'dès 5 800 € posée.'], ['À savoir : ', 'il faut prévoir 60 cm de plus au mur.']]],
    ['chaudiere-sol', 'Chaudière au sol de grande capacité dans une chaufferie', 'Au sol, grande capacité', [['Idéal pour : ', 'une grande maison ou un chauffage par radiateurs en fonte.'], ['Prix : ', 'dès 6 400 € posée.'], ['À savoir : ', 'elle remplace souvent une ancienne chaudière au sol, au même endroit.']]],
  ]],
  etapes: ['De la visite à la mise en service', [
    ['La visite', 'Mathieu ou un technicien vient chez vous, regarde l’installation, mesure, pose les questions utiles.', 'Gratuite, sous 48 h'],
    ['Le devis', 'Écrit, détaillé, avec ce qui est compris, ce qui ne l’est pas, et les aides qui existent pour votre foyer.', 'Sous 48 h après la visite'],
    ['La pose', 'Dépose de l’ancienne chaudière, pose de la nouvelle, raccordements, essai de combustion.', 'Une journée'],
    ['La mise en service', 'Réglage, explication, remise de la garantie et du carnet d’entretien. Contrôle gaz inclus.', 'À la fin de la journée'],
  ], [['Chaudière murale mixte, posée', 'dès 4 900 €'], ['Murale avec ballon, posée', 'dès 5 800 €'], ['Chaudière au sol, posée', 'dès 6 400 €'], ['Évacuation à refaire', 'sur devis']], 'Prix TTC fictifs. Le prix exact dépend de l’évacuation des fumées et de la taille du logement : il figure sur le devis.', ['Chaudière', 'Prix posé TTC']],
  compris: [['La visite et le devis', 'La chaudière, la pose et les raccordements', 'La reprise de l’ancienne chaudière', 'La mise en service et la garantie de 2 ans'], ['Les travaux de maçonnerie ou de conduit de fumées, chiffrés à part', 'Le remplacement des radiateurs']],
  faq: ['Chaudière gaz : vos questions', [
    ['Combien coûte le remplacement d’une chaudière gaz ?', 'Dès 4 900 € pour une chaudière murale à condensation posée. Le prix final dépend du modèle, de l’évacuation des fumées et de l’état de l’installation. Le devis, gratuit, vous donne le prix exact sous 48 h.'],
    ['Combien de temps dure le chantier ?', 'Une journée dans la grande majorité des cas. Vous êtes sans chauffage ni eau chaude quelques heures, pas plus.'],
    ['Existe-t-il des aides pour une chaudière gaz ?', `En 2026, les aides nationales ne financent plus les chaudières gaz au titre de MaPrimeRénov’ par geste. Une aide peut exister selon votre situation : nous vérifions avec vous avant le devis. Si vous hésitez avec une pompe à chaleur, lisez ${A('chaudière gaz ou pompe à chaleur', S.g1)}.`],
    ['Ma chaudière a 12 ans, faut-il déjà la changer ?', `Pas forcément. Une chaudière bien entretenue dure 15 à 20 ans. Faites d’abord faire un ${A('entretien de chaudière', S.entretien)} : le technicien vous dit où elle en est.`],
    ['Reprenez-vous mon ancienne chaudière ?', 'Oui, la dépose et l’évacuation sont comprises. Elle part en filière de recyclage.'],
  ]],
  fin: ['Votre chaudière a plus de 15 ans ?', `Faisons le point : visite gratuite, devis sous 48 h, ou appelez le ${TEL}.`, 'service-chaudiere'],
});

servicePage({
  slug: S.pac, titre: 'Pompe à chaleur air/eau', image: 'service-pac', menu: 'Étude, pose et dossier d’aides',
  seo: ['Installation pompe à chaleur air/eau à Orléans | Perrin', 'Installation de pompe à chaleur air/eau près d’Orléans, dès 12 900 € avant aides. Étude gratuite, aides chiffrées avant le devis, garantie 2 ans.'],
  h1: 'Installation de pompe à chaleur air/eau près d’Orléans',
  marques: ['Les marques de pompes à chaleur que nous posons', ['aquadel', 'ecovanne', 'norvane', 'hydrelle', 'thermalys', 'vestavia']],
  lead: 'Une pompe à chaleur air/eau remplace votre chaudière et chauffe votre maison à l’électricité. Dès 12 900 € avant aides : nous chiffrons ce que vous touchez avant de vous remettre le devis.',
  benefices: ['Pourquoi passer à la pompe à chaleur', [
    ['pac-facture', 'Thermostat connecté qui affiche une température stable dans un salon', 'Moins de dépense pour chauffer', 'Une pompe à chaleur produit plusieurs kilowattheures de chaleur pour un kilowattheure d’électricité consommé. Nous calculons avec vous l’économie attendue sur votre logement.'],
    ['pac-aides', 'Dossier d’aides ouvert sur un bureau avec une calculatrice', 'Des aides, selon vos revenus', 'MaPrimeRénov’ finance la pompe à chaleur air/eau selon vos revenus. Nous déduisons les aides du devis et nous vous aidons à monter le dossier.'],
    ['pac-ete', 'Unité extérieure discrète le long d’un mur de maison, entourée de plantes', 'Une machine discrète', 'L’unité extérieure se place à l’écart des fenêtres des voisins et de votre chambre. Nous choisissons l’emplacement avec vous avant de commander.'],
  ], 'Ce que vous y gagnez'],
  modeles: ['Quelle pompe à chaleur ?', 'Trois montages courants. Le bon choix dépend de la place disponible et de vos radiateurs actuels.', [
    ['pac-monobloc', 'Pompe à chaleur monobloc posée contre un mur de pavillon', 'Monobloc', [['Idéal pour : ', 'une maison avec un extérieur dégagé.'], ['Prix : ', 'dès 12 900 € avant aides, posée.'], ['À savoir : ', 'tout est dans l’unité extérieure, rien à poser dans la maison.']]],
    ['pac-bibloc', 'Unité intérieure de pompe à chaleur dans une buanderie', 'Bi-bloc split', [['Idéal pour : ', 'un terrain où l’unité extérieure doit rester loin du mur.'], ['Prix : ', 'dès 13 900 € avant aides, posée.'], ['À savoir : ', 'une unité dehors, un module dans la maison.']]],
    ['pac-ballon', 'Ballon d’eau chaude sanitaire intégré à un module de pompe à chaleur', 'Avec eau chaude intégrée', [['Idéal pour : ', 'une famille qui veut aussi produire l’eau chaude.'], ['Prix : ', 'dès 15 900 € avant aides, posée.'], ['À savoir : ', 'il faut une pièce de 2 m² environ pour le ballon.']]],
  ]],
  etapes: ['Du premier appel à la mise en service', [
    ['L’étude', 'Visite chez vous : surface, isolation, radiateurs actuels, emplacement de l’unité extérieure. On vous dit si votre maison convient.', 'Gratuite, sous 48 h'],
    ['Le devis et les aides', 'Un devis avec les aides déjà déduites selon votre tranche de revenus. Vous voyez le reste à charge.', 'Sous 5 jours'],
    ['La pose', 'Pose de l’unité extérieure, raccordement hydraulique et électrique, dépose de l’ancienne chaudière.', '2 à 3 jours'],
    ['La mise en service', 'Réglage de la courbe de chauffe, explication du thermostat, remise des documents pour votre dossier d’aides.', 'Le dernier jour'],
  ], [['Monobloc, posée', 'dès 12 900 €'], ['Bi-bloc split, posée', 'dès 13 900 €'], ['Avec eau chaude intégrée, posée', 'dès 15 900 €'], ['Aide MaPrimeRénov’ (revenus très modestes)', '− 5 000 €'], ['Aide MaPrimeRénov’ (revenus modestes)', '− 4 000 €'], ['Aide MaPrimeRénov’ (revenus intermédiaires)', '− 3 000 €']], 'Prix TTC fictifs. Montants de l’aide MaPrimeRénov’ par geste pour une pompe à chaleur air/eau, vérifiés en novembre 2026 : ils changent, le site officiel France Rénov’ fait foi. Pas d’aide au-delà de la tranche intermédiaire.', ['Pompe à chaleur', 'Prix posé TTC']],
  compris: [['L’étude, la visite et le devis', 'La pompe à chaleur, la pose et les raccordements', 'La dépose de l’ancienne chaudière', 'L’aide au dossier d’aides', 'La mise en service et la garantie de 2 ans'], ['Le remplacement de radiateurs trop petits, chiffré à part', 'Le renforcement de l’installation électrique, si nécessaire']],
  faq: ['Pompe à chaleur : vos questions', [
    ['Combien coûte l’installation d’une pompe à chaleur air/eau ?', `Dès 12 900 € avant aides pour un modèle monobloc posé. Selon vos revenus, MaPrimeRénov’ peut déduire 3 000 à 5 000 €. Tous les détails, mis à jour, sont dans notre guide ${A('aides pompe à chaleur 2026', S.g3)}.`],
    ['Ma maison convient-elle à une pompe à chaleur ?', 'Presque toutes les maisons, si elles sont isolées de façon raisonnable. Sur une vieille maison très mal isolée, nous commençons par vous le dire : mieux vaut isoler d’abord que de payer une machine trop puissante.'],
    ['La pompe à chaleur est-elle bruyante ?', 'L’unité extérieure fait un bruit de ventilateur doux. Nous l’éloignons de vos fenêtres et de celles des voisins, et nous vous donnons le niveau de bruit avant de commander.'],
    ['Combien de temps dure le chantier ?', 'Entre deux et trois jours. Votre chauffage est coupé quelques heures seulement, le jour du raccordement.'],
    ['Pompe à chaleur ou chaudière gaz ?', `Cela dépend de votre budget, de votre isolation et des aides auxquelles vous avez droit. Notre guide ${A('chaudière gaz ou pompe à chaleur', S.g1)} compare les deux sur des cas concrets.`],
  ]],
  fin: ['Votre maison convient-elle à une pompe à chaleur ?', `L’étude est gratuite. On vous répond sous 48 h, ou appelez le ${TEL}.`, 'chantier-pac-olivet'],
});

servicePage({
  slug: S.sdb, titre: 'Salle de bain clé en main', image: 'service-sdb', menu: 'Douche ou salle de bain complète',
  seo: ['Rénovation de salle de bain à Orléans, dès 4 200 € | Perrin', 'Rénovation de salle de bain près d’Orléans : douche à la place de la baignoire dès 4 200 €, salle de bain complète dès 8 900 €. Un seul interlocuteur.'],
  h1: 'Rénovation de salle de bain à Orléans, clé en main',
  lead: 'Une douche à la place de la baignoire dès 4 200 €, une salle de bain complète dès 8 900 €. Un seul interlocuteur du devis au dernier joint, et un chantier nettoyé chaque soir.',
  benefices: ['Ce que ça change chez vous', [
    ['sdb-douche', 'Douche à l’italienne carrelée avec paroi en verre transparente', 'Une douche où l’on entre sans enjamber', 'Terminé le bord de baignoire à franchir. Receveur extra-plat, paroi sur mesure, robinetterie facile à régler.'],
    ['sdb-interlocuteur', 'Plombier et carreleur qui travaillent ensemble dans une salle de bain en chantier', 'Un seul interlocuteur', 'Plomberie, carrelage, électricité, peinture : nous coordonnons les corps de métier. Vous n’avez qu’un numéro à appeler, le nôtre.'],
    ['sdb-propre', 'Salle de bain terminée, lumineuse, avec meuble vasque et miroir', 'Un chantier propre', 'Protection des couloirs, nettoyage chaque soir, et une remise des clés avec la salle de bain prête à l’emploi.'],
  ], 'Pourquoi nous confier la salle de bain'],
  modeles: ['Quel projet pour votre salle de bain ?', 'Trois formules courantes. Le devis indique chaque poste : démolition, plomberie, carrelage, équipements.', [
    ['sdb-douche-simple', 'Douche à l’italienne installée à la place d’une ancienne baignoire', 'La douche à la place de la baignoire', [['Idéal pour : ', 'gagner de la place et de l’accessibilité.'], ['Prix : ', 'dès 4 200 € posée.'], ['Durée : ', '4 à 5 jours.']]],
    ['sdb-complete', 'Salle de bain complète refaite avec meuble vasque, douche et carrelage mural', 'Salle de bain complète', [['Idéal pour : ', 'tout refaire : sols, murs, sanitaires, électricité.'], ['Prix : ', 'dès 8 900 € posée.'], ['Durée : ', '8 à 10 jours.']]],
    ['sdb-accessible', 'Douche de plain-pied avec barre d’appui et siège escamotable', 'Douche accessible', [['Idéal pour : ', 'rester chez soi plus longtemps, en toute sécurité.'], ['Prix : ', 'dès 4 800 € posée.'], ['Durée : ', '5 à 6 jours.']]],
  ]],
  etapes: ['De la visite à la remise des clés', [
    ['La visite', 'On mesure, on regarde les arrivées d’eau et l’évacuation, on discute de ce que vous voulez garder.', 'Gratuite, sous 48 h'],
    ['Le devis', 'Un devis poste par poste, avec les équipements choisis (photos et références) et le planning.', 'Sous 5 jours'],
    ['Le chantier', 'Démolition, plomberie, carrelage, pose des équipements. Nettoyage chaque soir.', '4 à 10 jours'],
    ['La remise des clés', 'Essai de tous les équipements, joints, explication. Garantie de 2 ans.', 'Le dernier jour'],
  ], [['Douche à la place de la baignoire', 'dès 4 200 €'], ['Douche accessible', 'dès 4 800 €'], ['Salle de bain complète', 'dès 8 900 €']], 'Prix TTC fictifs, équipements courants compris. Un receveur ou un carrelage haut de gamme change le prix : il est écrit sur le devis.', ['Salle de bain', 'Prix posé TTC']],
  compris: [['La visite et le devis', 'La démolition et l’évacuation des gravats', 'La plomberie, le carrelage et la pose des équipements', 'Le nettoyage chaque soir et en fin de chantier'], ['Les équipements haut de gamme au-delà du budget convenu', 'La peinture du reste de l’appartement']],
  faq: ['Salle de bain : vos questions', [
    ['Combien coûte une salle de bain clé en main ?', `Une douche à la place de la baignoire démarre à 4 200 € posée, une salle de bain complète à 8 900 €. Notre guide ${A('remplacer une baignoire par une douche', S.g4)} détaille ce qui fait varier le prix.`],
    ['Combien de temps dure le chantier ?', 'Quatre à cinq jours pour une douche, huit à dix jours pour une salle de bain complète. Nous vous donnons le planning dès le devis.'],
    ['Coordonnez-vous les autres métiers ?', 'Oui : carrelage, électricité, peinture. Vous recevez un seul devis et un seul interlocuteur.'],
    ['Existe-t-il des aides pour une douche accessible ?', 'Des aides peuvent exister pour l’adaptation du logement, selon votre âge, vos revenus et votre situation. Nous vous orientons vers les bons organismes, mais nous ne les montons pas à votre place.'],
    ['Que se passe-t-il si vous découvrez un problème pendant la démolition ?', 'Nous vous prévenons le jour même, avec une photo et le prix de la solution. Rien n’est fait sans votre accord écrit.'],
  ]],
  fin: ['Un projet de salle de bain ?', `Visite et devis gratuits, sous 48 h. Ou appelez le ${TEL}.`, 'chantier-douche-saran'],
});

servicePage({
  slug: S.entretien, titre: 'Entretien de chaudière', image: 'service-entretien', menu: 'Visite annuelle ou contrat',
  seo: ['Entretien de chaudière gaz à Orléans, 119 € | Perrin', 'Entretien annuel de chaudière gaz près d’Orléans : visite à 119 € ou contrat à 129 € par an avec dépannage prioritaire. Attestation remise sur place.'],
  h1: 'Entretien de chaudière gaz à Orléans : visite à 119 €',
  lead: 'L’entretien d’une chaudière gaz est obligatoire chaque année. Une visite à 119 €, ou un contrat à 129 € par an avec dépannage prioritaire. L’attestation vous est remise le jour même.',
  benefices: ['Ce que l’entretien vous évite', [
    ['entretien-panne', 'Radiateur froid dans un salon en plein hiver', 'La panne de janvier', 'La plupart des pannes de chaudière viennent d’un défaut de réglage ou d’une pièce usée, repérable à l’entretien. Mieux vaut le changer en septembre qu’en plein hiver.'],
    ['entretien-securite', 'Détecteur de monoxyde de carbone posé au mur près d’une chaudière', 'Un risque en moins', 'Une chaudière mal réglée peut produire du monoxyde de carbone. Le contrôle de combustion vérifie que tout se passe bien.'],
    ['entretien-attestation', 'Attestation d’entretien remise en main propre à une cliente', 'Une attestation pour votre assurance', 'Après la visite, vous recevez l’attestation d’entretien. Elle sert si vous avez un sinistre ou si vous vendez.'],
  ], 'À quoi sert la visite'],
  modeles: ['Quelle formule d’entretien ?', 'Deux formules pour une chaudière gaz, une troisième pour une pompe à chaleur.', [
    ['entretien-visite', 'Technicien qui contrôle la combustion d’une chaudière', 'Visite seule', [['Prix : ', '119 € TTC la visite.'], ['Comprend : ', 'nettoyage, contrôle de combustion, attestation.'], ['À savoir : ', 'vous prenez rendez-vous quand vous voulez.']]],
    ['entretien-contrat', 'Planning de visite annuelle affiché sur une tablette avec une chaudière à l’arrière-plan', 'Contrat annuel', [['Prix : ', '129 € TTC par an.'], ['Comprend : ', 'la visite, le déplacement pour un dépannage, une priorité d’intervention.'], ['À savoir : ', 'nous vous rappelons chaque année pour fixer la date.']]],
    ['entretien-pac', 'Technicien qui vérifie l’unité extérieure d’une pompe à chaleur', 'Pompe à chaleur', [['Prix : ', '169 € TTC par an.'], ['Comprend : ', 'contrôle d’étanchéité, nettoyage, réglage.'], ['À savoir : ', 'obligatoire tous les deux ans au-delà de certaines puissances.']]],
  ]],
  etapes: ['Une visite, une heure', [
    ['La prise de rendez-vous', `Par téléphone au ${TEL} ou en ligne. On vous propose un créneau d’une heure, le matin ou l’après-midi.`, 'Sous 5 jours'],
    ['La visite', 'Nettoyage du corps de chauffe, contrôle de la combustion, vérification des sécurités, test de la pression.', '1 heure'],
    ['Le compte rendu', 'Le technicien vous dit ce qui va bien, ce qui s’use, ce qu’il faudra prévoir. Sans pression.', 'Sur place'],
    ['L’attestation', 'Remise sur place, aussi envoyée par e-mail pour votre assureur.', 'Le jour même'],
  ], [['Visite d’entretien chaudière gaz', '119 €'], ['Contrat annuel, visite et dépannage prioritaire', '129 € par an'], ['Entretien pompe à chaleur', '169 € par an']], 'Prix TTC fictifs. Un dépannage avec pièces reste facturé en plus.', ['Entretien', 'Prix TTC']],
  compris: [['La visite d’une heure', 'Le nettoyage et le contrôle de combustion', 'L’attestation d’entretien', 'Le déplacement'], ['Les pièces à remplacer, chiffrées avant d’être posées']],
  faq: ['Entretien de chaudière : vos questions', [
    ['L’entretien de la chaudière est-il obligatoire ?', 'Oui, pour une chaudière gaz, une fois par an. L’attestation vous est demandée en cas de sinistre et de vente de votre logement.'],
    ['Combien coûte l’entretien d’une chaudière gaz ?', '119 € TTC la visite chez Perrin, 129 € par an avec le contrat qui ajoute le déplacement offert pour un dépannage et une priorité d’intervention.'],
    ['Quand faut-il faire l’entretien ?', 'De préférence avant l’hiver, entre septembre et novembre. Nous prenons les rendez-vous dès le printemps pour que vous ayez le choix.'],
    ['Que se passe-t-il si l’entretien révèle un problème ?', `Nous vous le disons, avec le prix de la réparation. Si votre chaudière est ancienne et fatiguée, nous vous donnons aussi le prix d’un ${A('remplacement de chaudière gaz', S.chaudiere)}, sans pression.`],
    ['Entretenez-vous des chaudières d’autres marques ?', 'Oui, toutes les marques courantes de chaudières gaz à condensation et à haut rendement.'],
  ]],
  fin: ['Prenez rendez-vous avant l’hiver', `Une visite d’une heure, une attestation le jour même. Appelez le ${TEL} ou demandez un créneau.`, 'service-entretien'],
});

/* ================= Réalisations ================= */
page('realisations', 'Réalisations', 'Chantiers de plomberie et chauffage à Orléans | Perrin',
  'Chaudières, pompes à chaleur et salles de bain posées par Perrin autour d’Orléans : la demande du client, ce qu’on a fait, le résultat.', [
  tetePage('Nos chantiers autour d’Orléans', 'Six chantiers récents, avec la demande du client, ce que nous avons fait et ce qu’il a reçu. Tous les clients ont donné leur accord (chantiers fictifs pour ce site de test).'),
  Section('br-section-realisations', [Short('[briise_realisations filtres="1"]')]),
  fin('Votre chantier pourrait être le prochain', `Décrivez-nous votre projet : visite et devis gratuits, sous 48 h. Ou appelez le ${TEL}.`, 'service-chaudiere'),
], { menu: true, menu_description: '' });

/* ================= Guides ================= */
page('guides', 'Guides', 'Guides chauffage et plomberie : conseils de Perrin | Orléans',
  'Chaudière gaz ou pompe à chaleur, chaudière en panne, aides 2026, douche à la place de la baignoire : les guides de Perrin, écrits par des techniciens.', [
  tetePage('Guides : chauffage, plomberie et salle de bain', 'Des réponses courtes et concrètes aux questions qu’on nous pose le plus, écrites par nos techniciens. Chaque guide renvoie vers le service qui correspond.'),
  services({
    version: 'liste', titre: 'Les quatre guides', chapo: '', lien: null, bg: 'surface', position: 'cote',
    items: [
      { nom: 'Chaudière gaz ou pompe à chaleur : comment choisir', texte: 'Prix, aides, logement : les critères qui comptent, sur des cas concrets.', img: 'guide-choix', alt: 'Chaudière murale et unité de pompe à chaleur côte à côte', lien: ['Lire le guide', URL(S.g1)] },
      { nom: 'Chaudière en panne : que faire avant d’appeler', texte: 'Cinq vérifications simples, et le geste de sécurité en cas d’odeur de gaz.', img: 'guide-panne', alt: 'Manomètre d’une chaudière qui affiche la pression', lien: ['Lire le guide', URL(S.g2)] },
      { nom: 'Aides pour une pompe à chaleur en 2026', texte: 'Les montants de MaPrimeRénov’ par tranche de revenus, vérifiés en novembre 2026.', img: 'guide-aides', alt: 'Dossier d’aides rempli sur un bureau', lien: ['Lire le guide', URL(S.g3)] },
      { nom: 'Remplacer une baignoire par une douche', texte: 'Prix, durée, étapes et pièges à éviter pour une douche à la place de la baignoire.', img: 'guide-douche', alt: 'Douche de plain-pied carrelée avec paroi en verre', lien: ['Lire le guide', URL(S.g4)] },
    ],
  }),
  fin('Une question qu’aucun guide ne couvre ?', `Appelez le ${TEL} : un technicien vous répond.`, 'camionnette-perrin'),
], { menu: true, menu_description: '' });

const articlePage = (c) => page(c.slug, c.titre, c.seo[0], c.seo[1], [
  tetePage(c.h1, c.lead),
  article([...c.corps, Muted('Guide écrit par l’équipe technique de Perrin, mis à jour en novembre 2026 (contenu fictif pour ce site de test).')]),
  fin(c.fin[0], c.fin[1], c.fin[2]),
], { parent: 'guides', menu: false });

articlePage({
  slug: S.g1, titre: 'Chaudière gaz ou pompe à chaleur', seo: ['Chaudière gaz ou pompe à chaleur : comment choisir | Perrin', 'Prix, aides, isolation : comment choisir entre une chaudière gaz et une pompe à chaleur air/eau pour votre maison près d’Orléans.'],
  h1: 'Chaudière gaz ou pompe à chaleur : comment choisir',
  lead: 'Deux bonnes solutions, pour deux situations différentes. Voici les critères qui décident, avec les prix de départ que nous pratiquons.',
  corps: [
    H('La réponse courte', 2),
    P(`Si votre maison est correctement isolée et que vous avez le budget, une pompe à chaleur est souvent le meilleur choix à long terme, surtout si vous touchez des aides. Si votre budget est serré ou votre isolation faible, une chaudière gaz à condensation reste une solution sérieuse. Nous posons les deux : ${A('chaudière gaz', S.chaudiere)} dès 4 900 €, ${A('pompe à chaleur', S.pac)} dès 12 900 € avant aides.`),
    Img('guide-choix', '16/9', 'is-style-br-arrondi', 'Chaudière murale et unité de pompe à chaleur côte à côte'),
    H('Les deux solutions en un tableau', 2),
    Table(['Critère', 'Chaudière gaz à condensation', 'Pompe à chaleur air/eau'], [
      ['Prix posé, avant aides', 'Dès 4 900 €', 'Dès 12 900 €'],
      ['Aide MaPrimeRénov’ en 2026', 'Non', 'De 3 000 à 5 000 € selon vos revenus'],
      ['Énergie utilisée', 'Gaz de ville', 'Électricité'],
      ['Durée du chantier', 'Une journée', 'Deux à trois jours'],
      ['Place nécessaire', 'Un mur dans la maison', 'Une unité dehors, parfois un module dedans'],
      ['Entretien', 'Visite annuelle obligatoire', 'Visite annuelle recommandée'],
      ['Convient bien à', 'Budget serré, maison ancienne, radiateurs en fonte', 'Maison isolée, radiateurs récents ou plancher chauffant'],
    ], 'br-table'),
    Muted('Prix TTC fictifs pour ce site de test. Le prix exact figure sur le devis, après la visite gratuite.'),
    H('Le prix à l’achat', 2),
    P(`La chaudière gaz coûte nettement moins cher à poser : dès 4 900 € pour une murale à condensation. La pompe à chaleur demande un investissement plus élevé, dès 12 900 € avant aides pour un modèle monobloc, jusqu’à 15 900 € avec l’eau chaude intégrée. C’est le critère qui pèse le plus pour les budgets serrés. Notre page ${A('remplacement de chaudière gaz', S.chaudiere)} détaille ce qui est compris dans le prix.`),
    H('Les aides en 2026', 2),
    P(`La pompe à chaleur air/eau peut recevoir une aide MaPrimeRénov’ de 3 000 à 5 000 € selon vos revenus. La chaudière gaz n’est plus financée par cette aide. Le détail, tranche par tranche, est dans notre guide ${A('aides pompe à chaleur 2026', S.g3)}. Avec l’aide, l’écart de prix se réduit : c’est souvent là que la décision se joue.`),
    H('La facture de chauffage', 2),
    P('Une pompe à chaleur produit environ trois fois plus de chaleur qu’elle ne consomme d’électricité. C’est ce qui la rend économique à l’usage, à condition que la maison soit bien isolée et que les radiateurs aient la bonne taille. Une chaudière à condensation récupère la chaleur des fumées : par rapport à un modèle ancien, la consommation baisse nettement. Dans les deux cas, nous vous donnons une estimation honnête avant le devis, sans promettre un chiffre que nous ne pourrions pas tenir.'),
    H('Votre logement compte autant que le prix', 2),
    List(['Une maison bien isolée, avec des radiateurs récents ou un plancher chauffant : la pompe à chaleur fonctionne très bien.', 'Une maison ancienne mal isolée avec des radiateurs en fonte : la pompe à chaleur peut demander des travaux en plus. Une chaudière gaz à condensation est plus simple.', 'Un appartement en copropriété : la pompe à chaleur n’est pas toujours possible. Il faut l’accord de la copropriété pour l’unité extérieure.'], 'br-liste-oui br-liste-simple'),
    H('Le bruit et la place', 2),
    P('L’unité extérieure d’une pompe à chaleur fait un bruit de ventilateur. Nous la plaçons à l’écart des chambres et des fenêtres du voisin, et nous vérifions la distance avec la limite de propriété avant de signer. Une chaudière gaz, elle, se fait oublier dans un placard ou une buanderie.'),
    H('Deux cas concrets', 2),
    P('Une maison de 110 m² construite en 1985, isolée en 2019, avec une chaudière de vingt-cinq ans : la pompe à chaleur est un bon choix, d’autant que l’aide déduit 4 000 € du devis. Un pavillon de 1960 avec des radiateurs en fonte et des fenêtres simples : nous conseillons plutôt une chaudière à condensation, et d’isoler d’abord les combles (cas fictifs pour ce site de test).'),
    H('Notre conseil', 2),
    P(`Nous venons voir votre logement, nous faisons les deux devis avec les aides déduites sur chacun, et nous vous disons honnêtement lequel nous choisirions chez nous. La visite et les devis sont gratuits. Si votre chaudière actuelle est en panne, lisez d’abord ${A('chaudière en panne : que faire', S.g2)}.`),
  ],
  fin: ['Comparons sur votre logement', `Visite gratuite, deux devis comparables sous 48 h. Ou appelez le ${TEL}.`, 'service-pac'],
});

articlePage({
  slug: S.g2, titre: 'Chaudière en panne : que faire', seo: ['Chaudière en panne : que faire avant d’appeler | Perrin', 'Plus de chauffage ni d’eau chaude ? Les vérifications à faire soi-même, le geste de sécurité en cas d’odeur de gaz, et quand appeler un technicien.'],
  h1: 'Chaudière en panne : que faire avant d’appeler',
  lead: 'Plus de chauffage, plus d’eau chaude. Avant de paniquer, cinq vérifications simples, et le geste de sécurité à connaître en cas d’odeur de gaz.',
  corps: [
    H('D’abord, la sécurité : une odeur de gaz', 2),
    P('Si vous sentez une odeur de gaz, n’allumez rien et ne touchez à aucun interrupteur, aérez, sortez du logement, puis appelez depuis l’extérieur le numéro d’urgence gaz de GRDF, le 0 800 47 33 33 (gratuit, 24 h sur 24), ou les pompiers au 18 ou au 112. Ne cherchez pas la fuite vous-même.'),
    Img('guide-panne', '16/9', 'is-style-br-arrondi', 'Manomètre d’une chaudière qui affiche la pression'),
    H('Cinq vérifications avant d’appeler', 2),
    List(['Le courant : la chaudière est-elle allumée, le disjoncteur n’a-t-il pas sauté ?', 'Le thermostat : a-t-il des piles, est-il bien réglé en mode chauffage ?', 'Le gaz : le robinet de gaz de la chaudière est-il ouvert, le compteur alimente-t-il d’autres appareils ?', 'La pression : le manomètre doit se situer autour de 1 à 1,5 bar, sauf indication contraire de la notice.', 'Le code d’erreur : notez-le, il aide le technicien à préparer les pièces.'], 'br-liste-oui br-liste-simple'),
    H('Ce que vous pouvez faire seul, et ce qui revient au technicien', 2),
    Table(['Symptôme', 'Vous pouvez essayer', 'Appelez un technicien si'], [
      ['Plus de chauffage ni d’eau chaude', 'Vérifier le courant, le thermostat, le robinet de gaz', 'Rien ne repart après ces vérifications'],
      ['Pression trop basse (sous 1 bar)', 'Remplir lentement avec le robinet de remplissage, selon la notice', 'La pression retombe en quelques jours : il y a une fuite quelque part'],
      ['Radiateurs froids en haut', 'Purger les radiateurs avec une clé de purge', 'L’air revient sans cesse'],
      ['Code d’erreur affiché', 'Le noter, puis appuyer sur le bouton de réarmement une seule fois', 'Le code revient, ou la chaudière se bloque de nouveau'],
      ['Bruit de claquement ou de sifflement', 'Rien : ne démontez pas', 'Dès que le bruit apparaît : c’est souvent le circulateur ou un début d’entartrage'],
      ['Odeur de gaz', 'Rien : sécurité d’abord, voir plus haut', 'Toujours, après avoir appelé le numéro d’urgence gaz'],
    ], 'br-table'),
    H('Pourquoi une chaudière tombe en panne', 2),
    P('Les causes les plus courantes sont une pression d’eau trop basse, un circulateur fatigué, une sonde qui dérive ou un brûleur encrassé. Une chaudière qui s’arrête en plein hiver n’est presque jamais une surprise pour le technicien : la pièce était usée, et un entretien l’aurait repérée. C’est pour cela que nous parlons d’entretien dans presque tous nos dépannages.'),
    H('Quand appeler un technicien', 2),
    P(`Si ces vérifications ne suffisent pas, ne démontez rien. Appelez-nous au ${TEL} : nous dépannons 7 jours sur 7, de 7 h à 21 h, avec un prix annoncé avant de venir. Une réparation de chaudière démarre à 139 € hors pièces, le déplacement et le diagnostic sont à 79 € (tarifs fictifs pour ce site de test), et le diagnostic est déduit si vous nous confiez la réparation. Toutes les informations sont sur la page ${A('dépannage plomberie et chauffage', S.depannage)}.`),
    H('Réparer ou remplacer ?', 2),
    P(`Pour une chaudière de plus de 15 ans, nous vous disons aussi si le ${A('remplacement', S.chaudiere)} serait plus raisonnable. La règle que nous suivons : si la réparation coûte plus de la moitié d’une chaudière neuve, ou si c’est la deuxième panne en deux hivers, mieux vaut changer. Vous recevez les deux prix par écrit et vous décidez. Si vous hésitez avec une pompe à chaleur, notre guide ${A('chaudière gaz ou pompe à chaleur', S.g1)} compare les deux.`),
    H('Ce qu’il ne faut pas faire', 2),
    List(['Démonter le capot ou toucher à la vanne gaz.', 'Réarmer la chaudière dix fois de suite : cela ne règle rien et peut l’abîmer.', 'Ajouter de l’eau trop vite et dépasser 2 bars de pression.', 'Utiliser un chauffage d’appoint sans surveillance, ou une cuisinière pour se chauffer.'], 'br-liste-oui br-liste-simple'),
    H('Pour éviter la panne', 2),
    P(`La plupart des pannes se préparent avant l’hiver. Un ${A('entretien annuel', S.entretien)} à 119 € repère les pièces fatiguées avant qu’elles ne lâchent, et fournit l’attestation que demande votre assureur.`),
  ],
  fin: ['Votre chaudière ne repart pas ?', `Appelez le ${TEL} : on vous annonce le prix et l’heure d’arrivée.`, 'urgence-chaudiere'],
});

articlePage({
  slug: S.g3, titre: 'Aides pompe à chaleur 2026', seo: ['Aides pompe à chaleur 2026 : montants MaPrimeRénov’ | Perrin', 'Montants de MaPrimeRénov’ pour une pompe à chaleur air/eau en 2026 selon vos revenus, vérifiés en novembre 2026, et ce qu’il reste à payer.'],
  h1: 'Aides pour une pompe à chaleur en 2026',
  lead: 'Combien MaPrimeRénov’ peut-elle déduire d’une pompe à chaleur air/eau ? Les montants par tranche de revenus, vérifiés en novembre 2026.',
  corps: [
    H('Les montants par tranche de revenus', 2),
    P('Pour une pompe à chaleur air/eau, l’aide MaPrimeRénov’ par geste s’élève à 5 000 € pour les ménages aux revenus très modestes, 4 000 € pour les revenus modestes et 3 000 € pour les revenus intermédiaires. Les ménages aux revenus supérieurs ne sont pas éligibles.'),
    Img('guide-aides', '16/9', 'is-style-br-arrondi', 'Dossier d’aides rempli sur un bureau'),
    H('Ce qu’il vous reste à payer', 2),
    P('Le tableau prend l’exemple d’une pompe à chaleur monobloc à 12 900 € avant aides, notre prix de départ. Le reste à charge change selon le modèle choisi et selon votre tranche de revenus.'),
    Table(['Votre situation', 'Aide MaPrimeRénov’', 'Reste à charge sur 12 900 €'], [
      ['Revenus très modestes', '5 000 €', '7 900 €'],
      ['Revenus modestes', '4 000 €', '8 900 €'],
      ['Revenus intermédiaires', '3 000 €', '9 900 €'],
      ['Revenus supérieurs', 'Aucune aide', '12 900 €'],
    ], 'br-table'),
    Muted('Montants vérifiés en novembre 2026 pour ce site de test. France Rénov’ fait foi : vérifiez-les avant de vous engager.'),
    H('Ce que ça change sur votre devis', 2),
    P(`Nous déduisons l’aide de votre devis et nous vous aidons à monter le dossier. Vous voyez le reste à charge dès le premier document, sans attendre le versement. Le détail du service est sur la page ${A('pompe à chaleur air/eau', S.pac)}.`),
    H('Les conditions à remplir', 2),
    List(['Le logement est une résidence principale, construite depuis plus de deux ans.', 'Le dossier est déposé avant la signature du devis, pas après.', 'L’installateur est qualifié pour que l’aide soit versée (label fictif pour ce site de test).', 'Les travaux ne démarrent qu’une fois le dossier accepté.'], 'br-liste-oui br-liste-simple'),
    H('Les étapes, de la demande au versement', 2),
    P('Vous nous appelez, nous venons mesurer et regarder l’installation. Nous chiffrons l’aide pour votre foyer, nous vous remettons le devis avec le reste à charge, puis vous déposez le dossier avec notre aide. Une fois l’aide acceptée, nous posons la pompe à chaleur en deux à trois jours. Le chantier terminé, nous vous remettons la facture et les documents qui permettent le versement.'),
    H('Combien de temps faut-il compter ?', 2),
    P('Comptez quelques semaines entre le premier appel et la pose : la visite, le devis sous 5 jours, le dépôt du dossier, puis la réponse. Si vous avez une panne de chaudière en plein hiver, nous pouvons dépanner d’abord et lancer le dossier en parallèle, pour ne pas vous laisser sans chauffage.'),
    H('Les erreurs qui coûtent cher', 2),
    P('Signer le devis avant d’avoir déposé le dossier est l’erreur la plus fréquente : l’aide est alors refusée, et personne ne peut la rattraper. Faire poser par un installateur non qualifié donne le même résultat. Oublier de garder les factures détaillées rend le versement plus long. Nous vérifions ces trois points avec vous avant de commencer.'),
    H('Savoir dans quelle tranche vous êtes', 2),
    P('Votre tranche dépend du revenu fiscal de référence de votre foyer et du nombre de personnes qui le composent. Il figure sur votre dernier avis d’imposition. Les plafonds sont publiés par l’État et réévalués régulièrement : nous les vérifions à la date de votre devis, et nous vous disons dans quelle tranche vous tombez avant que vous ne décidiez quoi que ce soit.'),
    H('D’autres aides peuvent s’ajouter', 2),
    P('Selon votre situation, d’autres coups de pouce peuvent s’ajouter à MaPrimeRénov’ : une prime versée par certains fournisseurs d’énergie, une aide de la collectivité, ou un prêt sans intérêt pour financer le reste à charge. Leur existence et leur montant changent d’une période à l’autre. Nous ne promettons que ce qui est confirmé par écrit, et nous vous disons clairement ce qui reste à confirmer.'),
    H('Et pour une chaudière gaz ?', 2),
    P(`Les chaudières gaz ne sont plus financées par MaPrimeRénov’ par geste. Une aide peut exister selon votre situation, et nous la cherchons avec vous. Pour comparer sur votre cas, lisez ${A('chaudière gaz ou pompe à chaleur', S.g1)}.`),
  ],
  fin: ['Calculons ce que vous toucheriez', `Étude gratuite, aides chiffrées avant le devis. Appelez le ${TEL}.`, 'chantier-pac-olivet'],
});

articlePage({
  slug: S.g4, titre: 'Remplacer une baignoire par une douche', seo: ['Remplacer une baignoire par une douche : prix | Perrin', 'Douche à la place de la baignoire : prix dès 4 200 €, durée du chantier, étapes et pièges à éviter. Guide de Perrin, Orléans.'],
  h1: 'Remplacer une baignoire par une douche : prix, durée, étapes',
  lead: 'Une douche à la place de la baignoire, c’est plus de place et moins de marche à enjamber. Voici combien ça coûte, combien de temps ça prend et à quoi faire attention.',
  corps: [
    H('Combien ça coûte ?', 2),
    P(`Chez Perrin, une douche à la place de la baignoire démarre à 4 200 € posée, avec receveur, robinetterie et paroi courants. Une douche accessible démarre à 4 800 €, une salle de bain complète à 8 900 €. Les détails sont sur la page ${A('salle de bain clé en main', S.sdb)}.`),
    Img('guide-douche', '16/9', 'is-style-br-arrondi', 'Douche de plain-pied carrelée avec paroi en verre'),
    H('Les trois formules en un tableau', 2),
    Table(['Formule', 'Prix posé TTC', 'Durée', 'Pour qui'], [
      ['Douche à la place de la baignoire', 'Dès 4 200 €', '4 à 5 jours', 'Gagner de la place et de l’accessibilité'],
      ['Douche accessible', 'Dès 4 800 €', '5 à 6 jours', 'Rester chez soi plus longtemps, en sécurité'],
      ['Salle de bain complète', 'Dès 8 900 €', '8 à 10 jours', 'Refaire le sol, les murs, le meuble et la douche'],
    ], 'br-table'),
    Muted('Prix TTC fictifs pour ce site de test, équipements courants compris. Un receveur ou un carrelage haut de gamme change le prix : il est écrit sur le devis.'),
    H('Combien de temps dure le chantier ?', 2),
    P('Quatre à cinq jours en général : un jour de dépose, un jour de plomberie et d’étanchéité, un à deux jours de séchage et de carrelage, un jour de pose des équipements et de finitions. Pendant ce temps, le reste du logement reste utilisable, et le chantier est balayé chaque soir.'),
    H('Les étapes du chantier', 2),
    List(['Dépose de la baignoire et évacuation des gravats.', 'Reprise de l’évacuation et de l’arrivée d’eau.', 'Pose de la membrane d’étanchéité et du receveur.', 'Carrelage, joints, puis temps de séchage.', 'Pose de la paroi, de la robinetterie et nettoyage final.'], 'br-liste-oui br-liste-simple'),
    H('Les trois points qui font réussir le chantier', 2),
    List(['L’évacuation : une douche demande une pente régulière. Nous vérifions la hauteur disponible avant de vous donner le prix.', 'L’étanchéité : une membrane sous le carrelage évite les infiltrations. Elle ne se voit pas, mais c’est elle qui protège le voisin du dessous.', 'La paroi : sur mesure, elle ne goutte pas dans la pièce et se nettoie en trente secondes.'], 'br-liste-oui br-liste-simple'),
    H('Ce qui peut faire monter le prix', 2),
    P('Un sol à reprendre parce que l’ancien receveur était scellé, une évacuation à déplacer, un carrelage mural à refaire sur toute la hauteur : ces postes changent le prix, et nous les repérons à la visite, pas pendant le chantier. Le devis les écrit un par un, ce qui permet de choisir ce que l’on garde.'),
    H('Et si on veut une douche accessible ?', 2),
    P('Un receveur de plain-pied, une barre d’appui et un siège escamotable permettent de rester chez soi plus longtemps. Cette formule démarre à 4 800 € posée. Des aides peuvent exister pour l’adaptation du logement, selon votre âge, vos revenus et votre situation : nous vous orientons vers les bons organismes, sans promettre de montant.'),
    H('Le jour de la mise en service', 2),
    P('Le dernier jour, nous testons l’évacuation en faisant couler l’eau, nous vérifions l’absence de fuite autour du receveur et nous vous montrons comment nettoyer la paroi sans l’abîmer. Vous recevez les références des équipements posés, pour racheter une pièce dans dix ans si besoin, et la garantie de 2 ans sur la pose.'),
    H('Ce que vous devez préparer', 2),
    P('Dégagez la salle de bain des objets fragiles, prévenez le syndic si vous êtes en copropriété (pour l’eau coupée et les bruits de dépose) et choisissez le carrelage avant la visite si vous le pouvez. Nous vous aidons à choisir sur échantillons, et nous commandons ce qui est nécessaire pour que le chantier ne s’arrête pas faute d’une pièce.'),
    H('Un seul interlocuteur', 2),
    P(`Carrelage, plomberie, électricité, peinture : vous n’avez qu’un devis et un seul interlocuteur du premier appel au dernier joint. Pour voir un chantier comparable, lisez l’histoire de ${A('nos réalisations', 'realisations')}.`),
  ],
  fin: ['Une douche à la place de votre baignoire ?', `Visite et devis gratuits sous 48 h. Appelez le ${TEL} ou laissez-nous votre demande.`, 'chantier-douche-saran'],
});

/* ================= À propos ================= */
const jalon = (annee, t, d) => Box('br-jalon', [P(annee, 'br-jalon-annee'), H(t, 3), Muted(d)]);
const faitEquipe = (n, t) => Box('br-equipe-fait', [P(n, 'br-equipe-chiffre'), P(t, 'br-equipe-texte')]);
page('a-propos', 'À propos', 'Perrin Chauffage & Plomberie à Saint-Jean-de-Braye',
  'Mathieu Perrin et son équipe de cinq personnes : plombiers chauffagistes à Saint-Jean-de-Braye depuis 2014. Qui vient chez vous, et pourquoi nous.', [
  teteSplit('Une équipe de cinq, un seul interlocuteur', 'Perrin Chauffage & Plomberie est une entreprise de quartier, à Saint-Jean-de-Braye depuis 2014. Quand vous appelez, vous parlez à quelqu’un qui connaît votre dossier.', CTA_LABEL),
  Section('br-notre-histoire', [
    Head([Label_('Notre histoire'), H('Pourquoi Mathieu s’est installé à son compte', 2), Lead('« Annoncer le prix avant de venir, et tenir ce prix. » La règle n’a pas changé depuis 2014 (histoire fictive pour ce site de test).')]),
    Cols([
      Col([Img('mathieu-perrin', '4/5', 'is-style-br-arrondi', 'Mathieu Perrin, gérant, devant la camionnette de l’entreprise')], { width: '38%' }),
      Col([Box('br-jalons', [
        jalon('2004', 'Technicien chauffagiste', 'Dix ans chez un installateur d’Orléans. Mathieu y voit des clients payer trois fois : le déplacement, la pièce, la deuxième visite.'),
        jalon('2014', 'Perrin voit le jour', 'Une camionnette, un téléphone, une règle : le prix est annoncé avant de venir.'),
        jalon('2019', 'Des camionnettes équipées', 'Les pièces courantes sont embarquées : la panne se répare, la plupart du temps, dès la première visite.'),
        jalon('Aujourd’hui', 'Cinq personnes, zéro sous-traitant', 'Trois techniciens salariés, une assistante et Mathieu, qui répond encore au téléphone.'),
      ])], { width: '62%' }),
    ], 'br-split'),
  ]),
  Section('br-equipe-photo', [Cols([
    Col([Img('equipe-perrin', '3/2', 'is-style-br-arrondi', 'Les cinq membres de l’équipe Perrin devant les camionnettes équipées')], { width: '56%', verticalAlignment: 'center' }),
    Col([H('Une équipe du premier appel à la pose', 2), Box('br-equipe-faits', [
      faitEquipe('5', 'personnes, toutes salariées'),
      faitEquipe('0', 'chantier confié à un sous-traitant'),
      faitEquipe('1', 'interlocuteur, de l’appel à la mise en service'),
      faitEquipe('2014', 'année de création de l’entreprise'),
    ]), Arrow('Voir nos chantiers', URL('realisations'))], { width: '44%', verticalAlignment: 'center' }),
  ], 'br-split', { verticalAlignment: 'center' })]),
  comparaison({
    version: 'colonnes', label: 'Pourquoi nous', titre: 'Ce que vous évitez avec nous', chapo: 'Trois pratiques qui agacent dans le métier, et ce que nous faisons à la place.', tetes: ['Ce qu’on voit souvent', 'Chez Perrin'], photo: 'atelier-perrin', position: 'centre',
    items: [
      ['Un prix « à partir de », puis des suppléments à la facture', 'Un prix annoncé au téléphone, un devis qui liste ce qui est compris et ce qui ne l’est pas'],
      ['Un technicien différent à chaque visite', 'Un seul interlocuteur, des techniciens salariés, jamais de sous-traitants'],
      ['Une deuxième visite pour apporter la pièce', 'Des camionnettes équipées : 8 pannes sur 10 réparées dès la première visite (chiffre fictif)'],
      ['Plus personne au téléphone une fois payé', `Garantie de 2 ans, et le même numéro : ${TEL}`],
    ],
  }),
  fin('Envie de travailler avec nous ?', `Visite gratuite, devis sous 48 h. Ou appelez-moi au ${TEL}.`, 'camionnette-perrin'),
], { menu: true, menu_description: '', image: 'mathieu-perrin' });

/* ================= Zone d’intervention ================= */
page('zone-intervention', 'Zone', 'Plombier chauffagiste dans la métropole d’Orléans | Perrin',
  'Perrin intervient dans 14 communes de la métropole d’Orléans : Saint-Jean-de-Braye, Orléans, Olivet, Fleury, Saran et alentours. Déplacement compris.', [
  tetePage('Plombier chauffagiste dans la métropole d’Orléans', 'Nous intervenons dans quatorze communes autour de notre atelier de Saint-Jean-de-Braye. Choisissez la vôtre : vous voyez la distance et le délai habituel de visite.'),
  Section('br-zone-plan', [
    Head([Label_('Zone d’intervention'), H('Nous intervenons autour de Saint-Jean-de-Braye', 2), Lead('Dépannage le jour même dans toute la zone. Le déplacement est compris dans les prix affichés.')]),
    Short('[briise_zone_plan]'),
  ], { backgroundColor: 'surface' }),
  zoneListe('Les communes', 'Plus c’est près, plus on arrive vite', 'Les communes les plus proches de notre atelier sont dépannées en moins d’une heure en général.', null),
  faq('Zone d’intervention : vos questions', [
    ['Intervenez-vous en dehors de ces communes ?', `Pour un projet (chaudière, pompe à chaleur, salle de bain), oui, parfois : appelez-nous au ${TEL} pour que nous regardions ensemble. Pour un dépannage, nous restons dans la zone pour arriver vite.`],
    ['Le déplacement est-il facturé ?', `Le déplacement est compris dans les prix de départ affichés sur la page ${A('dépannage plomberie et chauffage', S.depannage)}. Il n’y a pas de supplément de distance dans la zone.`],
    ['Quel est le délai habituel ?', 'Moins de deux heures pour un dépannage dans les communes proches, un peu plus pour les plus éloignées. Nous vous annonçons l’heure d’arrivée au téléphone.'],
  ]),
  fin('Votre commune est dans la zone ?', `Appelez le ${TEL} : on vous confirme le prix et l’heure d’arrivée.`, 'camionnette-perrin'),
], { menu: true, menu_description: '' });

/* ================= Questions fréquentes ================= */
page('faq', 'Questions fréquentes', 'Questions fréquentes plomberie et chauffage | Perrin',
  'Prix, délais, garantie, aides : les réponses de Perrin aux questions les plus posées sur le dépannage, la chaudière, la pompe à chaleur, la salle de bain.', [
  Section('br-faq-cherche', [Cols([
    Col([Label_('Questions fréquentes'), H('Vos questions avant de nous appeler', 1, null, { fontSize: 'titre-moyen' }), Lead('Prix, délais, garanties, aides : les réponses les plus demandées, classées par sujet.'), Img('equipe-chantier', '4/3', 'is-style-br-arrondi', 'L’équipe Perrin au complet devant les camionnettes'), Short('[briise_appel intro="Pas de réponse ? Nous répondons en direct."]')], { width: '34%' }),
    Col([
      H('Les urgences', 3, 'br-faq-theme'),
      Details('Intervenez-vous le dimanche et les jours fériés ?', 'Oui, de 7 h à 21 h, 7 jours sur 7. Le tarif est majoré de 30 % ces jours-là, annoncé au téléphone avant notre départ.'),
      Details('Combien coûte un dépannage ?', `Déplacement et diagnostic : 79 €. Fuite d’eau réparée dès 149 €, chaudière en panne dès 139 € hors pièces, WC ou évier bouché dès 119 €. Voir la page ${A('dépannage', S.depannage)}.`),
      Details('Je sens une odeur de gaz, que faire ?', 'Ne touchez à aucun interrupteur, aérez, sortez, puis appelez depuis l’extérieur le 0 800 47 33 33 (urgence gaz) ou les pompiers (18 ou 112).'),
      H('Les devis et les prix', 3, 'br-faq-theme'),
      Details('Le devis est-il gratuit ?', 'Oui, la visite et le devis pour un projet sont gratuits. Le devis arrive sous 48 h, avec ce qui est compris, ce qui ne l’est pas, et les aides déjà déduites.'),
      Details('Le prix peut-il changer en cours de chantier ?', 'Seulement si vous le validez. Si nous découvrons un problème, nous vous le disons le jour même avec le prix de la solution.'),
      Details('Comment payer ?', 'Carte bancaire, chèque ou espèces, à la fin de l’intervention. Pour un projet, un acompte est demandé à la signature du devis.'),
      H('Les chantiers', 3, 'br-faq-theme'),
      Details('Combien de temps dure le remplacement d’une chaudière ?', `Une journée dans la grande majorité des cas. Voir ${A('remplacement de chaudière gaz', S.chaudiere)}.`),
      Details('Combien de temps dure la pose d’une pompe à chaleur ?', `Deux à trois jours. Voir ${A('pompe à chaleur air/eau', S.pac)}.`),
      Details('Combien de temps dure une rénovation de salle de bain ?', `Quatre à cinq jours pour une douche, huit à dix jours pour une salle de bain complète. Voir ${A('salle de bain clé en main', S.sdb)}.`),
      H('Les garanties et les aides', 3, 'br-faq-theme'),
      Details('Quelle garantie avez-vous ?', 'Deux ans sur la pose et les pièces que nous fournissons, en plus de la garantie du fabricant. Nous sommes assurés en responsabilité décennale (attestation fictive pour ce site de test).'),
      Details('Y a-t-il des aides pour une pompe à chaleur ?', `Oui, MaPrimeRénov’ peut déduire 3 000 à 5 000 € selon vos revenus. Détail dans le guide ${A('aides pompe à chaleur 2026', S.g3)}.`),
      Details('Entretenez-vous les chaudières ?', `Oui : 119 € la visite, 129 € par an avec le contrat. Voir ${A('entretien de chaudière', S.entretien)}.`),
    ], { width: '66%' }),
  ], 'br-split')]),
  fin('Votre question n’est pas là ?', `Appelez le ${TEL} ou posez-la par écrit : réponse sous 48 h.`, 'camionnette-perrin'),
], { menu: false, template: 'page-sans-titre' });

/* ================= Devis ================= */
const prepa = (ic, t, d) => Box('br-prepa-item br-ic-' + ic, [H(t, 3), Muted(d)]);
page('devis', 'Devis gratuit', 'Devis gratuit plombier chauffagiste à Orléans | Perrin',
  'Demandez votre devis gratuit à Perrin, Orléans : chaudière, pompe à chaleur, salle de bain ou entretien. Réponse sous 48 h, prix et aides détaillés.', [
  Section('br-form-etapes-section', [
    Box('br-form-tete', [
      Short('[briise_fil_ariane]'), H('Votre projet en trois étapes', 1, null, { fontSize: 'titre-moyen' }),
      Lead('Une minute suffit. Nous vous rappelons sous 48 h pour préciser, puis nous venons voir, gratuitement.'),
    ]),
    Cols([
      Col([Box('br-card br-formulaire', [Short('[briise_formulaire type="devis" etapes="1"]')])], { width: '62%' }),
      Col([Box('br-card br-suite', [
        H('Ce qui se passe ensuite', 3),
        cb('core/list', { ordered: true, className: 'br-suite-liste' }, [
          'Nous vous appelons sous 48 h ouvrées.', 'Visite gratuite pour mesurer et regarder l’installation.', 'Devis détaillé sous 48 h, avec les aides déjà déduites.',
        ].map((t) => cb('core/list-item', { content: fr(t) }))),
        Short('[briise_appel intro="En panne maintenant ? Appelez plutôt."]'),
      ])], { width: '38%' }),
    ], 'br-split'),
  ]),
  Section('br-prepa', [Cols([
    Col([Label_('Avant de demander'), H('Préparez votre demande en 2 minutes', 2), Lead('Avec ces trois éléments, nous vous répondons plus vite et plus juste.')], { width: '40%' }),
    Col([Box('br-prepa-liste', [
      prepa('appareil', 'Deux ou trois photos', 'Votre chaudière, la plaque signalétique, ou la salle de bain vue de loin puis de près.'),
      prepa('metre', 'Une mesure ou un âge', 'La surface du logement, ou l’âge de votre chaudière actuelle. Une estimation suffit.'),
      prepa('calendrier', 'La commune et vos dates', 'Où se trouve le logement, et pour quand vous aimeriez que ce soit fait.'),
    ])], { width: '60%' }),
  ], 'br-split')]),
], { menu: false, template: 'page-sans-titre' });

/* ================= Contact ================= */
page('contact', 'Contact', 'Contact et horaires | Perrin Chauffage & Plomberie',
  'Appelez Perrin au 02 38 00 12 34, 7j/7 de 7 h à 21 h, ou écrivez-nous. Atelier au 14 rue des Artisans, 45800 Saint-Jean-de-Braye.', [
  Section('br-contact-section', [Cols([
    Col([
      Short('[briise_fil_ariane]'), H('Nous contacter', 1, null, { fontSize: 'xx-large' }),
      Lead('Pour une panne, appelez : une personne décroche de 7 h à 21 h, tous les jours. Pour un projet, écrivez-nous.'),
      Img('camionnette-perrin', '3/2', 'is-style-br-arrondi', 'La camionnette équipée de Perrin garée devant l’atelier de Saint-Jean-de-Braye'),
      Short('[briise_appel texte="Appeler Mathieu" intro="Une urgence ?"]'),
      Short('[briise_carte_coordonnees]'),
    ], { width: '50%' }),
    Col([Box('br-card br-formulaire', [H('Écrivez-nous', 2), Short('[briise_formulaire type="contact"]')]), Box('br-card', [H('Horaires', 3), Short('[briise_horaires]')])], { width: '50%' }),
  ], 'br-split')]),
], { menu: false, template: 'page-sans-titre' });

/* ================= Merci ================= */
const suite = (quand, quoi) => Box('br-merci-etape', [P(quand, 'br-merci-quand'), P(quoi)]);
page('merci', 'Merci', 'Merci, votre demande est bien partie | Perrin',
  'Votre demande est bien reçue : nous vous appelons sous 48 h ouvrées.', [
  Section('br-merci', [
    Box('br-merci-tete', [H('Merci, votre demande est bien partie', 1, 'br-merci-titre', { fontSize: 'xx-large' }), Lead('Un e-mail de confirmation vient de vous être envoyé. Voici la suite.')]),
    Box('br-merci-etapes', [
      suite('Sous 48 h ouvrées', 'Nous vous appelons pour comprendre le projet.'),
      suite('Sous 1 semaine', 'Visite gratuite chez vous.'),
      suite('48 h après la visite', 'Vous recevez le devis détaillé.'),
    ]),
    Cols([
      Col([Box('br-card br-merci-appel', [H('En panne maintenant ?', 2, 'br-merci-sous'), Short('[briise_appel intro="Appelez-nous : une personne décroche de 7 h à 21 h."]')])], { width: '45%' }),
      Col([Box('br-merci-attente', [H('En attendant', 2, 'br-merci-sous'), cb('core/list', { className: 'br-merci-liens' }, [
        `<a href="${URL('realisations')}">Voir nos derniers chantiers</a>`, `<a href="${URL(S.g1)}">Chaudière gaz ou pompe à chaleur : comment choisir</a>`, `<a href="${URL('faq')}">Les questions qu’on nous pose avant la visite</a>`,
      ].map((t) => cb('core/list-item', { content: t })))])], { width: '55%' }),
    ], 'br-merci-bas'),
  ]),
], { menu: false, template: 'page-sans-titre' });

/* ================= Fiches de réalisation (chantiers fictifs) ================= */
const histoire = (titre, date, service, cat, ville, resume, image, blocs) => ({ titre, date, service, categories: [cat], ville, resume, image, markup: serialize(blocs) });
const realisations = [
  histoire('Chaudière en panne un dimanche de décembre, à Fleury-les-Aubrais', '2026-12', S.depannage, 'Dépannage', 'Fleury-les-Aubrais',
    'Plus de chauffage un dimanche matin : la chaudière a repris à 10 h 30, pour le prix annoncé au téléphone.', 'chantier-chaudiere-fleury', [
    H('La demande', 2),
    P('Sylvie a appelé un dimanche à 8 h 15 : sa chaudière gaz s’était arrêtée dans la nuit, la maison était à 14 °C et son mari revenait d’une opération du genou (chantier fictif pour ce site de test). Elle voulait savoir combien ça coûterait avant de laisser entrer quelqu’un.'),
    H('Ce que nous avons fait', 2),
    P(`Nous lui avons annoncé au téléphone 79 € de déplacement et diagnostic, plus 30 % de majoration dominicale, et le prix d’une réparation à partir de 139 € hors pièces. Le technicien est arrivé à 9 h. Le circulateur était bloqué : nous l’avions dans la camionnette, il a été remplacé en trente minutes, la chaudière a été purgée et l’installation remise en pression.`),
    H('Le résultat', 2),
    P(`La chaudière a redémarré à 10 h 30. La facture détaillée a été remise sur place et correspondait au prix annoncé. Sylvie a pris le contrat d’entretien annuel dans la foulée, pour éviter la panne l’hiver suivant. Voir le service ${A('dépannage plomberie et chauffage', S.depannage)}.`),
    Muted('Chantier fictif, avec l’accord de la cliente (fictif).'),
  ]),
  histoire('Une pompe à chaleur à Olivet, avec 4 000 € d’aides déduites', '2026-10', S.pac, 'Pompe à chaleur', 'Olivet',
    'Une chaudière fioul de 25 ans remplacée par une pompe à chaleur air/eau, en trois jours, avec l’aide déduite du devis.', 'chantier-pac-olivet', [
    H('La demande', 2),
    P('Hélène et Bruno vivent à Olivet dans une maison de 110 m² construite en 1985. Leur chaudière avait vingt-cinq ans, leur facture augmentait chaque hiver, et ils hésitaient entre une chaudière gaz neuve et une pompe à chaleur (chantier fictif pour ce site de test).'),
    H('Ce que nous avons fait', 2),
    P(`Nous avons visité la maison, vérifié l’isolation et les radiateurs, et rédigé deux devis comparables avec les aides déduites sur chacun. Ils ont choisi une pompe à chaleur monobloc à 12 900 €, avec une aide MaPrimeRénov’ de 4 000 € (tranche revenus modestes, montant vérifié en novembre 2026). L’unité extérieure a été posée à l’écart de la chambre.`),
    H('Le résultat', 2),
    P(`Le chantier a duré trois jours. Le reste à charge de 8 900 € était écrit sur le devis dès le départ. Le détail du service est sur la page ${A('pompe à chaleur air/eau', S.pac)}, et le guide ${A('aides pompe à chaleur 2026', S.g3)} explique les montants.`),
    Muted('Chantier fictif, avec l’accord des clients (fictif).'),
  ]),
  histoire('Une douche à la place de la baignoire, à Saran', '2026-09', S.sdb, 'Salle de bain', 'Saran',
    'Quatre jours pour remplacer une baignoire par une douche carrelée avec paroi en verre, chantier nettoyé chaque soir.', 'chantier-douche-saran', [
    H('La demande', 2),
    P('Claudine, 71 ans, vit dans une maison de plain-pied à Saran. Enjamber le bord de la baignoire devenait difficile : elle voulait une douche où entrer sans effort, sans refaire toute la salle de bain (chantier fictif pour ce site de test).'),
    H('Ce que nous avons fait', 2),
    P('Nous avons déposé la baignoire, repris l’évacuation, posé un receveur extra-plat avec une membrane d’étanchéité, du carrelage mural gris clair et une paroi en verre sur mesure. Un carreleur partenaire a travaillé avec nous : Claudine n’a eu qu’un interlocuteur, et le chantier était balayé chaque soir.'),
    H('Le résultat', 2),
    P(`Le chantier a duré quatre jours, pour 4 950 € TTC avec une barre d’appui en option. Claudine a retrouvé une salle de bain où elle entre sans enjamber. Voir le service ${A('salle de bain clé en main', S.sdb)} et le guide ${A('remplacer une baignoire par une douche', S.g4)}.`),
    Muted('Chantier fictif, avec l’accord de la cliente (fictif).'),
  ]),
  histoire('Remplacement d’une chaudière de 18 ans, à Saint-Jean-de-la-Ruelle', '2026-11', S.chaudiere, 'Chaudière', 'Saint-Jean-de-la-Ruelle',
    'Une chaudière gaz de 18 ans, deux pannes en deux hivers, remplacée en une journée par une chaudière à condensation.', 'chantier-chaudiere-ruelle', [
    H('La demande', 2),
    P('Nadia et Patrick avaient eu deux pannes de chaudière en deux hivers, avec à chaque fois une pièce différente à changer. Leur chaudière avait dix-huit ans (chantier fictif pour ce site de test). Ils voulaient savoir si elle valait encore la peine d’être réparée.'),
    H('Ce que nous avons fait', 2),
    P(`Nous leur avons donné les deux prix : une réparation à 260 € pour la pièce défaillante, ou une chaudière murale à condensation à 5 100 € posée. Nous leur avons expliqué que la réparation n’empêcherait pas la prochaine panne. Ils ont choisi le remplacement : dépose de l’ancienne, pose, essai de combustion, mise en service.`),
    H('Le résultat', 2),
    P(`Le chantier a duré une journée : le chauffage était coupé entre 9 h et 16 h. Le devis écrit détaillait ce qui était compris et le prix n’a pas bougé. Voir ${A('remplacement de chaudière gaz', S.chaudiere)}.`),
    Muted('Chantier fictif, avec l’accord des clients (fictif).'),
  ]),
  histoire('Une fuite sous l’évier réparée un samedi matin, à Orléans', '2026-11', S.depannage, 'Dépannage', 'Orléans',
    'Une fuite sous l’évier d’une cuisine, un samedi à 9 h : coupée, réparée et nettoyée en une heure, pour 149 €.', 'chantier-fuite-orleans', [
    H('La demande', 2),
    P('Karim a découvert une flaque sous l’évier de sa cuisine un samedi matin, dans un appartement du centre d’Orléans. Il avait coupé l’arrivée d’eau, mais il ne trouvait pas d’où venait la fuite (chantier fictif pour ce site de test).'),
    H('Ce que nous avons fait', 2),
    P('Nous lui avons annoncé un prix de départ à 149 € pour la réparation, plus le diagnostic de 79 € déduit si la réparation nous était confiée. Le technicien est arrivé en quarante minutes. Le siphon était fendu : il a été remplacé avec une pièce de la camionnette, les joints ont été refaits et l’évier a été testé.'),
    H('Le résultat', 2),
    P(`La facture finale était de 149 €, comme annoncé, et le diagnostic de 79 € a été déduit puisque Karim nous confiait la réparation. Le technicien a nettoyé le dessous de l’évier, séché le meuble et laissé à Karim un conseil simple : vérifier une fois par an l’état des flexibles et des siphons sous l’évier, pour repérer une fuite avant qu’elle ne s’installe. Voir ${A('dépannage plomberie et chauffage', S.depannage)}.`),
    Muted('Chantier fictif, avec l’accord du client (fictif).'),
  ]),
  histoire('Un contrat d’entretien pour une chaudière de 9 ans, à Chécy', '2026-09', S.entretien, 'Entretien', 'Chécy',
    'Une visite d’une heure qui a repéré un brûleur encrassé avant l’hiver, et une chaudière qui tourne mieux.', 'chantier-entretien-checy', [
    H('La demande', 2),
    P('Jérôme n’avait jamais fait entretenir sa chaudière gaz de neuf ans, achetée avec sa maison à Chécy. Son assureur lui demandait l’attestation d’entretien (chantier fictif pour ce site de test).'),
    H('Ce que nous avons fait', 2),
    P('Nous avons nettoyé le corps de chauffe, contrôlé la combustion et vérifié les sécurités. Le brûleur était encrassé : nous l’avons nettoyé, ce qui a ramené le rendement à la normale. Jérôme a reçu l’attestation sur place et par e-mail.'),
    H('Le résultat', 2),
    P(`La visite a duré une heure, pour 119 €. Le technicien a expliqué à Jérôme ce qu’il avait vu : l’état du brûleur, la pression du circuit, l’âge probable de la chaudière et ce qu’il faudrait surveiller dans les cinq prochaines années. Sans pression, sans devis forcé. Jérôme a pris le contrat annuel à 129 € pour les années suivantes, et nous le rappelons chaque septembre pour fixer la date. Voir ${A('entretien de chaudière', S.entretien)}.`),
    Muted('Chantier fictif, avec l’accord du client (fictif).'),
  ]),
];

const site = {
  entreprise: {
    name: 'Perrin Chauffage & Plomberie', slogan: 'Plombier chauffagiste à Saint-Jean-de-Braye, près d’Orléans',
    type: 'Plumber', description: 'Plombier chauffagiste à Saint-Jean-de-Braye : dépannage 7j/7, chaudière gaz, pompe à chaleur, salle de bain, entretien. Métropole d’Orléans (entreprise fictive).',
    email: 'contact@perrin-chauffage.example', telephone: TEL,
    street: '14 rue des Artisans', postal_code: '45800', city: 'Saint-Jean-de-Braye', country: 'FR',
    areas: ['Orléans', 'Saint-Jean-de-Braye', 'Fleury-les-Aubrais', 'Olivet', 'Saran', 'Ormes', 'Semoy', 'Chécy', 'Boigny-sur-Bionne', 'La Chapelle-Saint-Mesmin', 'Saint-Jean-de-la-Ruelle', 'Ingré', 'Saint-Denis-en-Val', 'Saint-Jean-le-Blanc'],
    google: GOOGLE, person_name: 'Mathieu Perrin', person_job: 'Gérant',
    avis_note: '4,8', avis_nombre: 94,
    precision_telephone: 'Une personne décroche de 7 h à 21 h, tous les jours', precision_email: 'Réponse sous 48 h', precision_adresse: 'Atelier, rendez-vous sur demande',
    zone_rayon: '15',
    zone_points: [
      'Saint-Jean-de-Braye ; 47.9131 ; 1.9725', 'Orléans ; 47.9029 ; 1.9093 ; 1 h', 'Fleury-les-Aubrais ; 47.9306 ; 1.9217 ; 1 h', 'Olivet ; 47.8628 ; 1.8985 ; 1 h',
      'Saran ; 47.9511 ; 1.8767 ; 1 h', 'Ormes ; 47.9700 ; 1.8800 ; 2 h', 'Semoy ; 47.9307 ; 1.9847 ; 1 h', 'Chécy ; 47.8986 ; 2.0225 ; 1 h',
      'Boigny-sur-Bionne ; 47.9750 ; 1.9400 ; 2 h', 'La Chapelle-Saint-Mesmin ; 47.8794 ; 1.8381 ; 2 h', 'Saint-Jean-de-la-Ruelle ; 47.9183 ; 1.8681 ; 1 h',
      'Ingré ; 47.9211 ; 1.8264 ; 2 h', 'Saint-Denis-en-Val ; 47.8606 ; 1.9728 ; 2 h', 'Saint-Jean-le-Blanc ; 47.8861 ; 1.9275 ; 1 h',
    ].join('\n'),
  },
  legal: {
    raison_sociale: 'Perrin Chauffage & Plomberie SARL (fictive)', forme: 'SARL', siren: '000 000 000 (fictif)',
    siege: '14 rue des Artisans, 45800 Saint-Jean-de-Braye (adresse fictive)', directeur: 'Mathieu Perrin', hebergeur_nom: 'Hébergeur à définir (fictif)', realisation: 'Briise',
  },
  annonces: {
    jours: Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map((n) => [n, { ouvert: true, plages: [['07:00', '21:00'], ['', '']] }])),
    note: 'Dépannage 7 jours sur 7, de 7 h à 21 h. Bureau et devis : lundi au vendredi, 8 h à 12 h et 13 h 30 à 18 h.',
  },
  fonctions: { realisations: true, realisations_nom: 'Réalisations' },
  // Direction « Premium énergie » (canevas, version 2) : noir, orange vif en décor, orange foncé en accent pour tenir le contraste AA.
  couleurs: { fond: '#ffffff', clair: '#ffffff', surface: '#f5f5f5', nuance: '#e7e7e7', texte: '#111111', 'texte-doux': '#555555', accent: '#c2410c', secondaire: '#111111', deco: '#ff5a1f', sombre: '#111111' },
  polices: { titres: 'Geist', texte: 'Geist' },
  entete: 'classique', pied: 'clair', mobile: 'barre', cartes: 'photo-haut', titres: 'tete-lien', angles: 'feuille', photos: 'standard', relief: 'ombre', etiquettes: 'texte', surlignage: 'aplat',
  logo: 'perrin-logo', logo_clair: 'perrin-logo-clair', cta: 'devis', cta_label: 'Devis gratuit', accueil: 'accueil', faq: 'faq', personne: 'a-propos', blog: '',
  liens: { services: 'services' },
  statut: 'publish',
  realisations,
  pages,
};
if (TROP.length) { console.error('Trop long :', TROP); process.exit(1); }
require('fs').writeFileSync(require('path').join(__dirname, 'site-perrin.json'), JSON.stringify(site, null, 1));
const o = {}; pages.forEach((p) => { o[p.slug] = p.markup; }); realisations.forEach((r, i) => { o['histoire-' + i] = r.markup; });
require('fs').mkdirSync(require('path').join(__dirname, '..', 'build'), { recursive: true });
require('fs').writeFileSync(require('path').join(__dirname, '..', 'build', 'perrin_blocs.json'), JSON.stringify({ sections: o, home: '' }));
console.log(pages.length, 'pages ;', pages.map((p) => p.slug).join(', '));
