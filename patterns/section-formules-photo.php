<?php
/**
 * Title: Offre : Formules en cartes avec photo
 * Slug: briise/formules-photo
 * Categories: briise-offre
 * Description: Trois formules (ou deux, ou quatre) en cartes : une photo, le nom, le prix et ce qui est compris. Pour un menu de groupe, un forfait, une prestation à plusieurs niveaux. Seulement des prix réels.
 * Viewport Width: 1400
 */
$briise = briise_theme_entreprise();
?>
<!-- wp:group {"backgroundColor":"surface","align":"full","className":"br-section br-formules-photo br-titre\u002d\u002dcentre","layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull br-section br-formules-photo br-titre--centre has-surface-background-color has-background"><!-- wp:group {"className":"br-head","layout":{"type":"default"}} -->
<div class="wp-block-group br-head"><!-- wp:paragraph {"className":"br-label"} -->
<p class="br-label">Nos formules</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">Trois formules, un prix connu à l’avance</h2>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"br-lead"} -->
<p class="br-lead">Une phrase sur ce qui est compris dans toutes les formules.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:columns {"className":"br-formules-photo-liste"} -->
<div class="wp-block-columns br-formules-photo-liste"><!-- wp:column -->
<div class="wp-block-column"><!-- wp:group {"className":"br-formule-carte","layout":{"type":"default"}} -->
<div class="wp-block-group br-formule-carte"><!-- wp:image {"aspectRatio":"4/3","scale":"cover","sizeSlug":"full","linkDestination":"none","className":"is-style-br-arrondi"} -->
<figure class="wp-block-image size-full is-style-br-arrondi"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/images/sections/formule-1.svg' ) ); ?>" alt="Photo de la première formule" style="aspect-ratio:4/3;object-fit:cover"/></figure>
<!-- /wp:image -->

<!-- wp:group {"className":"br-formule-corps","layout":{"type":"default"}} -->
<div class="wp-block-group br-formule-corps"><!-- wp:group {"className":"br-formule-tete","layout":{"type":"default"}} -->
<div class="wp-block-group br-formule-tete"><!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Première formule</h3>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"br-formule-prix"} -->
<p class="br-formule-prix">Dès 00 €</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:paragraph {"className":"br-muted"} -->
<p class="br-muted">Pour qui, en une phrase.</p>
<!-- /wp:paragraph -->

<!-- wp:list {"className":"br-liste-oui"} -->
<ul class="wp-block-list br-liste-oui"><!-- wp:list-item -->
<li>Ce qui est compris</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Un deuxième élément</li>
<!-- /wp:list-item --></ul>
<!-- /wp:list --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:group {"className":"br-formule-carte","layout":{"type":"default"}} -->
<div class="wp-block-group br-formule-carte"><!-- wp:image {"aspectRatio":"4/3","scale":"cover","sizeSlug":"full","linkDestination":"none","className":"is-style-br-arrondi"} -->
<figure class="wp-block-image size-full is-style-br-arrondi"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/images/sections/formule-2.svg' ) ); ?>" alt="Photo de la deuxième formule" style="aspect-ratio:4/3;object-fit:cover"/></figure>
<!-- /wp:image -->

<!-- wp:group {"className":"br-formule-corps","layout":{"type":"default"}} -->
<div class="wp-block-group br-formule-corps"><!-- wp:group {"className":"br-formule-tete","layout":{"type":"default"}} -->
<div class="wp-block-group br-formule-tete"><!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Deuxième formule</h3>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"br-formule-prix"} -->
<p class="br-formule-prix">Dès 00 €</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:paragraph {"className":"br-muted"} -->
<p class="br-muted">Pour qui, en une phrase.</p>
<!-- /wp:paragraph -->

<!-- wp:list {"className":"br-liste-oui"} -->
<ul class="wp-block-list br-liste-oui"><!-- wp:list-item -->
<li>Ce qui est compris</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Un deuxième élément</li>
<!-- /wp:list-item --></ul>
<!-- /wp:list --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:group {"className":"br-formule-carte","layout":{"type":"default"}} -->
<div class="wp-block-group br-formule-carte"><!-- wp:image {"aspectRatio":"4/3","scale":"cover","sizeSlug":"full","linkDestination":"none","className":"is-style-br-arrondi"} -->
<figure class="wp-block-image size-full is-style-br-arrondi"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/images/sections/formule-3.svg' ) ); ?>" alt="Photo de la troisième formule" style="aspect-ratio:4/3;object-fit:cover"/></figure>
<!-- /wp:image -->

<!-- wp:group {"className":"br-formule-corps","layout":{"type":"default"}} -->
<div class="wp-block-group br-formule-corps"><!-- wp:group {"className":"br-formule-tete","layout":{"type":"default"}} -->
<div class="wp-block-group br-formule-tete"><!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Troisième formule</h3>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"br-formule-prix"} -->
<p class="br-formule-prix">Dès 00 €</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:paragraph {"className":"br-muted"} -->
<p class="br-muted">Pour qui, en une phrase.</p>
<!-- /wp:paragraph -->

<!-- wp:list {"className":"br-liste-oui"} -->
<ul class="wp-block-list br-liste-oui"><!-- wp:list-item -->
<li>Ce qui est compris</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Un deuxième élément</li>
<!-- /wp:list-item --></ul>
<!-- /wp:list --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:column --></div>
<!-- /wp:columns --></div>
<!-- /wp:group -->
