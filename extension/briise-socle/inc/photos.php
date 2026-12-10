<?php
/**
 * Photos légères : chaque photo JPEG ou PNG envoyée dans la médiathèque est enregistrée en WebP
 * (2 à 3 fois plus légère, même qualité à l'œil), avant que WordPress ne crée ses tailles.
 * WordPress réduit déjà toute photo de plus de 2 560 px de large ; on garde ce réglage.
 *
 * Désactivable dans Mon entreprise > Fonctions > Photos en WebP. Sans effet si le serveur
 * ne sait pas écrire le WebP (la photo est alors gardée telle quelle).
 *
 * @package Briise_Socle
 */

defined( 'ABSPATH' ) || exit;

/**
 * Convertit un fichier envoyé en WebP. Retourne le tableau d'envoi mis à jour, ou tel quel.
 */
function briise_photo_en_webp( $envoi, $contexte = 'upload' ) {
	if ( ! briise_fonction( 'photos_webp' ) || ! empty( $envoi['error'] ) ) {
		return $envoi;
	}
	// Le traitement des photos dans le navigateur (WordPress 7.2) est coupé plus bas quand cette fonction est
	// active : les versions réduites ne sont donc jamais envoyées une à une, et chaque envoi est une photo d'origine
	// (Médiathèque, éditeur de blocs, import). Par prudence, la route d'envoi des versions réduites est ignorée.
	if ( defined( 'REST_REQUEST' ) && REST_REQUEST && false !== strpos( (string) ( $_SERVER['REQUEST_URI'] ?? '' ), '/sideload' ) ) { // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
		return $envoi;
	}
	if ( ! in_array( $envoi['type'] ?? '', array( 'image/jpeg', 'image/png' ), true ) ) {
		return $envoi;
	}
	// Photo de téléphone ou d'appareil : on réduit avant de décoder, pour ne pas épuiser la mémoire du serveur
	// (WordPress ne réduit les grandes photos qu'après cette étape).
	$taille = wp_getimagesize( $envoi['file'] );
	$max    = (int) apply_filters( 'big_image_size_threshold', 2560, $taille ?: array(), $envoi['file'], 0 );
	if ( $taille && ( $taille[0] * $taille[1] ) > 60000000 ) {
		return $envoi; // Plus de 60 millions de pixels : trop lourd à convertir ici, la photo est gardée telle quelle.
	}
	wp_raise_memory_limit( 'image' );
	// Pas assez de mémoire pour décoder la photo : on la garde telle quelle plutôt que de faire tomber l'envoi.
	$limite = function_exists( 'wp_convert_hr_to_bytes' ) ? wp_convert_hr_to_bytes( (string) ini_get( 'memory_limit' ) ) : 0;
	if ( $taille && $limite > 0 && ( $taille[0] * $taille[1] * 5 ) > ( $limite - memory_get_usage() - 8 * MB_IN_BYTES ) ) {
		return $envoi;
	}
	$editeur = wp_get_image_editor( $envoi['file'] );
	if ( is_wp_error( $editeur ) || ! $editeur->supports_mime_type( 'image/webp' ) ) {
		return $envoi;
	}
	if ( $max > 0 && $taille && max( $taille[0], $taille[1] ) > $max ) {
		$editeur->resize( $max, $max, false );
	}
	$editeur->set_quality( 82 );
	$cible = preg_replace( '/\.(jpe?g|png)$/i', '', $envoi['file'] ) . '.webp';
	$cible = wp_unique_filename( dirname( $cible ), basename( $cible ) );
	$cible = dirname( $envoi['file'] ) . '/' . $cible;
	$fait  = $editeur->save( $cible, 'image/webp' );
	if ( is_wp_error( $fait ) || empty( $fait['path'] ) || ! file_exists( $fait['path'] ) ) {
		return $envoi;
	}
	// Garder l'original seulement si le WebP n'est pas plus léger (rare : petits PNG très simples).
	if ( filesize( $fait['path'] ) >= filesize( $envoi['file'] ) ) {
		wp_delete_file( $fait['path'] );
		return $envoi;
	}
	wp_delete_file( $envoi['file'] );
	$envoi['file'] = $fait['path'];
	$envoi['url']  = trailingslashit( dirname( $envoi['url'] ) ) . basename( $fait['path'] );
	$envoi['type'] = 'image/webp';
	return $envoi;
}
add_filter( 'wp_handle_upload', 'briise_photo_en_webp', 5, 2 );

/**
 * Chemin de WordPress lui-même : les versions réduites sont enregistrées en WebP (JPEG et PNG), quelle que soit
 * la façon dont la photo arrive. La photo d'origine reste ce que le visiteur a envoyé sur ce chemin.
 */
add_filter( 'image_editor_output_format', function ( $formats ) {
	if ( ! briise_fonction( 'photos_webp' ) ) {
		return $formats;
	}
	return array_merge( (array) $formats, array( 'image/jpeg' => 'image/webp', 'image/png' => 'image/webp' ) );
} );

/**
 * WordPress 7.2 prépare les photos dans le navigateur (Chrome récent, site en HTTPS) : le serveur ne crée plus
 * les versions réduites, le navigateur les fabrique puis les envoie une par une. Sur un petit hébergement ou
 * sur WordPress Playground, ces envois échouent (« Impossible d'obtenir du serveur une réponse valide ») et la
 * photo reste sans ses versions réduites : elle se télécharge alors en taille réelle partout, et lentement.
 * Quand « Photos en WebP » est actif, le socle s'occupe des photos côté serveur, comme en 7.1 : on coupe donc
 * ce traitement dans le navigateur. Désactiver « Photos en WebP » rend à WordPress son fonctionnement d'origine.
 */
add_filter( 'wp_client_side_media_processing_enabled', function ( $actif ) {
	return briise_fonction( 'photos_webp' ) ? false : $actif;
} );
