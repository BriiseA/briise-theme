<?php
/**
 * Title: Offre : Prix par catégorie (3 versions)
 * Slug: briise/prix-categories
 * Categories: briise-offre
 * Description: Une vraie liste de prix : chaque ligne a son nom, ses pointillés et son prix, rangée par catégorie (entrées, plats, coupes, couleurs…), avec une formule possible en tête de chaque groupe. Choisissez la forme dans le panneau « Version » : onglets (le visiteur choisit son moment et voit tout sans défiler), menu latéral qui suit le visiteur, ou tout visible en colonnes. Seulement des prix réels ; la liste complète des allergènes se tient à l’accueil du restaurant. Pictos : tapez [végé], [végan], [piment], [piment 2] ou [piment 3] après le nom d’un plat ; la page montre une feuille ou des piments, et une légende s’ajoute sous la carte.
 * Viewport Width: 1400
 */
$briise = briise_theme_entreprise();
?>
<!-- wp:group {"backgroundColor":"fond","align":"full","className":"br-section br-prixcat br-prixcat\u002d\u002donglets","layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull br-section br-prixcat br-prixcat--onglets has-fond-background-color has-background"><!-- wp:group {"className":"br-head","layout":{"type":"default"}} -->
<div class="wp-block-group br-head"><!-- wp:paragraph {"className":"br-label"} -->
<p class="br-label">La carte</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">Les prix, par catégorie</h2>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"br-lead"} -->
<p class="br-lead">Une phrase qui dit ce que le visiteur trouve ici, et ce que les prix comprennent.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-groupes","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-groupes"><!-- wp:group {"className":"br-pc-groupe","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-groupe"><!-- wp:heading {"level":3,"className":"br-pc-groupe-nom"} -->
<h3 class="wp-block-heading br-pc-groupe-nom">Groupe 1</h3>
<!-- /wp:heading -->

<!-- wp:group {"className":"br-pc-formule","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-formule"><!-- wp:group {"className":"br-pc-formule-texte","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-formule-texte"><!-- wp:paragraph {"className":"br-pc-formule-nom"} -->
<p class="br-pc-formule-nom">Nom de la formule</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-muted"} -->
<p class="br-muted">Ce que comprend la formule, en une phrase.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-formule-prix","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-formule-prix"><!-- wp:paragraph {"className":"br-pc-formule-ligne"} -->
<p class="br-pc-formule-ligne"><strong>[prix] €</strong> première option</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-pc-formule-ligne"} -->
<p class="br-pc-formule-ligne"><strong>[prix] €</strong> seconde option</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-cats","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-cats"><!-- wp:group {"className":"br-pc-cat","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-cat"><!-- wp:heading {"level":4,"className":"br-pc-cat-nom"} -->
<h4 class="wp-block-heading br-pc-cat-nom">Première catégorie</h4>
<!-- /wp:heading -->

<!-- wp:group {"className":"br-pc-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-ligne"><!-- wp:paragraph {"className":"br-pc-nom"} -->
<p class="br-pc-nom">Premier élément</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-pc-prix"} -->
<p class="br-pc-prix">[prix] €</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-muted br-pc-desc"} -->
<p class="br-muted br-pc-desc">Une courte description.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-ligne"><!-- wp:paragraph {"className":"br-pc-nom"} -->
<p class="br-pc-nom">Autre élément</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-pc-prix"} -->
<p class="br-pc-prix">[prix] €</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-muted br-pc-desc"} -->
<p class="br-muted br-pc-desc">Une courte description.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-cat","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-cat"><!-- wp:heading {"level":4,"className":"br-pc-cat-nom"} -->
<h4 class="wp-block-heading br-pc-cat-nom">Deuxième catégorie</h4>
<!-- /wp:heading -->

<!-- wp:group {"className":"br-pc-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-ligne"><!-- wp:paragraph {"className":"br-pc-nom"} -->
<p class="br-pc-nom">Deuxième élément</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-pc-prix"} -->
<p class="br-pc-prix">[prix] €</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-muted br-pc-desc"} -->
<p class="br-muted br-pc-desc">Une courte description.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-ligne"><!-- wp:paragraph {"className":"br-pc-nom"} -->
<p class="br-pc-nom">Autre élément</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-pc-prix"} -->
<p class="br-pc-prix">[prix] €</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-muted br-pc-desc"} -->
<p class="br-muted br-pc-desc">Une courte description.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-cat","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-cat"><!-- wp:heading {"level":4,"className":"br-pc-cat-nom"} -->
<h4 class="wp-block-heading br-pc-cat-nom">Troisième catégorie</h4>
<!-- /wp:heading -->

<!-- wp:group {"className":"br-pc-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-ligne"><!-- wp:paragraph {"className":"br-pc-nom"} -->
<p class="br-pc-nom">Troisième élément</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-pc-prix"} -->
<p class="br-pc-prix">[prix] €</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-muted br-pc-desc"} -->
<p class="br-muted br-pc-desc">Une courte description.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-ligne"><!-- wp:paragraph {"className":"br-pc-nom"} -->
<p class="br-pc-nom">Autre élément</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-pc-prix"} -->
<p class="br-pc-prix">[prix] €</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-muted br-pc-desc"} -->
<p class="br-muted br-pc-desc">Une courte description.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-groupe","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-groupe"><!-- wp:heading {"level":3,"className":"br-pc-groupe-nom"} -->
<h3 class="wp-block-heading br-pc-groupe-nom">Groupe 2</h3>
<!-- /wp:heading -->

<!-- wp:group {"className":"br-pc-cats","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-cats"><!-- wp:group {"className":"br-pc-cat","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-cat"><!-- wp:heading {"level":4,"className":"br-pc-cat-nom"} -->
<h4 class="wp-block-heading br-pc-cat-nom">Première catégorie</h4>
<!-- /wp:heading -->

<!-- wp:group {"className":"br-pc-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-ligne"><!-- wp:paragraph {"className":"br-pc-nom"} -->
<p class="br-pc-nom">Premier élément</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-pc-prix"} -->
<p class="br-pc-prix">[prix] €</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-muted br-pc-desc"} -->
<p class="br-muted br-pc-desc">Une courte description.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-ligne"><!-- wp:paragraph {"className":"br-pc-nom"} -->
<p class="br-pc-nom">Autre élément</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-pc-prix"} -->
<p class="br-pc-prix">[prix] €</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-muted br-pc-desc"} -->
<p class="br-muted br-pc-desc">Une courte description.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-cat","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-cat"><!-- wp:heading {"level":4,"className":"br-pc-cat-nom"} -->
<h4 class="wp-block-heading br-pc-cat-nom">Deuxième catégorie</h4>
<!-- /wp:heading -->

<!-- wp:group {"className":"br-pc-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-ligne"><!-- wp:paragraph {"className":"br-pc-nom"} -->
<p class="br-pc-nom">Deuxième élément</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-pc-prix"} -->
<p class="br-pc-prix">[prix] €</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-muted br-pc-desc"} -->
<p class="br-muted br-pc-desc">Une courte description.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-ligne"><!-- wp:paragraph {"className":"br-pc-nom"} -->
<p class="br-pc-nom">Autre élément</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-pc-prix"} -->
<p class="br-pc-prix">[prix] €</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-muted br-pc-desc"} -->
<p class="br-muted br-pc-desc">Une courte description.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-cat","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-cat"><!-- wp:heading {"level":4,"className":"br-pc-cat-nom"} -->
<h4 class="wp-block-heading br-pc-cat-nom">Troisième catégorie</h4>
<!-- /wp:heading -->

<!-- wp:group {"className":"br-pc-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-ligne"><!-- wp:paragraph {"className":"br-pc-nom"} -->
<p class="br-pc-nom">Troisième élément</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-pc-prix"} -->
<p class="br-pc-prix">[prix] €</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-muted br-pc-desc"} -->
<p class="br-muted br-pc-desc">Une courte description.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-ligne"><!-- wp:paragraph {"className":"br-pc-nom"} -->
<p class="br-pc-nom">Autre élément</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-pc-prix"} -->
<p class="br-pc-prix">[prix] €</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-muted br-pc-desc"} -->
<p class="br-muted br-pc-desc">Une courte description.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-groupe","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-groupe"><!-- wp:heading {"level":3,"className":"br-pc-groupe-nom"} -->
<h3 class="wp-block-heading br-pc-groupe-nom">Groupe 3</h3>
<!-- /wp:heading -->

<!-- wp:group {"className":"br-pc-cats","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-cats"><!-- wp:group {"className":"br-pc-cat","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-cat"><!-- wp:heading {"level":4,"className":"br-pc-cat-nom"} -->
<h4 class="wp-block-heading br-pc-cat-nom">Première catégorie</h4>
<!-- /wp:heading -->

<!-- wp:group {"className":"br-pc-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-ligne"><!-- wp:paragraph {"className":"br-pc-nom"} -->
<p class="br-pc-nom">Premier élément</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-pc-prix"} -->
<p class="br-pc-prix">[prix] €</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-muted br-pc-desc"} -->
<p class="br-muted br-pc-desc">Une courte description.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-ligne"><!-- wp:paragraph {"className":"br-pc-nom"} -->
<p class="br-pc-nom">Autre élément</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-pc-prix"} -->
<p class="br-pc-prix">[prix] €</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-muted br-pc-desc"} -->
<p class="br-muted br-pc-desc">Une courte description.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-cat","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-cat"><!-- wp:heading {"level":4,"className":"br-pc-cat-nom"} -->
<h4 class="wp-block-heading br-pc-cat-nom">Deuxième catégorie</h4>
<!-- /wp:heading -->

<!-- wp:group {"className":"br-pc-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-ligne"><!-- wp:paragraph {"className":"br-pc-nom"} -->
<p class="br-pc-nom">Deuxième élément</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-pc-prix"} -->
<p class="br-pc-prix">[prix] €</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-muted br-pc-desc"} -->
<p class="br-muted br-pc-desc">Une courte description.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-ligne"><!-- wp:paragraph {"className":"br-pc-nom"} -->
<p class="br-pc-nom">Autre élément</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-pc-prix"} -->
<p class="br-pc-prix">[prix] €</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-muted br-pc-desc"} -->
<p class="br-muted br-pc-desc">Une courte description.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-cat","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-cat"><!-- wp:heading {"level":4,"className":"br-pc-cat-nom"} -->
<h4 class="wp-block-heading br-pc-cat-nom">Troisième catégorie</h4>
<!-- /wp:heading -->

<!-- wp:group {"className":"br-pc-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-ligne"><!-- wp:paragraph {"className":"br-pc-nom"} -->
<p class="br-pc-nom">Troisième élément</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-pc-prix"} -->
<p class="br-pc-prix">[prix] €</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-muted br-pc-desc"} -->
<p class="br-muted br-pc-desc">Une courte description.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-pc-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-pc-ligne"><!-- wp:paragraph {"className":"br-pc-nom"} -->
<p class="br-pc-nom">Autre élément</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-pc-prix"} -->
<p class="br-pc-prix">[prix] €</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-muted br-pc-desc"} -->
<p class="br-muted br-pc-desc">Une courte description.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:paragraph {"className":"br-muted"} -->
<p class="br-muted">Prix nets, TTC. Une précision utile : boissons exclues, allergènes, mise à jour de la carte.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->
