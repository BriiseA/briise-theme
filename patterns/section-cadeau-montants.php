<?php
/**
 * Title: Offre : Carte cadeau : montants à choisir
 * Slug: briise/cadeau-montants
 * Categories: briise-offre
 * Description: Trois montants en pastilles (30, 50, 100 €…) : la carte montre le montant choisi, une phrase dit ce qu’il permet d’offrir, et le bouton le reprend. Sans script, chaque pastille mène à la page d’action avec le montant dans l’adresse. Seulement des montants réels.
 * Viewport Width: 1400
 */
$briise = briise_theme_entreprise();
?>
<!-- wp:group {"backgroundColor":"surface","align":"full","className":"br-section br-cadeau-choix","layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull br-section br-cadeau-choix has-surface-background-color has-background"><!-- wp:columns {"verticalAlignment":"center","className":"br-split"} -->
<div class="wp-block-columns are-vertically-aligned-center br-split"><!-- wp:column {"verticalAlignment":"center","width":"45%"} -->
<div class="wp-block-column is-vertically-aligned-center" style="flex-basis:45%"><!-- wp:cover {"url":"<?php echo esc_url( get_theme_file_uri( 'assets/images/sections/carte-cadeau.svg' ) ); ?>","alt":"La carte cadeau","dimRatio":45,"overlayColor":"sombre","isUserOverlayColor":true,"contentPosition":"bottom left","className":"br-cadeau-carte","layout":{"type":"constrained"}} -->
<div class="wp-block-cover has-custom-content-position is-position-bottom-left br-cadeau-carte"><img class="wp-block-cover__image-background" alt="La carte cadeau" src="<?php echo esc_url( get_theme_file_uri( 'assets/images/sections/carte-cadeau.svg' ) ); ?>" data-object-fit="cover"/><span aria-hidden="true" class="wp-block-cover__background has-sombre-background-color has-background-dim-50 has-background-dim"></span><div class="wp-block-cover__inner-container"><!-- wp:paragraph {"className":"br-cadeau-texte"} -->
<p class="br-cadeau-texte">Carte cadeau, valable un an</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-cadeau-montant"} -->
<p class="br-cadeau-montant">30 €</p>
<!-- /wp:paragraph --></div></div>
<!-- /wp:cover --></div>
<!-- /wp:column -->

<!-- wp:column {"verticalAlignment":"center","width":"55%"} -->
<div class="wp-block-column is-vertically-aligned-center" style="flex-basis:55%"><!-- wp:paragraph {"className":"br-label"} -->
<p class="br-label">Carte cadeau</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">Choisissez le montant</h2>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"br-lead"} -->
<p class="br-lead">Une phrase sur la validité et ce que la carte permet.</p>
<!-- /wp:paragraph -->

<!-- wp:buttons {"className":"br-montants"} -->
<div class="wp-block-buttons br-montants"><!-- wp:button {"className":"is-style-outline is-selected"} -->
<div class="wp-block-button is-style-outline is-selected"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( $briise['cta_url'] ); ?>?montant=30%E2%82%AC">30 €</a></div>
<!-- /wp:button -->

<!-- wp:button {"className":"is-style-outline"} -->
<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( $briise['cta_url'] ); ?>?montant=50%E2%82%AC">50 €</a></div>
<!-- /wp:button -->

<!-- wp:button {"className":"is-style-outline"} -->
<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( $briise['cta_url'] ); ?>?montant=100%E2%82%AC">100 €</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons -->

<!-- wp:group {"className":"br-montants-descs","layout":{"type":"default"}} -->
<div class="wp-block-group br-montants-descs"><!-- wp:paragraph {"className":"br-montant-desc"} -->
<p class="br-montant-desc">Ce que ce montant permet d’offrir.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-montant-desc"} -->
<p class="br-montant-desc">Ce que ce montant permet d’offrir.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"br-montant-desc"} -->
<p class="br-montant-desc">Ce que ce montant permet d’offrir.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:buttons -->
<div class="wp-block-buttons"><!-- wp:button {"className":"br-montant-bouton"} -->
<div class="wp-block-button br-montant-bouton"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( $briise['cta_url'] ); ?>?montant=30%E2%82%AC">Offrir cette carte de 30 €</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:column --></div>
<!-- /wp:columns --></div>
<!-- /wp:group -->
