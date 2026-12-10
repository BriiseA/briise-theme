<?php
/**
 * Title: Confiance : Fournisseurs sur une carte
 * Slug: briise/producteurs-carte
 * Categories: briise-confiance
 * Description: Une carte dessinée avec un repère numéroté par fournisseur ou partenaire, et à côté la liste : nom, ce qu’il fournit, distance. Rien d’externe : pas de service de cartes, pas de cookies. À remplir avec les vrais noms, jamais inventés.
 * Viewport Width: 1400
 */
$briise = briise_theme_entreprise();
?>
<!-- wp:group {"backgroundColor":"fond","align":"full","className":"br-section br-prod-carte","layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull br-section br-prod-carte has-fond-background-color has-background"><!-- wp:columns {"verticalAlignment":"center","className":"br-split"} -->
<div class="wp-block-columns are-vertically-aligned-center br-split"><!-- wp:column {"verticalAlignment":"center","width":"48%"} -->
<div class="wp-block-column is-vertically-aligned-center" style="flex-basis:48%"><!-- wp:shortcode -->
[briise_carte_dessin centre="Votre nom" rayon="À moins de 40 km" reperes="35,22;62,15;22,55"]
<!-- /wp:shortcode --></div>
<!-- /wp:column -->

<!-- wp:column {"verticalAlignment":"center","width":"52%"} -->
<div class="wp-block-column is-vertically-aligned-center" style="flex-basis:52%"><!-- wp:paragraph {"className":"br-label"} -->
<p class="br-label">Nos fournisseurs</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">Ici, tout vient d’à côté</h2>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"br-lead"} -->
<p class="br-lead">Une phrase sur la distance, la saison ou la façon de choisir vos fournisseurs.</p>
<!-- /wp:paragraph -->

<!-- wp:list {"ordered":true,"className":"br-prod-liste"} -->
<ol class="wp-block-list br-prod-liste"><!-- wp:list-item -->
<li><strong>Premier fournisseur</strong> <span>Ce qu’il fournit</span> <em>10 km</em></li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li><strong>Deuxième fournisseur</strong> <span>Ce qu’il fournit</span> <em>15 km</em></li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li><strong>Troisième fournisseur</strong> <span>Ce qu’il fournit</span> <em>20 km</em></li>
<!-- /wp:list-item --></ol>
<!-- /wp:list --></div>
<!-- /wp:column --></div>
<!-- /wp:columns --></div>
<!-- /wp:group -->
