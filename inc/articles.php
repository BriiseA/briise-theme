<?php
/**
 * Page d'un article : en-tête (auteur, mise à jour, temps de lecture), sommaire, encadré de l'auteur,
 * « À lire aussi ». Fonctionne avec ou sans Briise Rédaction : tout part du contenu de l'article.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Temps de lecture, en minutes (220 mots par minute, 1 au moins). */
function briise_article_minutes( $post = null ) {
	$post = get_post( $post );
	$mots = count( preg_split( '/\s+/u', trim( wp_strip_all_tags( strip_shortcodes( (string) $post->post_content ) ) ), -1, PREG_SPLIT_NO_EMPTY ) );
	return max( 1, (int) ceil( $mots / 220 ) );
}

/**
 * L'auteur : son nom, et son métier (réglage « Métier » de son profil ; à défaut, celui de la personne
 * de Mon entreprise quand c'est elle qui signe). Aucune photo extérieure (Gravatar) : une pastille à initiales.
 */
function briise_article_auteur( $post = null ) {
	$post = get_post( $post );
	$id   = (int) $post->post_author;
	$nom  = get_the_author_meta( 'display_name', $id );
	$job  = (string) get_user_meta( $id, 'briise_metier', true );
	$e    = briise_theme_entreprise();
	if ( '' === $job && ! empty( $e['person_name'] ) && 0 === strcasecmp( trim( $e['person_name'] ), trim( $nom ) ) ) {
		$job = (string) $e['person_job'];
	}
	$mots     = preg_split( '/\s+/u', trim( $nom ), -1, PREG_SPLIT_NO_EMPTY );
	$initiales = mb_strtoupper( mb_substr( $mots[0] ?? '', 0, 1 ) . mb_substr( $mots[1] ?? '', 0, 1 ) );
	return array( 'nom' => $nom, 'metier' => $job, 'bio' => get_the_author_meta( 'description', $id ), 'initiales' => $initiales );
}

add_shortcode( 'briise_article_meta', function () {
	$post = get_post();
	if ( ! $post || 'post' !== $post->post_type ) {
		return '';
	}
	$a     = briise_article_auteur( $post );
	$maj   = get_post_modified_time( 'U', false, $post ) - get_post_time( 'U', false, $post ) > DAY_IN_SECONDS;
	$date  = $maj ? 'Mis à jour le ' . get_the_modified_date( 'j F Y', $post ) : 'Publié le ' . get_the_date( 'j F Y', $post );
	$quand = $maj ? get_the_modified_date( 'c', $post ) : get_the_date( 'c', $post );
	return '<div class="br-article-meta"><span class="br-pastille-auteur" aria-hidden="true">' . esc_html( $a['initiales'] ) . '</span><span><strong>' . esc_html( $a['nom'] ) . '</strong>'
		. ( $a['metier'] ? ', ' . esc_html( $a['metier'] ) : '' )
		. ' · <time datetime="' . esc_attr( $quand ) . '">' . esc_html( $date ) . '</time> · ' . (int) briise_article_minutes( $post ) . ' min de lecture</span></div>';
} );

/* ----- Sommaire : les intertitres (H2) de l'article reçoivent une ancre ------------------ */

function briise_article_ancre( $texte ) {
	return 'br-' . sanitize_title( wp_strip_all_tags( $texte ) );
}

add_filter( 'render_block_core/heading', function ( $html, $bloc ) {
	if ( ! is_singular( 'post' ) || 2 !== (int) ( $bloc['attrs']['level'] ?? 2 ) || false !== stripos( $html, ' id="' ) ) {
		return $html;
	}
	$p = new WP_HTML_Tag_Processor( $html );
	if ( $p->next_tag( 'h2' ) ) {
		$p->set_attribute( 'id', briise_article_ancre( $html ) );
	}
	return $p->get_updated_html();
}, 10, 2 );

/** Les intertitres de l'article : [ [ ancre, texte ] ]. */
function briise_article_intertitres( $post = null ) {
	$post = get_post( $post );
	$t    = array();
	foreach ( parse_blocks( (string) $post->post_content ) as $b ) {
		if ( 'core/heading' === $b['blockName'] && 2 === (int) ( $b['attrs']['level'] ?? 2 ) ) {
			$texte = trim( wp_strip_all_tags( $b['innerHTML'] ) );
			$id    = preg_match( '/ id="([^"]+)"/', $b['innerHTML'], $m ) ? $m[1] : briise_article_ancre( $b['innerHTML'] );
			if ( '' !== $texte ) {
				$t[] = array( $id, $texte );
			}
		}
	}
	return $t;
}

add_shortcode( 'briise_sommaire', function () {
	$post = get_post();
	if ( ! $post ) {
		return '';
	}
	$t = briise_article_intertitres( $post );
	if ( count( $t ) < 3 ) {
		return '';
	}
	$liste = '';
	foreach ( $t as $l ) {
		$liste .= '<li><a href="#' . esc_attr( $l[0] ) . '">' . esc_html( $l[1] ) . '</a></li>';
	}
	$e   = briise_theme_entreprise();
	$cta = ! empty( $e['cta_label'] ) && ! empty( $e['cta_url'] )
		? '<a class="br-sommaire-action" href="' . esc_url( $e['cta_url'] ) . '">' . esc_html( $e['cta_label'] ) . '</a>' : '';
	return '<nav class="br-sommaire" aria-label="Sommaire de l’article"><details open><summary>Dans cet article</summary><ol>' . $liste . '</ol></details>' . $cta . '</nav>';
} );

/* ----- Encadré de l'auteur ------------------------------------------------------------ */

add_shortcode( 'briise_article_signature', function () {
	$post = get_post();
	if ( ! $post || 'post' !== $post->post_type ) {
		return '';
	}
	$a = briise_article_auteur( $post );
	if ( '' === trim( $a['bio'] ) && '' === $a['metier'] ) {
		return '';
	}
	return '<aside class="br-auteur-encadre" aria-label="L’auteur"><span class="br-pastille-auteur br-pastille-auteur--grande" aria-hidden="true">' . esc_html( $a['initiales'] ) . '</span><p><strong>' . esc_html( $a['nom'] ) . '</strong>'
		. ( $a['metier'] ? ', ' . esc_html( $a['metier'] ) : '' ) . ( $a['bio'] ? '. ' . esc_html( $a['bio'] ) : '.' ) . '</p></aside>';
} );

/* ----- Le service lié : l'article mène au service qu'il concerne (maillage interne) ------- */

add_action( 'add_meta_boxes_post', function () {
	add_meta_box( 'briise-service-lie', 'Service lié', 'briise_service_lie_encadre', 'post', 'side', 'default' );
} );

function briise_service_lie_encadre( $post ) {
	wp_nonce_field( 'briise_service_lie', 'briise_service_lie_nonce' );
	echo '<p><label for="briise-service-lie" class="screen-reader-text">Service lié</label>' . wp_dropdown_pages( // phpcs:ignore WordPress.Security.EscapeOutput -- produit par WordPress.
		array(
			'name'              => 'briise_service_lie',
			'id'                => 'briise-service-lie',
			'selected'          => (int) get_post_meta( $post->ID, '_briise_service', true ),
			'show_option_none'  => '— Aucun —',
			'option_none_value' => '0',
			'echo'              => 0,
		)
	) . '</p><p class="description">Un encadré en fin d’article invite le lecteur à découvrir ce service. Google y voit aussi le lien entre les deux pages.</p>';
}

add_action( 'save_post_post', function ( $post_id ) {
	if ( ! isset( $_POST['briise_service_lie_nonce'] ) || ! wp_verify_nonce( sanitize_key( $_POST['briise_service_lie_nonce'] ), 'briise_service_lie' ) || ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}
	$id = absint( $_POST['briise_service_lie'] ?? 0 );
	if ( $id && 'page' === get_post_type( $id ) ) {
		update_post_meta( $post_id, '_briise_service', $id );
	} else {
		delete_post_meta( $post_id, '_briise_service' );
	}
} );

add_shortcode( 'briise_service_lie', function () {
	$post = get_post();
	if ( ! $post || 'post' !== $post->post_type ) {
		return '';
	}
	$page = get_post( (int) get_post_meta( $post->ID, '_briise_service', true ) );
	if ( ! $page || 'page' !== $page->post_type || 'publish' !== $page->post_status ) {
		return '';
	}
	$desc  = (string) get_post_meta( $page->ID, '_briise_seo_desc', true );
	$desc  = '' !== $desc ? $desc : ( has_excerpt( $page ) ? $page->post_excerpt : '' );
	$image = get_the_post_thumbnail( $page->ID, 'medium_large', array( 'loading' => 'lazy', 'class' => 'br-service-lie-img', 'alt' => '' ) );
	$titre = get_the_title( $page );
	return '<aside class="br-service-lie" aria-label="' . esc_attr( 'Le service lié : ' . $titre ) . '">'
		. ( $image ? '<div class="br-service-lie-photo">' . $image . '</div>' : '' )
		. '<div class="br-service-lie-texte"><p class="br-service-lie-label">Le service concerné</p><p class="br-service-lie-titre">' . esc_html( $titre ) . '</p>'
		. ( '' !== trim( $desc ) ? '<p class="br-service-lie-desc">' . esc_html( wp_trim_words( $desc, 30, '…' ) ) . '</p>' : '' )
		. '<p class="br-arrow"><a href="' . esc_url( get_permalink( $page ) ) . '">' . esc_html( 'Découvrir : ' . $titre ) . '</a></p></div></aside>';
} );

/* ----- À lire aussi : trois articles de la même catégorie, sinon les plus récents --------- */

add_shortcode( 'briise_a_lire_aussi', function () {
	$post = get_post();
	if ( ! $post ) {
		return '';
	}
	$cats  = wp_get_post_categories( $post->ID );
	$args  = array( 'post_type' => 'post', 'post_status' => 'publish', 'posts_per_page' => 3, 'post__not_in' => array( $post->ID ), 'ignore_sticky_posts' => true, 'no_found_rows' => true );
	$liste = $cats ? get_posts( $args + array( 'category__in' => $cats ) ) : array();
	if ( count( $liste ) < 3 ) {
		$liste = array_merge( $liste, get_posts( array_merge( $args, array( 'posts_per_page' => 3 - count( $liste ), 'post__not_in' => array_merge( array( $post->ID ), wp_list_pluck( $liste, 'ID' ) ) ) ) ) );
	}
	if ( ! $liste ) {
		return '';
	}
	$cartes = '';
	foreach ( $liste as $p ) {
		$cat     = get_the_category( $p->ID );
		$image   = get_the_post_thumbnail( $p->ID, 'medium_large', array( 'loading' => 'lazy', 'sizes' => '(max-width: 781px) 100vw, 33vw' ) );
		$cartes .= '<article class="br-lire-carte"><a href="' . esc_url( get_permalink( $p ) ) . '">'
			. ( $image ? $image : '<span class="br-lire-vide" aria-hidden="true"></span>' )
			. '<span class="br-lire-texte">' . ( $cat ? '<span class="br-lire-cat">' . esc_html( $cat[0]->name ) . '</span>' : '' )
			. '<span class="br-lire-titre">' . esc_html( get_the_title( $p ) ) . '</span></span></a></article>';
	}
	$page = (int) get_option( 'page_for_posts' );
	$tous = $page ? '<p class="br-arrow br-lire-tous"><a href="' . esc_url( get_permalink( $page ) ) . '">' . esc_html( 'Voir tout : ' . get_the_title( $page ) ) . '</a></p>' : '';
	return '<section class="br-lire-aussi" aria-labelledby="br-lire-titre"><h2 id="br-lire-titre">À lire aussi</h2><div class="br-lire-grille">' . $cartes . '</div>' . $tous . '</section>';
} );

/* ----- Profil : le métier affiché sous le nom de l'auteur ------------------------------- */

add_action( 'show_user_profile', 'briise_profil_metier' );
add_action( 'edit_user_profile', 'briise_profil_metier' );
function briise_profil_metier( $u ) {
	echo '<h2>Signature des articles</h2><table class="form-table"><tr><th><label for="briise_metier">Métier</label></th><td><input type="text" class="regular-text" id="briise_metier" name="briise_metier" value="' . esc_attr( get_user_meta( $u->ID, 'briise_metier', true ) ) . '"><p class="description">Affiché sous votre nom dans vos articles, par exemple « métallier depuis 2009 ». Votre présentation (« Renseignements biographiques ») s’affiche dans l’encadré en fin d’article.</p></td></tr></table>';
}
add_action( 'personal_options_update', 'briise_profil_metier_enregistrer' );
add_action( 'edit_user_profile_update', 'briise_profil_metier_enregistrer' );
function briise_profil_metier_enregistrer( $id ) {
	if ( current_user_can( 'edit_user', $id ) && isset( $_POST['briise_metier'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification -- jeton vérifié par WordPress (update-user_).
		update_user_meta( $id, 'briise_metier', sanitize_text_field( wp_unslash( $_POST['briise_metier'] ) ) );
	}
}

/* ----- Styles et petit script, seulement sur un article ------------------------------- */

add_action( 'wp_enqueue_scripts', function () {
	if ( ! is_singular( 'post' ) ) {
		return;
	}
	$v = wp_get_theme()->get( 'Version' );
	wp_enqueue_style( 'briise-article', get_theme_file_uri( 'assets/css/article.css' ), array(), $v );
	wp_enqueue_script( 'briise-article', get_theme_file_uri( 'assets/js/article.js' ), array(), $v, array( 'in_footer' => true, 'strategy' => 'defer' ) );
} );

// Sans Briise Socle, le fil d'Ariane ne s'affiche pas (plutôt que le code court en clair).
add_action( 'init', function () {
	if ( ! shortcode_exists( 'briise_fil_ariane' ) ) {
		add_shortcode( 'briise_fil_ariane', '__return_empty_string' );
	}
}, 20 );
