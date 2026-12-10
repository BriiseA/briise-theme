// Catalogue : toutes les versions de toutes les familles de sections, avec le contenu fictif de l'Atelier Delorme.
const B = require('../build_br_sections.js');
const fs = require('fs');
const { S, serialize, ouverture, services, avisSection, chiffresSection, comparaison, galerieSection, logosSection, avantApresSection, situations, confiance, URL } = B;
const fam = JSON.parse(fs.readFileSync('../../../inc/familles.json', 'utf8')).familles;
const out = [];
const push = (f, v, markup) => out.push({ fam: f, famNom: fam[f].nom, version: v, nom: fam[f].variantes[v][0], desc: fam[f].variantes[v][1], markup });
const ser = (b) => serialize(Array.isArray(b) ? b : [b]);
// Remplace des textes d'exemple, dans l'ordre (chaque paire remplace la première occurrence restante).
const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '[ \u00a0\u202f]');
const sub = (m, pairs) => { for (const [a, b] of pairs) { const re = new RegExp(esc(a)); if (!re.test(m)) throw new Error('introuvable: ' + a); m = m.replace(re, () => B.fr(b)); } return m; };
const classe = (m, c, v0, v) => m.split(`${c}\\u002d\\u002d${v0}`).join(`${c}\\u002d\\u002d${v}`).split(`${c}--${v0}`).join(`${c}--${v}`);
const versions = (f) => Object.keys(fam[f].variantes);
const TEL = '02 38 00 45 67';

// Ouverture
const OUV = { pastille: 'Salles de bain · Olivet et Orléans', titre: 'Votre salle de bain refaite en', accent: 'dix jours.', chapo: 'Douche à la place de la baignoire, salle de bain accessible ou rénovation complète. Un seul interlocuteur, un prix écrit avant de commencer, un chantier balayé chaque soir.', second: ['Voir nos réalisations', '#galerie'], atouts: ['Devis gratuit sous 48 h', 'Un seul interlocuteur', 'Garantie 2 ans (fictive)'],
  photos: [['sdb-complete', 'Salle de bain rénovée avec meuble vasque'], ['sdb-douche', 'Douche carrelée avec paroi en verre'], ['sdb-douche-simple', 'Douche à l’italienne'], ['sdb-accessible', 'Douche accessible de plain-pied']], motsPhotos: ['sdb-douche-simple', 'sdb-propre'], infos: false };
for (const v of versions('ouverture')) push('ouverture', v, ser(ouverture({ version: v, ...OUV })));

// Services
const SERV = { titre: 'Trois façons de refaire votre salle de bain', chapo: 'Chaque formule a un prix de départ affiché et une durée annoncée.', lien: ['Tous nos services', URL('services')], items: [
  { nom: 'Douche à la place de la baignoire', texte: 'Quatre à cinq jours, dès 4 200 € posée. Plus de place, plus de marche à enjamber.', img: 'sdb-douche-simple', alt: 'Douche à l’italienne', lien: ['Voir la formule', URL('douche')] },
  { nom: 'Douche accessible', texte: 'Receveur de plain-pied, barre d’appui et siège. Dès 4 800 €.', img: 'sdb-accessible', alt: 'Douche de plain-pied', lien: ['Voir la formule', URL('accessible')] },
  { nom: 'Salle de bain complète', texte: 'Sol, murs, meuble, douche et lumière. Huit à dix jours, dès 8 900 €.', img: 'sdb-propre', alt: 'Salle de bain complète', lien: ['Voir la formule', URL('complete')] },
  { nom: 'Meuble vasque sur mesure', texte: 'Dimensionné à votre pièce, posé et raccordé. Dès 1 400 €.', img: 'sdb-complete', alt: 'Meuble vasque', lien: ['Voir la formule', URL('meuble')] } ] };
for (const v of versions('services')) push('services', v, ser(services({ version: v, ...SERV })));

// Avis
const AV = [['Quatre jours, un seul interlocuteur, la salle de bain nettoyée chaque soir. Rien à redire.', 'Claudine P.', 'Douche, Olivet', 'chantier-douche-saran'], ['Mon père peut enfin se doucher seul. La barre d’appui est discrète.', 'Éric L.', 'Douche accessible, Orléans', 'sdb-accessible'], ['Le prix du devis est celui de la facture. C’est rare.', 'Nadia S.', 'Salle de bain complète, Saran', 'sdb-complete'], ['Ils ont tout géré, même le carreleur.', 'Julien R.', 'Rénovation, La Chapelle', 'sdb-propre']];
for (const v of versions('avis')) push('avis', v, ser(avisSection({ version: v, titre: 'Ce qu’en disent nos clients', chapo: 'Note moyenne de 4,9 sur 5, 61 avis Google (fictifs).', items: AV })));

// Chiffres
const CH = [['9 ans', 'de salles de bain autour d’Olivet'], ['61 avis', 'note de 4,9 sur 5 (fictif)'], ['2 ans', 'de garantie sur la pose'], ['48 h', 'pour recevoir votre devis']];
for (const v of versions('chiffres')) push('chiffres', v, ser(chiffresSection({ version: v, titre: 'Un atelier de quartier depuis 2016', chapo: 'Quatre personnes, un gérant qui répond au téléphone.', items: CH, photo: 'sdb-interlocuteur' })));

// Comparaison
for (const v of versions('comparaison')) push('comparaison', v, ser(comparaison({ version: v, titre: 'Ce que vous évitez avec nous', chapo: 'Trois habitudes du métier qui agacent, et ce que nous faisons à la place.', tetes: ['Ce qu’on voit souvent', 'Chez Delorme'], photo: 'sdb-interlocuteur',
  items: [['Un prix « à partir de » qui grimpe à la facture', 'Un devis écrit, poste par poste, tenu jusqu’au bout'], ['Cinq artisans différents, personne à appeler', 'Un seul interlocuteur du premier appel au dernier joint'], ['Des gravats et de la poussière dans toute la maison', 'Chantier protégé et balayé chaque soir']] })));

// Galerie
for (const v of versions('galerie')) push('galerie', v, ser(galerieSection({ version: v, titre: 'Des chantiers, vus de près', photos: ['sdb-complete', 'sdb-douche-simple', 'chantier-douche-saran', 'sdb-accessible', 'guide-douche', 'sdb-propre'] })));

// Logos, avant/après
for (const v of versions('logos')) push('logos', v, ser(logosSection({ version: v, label: 'Nos fournisseurs et labels' })));
for (const v of versions('avant-apres')) push('avant-apres', v, ser(avantApresSection({ version: v, titre: 'Une baignoire devenue douche, en quatre jours', chapo: 'Salle de bain de 4 m² à Saran : plus de place, plus de marche.' })));

// Engagements
const ENG = [['delai', 'Devis sous 48 h', 'Visite et chiffrage gratuits'], ['garantie', 'Garantie 2 ans', 'Sur la pose et les pièces'], ['local', 'Atelier à Olivet', 'Équipe de quatre personnes'], ['avis', '4,9 sur 5', '61 avis Google (fictifs)']];
for (const v of versions('engagements')) push('engagements', v, ser(confiance(ENG, v)));

// Où en êtes-vous
const SIT = [['maison', 'Ma salle de bain est vieillissante, je ne sais pas par où commencer.', 'Une visite gratuite et un devis écrit, poste par poste.', 'Dès 8 900 €', 'Voir la rénovation complète', URL('complete'), 'sdb-propre'], ['fleches', 'La baignoire est trop haute, je veux une douche.', 'Remplacée en quatre à cinq jours, sans refaire toute la pièce.', 'Dès 4 200 €', 'Voir la douche', URL('douche'), 'sdb-douche-simple'], ['coeur', 'Un proche a du mal à se doucher.', 'Receveur de plain-pied, barre d’appui, siège. Aides possibles.', 'Dès 4 800 €', 'Voir la douche accessible', URL('accessible'), 'sdb-accessible'], ['horloge', 'Je dois faire vite, pour une vente ou une arrivée.', 'Une salle de bain en dix jours, la date écrite sur le devis.', 'Sur devis', 'Demander un devis', '#', 'sdb-complete']];
for (const v of versions('ouenetes')) push('ouenetes', v, ser(situations({ label: 'Par où commencer', titre: 'Où en êtes-vous ?', chapo: 'Choisissez la phrase qui vous ressemble : vous voyez ce qui vous servira, et ce que ça coûte.', items: SIT, version: v })));

// Familles construites à partir du modèle du thème, textes remplacés
const base = (slug) => S[slug].markup;
const bg = (m, c) => m;
// Étapes
const ETA = [['Vous appelez', 'Vous décrivez votre salle de bain, on vous donne une fourchette de prix.', 'Tout de suite'], ['On vient mesurer', 'Visite gratuite : mesures, canalisations, choix des matériaux.', 'Sous 48 h'], ['Vous recevez le devis', 'Poste par poste, avec la date de début du chantier.', 'Sous 5 jours'], ['On rénove', 'Un chantier de 4 à 10 jours selon la formule, nettoyé chaque soir.', 'Jour J']];
{ let m0 = base('etapes');
  // le modèle a trois étapes : on en ajoute une quatrième en dupliquant la dernière avant d'écrire les textes
  const g = /<!-- wp:group \{"className":"br-fil-etape[\s\S]*?<!-- \/wp:group -->\s*(?=<!-- \/wp:group -->)/g;
  const blocs = m0.match(/<!-- wp:group \{"className":"br-fil-etape"[\s\S]*?\n<!-- \/wp:group -->/g);
  for (const v of versions('deroule')) {
    let m = classe(m0, 'br-deroule', 'frise', v);
    if (blocs && blocs.length === 3) { const dern = blocs[2]; m = m.replace(dern, dern + '\n\n' + dern.replace('>3<', '>4<')); }
    const pairs = [['Comment ça se passe', 'De la visite au dernier joint'], ['Trois étapes, sans surprise', 'Quatre étapes, annoncées dès le devis']];
    ETA.forEach(([t, d, du], i) => { const g0 = [['Vous nous contactez', 'Nous faisons le point', 'Nous réalisons'][i] || 'Nous réalisons', ['Par téléphone ou par le formulaire. Nous répondons sous 24 heures ouvrées.', 'Un échange pour comprendre votre besoin, puis une proposition claire et détaillée.', 'Aux dates convenues, avec un interlocuteur unique du début à la fin.'][i] || 'Aux dates convenues, avec un interlocuteur unique du début à la fin.', ['Réponse sous 24 h', 'Premier échange offert', 'Délai annoncé à l’avance'][i] || 'Délai annoncé à l’avance']; pairs.push([g0[0], t], [g0[1], d], [g0[2], du]); });
    let mm = m; try { mm = sub(m, pairs); } catch (e) { mm = m; }
    push('deroule', v, mm.split('{{CTA_LABEL}}').join('Devis gratuit'));
  } }
// Questions
const QS = [['Combien de temps dure un chantier ?', 'Quatre à cinq jours pour une douche, huit à dix jours pour une salle de bain complète. La date de fin figure sur le devis.'], ['Le prix du devis peut-il changer ?', 'Non, sauf si vous ajoutez un poste. Le devis est écrit poste par poste et tenu jusqu’au bout.'], ['Puis-je rester chez moi pendant les travaux ?', 'Oui. Le chantier est protégé et balayé chaque soir, et l’eau est rétablie en fin de journée.'], ['Existe-t-il des aides pour une douche accessible ?', 'Oui, selon votre situation : nous vous indiquons les dossiers à monter. Appelez le ' + TEL + '.'], ['Intervenez-vous à Orléans ?', 'Oui, à Orléans et dans les douze communes autour d’Olivet. Le déplacement est compris.']];
{ for (const v of versions('questions')) { let m = classe(base('faq'), 'br-questions', 'cote', v);
    m = sub(m, [['Questions fréquentes', 'Questions fréquentes'], ['Vos questions, nos réponses', 'Ce que l’on nous demande avant un chantier'], ['Vous ne trouvez pas votre réponse ?', 'Une autre question ? Appelez le ' + TEL + '.'], ['Posez-nous la question', 'Poser votre question']]);
    const gen = ['Une question que vos clients posent souvent ?', 'Combien de temps faut-il compter ?', 'Quels sont vos tarifs ?', 'Intervenez-vous dans ma ville ?', 'Comment se passe le paiement ?'];
    const gena = ['Une réponse directe en deux ou trois phrases. Commencez par oui ou par non quand c’est possible.', 'Donnez un délai concret, même approximatif : c’est l’une des premières choses que l’on cherche.', 'Une fourchette honnête vaut mieux que « sur demande » seul. Renvoyez vers la page des tarifs si elle existe.', 'Citez les villes ou le rayon couvert, ou dites si tout se fait à distance. C’est aussi utile pour le référencement local.', 'Moyens acceptés, acompte éventuel, échéances.'];
    const pr = []; QS.forEach(([q, a], i) => { pr.push([gen[i], q], [gena[i], a]); });
    push('questions', v, sub(m, pr)); } }
// Personne
for (const v of versions('personne')) { let m = classe(base('dirigeant'), 'br-personne', 'gauche', v);
  m = sub(m, [['{{IMG:portrait}}', '{{IMG:etape-appel}}'], ['Qui suis-je', 'Le gérant'], ['Prénom Nom, votre métier', 'Marc Delorme, salle de bain depuis 2016'], ['Une phrase forte sur votre approche, celle que vous diriez à un client au premier rendez-vous.', 'Votre salle de bain finie à la date promise, au prix du devis.'], ['Votre parcours en quelques lignes : formation, années d’expérience, ce qui vous a amené à ce métier. Parlez au client : ce qui compte pour lui, c’est ce que votre parcours lui apporte.', 'Plombier puis carreleur, j’ai monté l’atelier à Olivet pour que le client n’ait qu’un seul interlocuteur. C’est moi qui réponds au téléphone et qui viens mesurer.'], ['En savoir plus sur mon parcours', 'Faire connaissance']]);
  push('personne', v, m); }
// Équipe
for (const v of versions('equipe')) { let m = classe(base('equipe'), 'br-equipe', 'grille', v);
  const noms = [['Marc Delorme', 'Gérant, carreleur', 'etape-appel'], ['Sophie Bernard', 'Conductrice de travaux', 'etape-diagnostic'], ['Karim Aït', 'Plombier', 'etape-pose'], ['Louis Petit', 'Poseur', 'equipe-chantier']];
  noms.forEach(([n]) => { m = m.replace(/Portrait de Pr[ée]nom Nom/, 'Portrait de ' + n); });
  m = sub(m, [['L’équipe', 'L’équipe'], ['Les personnes qui vous accompagnent', 'Quatre personnes, toujours les mêmes chez vous'], ...noms.flatMap(([n, r]) => [['Prénom Nom', n], ['Rôle ou spécialité', r]]), ['{{IMG:carre}}', '{{IMG:' + noms[0][2] + '}}'], ['{{IMG:carre-2}}', '{{IMG:' + noms[1][2] + '}}'], ['{{IMG:carre-3}}', '{{IMG:' + noms[2][2] + '}}'], ['{{IMG:portrait}}', '{{IMG:' + noms[3][2] + '}}']]);
  push('equipe', v, m); }
// Formules
const FOR = [['Douche', '4 200', 'Remplacement de la baignoire, en quatre à cinq jours.', ['Dépose et évacuation', 'Receveur et paroi', 'Carrelage des murs']], ['Douche accessible', '4 800', 'Le plus choisi : receveur de plain-pied, barre d’appui, siège.', ['Receveur extra-plat', 'Barre d’appui et siège', 'Aides : dossier monté avec vous']], ['Salle de bain complète', '8 900', 'Sol, murs, meuble, douche et lumière, en huit à dix jours.', ['Tout ce qui précède', 'Meuble vasque et miroir', 'Éclairage et ventilation']]];
for (const v of versions('formules')) { let m = classe(base('tarifs-cartes'), 'br-formules', 'cartes', v);
  const pr = [['Tarifs', 'Tarifs'], ['Des prix clairs, sans surprise', 'Trois formules, des prix posés']];
  const gen = [['Première formule', 'Formule la plus choisie', 'Formule complète']];
  FOR.forEach(([n, p, d, l], i) => { pr.push([['Première formule', 'Formule la plus choisie', 'Formule complète'][i], n], ['[prix]', p], ['Une phrase sur ce que comprend cette formule.', d], ['Ce qui est inclus', l[0]], ['Un deuxième élément', l[1]], ['Un troisième élément', l[2]], ['Choisir cette formule', 'Demander un devis']); });
  push('formules', v, sub(m, pr)); }
// Appel
for (const v of versions('appel')) { let m = classe(base('bandeau-cta'), 'br-appel', 'bandeau', v);
  m = sub(m, [['Une question, un projet ?', 'Votre salle de bain, prête en dix jours ?'], ['Une phrase qui lève le dernier frein : réponse rapide, premier échange sans engagement, prix annoncé à l’avance.', 'Devis gratuit sous 48 h, prix écrit avant de commencer. Appelez le ' + TEL + ' ou écrivez-nous.']]);
  push('appel', v, m.split('{{CTA_LABEL}}').join('Devis gratuit')); }
// Réalisations (liste dynamique : cartes statiques de démonstration)
for (const v of versions('realisations')) { let m = classe(base('realisations'), 'br-projets', 'grille', v);
  m = sub(m, [['Nos dernières réalisations', 'Nos dernières salles de bain']]);
  push('realisations', v, m); }
fs.writeFileSync('/home/claude/cat/sections.json', JSON.stringify(out, null, 1));
console.log(out.length, 'versions');
const par = {}; out.forEach((o) => par[o.fam] = (par[o.fam] || 0) + 1); console.log(par);
