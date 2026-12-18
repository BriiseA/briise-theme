<?php
/**
 * Familles de sections : un même contenu, plusieurs versions.
 *
 * Une famille est reconnue à une classe de la section (br-services). Sa version est une
 * seconde classe (br-services--bento), choisie dans l'éditeur (panneau « Version » de la
 * section, assets/js/familles-editeur.js) ou écrite dans le fichier de site.
 * Liste des familles, des versions et des positions de titre : inc/familles.json.
 * CSS : assets/css/familles.css. Comportements (onglets, flèches) : assets/js/familles.js.
 *
 * Toute section qui a un en-tête (titre) a aussi un panneau « Titre » : la position de son titre
 * (br-titre--centre…), qui passe devant le réglage général du site.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Données des familles et des positions de titre (inc/familles.json), lues une fois. */
function briise_familles_donnees() {
	static $d = null;
	if ( null === $d ) {
		$d = json_decode( (string) file_get_contents( get_theme_file_path( 'inc/familles.json' ) ), true );
		$d = is_array( $d ) ? $d : array();
	}
	return $d;
}

/**
 * Les familles et leurs versions : clé => nom, classe, section, version par défaut,
 * versions (clé => libellé, aide).
 */
function briise_familles() {
	return (array) ( briise_familles_donnees()['familles'] ?? array() );
}

/**
 * Positions du titre d'une section (panneau « Titre » de l'éditeur) : clé => libellé, aide.
 * La classe posée sur la section est br-titre--<clé> ; « site » n'en pose aucune.
 */
function briise_titres_section() {
	return (array) ( briise_familles_donnees()['titres'] ?? array() );
}

// Sur le site : la feuille des familles et leurs comportements.
add_action( 'wp_enqueue_scripts', function () {
	$version = wp_get_theme()->get( 'Version' );
	wp_enqueue_style( 'briise-familles', get_theme_file_uri( 'assets/css/familles.css' ), array( 'briise-sections' ), $version );
	wp_style_add_data( 'briise-familles', 'path', get_theme_file_path( 'assets/css/familles.css' ) );
	wp_enqueue_script( 'briise-familles', get_theme_file_uri( 'assets/js/familles.js' ), array(), $version, array( 'in_footer' => true, 'strategy' => 'defer' ) );
}, 15 );

// Dans l'éditeur : le même rendu, et le panneau « Version ».
add_action( 'after_setup_theme', function () {
	add_editor_style( 'assets/css/familles.css' );
} );
add_action( 'enqueue_block_editor_assets', function () {
	wp_enqueue_script(
		'briise-familles-editeur',
		get_theme_file_uri( 'assets/js/familles-editeur.js' ),
		array( 'wp-hooks', 'wp-compose', 'wp-element', 'wp-data', 'wp-block-editor', 'wp-components', 'wp-rich-text' ),
		wp_get_theme()->get( 'Version' ),
		true
	);
	wp_add_inline_script( 'briise-familles-editeur', 'window.briiseFamilles = ' . wp_json_encode( briise_familles() ) . '; window.briiseTitres = ' . wp_json_encode( briise_titres_section() ) . '; window.briiseReglesTitres = ' . wp_json_encode( (array) ( briise_familles_donnees()['reglesTitres'] ?? array() ) ) . ';', 'before' );
} );

/**
 * Carte d'infos d'une ouverture : uniquement des données réelles de Mon entreprise.
 * « Ouvert aujourd'hui » est calculé dans le navigateur (ux.js), pour ne pas être figé par le
 * cache de page ; la prochaine date libre disparaît seule quand elle n'est plus à jour.
 * Sans aucune donnée, rien ne s'affiche.
 */
add_shortcode( 'briise_infos_ouverture', function ( $atts = array() ) {
	$atts   = shortcode_atts( array( 'ville' => 'oui' ), (array) $atts );
	$lignes = array();
	$json   = function_exists( 'briise_horaires_json' ) ? briise_horaires_json() : '';
	if ( $json ) {
		$lignes[] = '<li><span class="br-infos-jour" data-horaires="' . esc_attr( $json ) . '" hidden></span></li>';
	}
	$dispo = function_exists( 'briise_disponibilite_parties' ) ? briise_disponibilite_parties() : array();
	if ( $dispo ) {
		$lignes[] = '<li><span>' . esc_html( $dispo[0] ) . ' : <strong>' . esc_html( $dispo[1] ) . '</strong></span></li>';
	}
	// Note Google : seulement si elle est renseignée dans Mon entreprise (vraie note, jamais inventée).
	$r     = function_exists( 'briise_reglage' ) ? (array) briise_reglage( 'briise_entreprise' ) : array();
	if ( ! empty( $r['avis_note'] ) ) {
		$n        = (int) ( $r['avis_nombre'] ?? 0 );
		$texte    = '<span>★ <strong>' . esc_html( $r['avis_note'] ) . '/5</strong>' . ( $n ? esc_html( ' · ' . $n . ' avis Google' ) : ' sur Google' ) . '</span>';
		$lignes[] = '<li class="br-infos-avis">' . ( ! empty( $r['google'] ) ? '<a href="' . esc_url( $r['google'] ) . '">' . $texte . '</a>' : $texte ) . '</li>';
	}
	$e     = function_exists( 'briise_theme_entreprise' ) ? briise_theme_entreprise() : array();
	$ville = trim( (string) ( $e['city'] ?? '' ) );
	if ( '' !== $ville && 'non' !== $atts['ville'] ) {
		$lignes[] = '<li><span>Basé à <strong>' . esc_html( $ville ) . '</strong></span></li>';
	}
	// Seule la ligne « ouvert aujourd'hui » : la carte se cache si le navigateur ne peut rien en dire.
	$seule = ( 1 === count( $lignes ) && $json ) ? ' br-ouv-infos--jour-seul' : '';
	return $lignes ? '<ul class="br-ouv-infos' . $seule . '">' . implode( '', $lignes ) . '</ul>' : '';
} );

/**
 * Logo en grand au centre d'une ouverture (option « logo » : classe br-ouv--logo).
 * C'est le titre h1 de la page : l'image porte le nom du lieu en texte alternatif, lu par Google et
 * les lecteurs d'écran. Version pour fond foncé du logo si elle existe, sinon le logo de l'en-tête,
 * sinon le nom en texte. Le logo vient de Mon entreprise : le changer met l'ouverture à jour.
 */
add_shortcode( 'briise_logo_ouverture', function () {
	$r   = function_exists( 'briise_reglage' ) ? (array) briise_reglage( 'briise_entreprise' ) : array();
	$e   = function_exists( 'briise_theme_entreprise' ) ? briise_theme_entreprise() : array();
	$nom = trim( (string) ( $e['name'] ?? get_bloginfo( 'name' ) ) );
	$id  = (int) ( $r['logo_clair'] ?? 0 );
	$id  = $id ? $id : (int) get_theme_mod( 'custom_logo' );
	$img = $id ? wp_get_attachment_image_url( $id, 'full' ) : '';
	if ( ! $img ) {
		return '<h1 class="br-ouv-logo br-ouv-logo--texte">' . esc_html( $nom ) . '</h1>';
	}
	$ville = trim( (string) ( $e['city'] ?? '' ) );
	$alt   = $nom . ( '' !== $ville ? ', ' . $ville : '' );
	return '<h1 class="br-ouv-logo"><img src="' . esc_url( $img ) . '" alt="' . esc_attr( $alt ) . '" decoding="async" fetchpriority="high"></h1>';
} );

/**
 * Carte dessinée des fournisseurs (section « Fournisseurs sur une carte »). Rien d'externe : un dessin
 * en SVG, un cercle de distance, un repère numéroté par fournisseur placé en pourcentage (x,y) sur la carte.
 * Exemple : [briise_carte_dessin centre="Mon nom" rayon="À moins de 40 km" riviere="la Loire" reperes="40,61;24,49"]
 * Vrai plan : ajouter lieux="Mon nom;47.77;1.63|Fournisseur;47.82;1.70" (le premier est l'entreprise) et km="15" pour le cercle.
 */
add_shortcode( 'briise_carte_dessin', function ( $atts = array() ) {
	$a = shortcode_atts( array( 'centre' => '', 'rayon' => '', 'riviere' => '', 'reperes' => '', 'lieux' => '', 'km' => '' ), (array) $atts );

	// Vrai plan : lieux="Nom ; lat ; lon | …" (le premier est l'entreprise). Le plan est fabriqué par
	// Briise Socle à l'enregistrement de la page, une seule fois, et servi depuis le site.
	if ( '' !== $a['lieux'] && function_exists( 'briise_plan_lieux' ) ) {
		$points = briise_plan_lieux_lire( $a['lieux'] );
		$plan   = briise_plan_lieux( $points, (int) $a['km'] );
		if ( $plan ) {
			$c     = $points[0];
			$noms  = implode( ', ', wp_list_pluck( array_slice( $points, 1 ), 'nom' ) );
			$h     = '<figure class="br-carte-dessin br-carte-reelle"><div class="br-carte-plan">';
			$h    .= '<img src="' . esc_url( $plan['url'] ) . '" width="' . (int) BRIISE_PLAN_L . '" height="' . (int) BRIISE_PLAN_H . '" loading="lazy" decoding="async" alt="' . esc_attr( sprintf( 'Plan autour de %s, avec %s.', $c['nom'], $noms ) ) . '">';
			list( $cx, $cy ) = briise_plan_position( $plan, $c );
			if ( (int) $a['km'] > 0 ) {
				$mpp = 156543.03392 * cos( deg2rad( $c['lat'] ) ) / ( 2 ** (int) $plan['z'] );
				$d   = round( 2 * (int) $a['km'] * 1000 / $mpp / BRIISE_PLAN_L * 100, 2 );
				$h  .= '<span class="br-carte-cercle-reel" style="left:' . esc_attr( $cx ) . '%;top:' . esc_attr( $cy ) . '%;width:' . esc_attr( $d ) . '%" aria-hidden="true"></span>';
			}
			foreach ( array_slice( $points, 1 ) as $i => $p ) {
				list( $x, $y ) = briise_plan_position( $plan, $p );
				$h .= '<span class="br-pin" style="left:' . esc_attr( $x ) . '%;top:' . esc_attr( $y ) . '%" aria-hidden="true">' . (int) ( $i + 1 ) . '</span>';
			}
			$h .= '<span class="br-carte-centre br-carte-centre--reel" style="left:' . esc_attr( $cx ) . '%;top:' . esc_attr( $cy ) . '%" aria-hidden="true"><b>' . esc_html( $a['centre'] ? $a['centre'] : $c['nom'] ) . '</b></span>';
			return $h . '</div><figcaption class="br-carte-credit">' . wp_kses( briise_plan_attribution(), array( 'a' => array( 'href' => array() ) ) ) . '</figcaption></figure>';
		}
	}

	// Sinon (plan pas encore fabriqué, socle absent, ou pas de coordonnées) : le schéma dessiné.
	$pins = '';
	$n    = 0;
	foreach ( array_slice( explode( ';', (string) $a['reperes'] ), 0, 12 ) as $xy ) {
		$c = array_map( 'floatval', explode( ',', $xy ) );
		if ( 2 !== count( $c ) ) {
			continue;
		}
		++$n;
		$pins .= '<span class="br-pin" style="left:' . esc_attr( max( 4, min( 96, $c[0] ) ) ) . '%;top:' . esc_attr( max( 4, min( 96, $c[1] ) ) ) . '%">' . (int) $n . '</span>';
	}
	$note = ( '' !== $a['lieux'] && current_user_can( 'edit_pages' ) )
		? '<p class="br-a-remplacer">Le vrai plan se fabrique à l’enregistrement de la page (Briise Socle, serveur de cartes joignable). Ce message n’est visible que par vous.</p>' : '';
	$svg  = '<svg class="br-carte-fond" viewBox="0 0 640 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><path class="br-carte-eau" d="M-10 380 C 120 330, 190 300, 290 330 S 470 400, 650 300"/><circle class="br-carte-cercle" cx="320" cy="270" r="215"/></svg>';
	return '<figure class="br-carte-dessin" role="img" aria-label="' . esc_attr( 'Carte : où se trouvent nos fournisseurs' ) . '">' . $svg
		. ( '' !== $a['rayon'] ? '<span class="br-carte-rayon">' . esc_html( $a['rayon'] ) . '</span>' : '' )
		. ( '' !== $a['riviere'] ? '<span class="br-carte-riviere">' . esc_html( $a['riviere'] ) . '</span>' : '' )
		. ( '' !== $a['centre'] ? '<span class="br-carte-centre"><b>' . esc_html( $a['centre'] ) . '</b></span>' : '<span class="br-carte-centre"></span>' )
		. $pins . '</figure>' . $note;
} );

/**
 * Raccourcis d'une ouverture : des pastilles vers les pages de service (au plus cinq).
 * Rien sans pages de service.
 */
add_shortcode( 'briise_raccourcis', function () {
	$s = function_exists( 'briise_theme_pages_services' ) ? briise_theme_pages_services() : array();
	if ( empty( $s['pages'] ) ) {
		return '';
	}
	$h = '<nav class="br-raccourcis" aria-label="' . esc_attr( $s['titre'] ?? 'Nos services' ) . '"><ul>';
	foreach ( array_slice( $s['pages'], 0, 5 ) as $id ) {
		$h .= '<li><a href="' . esc_url( get_permalink( $id ) ) . '">' . esc_html( get_the_title( $id ) ) . '</a></li>';
	}
	return $h . '</ul></nav>';
} );

/* ----- Pictos de la carte (1.24.0) -------------------------------------------------------------
   Dans une liste de prix, le client tape après le nom du plat [végé], [végan], [piment], [piment 2]
   ou [piment 3] : la page montre une feuille ou des piments, avec un texte lu par les lecteurs
   d'écran, et une légende sous la carte, seulement pour les pictos utilisés. */
function briise_pictos_liste() {
	return array(
		'vege'   => __( 'Végétarien', 'briise' ),
		'vegan'  => __( 'Végan', 'briise' ),
		'piment' => __( 'Épicé', 'briise' ),
	);
}

function briise_picto_svg( $type ) {
	$feuille = '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z"/><path d="M5 19 13 11"/>';
	$svg     = array(
		'vege'   => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' . $feuille . '</svg>',
		'vegan'  => '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z"/><path d="M5 19 13 11" stroke="#fff"/></svg>',
		'piment' => '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M15.5 7.5c2.6.4 4 2.7 3.2 5.6-1.2 4.6-6.6 7.9-12.4 7.4-1-.1-1.1-1.4-.2-1.7 4.4-1.6 6.3-4.4 6.9-8.5.3-1.9 1-2.9 2.5-2.8Z"/><path d="M15 7.6c.1-1.7.9-3 2.4-3.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
	);
	return $svg[ $type ] ?? '';
}

function briise_pictos_utilises( $ajout = null ) {
	static $vus = array();
	if ( 'vider' === $ajout ) {
		$r   = $vus;
		$vus = array();
		return $r;
	}
	if ( $ajout ) {
		$vus[ $ajout ] = true;
	}
	return $vus;
}

add_filter( 'render_block_core/paragraph', function ( $html ) {
	if ( false === strpos( $html, 'br-pc-nom' ) || false === strpos( $html, '[' ) ) {
		return $html;
	}
	$noms = briise_pictos_liste();
	return preg_replace_callback(
		'/\s*\[\s*(v[ée]g[ée](?:tarien)?|v[ée]gan|piment|[ée]pic[ée])(?:\s*([123]))?\s*\]/iu',
		function ( $m ) use ( $noms ) {
			$mot  = remove_accents( mb_strtolower( $m[1] ) );
			$type = 'vegan' === $mot ? 'vegan' : ( in_array( $mot, array( 'piment', 'epice' ), true ) ? 'piment' : 'vege' );
			$n    = 'piment' === $type ? max( 1, (int) ( $m[2] ?? 1 ) ) : 1;
			briise_pictos_utilises( $type );
			$lu = $noms[ $type ];
			if ( 'piment' === $type && $n > 1 ) {
				/* translators: %d: force du piment, de 2 à 3. */
				$lu = sprintf( __( 'Épicé, force %d sur 3', 'briise' ), $n );
			}
			return ' <span class="br-picto br-picto--' . $type . '" title="' . esc_attr( $lu ) . '">' . str_repeat( briise_picto_svg( $type ), $n ) . '<span class="screen-reader-text">' . esc_html( $lu ) . '</span></span>';
		},
		$html
	);
}, 10 );

add_filter( 'render_block_core/group', function ( $html, $block ) {
	$classes = $block['attrs']['className'] ?? '';
	if ( false === strpos( $classes, 'br-prixcat' ) ) {
		return $html;
	}
	$vus = briise_pictos_utilises( 'vider' );
	if ( ! $vus ) {
		return $html;
	}
	$items = '';
	foreach ( briise_pictos_liste() as $type => $nom ) {
		if ( isset( $vus[ $type ] ) ) {
			$items .= '<li><span class="br-picto br-picto--' . $type . '">' . briise_picto_svg( $type ) . '</span>' . esc_html( $nom ) . '</li>';
		}
	}
	$legende = '<ul class="br-pictos-legende" aria-label="' . esc_attr__( 'Légende de la carte', 'briise' ) . '">' . $items . '</ul>';
	$pos     = strrpos( $html, '</' );
	return false === $pos ? $html . $legende : substr( $html, 0, $pos ) . $legende . substr( $html, $pos );
}, 10, 2 );
