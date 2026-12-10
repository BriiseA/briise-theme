<?php
/**
 * Title: Confiance : Galerie de clips
 * Slug: briise/galerie-clips
 * Categories: briise-confiance
 * Description: Trois courtes vidéos de votre lieu, de votre travail ou de votre équipe, chacune avec son image d’attente. Rien ne se charge avant le clic, une seule joue à la fois. Vidéos de 10 à 20 secondes, 720 p, 3 à 5 Mo chacune au plus, déposées dans la Médiathèque (mp4). Sans vidéo, seule l’image d’attente s’affiche.
 * Viewport Width: 1400
 */
$briise = briise_theme_entreprise();
?>
<!-- wp:group {"align":"full","className":"br-section br-clips br-titre\u002d\u002dcentre","layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull br-section br-clips br-titre--centre"><!-- wp:group {"className":"br-head","layout":{"type":"default"}} -->
<div class="wp-block-group br-head"><!-- wp:paragraph {"className":"br-label"} -->
<p class="br-label">L’ambiance en images</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">Un instant chez nous</h2>
<!-- /wp:heading --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-clips-liste","layout":{"type":"default"}} -->
<div class="wp-block-group br-clips-liste"><!-- wp:group {"className":"br-clip","layout":{"type":"default"}} -->
<div class="wp-block-group br-clip"><!-- wp:video -->
<figure class="wp-block-video"><video controls poster="<?php echo esc_url( get_theme_file_uri( 'assets/images/sections/paysage.svg' ) ); ?>" preload="none" src="" playsinline></video><figcaption class="wp-element-caption">Premier clip : ce qu’il montre</figcaption></figure>
<!-- /wp:video --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-clip","layout":{"type":"default"}} -->
<div class="wp-block-group br-clip"><!-- wp:video -->
<figure class="wp-block-video"><video controls poster="<?php echo esc_url( get_theme_file_uri( 'assets/images/sections/portrait.svg' ) ); ?>" preload="none" src="" playsinline></video><figcaption class="wp-element-caption">Deuxième clip : ce qu’il montre</figcaption></figure>
<!-- /wp:video --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"br-clip","layout":{"type":"default"}} -->
<div class="wp-block-group br-clip"><!-- wp:video -->
<figure class="wp-block-video"><video controls poster="<?php echo esc_url( get_theme_file_uri( 'assets/images/sections/carre.svg' ) ); ?>" preload="none" src="" playsinline></video><figcaption class="wp-element-caption">Troisième clip : ce qu’il montre</figcaption></figure>
<!-- /wp:video --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->
