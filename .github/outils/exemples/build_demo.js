// Maquette de démonstration : Atelier Delorme, salles de bain (entreprise fictive). Sert à tester l'assemblage des sections du thème.
const B = require('../build_br_sections.js');
const K = require('../build_br_kits.js');
const { serialize, Section, Cols, Col, H, P, Lead, Muted, Btn, Btns, Img, Head, Label, Arrow, Short, cb, URL, CTA, ouverture, services, avisSection, chiffresSection, comparaison, etapesImages, ctaPhoto, galerieSection, confiance, zoneListe } = B;
const Details = (q, a) => cb('core/details', { summary: q }, [P(a)]);
const TEL = '02 38 00 45 67';
const faq = (titre, qs) => Section('br-faq', [Cols([
  Col([H(titre, 2), Muted(`Une autre question ? Appelez le ${TEL}.`), Arrow('Poser votre question', CTA)], { width: '38%' }),
  Col(qs.map(([q, a]) => Details(q, a)), { width: '62%' }),
], 'br-split')]);
const blocs = [
  ouverture({ version: 'cote', pastille: 'Salles de bain · Olivet et Orléans', titre: 'Votre salle de bain refaite en', accent: 'dix jours.',
    chapo: 'Douche à la place de la baignoire, salle de bain accessible ou rénovation complète. Un seul interlocuteur, un prix écrit avant de commencer, un chantier balayé chaque soir.',
    second: ['Voir nos réalisations', '#galerie'], atouts: ['Devis gratuit sous 48 h', 'Un seul interlocuteur', 'Garantie 2 ans (fictive)'],
    photos: [['sdb-complete', 'Salle de bain rénovée avec douche à l’italienne et meuble vasque'], ['sdb-douche', 'Douche carrelée avec paroi en verre']], motsPhotos: [], infos: false }),
  confiance([['delai', 'Devis sous 48 h', 'Visite et chiffrage gratuits'], ['garantie', 'Garantie 2 ans', 'Sur la pose et les pièces'], ['local', 'Atelier à Olivet', 'Équipe de quatre personnes'], ['avis', '4,9 sur 5', '61 avis Google (fictifs)']], 'chevauche'),
  services({ version: 'grille', titre: 'Trois façons de refaire votre salle de bain', chapo: 'Chaque formule a un prix de départ affiché et une durée annoncée.', lien: ['Tous nos services', URL('services')], bg: 'surface',
    items: [
      { nom: 'Douche à la place de la baignoire', texte: 'Quatre à cinq jours, dès 4 200 € posée. Plus de place, plus de marche à enjamber.', img: 'sdb-douche-simple', alt: 'Douche à l’italienne remplaçant une baignoire', lien: ['Voir la formule', URL('douche')] },
      { nom: 'Douche accessible', texte: 'Receveur de plain-pied, barre d’appui et siège : rester chez soi plus longtemps. Dès 4 800 €.', img: 'sdb-accessible', alt: 'Douche de plain-pied avec barre d’appui', lien: ['Voir la formule', URL('accessible')] },
      { nom: 'Salle de bain complète', texte: 'Sol, murs, meuble, douche et lumière. Huit à dix jours, dès 8 900 €.', img: 'sdb-propre', alt: 'Salle de bain complète terminée et rangée', lien: ['Voir la formule', URL('complete')] },
    ] }),
  galerieSection({ version: 'mosaique', label: 'En images', titre: 'Des chantiers, vus de près', photos: ['sdb-complete', 'sdb-douche-simple', 'chantier-douche-saran', 'sdb-accessible', 'guide-douche', 'sdb-propre'] }),
  comparaison({ version: 'colonnes', label: 'Pourquoi nous', titre: 'Ce que vous évitez avec nous', chapo: 'Trois habitudes du métier qui agacent, et ce que nous faisons à la place.', tetes: ['Ce qu’on voit souvent', 'Chez Delorme'], photo: 'sdb-interlocuteur', position: 'centre',
    items: [['Un prix « à partir de » qui grimpe à la facture', 'Un devis écrit, poste par poste, tenu jusqu’au bout'], ['Cinq artisans différents, personne à appeler', 'Un seul interlocuteur du premier appel au dernier joint'], ['Des gravats et de la poussière dans toute la maison', 'Chantier protégé et balayé chaque soir']] }),
  chiffresSection({ version: 'bande', label: 'En chiffres', titre: 'Un atelier de quartier depuis 2016', chapo: 'Quatre personnes, un gérant qui répond au téléphone.', items: [['9 ans', 'de salles de bain autour d’Olivet'], ['61 avis', 'note de 4,9 sur 5 (fictif)'], ['2 ans', 'de garantie sur la pose'], ['48 h', 'pour recevoir votre devis']], photo: '', position: 'filet' }),
  etapesImages({ titre: 'De la visite au dernier joint', chapo: 'Quatre étapes, annoncées dès le devis.', bg: 'fond', items: [
    ['etape-appel', 'Gérant au téléphone avec un carnet', 'Tout de suite', 'Vous appelez', 'Vous décrivez votre salle de bain, on vous donne une fourchette de prix.'],
    ['etape-diagnostic', 'Artisan qui mesure une pièce', 'Sous 48 h', 'On vient mesurer', 'Visite gratuite : mesures, état des canalisations, choix des matériaux.'],
    ['etape-devis', 'Devis posé sur une table', 'Sous 5 jours', 'Vous recevez le devis', 'Poste par poste, avec la date de début du chantier.'],
    ['etape-pose', 'Artisan qui pose un carrelage', 'Jour J', 'On rénove', 'Un chantier de 4 à 10 jours selon la formule, nettoyé chaque soir.'],
  ] }),
  avisSection({ version: 'mur', titre: 'Ce qu’en disent nos clients', chapo: 'Note moyenne de 4,9 sur 5, 61 avis Google (fictifs).', lien: ['Lire les avis', '#'], note: false, bg: 'surface',
    items: [
      ['Quatre jours, un seul interlocuteur, la salle de bain nettoyée chaque soir. Rien à redire.', 'Claudine P.', 'Douche, Olivet', 'chantier-douche-saran'],
      ['Mon père peut enfin se doucher seul. La barre d’appui est discrète, on dirait qu’elle a toujours été là.', 'Éric L.', 'Douche accessible, Orléans', 'sdb-accessible'],
      ['Le prix du devis est celui de la facture. C’est rare.', 'Nadia S.', 'Salle de bain complète, Saran', 'sdb-complete'],
      ['Ils ont tout géré, même le carreleur.', 'Julien R.', 'Rénovation, La Chapelle', 'sdb-propre'],
    ] }),
  zoneListe('Zone d’intervention', 'Autour d’Olivet, dans toute la métropole', 'Douze communes à moins d’une demi-heure de l’atelier. Le déplacement est compris.', ['Voir la zone', URL('zone')]),
  faq('Avant de nous appeler', [
    ['Combien coûte une douche à la place de la baignoire ?', 'Dès 4 200 € posée, équipements courants compris (prix fictif). Le devis liste chaque poste.'],
    ['Combien de temps dure le chantier ?', 'Quatre à cinq jours pour une douche, huit à dix pour une salle de bain complète.'],
    ['Le devis est-il gratuit ?', 'Oui, la visite et le devis sont gratuits, sous 48 h.'],
  ]),
  ctaPhoto({ titre: 'Parlons de votre salle de bain', texte: `Appelez le ${TEL} ou laissez votre demande : réponse sous 48 h.`, img: 'sdb-interlocuteur', alt: '' }),
];
const site = { couleurs: { fond: '#fbf8f3', clair: '#ffffff', surface: '#f1ebe1', nuance: '#e2d8c6', texte: '#1f2a26', 'texte-doux': '#55605a', accent: '#1f5c4a', secondaire: '#1f2a26', deco: '#c8a26b', sombre: '#1f2a26' },
  pages: [{ slug: 'accueil-demo', titre: 'Accueil', markup: serialize(K.rythmeTout(blocs.flat())) }] };
require('fs').writeFileSync(require('path').join(__dirname, 'site-demo.json'), JSON.stringify(site, null, 1));
console.log('ok');
