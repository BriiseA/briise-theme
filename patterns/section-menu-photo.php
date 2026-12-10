<?php
/**
 * Title: Offre : Formules avec grande photo
 * Slug: briise/menu-photo
 * Categories: briise-offre
 * Description: Une grande photo d’un plat ou d’un produit, et à côté la liste de vos formules : nom, ce qui est compris, prix, une précision facultative. Fond uni, texte foncé, deux boutons. Pour un restaurant, un salon, un traiteur, tout métier qui vend des formules.
 * Viewport Width: 1400
 */
$briise = briise_theme_entreprise();
?>
<!-- wp:group {"backgroundColor":"fond","align":"full","className":"br-section br-menu-photo-section","layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull br-section br-menu-photo-section has-fond-background-color has-background"><!-- wp:columns {"verticalAlignment":"center","className":"br-split"} -->
<div class="wp-block-columns are-vertically-aligned-center br-split"><!-- wp:column {"verticalAlignment":"center","width":"42%"} -->
<div class="wp-block-column is-vertically-aligned-center" style="flex-basis:42%"><!-- wp:group {"className":"br-menu-photo","layout":{"type":"default"}} -->
<div class="wp-block-group br-menu-photo"><!-- wp:image {"aspectRatio":"4/5","scale":"cover","sizeSlug":"full","linkDestination":"none","className":"is-style-br-arrondi"} -->
<figure class="wp-block-image size-full is-style-br-arrondi"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/images/sections/plat-midi.svg' ) ); ?>" alt="Photo du plat du moment : décrivez-le" style="aspect-ratio:4/5;object-fit:cover"/></figure>
<!-- /wp:image --></div>
<!-- /wp:group --></div>
<!-- /wp:column -->

<!-- wp:column {"verticalAlignment":"center","width":"58%"} -->
<div class="wp-block-column is-vertically-aligned-center" style="flex-basis:58%"><!-- wp:paragraph {"className":"br-label"} -->
<p class="br-label">Nos formules</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">Un choix pour chaque envie</h2>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"br-lead"} -->
<p class="br-lead">Une phrase sur ce qui est compris dans les prix.</p>
<!-- /wp:paragraph -->

<!-- wp:group {"className":"br-menu-liste","layout":{"type":"default"}} -->
<div class="wp-block-group br-menu-liste"><!-- wp:group {"className":"br-menu-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-menu-ligne"><!-- wp:group {"className":"br-menu-tete","layout":{"type":"default"}} -->
<div class="wp-block-group br-menu-tete"><!-- wp:paragraph {"className":"br-menu-nom"} -->
<p class="br-menu-nom">Première formule</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-menu-prix"} -->
<p class="br-menu-prix">00 €</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-menu-bas","layout":{"type":"default"}} -->
<div class="wp-block-group br-menu-bas"><!-- wp:paragraph {"className":"br-menu-detail"} -->
<p class="br-menu-detail">Ce qui est compris, en quelques mots</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-menu-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-menu-ligne"><!-- wp:group {"className":"br-menu-tete","layout":{"type":"default"}} -->
<div class="wp-block-group br-menu-tete"><!-- wp:paragraph {"className":"br-menu-nom"} -->
<p class="br-menu-nom">Deuxième formule</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-menu-prix"} -->
<p class="br-menu-prix">00 €</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-menu-bas","layout":{"type":"default"}} -->
<div class="wp-block-group br-menu-bas"><!-- wp:paragraph {"className":"br-menu-detail"} -->
<p class="br-menu-detail">Ce qui est compris, en quelques mots</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-chip"} -->
<p class="br-chip">Précision</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-menu-ligne","layout":{"type":"default"}} -->
<div class="wp-block-group br-menu-ligne"><!-- wp:group {"className":"br-menu-tete","layout":{"type":"default"}} -->
<div class="wp-block-group br-menu-tete"><!-- wp:paragraph {"className":"br-menu-nom"} -->
<p class="br-menu-nom">Troisième formule</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-menu-prix"} -->
<p class="br-menu-prix">00 €</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-menu-bas","layout":{"type":"default"}} -->
<div class="wp-block-group br-menu-bas"><!-- wp:paragraph {"className":"br-menu-detail"} -->
<p class="br-menu-detail">Ce qui est compris, en quelques mots</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:buttons -->
<div class="wp-block-buttons"><!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( $briise['cta_url'] ); ?>">Voir la carte complète</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:column --></div>
<!-- /wp:columns --></div>
<!-- /wp:group -->
