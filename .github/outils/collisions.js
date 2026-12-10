#!/usr/bin/env node
// Contrôle des collisions de classes : une classe ajoutée à la main sur une section d'un site
// (ex. « br-histoire ») reprend toutes les règles du thème qui portent déjà ce nom, et la section
// se met à changer de forme sans raison. Ce contrôle repère ces classes avant la livraison.
//
// Usage : node collisions.js exemples/site-client.json [autre.json …]
// Sortie : code 1 s'il y a au moins une collision.
const fs = require('fs');
const path = require('path');

const racine = path.resolve(__dirname, '..', '..');
const lire = (f) => fs.readFileSync(f, 'utf8');

// 1. Toutes les classes que le thème stylise : theme.json (champ styles.css) et assets/css/*.css.
function classesDuThemeCss() {
  let css = '';
  try { css += JSON.parse(lire(path.join(racine, 'theme.json'))).styles.css || ''; } catch (e) { /* theme.json absent */ }
  const dossier = path.join(racine, 'assets', 'css');
  for (const f of fs.readdirSync(dossier)) if (f.endsWith('.css')) css += '\n' + lire(path.join(dossier, f));
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const noms = new Set();
  // Seulement les sélecteurs (avant « { »), pas les valeurs ni les noms de variables.
  for (const bloc of css.split('{')) {
    const sel = bloc.split('}').pop();
    for (const m of sel.matchAll(/\.(br-[a-z0-9_-]+)/g)) noms.add(m[1]);
  }
  return noms;
}

// 2. Les classes que les modèles du thème ont le droit de porter sur leur racine : celles des
//    sections livrées (br_sections.json) et des familles (familles.json : classe de base + versions).
function classesAutorisees() {
  const ok = new Set(['br-section', 'br-hero', 'br-reveal', 'br-tete']);
  try {
    const sections = JSON.parse(lire(path.join(__dirname, 'build', 'br_sections.json')));
    for (const s of Object.values(sections)) for (const c of racines(s.markup)) c.forEach((x) => ok.add(x));
  } catch (e) { /* pas encore généré : seules les familles comptent */ }
  try {
    const f = JSON.parse(lire(path.join(racine, 'inc', 'familles.json')));
    for (const fam of Object.values(f.familles || {})) {
      ok.add(fam.classe);
      for (const v of Object.keys(fam.variantes || {})) ok.add(`${fam.classe}--${v}`);
      for (const o of Object.keys(fam.options || {})) ok.add(`${fam.classe}--${o}`);
    }
  } catch (e) { /* familles.json absent */ }
  return ok;
}

// Classes de la racine de chaque bloc de premier niveau (sections) d'un balisage.
function* racines(markup) {
  for (const m of markup.matchAll(/<!-- wp:group (\{[^\n]*?\}) -->\s*\n<div class="([^"]+)"/g)) {
    if (/"align":"full"/.test(m[1])) yield m[2].split(/\s+/).filter((c) => c.startsWith('br-'));
  }
}

const utilitaires = /^br-(titre|fond|grain|fleches|sur|surlignage|angles|photos|relief|etiquettes|capitales)(--|$)/;
// Classes du thème qu'un site a le droit de reprendre sur une section (page d'article, par exemple).
const voulues = new Set(['br-article']);
// Les modificateurs (« br-ouv--centre ») sont des options du thème faites pour être ajoutées : jamais signalés.
// Seules les classes de base (« br-histoire », « br-compris ») sont des composants qui se télescopent.
const estModificateur = (c) => c.includes('--');

function controler(fichier, themeCss, autorisees) {
  const site = JSON.parse(lire(fichier));
  const pages = [...(site.pages || []).map((p) => [p.slug, p.markup || '']), ['accueil', typeof site.accueil === 'string' ? site.accueil : '']];
  const trouves = [];
  for (const [slug, markup] of pages) {
    for (const classes of racines(markup)) {
      for (const c of classes) {
        if (autorisees.has(c) || utilitaires.test(c) || voulues.has(c) || estModificateur(c)) continue;
        if (themeCss.has(c)) trouves.push({ page: slug, classe: c });
      }
    }
  }
  return trouves;
}

const fichiers = process.argv.slice(2);
if (!fichiers.length) {
  console.error('Usage : node collisions.js site-client.json [autre.json …]');
  process.exit(2);
}
const themeCss = classesDuThemeCss();
const autorisees = classesAutorisees();
let total = 0;
for (const f of fichiers) {
  const t = controler(f, themeCss, autorisees);
  total += t.length;
  if (!t.length) console.log(`${path.basename(f)} : aucune collision`);
  for (const x of t) console.log(`${path.basename(f)} · page « ${x.page} » : la classe de section « ${x.classe} » existe déjà dans le thème, elle en reprendrait les règles. Renommez-la (ex. « ${x.classe}-site »).`);
}
process.exit(total ? 1 : 0);
