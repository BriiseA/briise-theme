<?php
/**
 * Fonctions activables (onglet « Fonctions ») : bandeau d'information,
 * blog, mesure d'audience. Les autres sont branchées dans functions.php.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/* ----- Bandeau d'information ------------------------------------------------ */

/**
 * Messages à afficher aujourd'hui : le bandeau saisi, les fermetures
 * exceptionnelles qui commencent dans 7 jours ou moins, puis la prochaine
 * disponibilité (retirée une fois sa date passée ou après 30 jours sans mise à jour).
 */
function briise_bandeau_messages() {
	if ( ! briise_fonction( 'bandeau' ) ) {
		return array();
	}
	$a    = briise_reglage( 'briise_annonces' );
	$auj  = briise_aujourdhui();
	$msgs = array();
	if ( $a['bandeau_actif'] && $a['bandeau_texte'] && ( ! $a['bandeau_fin'] || $a['bandeau_fin'] >= $auj ) ) {
		$msgs[] = array( 'texte' => $a['bandeau_texte'], 'lien' => $a['bandeau_lien'], 'url' => $a['bandeau_url'] );
	}
	$dispo = briise_disponibilite();
	if ( $dispo ) {
		$e      = briise_entreprise();
		$msgs[] = array( 'texte' => $dispo, 'lien' => $e['cta_label'], 'url' => $e['cta_url'], 'classe' => 'is-dispo' );
	}
	if ( $a['annoncer'] ) {
		$dans7 = wp_date( 'Y-m-d', time() + 7 * DAY_IN_SECONDS );
		foreach ( briise_fermetures_a_venir() as $f ) {
			if ( $f['du'] <= $dans7 ) {
				$msgs[] = array( 'texte' => briise_fermeture_texte( $f ) . '.', 'lien' => '', 'url' => '' );
			}
		}
	}
	return $msgs;
}

/**
 * Texte de la prochaine disponibilité, ou chaîne vide si elle est passée,
 * trop ancienne (30 jours sans mise à jour) ou non renseignée.
 */
/**
 * Prochaine disponibilité, en deux morceaux : le début de la phrase réglé et la date lisible
 * (« lundi 3 mars »). Vide si la date est passée ou n'a pas été confirmée depuis 30 jours.
 */
function briise_disponibilite_parties() {
	$a = briise_reglage( 'briise_annonces' );
	if ( empty( $a['dispo_date'] ) || empty( $a['dispo_maj'] ) ) {
		return array();
	}
	$auj = briise_aujourdhui();
	if ( $a['dispo_date'] < $auj || $a['dispo_maj'] < wp_date( 'Y-m-d', time() - 30 * DAY_IN_SECONDS ) ) {
		return array();
	}
	$jours = array( 'dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi' );
	$jour  = $jours[ (int) gmdate( 'w', strtotime( $a['dispo_date'] . ' 12:00:00 UTC' ) ) ];
	$annee = substr( $a['dispo_date'], 0, 4 ) !== wp_date( 'Y' );
	return array( $a['dispo_texte'], $jour . ' ' . briise_date( $a['dispo_date'], $annee ) );
}

function briise_disponibilite() {
	$d = briise_disponibilite_parties();
	return $d ? $d[0] . ' à partir du ' . $d[1] : '';
}

// Carte « prochaine date libre », posée sur une photo (sections d'ouverture et de réservation).
// Rien n'est affiché si la date n'est pas à jour : jamais une date dépassée.
add_action( 'init', function () {
	add_shortcode( 'briise_disponibilite', function () {
		$d = briise_disponibilite_parties();
		if ( ! $d ) {
			return '';
		}
		return '<p class="br-dispo-carte"><span>' . esc_html( $d[0] ) . '</span><strong>dès le ' . esc_html( $d[1] ) . '</strong></p>';
	} );
} );

add_action( 'wp_body_open', function () {
	$msgs = briise_bandeau_messages();
	if ( ! $msgs ) {
		return;
	}
	$id = substr( md5( wp_json_encode( $msgs ) ), 0, 10 );
	echo '<div class="br-bandeau" id="br-bandeau" data-id="' . esc_attr( $id ) . '" role="region" aria-label="Information"><div class="br-bandeau-inner">';
	foreach ( $msgs as $m ) {
		echo '<p' . ( empty( $m['classe'] ) ? '' : ' class="' . esc_attr( $m['classe'] ) . '"' ) . '>' . esc_html( $m['texte'] );
		if ( $m['url'] ) {
			echo ' <a href="' . esc_url( $m['url'] ) . '">' . esc_html( $m['lien'] ? $m['lien'] : 'En savoir plus' ) . '</a>';
		}
		echo '</p>';
	}
	echo '</div><button type="button" class="br-bandeau-fermer" aria-label="Fermer l’information">×</button></div>';
	// Masqué avant affichage s'il a déjà été fermé, sans clignotement.
	wp_print_inline_script_tag( "try{if(localStorage.getItem('br-bandeau')===document.getElementById('br-bandeau').dataset.id){document.getElementById('br-bandeau').hidden=true;}}catch(e){}" );
} );

/* ----- Blog activé : la page des articles existe et porte le nom choisi ------------------- */

/**
 * À l'enregistrement des Fonctions, avec le blog activé : crée la page des articles si le site n'en a
 * pas (et la déclare à WordPress), sinon la renomme. Son adresse ne change que tant qu'aucun article
 * n'est publié, pour ne casser aucun lien. Les commentaires sont fermés par défaut à la première activation.
 */
function briise_blog_page( $ancien, $nouveau ) {
	if ( empty( $nouveau['blog'] ) ) {
		return;
	}
	$nom = trim( (string) ( $nouveau['blog_nom'] ?? '' ) ) ?: 'Actualités';
	$id  = (int) get_option( 'page_for_posts' );
	$page = $id ? get_post( $id ) : null;
	if ( ! $page || 'trash' === $page->post_status ) {
		$id = wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_title' => $nom, 'post_name' => sanitize_title( $nom ) ) );
		if ( $id && ! is_wp_error( $id ) ) {
			update_option( 'page_for_posts', $id );
			if ( 'page' !== get_option( 'show_on_front' ) && get_option( 'page_on_front' ) ) {
				update_option( 'show_on_front', 'page' );
			}
		}
	} elseif ( $page->post_title !== $nom ) {
		$maj = array( 'ID' => $id, 'post_title' => $nom );
		if ( 0 === (int) wp_count_posts( 'post' )->publish ) {
			$maj['post_name'] = sanitize_title( $nom );
		}
		wp_update_post( $maj );
	}
	if ( empty( $ancien['blog'] ) ) {
		update_option( 'default_comment_status', 'closed' );
	}
}
add_action( 'update_option_briise_fonctions', 'briise_blog_page', 10, 2 );
add_action( 'add_option_briise_fonctions', function ( $nom, $valeur ) {
	briise_blog_page( array(), $valeur );
}, 10, 2 );

/* ----- Blog désactivé : rien qui y mène dans l'administration ---------------- */

add_action( 'admin_menu', function () {
	if ( ! briise_fonction( 'blog' ) ) {
		remove_menu_page( 'edit.php' );
		remove_menu_page( 'edit-comments.php' );
	}
}, 99 );

add_action( 'admin_bar_menu', function ( $bar ) {
	if ( ! briise_fonction( 'blog' ) ) {
		$bar->remove_node( 'new-post' );
		$bar->remove_node( 'comments' );
	}
}, 99 );

add_action( 'wp_dashboard_setup', function () {
	if ( ! briise_fonction( 'blog' ) ) {
		remove_meta_box( 'dashboard_quick_press', 'dashboard', 'side' );
	}
} );

/* ----- Search Console et Matomo ----------------------------------------------- */

add_action( 'wp_head', function () {
	$f = briise_reglage( 'briise_fonctions' );
	if ( $f['gsc'] && is_front_page() ) {
		printf( "<meta name=\"google-site-verification\" content=\"%s\" />\n", esc_attr( $f['gsc'] ) );
	}
	// Pas de mesure des visites de l'équipe connectée.
	if ( ! $f['matomo_url'] || ! $f['matomo_id'] || current_user_can( 'edit_posts' ) ) {
		return;
	}
	wp_print_inline_script_tag(
		'var _paq=window._paq=window._paq||[];_paq.push(["disableCookies"]);_paq.push(["trackPageView"]);_paq.push(["enableLinkTracking"]);'
		. '(function(){var u=' . wp_json_encode( $f['matomo_url'] ) . ';_paq.push(["setTrackerUrl",u+"matomo.php"]);_paq.push(["setSiteId",' . wp_json_encode( (string) $f['matomo_id'] ) . ']);'
		. 'var d=document,g=d.createElement("script"),s=d.getElementsByTagName("script")[0];g.async=true;g.src=u+"matomo.js";s.parentNode.insertBefore(g,s);})();'
	);
}, 3 );
