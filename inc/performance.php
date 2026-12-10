<?php
/**
 * Vitesse d'affichage.
 *
 * Précharge les deux polices actives (titres et texte) : le navigateur les
 * télécharge dès le début de la page au lieu de les découvrir dans la feuille de style.
 * Le grand titre s'affiche donc d'emblée dans sa police, sans changer de hauteur ni
 * pousser le texte qui suit (décalage de mise en page, CLS).
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Fichiers de police à précharger : un pour les titres (graisse des titres), un pour le texte.
 */
function briise_polices_a_precharger() {
	$familles = wp_get_global_settings( array( 'typography', 'fontFamilies' ) );
	$liste    = array();
	foreach ( array( 'custom', 'theme' ) as $origine ) {
		foreach ( (array) ( $familles[ $origine ] ?? array() ) as $f ) {
			if ( ! empty( $f['slug'] ) && ! isset( $liste[ $f['slug'] ] ) ) {
				$liste[ $f['slug'] ] = $f;
			}
		}
	}
	$graisse = (int) ( wp_get_global_styles( array( 'elements', 'heading', 'typography', 'fontWeight' ) ) ?: 600 );
	$voulu   = array( 'titres' => $graisse, 'texte' => 400 );
	$urls    = array();
	foreach ( $voulu as $slug => $poids ) {
		$choix = null;
		foreach ( (array) ( $liste[ $slug ]['fontFace'] ?? array() ) as $face ) {
			if ( 'normal' !== ( $face['fontStyle'] ?? 'normal' ) ) {
				continue;
			}
			$w = array_map( 'intval', preg_split( '/\s+/', trim( (string) ( $face['fontWeight'] ?? '400' ) ) ) );
			$ok = count( $w ) > 1 ? ( $poids >= $w[0] && $poids <= $w[1] ) : ( $poids === $w[0] );
			if ( $ok || ! $choix ) {
				$choix = $face;
				if ( $ok ) {
					break;
				}
			}
		}
		$src = $choix ? ( is_array( $choix['src'] ) ? $choix['src'][0] : $choix['src'] ) : '';
		if ( $src && str_ends_with( $src, '.woff2' ) ) {
			$urls[] = 0 === strpos( $src, 'file:./' ) ? get_theme_file_uri( substr( $src, 7 ) ) : $src;
		}
	}
	return array_unique( $urls );
}

add_action( 'wp_head', function () {
	foreach ( briise_polices_a_precharger() as $url ) {
		printf( '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url( $url ) );
	}
}, 1 );

/**
 * Taille réelle des photos des sections.
 *
 * WordPress choisit la version d'une photo d'après sa largeur d'origine : sans indication, une photo
 * de 2 560 px posée dans une tuile de 400 px se télécharge en grand. Chaque section dit ici la place
 * qu'occupent ses photos, et le navigateur prend la version qui convient (celle de 400 px sur une tuile,
 * celle de 2 560 px seulement en pleine largeur). Une photo qui a déjà son `sizes` n'est pas touchée.
 *
 * Filtre `briise_tailles_photos` : [ motif de classe => valeur de sizes ] pour ajouter ou corriger une section.
 */
function briise_tailles_photos() {
	$mobile = '(max-width: 781px) 100vw';
	return apply_filters(
		'briise_tailles_photos',
		array(
			'/\bbr-galeries--bande\b/'                    => '(max-width: 781px) 80vw, 26vw',
			'/\bbr-galeries--(?:mosaique|grille|polaroid)\b/' => $mobile . ', 50vw',
			'/\bbr-menu-photo-section\b/'                 => $mobile . ', 46vw',
			'/\bbr-formules-photo\b/'                     => $mobile . ', 34vw',
			'/\bbr-pc-photo\b/'                           => $mobile . ', 1200px',
		)
	);
}

function briise_poser_tailles( $html, $sizes ) {
	if ( false === strpos( $html, '<img' ) ) {
		return $html;
	}
	$p = new WP_HTML_Tag_Processor( $html );
	while ( $p->next_tag( 'img' ) ) {
		if ( null === $p->get_attribute( 'sizes' ) ) {
			$p->set_attribute( 'sizes', 'auto, ' . $sizes );
		}
	}
	return $p->get_updated_html();
}

add_filter( 'render_block', function ( $html, $bloc ) {
	// Diaporama d'ouverture : la première photo passe en priorité, les suivantes attendent qu'elle soit là.
	if ( ! is_admin() && 'core/group' === $bloc['blockName'] && false !== strpos( (string) ( $bloc['attrs']['className'] ?? '' ), 'br-ouverture--diaporama' ) && false !== strpos( $html, '<img' ) ) {
		$p = new WP_HTML_Tag_Processor( $html );
		$n = 0;
		while ( $p->next_tag( 'img' ) ) {
			if ( $n++ > 0 && null === $p->get_attribute( 'fetchpriority' ) ) {
				$p->set_attribute( 'fetchpriority', 'low' );
			}
		}
		$html = $p->get_updated_html();
	}
	if ( is_admin() || ! in_array( $bloc['blockName'], array( 'core/group', 'core/column' ), true ) ) {
		return $html;
	}
	$classe = (string) ( $bloc['attrs']['className'] ?? '' );
	foreach ( briise_tailles_photos() as $motif => $sizes ) {
		if ( $classe && preg_match( $motif, $classe ) ) {
			return briise_poser_tailles( $html, $sizes );
		}
	}
	// Une colonne : ses photos occupent sa largeur (50 % si elle n'en donne pas), une seule colonne sur téléphone.
	if ( 'core/column' === $bloc['blockName'] ) {
		$largeur = isset( $bloc['attrs']['width'] ) ? min( 100, max( 10, (int) $bloc['attrs']['width'] ) ) : 50;
		return briise_poser_tailles( $html, '(max-width: 781px) 100vw, ' . $largeur . 'vw' );
	}
	return $html;
}, 10, 2 );
