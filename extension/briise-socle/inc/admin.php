<?php
/**
 * Page « Mon entreprise » de l'administration.
 * Onglet « Horaires et annonces » : éditeurs et administrateurs.
 * Onglets « Entreprise », « Mentions légales », « Fonctions » : administrateurs.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function briise_onglets() {
	$onglets = array(
		'accueil'  => array( 'Accueil', 'edit_others_pages', '', 'briise_onglet_accueil' ),
		'annonces' => array( 'Horaires et annonces', 'edit_others_pages', 'briise_annonces' ),
		'identite' => array( 'Entreprise', 'manage_options', 'briise_entreprise' ),
		'legal'    => array( 'Mentions légales', 'manage_options', 'briise_legal' ),
		'formulaires' => array( 'Formulaires', 'manage_options', '', 'briise_onglet_formulaires' ),
		'fonctions' => array( 'Fonctions', 'manage_options', 'briise_fonctions' ),
		'controle'  => array( 'Contrôle', 'manage_options', '' ),
		'depart'    => array( 'Fin de collaboration', 'manage_options', '' ),
	);
	/**
	 * Un thème ou une extension peut ajouter un onglet :
	 * 'cle' => array( libellé, capacité, option enregistrée ou '', fonction d'affichage facultative ).
	 * Le thème Briise y ajoute « Démarrage » (kits et import d'un fichier de site).
	 */
	$onglets = apply_filters( 'briise_onglets', $onglets );
	return array_filter( $onglets, function ( $o ) {
		return current_user_can( $o[1] );
	} );
}

add_action( 'admin_menu', function () {
	add_menu_page( 'Mon entreprise', 'Mon entreprise', 'edit_others_pages', 'briise-entreprise', 'briise_page_reglages', 'dashicons-store', 3 );
} );

add_action( 'admin_enqueue_scripts', function ( $hook ) {
	if ( 'toplevel_page_briise-entreprise' !== $hook ) {
		return;
	}
	wp_enqueue_media();
	wp_enqueue_style( 'briise-admin', BRIISE_SOCLE_URL . 'assets/admin.css', array(), BRIISE_SOCLE_VERSION );
	wp_enqueue_script( 'briise-admin', BRIISE_SOCLE_URL . 'assets/admin.js', array( 'media-editor' ), BRIISE_SOCLE_VERSION, true );
} );

/**
 * Rubriques réservées à l'agence : rangées sous « Pour l'agence » dans le menu de Mon entreprise,
 * pour que le client ne s'y perde pas.
 */
function briise_onglets_agence() {
	return apply_filters( 'briise_onglets_agence', array( 'demarrage', 'fonctions', 'controle', 'depart' ) );
}

function briise_onglet_url( $cle, $ancre = '' ) {
	return admin_url( 'admin.php?page=briise-entreprise&onglet=' . $cle ) . ( $ancre ? '#' . $ancre : '' );
}

/* ----- Petits assistants d'affichage ----------------------------------------- */

function briise_nom( $option, $cle ) {
	return esc_attr( $option . '[' . implode( '][', (array) $cle ) . ']' );
}

function briise_ligne( $label, $champ, $aide = '', $pour = '' ) {
	printf(
		'<tr><th scope="row">%s</th><td>%s%s</td></tr>',
		$pour ? '<label for="' . esc_attr( $pour ) . '">' . esc_html( $label ) . '</label>' : esc_html( $label ),
		$champ, // Déjà échappé par l'appelant.
		$aide ? '<p class="description">' . wp_kses_post( $aide ) . '</p>' : ''
	);
}

function briise_texte( $option, $valeurs, $cle, $label, $aide = '', $attrs = '' ) {
	$id = 'br-' . $option . '-' . $cle;
	briise_ligne(
		$label,
		sprintf( '<input type="text" class="regular-text" id="%s" name="%s" value="%s" %s>', esc_attr( $id ), briise_nom( $option, $cle ), esc_attr( $valeurs[ $cle ] ?? '' ), $attrs ),
		$aide,
		$id
	);
}

function briise_zone( $option, $valeurs, $cle, $label, $aide = '', $lignes = 3 ) {
	$id  = 'br-' . $option . '-' . $cle;
	$val = $valeurs[ $cle ] ?? '';
	if ( is_array( $val ) ) {
		$val = implode( "\n", $val );
	}
	briise_ligne(
		$label,
		sprintf( '<textarea class="large-text" rows="%d" id="%s" name="%s">%s</textarea>', (int) $lignes, esc_attr( $id ), briise_nom( $option, $cle ), esc_textarea( $val ) ),
		$aide,
		$id
	);
}

function briise_pages( $option, $valeurs, $cle, $label, $aide = '', $vide = '— Aucune —' ) {
	$id = 'br-' . $option . '-' . $cle;
	briise_ligne(
		$label,
		wp_dropdown_pages( array(
			'name'              => $option . '[' . $cle . ']',
			'id'                => $id,
			'selected'          => (int) ( $valeurs[ $cle ] ?? 0 ),
			'show_option_none'  => $vide,
			'option_none_value' => '0',
			'echo'              => 0,
		) ),
		$aide,
		$id
	);
}

/* ----- Page ------------------------------------------------------------------- */

function briise_page_reglages() {
	$onglets = briise_onglets();
	if ( ! $onglets ) {
		wp_die( 'Accès refusé.' );
	}
	$actif = isset( $_GET['onglet'] ) ? sanitize_key( $_GET['onglet'] ) : 'accueil'; // phpcs:ignore WordPress.Security.NonceVerification
	if ( ! isset( $onglets[ $actif ] ) ) {
		$actif = array_key_first( $onglets );
	}
	$option = $onglets[ $actif ][2];
	$agence = briise_onglets_agence();
	$e      = briise_entreprise();
	$nom    = $e['name'] ? $e['name'] : get_bloginfo( 'name' );
	$lien   = function ( $cle, $o ) use ( $actif ) {
		printf(
			'<a href="%s" class="br-side-lien%s"%s>%s</a>',
			esc_url( briise_onglet_url( $cle ) ),
			$cle === $actif ? ' is-actif' : '',
			$cle === $actif ? ' aria-current="page"' : '',
			esc_html( $o[0] )
		);
	};
	?>
	<div class="wrap br-admin br-shell">
		<nav class="br-side" aria-label="Rubriques de Mon entreprise">
			<div class="br-side-tete">
				<span class="br-side-pastille" aria-hidden="true"><?php echo esc_html( mb_strtoupper( mb_substr( $nom, 0, 1 ) ) ); ?></span>
				<span><strong>Mon entreprise</strong><span class="br-side-nom"><?php echo esc_html( $nom ); ?></span></span>
			</div>
			<?php
			foreach ( $onglets as $cle => $o ) {
				if ( ! in_array( $cle, $agence, true ) ) {
					$lien( $cle, $o );
				}
			}
			$pour_agence = array_intersect_key( $onglets, array_flip( $agence ) );
			if ( $pour_agence ) {
				echo '<p class="br-side-groupe">Pour l’agence</p>';
				foreach ( $pour_agence as $cle => $o ) {
					$lien( $cle, $o );
				}
			}
			?>
			<a class="br-side-site" href="<?php echo esc_url( home_url( '/' ) ); ?>" target="_blank" rel="noopener">Voir le site<span class="screen-reader-text"> (nouvel onglet)</span></a>
		</nav>
		<div class="br-main">
			<?php if ( 'accueil' !== $actif ) : ?>
				<h1 class="br-titre"><?php echo esc_html( $onglets[ $actif ][0] ); ?></h1>
			<?php else : ?>
				<h1 class="screen-reader-text">Mon entreprise</h1>
			<?php endif; ?>
			<?php settings_errors(); ?>
			<?php $rappel = $onglets[ $actif ][3] ?? 'briise_onglet_' . $actif; ?>
			<?php if ( '' === $option ) : ?>
				<?php $propre = in_array( $actif, apply_filters( 'briise_onglets_mise_en_page', array( 'accueil', 'formulaires', 'apparence' ) ), true ); ?>
				<?php echo $propre ? '' : '<div class="br-carte br-contenu">'; ?>
				<?php call_user_func( $rappel ); ?>
				<?php echo $propre ? '' : '</div>'; ?>
			<?php else : ?>
			<form method="post" action="options.php" class="br-form">
				<?php
				settings_fields( $option );
				call_user_func( $rappel, $option, briise_reglage( $option ) );
				?>
				<div class="br-barre-enregistrer">
					<span class="br-barre-etat" role="status"></span>
					<?php submit_button( 'Enregistrer', 'primary', 'submit', false ); ?>
				</div>
			</form>
			<?php endif; ?>
			<?php do_action( 'briise_onglet_apres', $actif ); // Réglages qui ont leurs propres boutons (formulaires…). ?>
		</div>
	</div>
	<?php
}

/* ----- Accueil : où en est le site ---------------------------------------------- */

/**
 * Ce qui reste à faire avant (ou après) la mise en ligne. Chaque point vient d'un vrai contrôle :
 * rien n'est supposé. Retourne une liste de [ fait (bool), titre, aide, onglet, ancre ].
 * Filtre `briise_points_accueil` pour en ajouter.
 */
function briise_points_accueil() {
	$e      = briise_entreprise();
	$r      = briise_reglage( 'briise_entreprise' );
	$l      = briise_reglage( 'briise_legal' );
	$points = array(
		array( briise_horaires_renseignes(), 'Ajouter les horaires d’ouverture', 'Ils s’affichent sur le site et sont transmis à Google.', 'annonces', '' ),
		array( '' !== (string) $e['telephone'] || '' !== (string) $e['email'], 'Indiquer un téléphone ou un e-mail', 'Pour que les visiteurs puissent vous joindre.', 'identite', '' ),
		array( ! empty( $e['street'] ) && ! empty( $e['city'] ), 'Compléter l’adresse', 'Elle sert au plan, à l’itinéraire et au référencement local.', 'identite', '' ),
		array( ! empty( $e['description'] ), 'Décrire l’activité en une phrase', 'Elle apparaît sous le nom dans Google.', 'identite', '' ),
		array( (bool) get_theme_mod( 'custom_logo' ), 'Déposer le logo', 'Il s’affiche en haut de toutes les pages.', 'identite', '' ),
		array( ! empty( $l['siren'] ) && ! empty( $l['hebergeur_nom'] ), 'Compléter les mentions légales', 'Numéro SIREN et hébergeur : obligatoires.', 'legal', '' ),
		array( ! empty( $r['google'] ), 'Relier la fiche Google', 'Le lien de votre fiche sert aux avis et à l’itinéraire.', 'identite', '' ),
	);
	if ( function_exists( 'briise_fluentforms_actif' ) && briise_fluentforms_actif() ) {
		$un = false;
		foreach ( array_keys( briise_formulaires_types() ) as $t ) {
			$un = $un || briise_formulaire_id( $t );
		}
		$points[] = array( $un, 'Créer le formulaire de demande', 'Sans lui, la page d’action n’affiche que le téléphone et l’e-mail.', 'formulaires', '' );
	}
	// Photos d'exemple et repères à compléter encore présents dans les pages : on dit lesquels, et où.
	$photos  = array();
	$reperes = array();
	foreach ( get_posts( array( 'post_type' => array( 'page', 'briise_realisation' ), 'post_status' => array( 'publish', 'draft' ), 'numberposts' => 300 ) ) as $p ) {
		$lien = get_edit_post_link( $p->ID, 'raw' );
		if ( preg_match_all( '#/assets/images/sections/[^"\'\s)]*?photo=([a-z0-9-]+)#', $p->post_content, $m ) ) {
			foreach ( array_unique( $m[1] ) as $nom ) {
				$photos[] = array( $nom . '.jpg', $p->post_title, $lien );
			}
		} elseif ( false !== strpos( $p->post_content, '/assets/images/sections/' ) ) {
			$photos[] = array( 'une image d’exemple', $p->post_title, $lien );
		}
		if ( preg_match_all( '/\[[^\]\n]{0,60}(?:compléter|confirmer|remplacer)[^\]\n]{0,60}\]/u', wp_strip_all_tags( $p->post_content ), $m ) ) {
			foreach ( array_unique( $m[0] ) as $txt ) {
				$reperes[] = array( $txt, $p->post_title, $lien );
			}
		}
	}
	$n = count( $photos );
	$points[] = array( 0 === $n, $n ? sprintf( 'Remplacer %d photo%s d’exemple', $n, $n > 1 ? 's' : '' ) : 'Remplacer les photos d’exemple', 'Déposez chaque photo dans Médias sous le nom indiqué, puis cliquez sur « Placer les photos ».', 'demarrage', 'br-photos', $photos );
	$n = count( $reperes );
	$points[] = array( 0 === $n, $n ? sprintf( 'Compléter %d information%s entre crochets', $n, $n > 1 ? 's' : '' ) : 'Compléter les informations entre crochets', 'Elles restent visibles sur le site tant qu’elles ne sont pas remplacées.', '', '', $reperes );
	if ( briise_fonction( 'blog' ) ) {
		$n        = (int) wp_count_posts( 'post' )->publish;
		$points[] = array( $n > 0, 'Écrire le premier article', 'La page « ' . ( get_the_title( (int) get_option( 'page_for_posts' ) ) ?: 'Actualités' ) . ' » reste vide tant qu’aucun article n’est publié.', '', '', array(), admin_url( 'post-new.php' ) );
		if ( $n > 0 ) {
			// Articles qui n'ont pas été relus depuis un an : prix, dates et liens ont pu changer.
			$vieux = array();
			foreach ( get_posts( array( 'post_type' => 'post', 'post_status' => 'publish', 'numberposts' => 20, 'orderby' => 'modified', 'order' => 'ASC', 'date_query' => array( array( 'column' => 'post_modified_gmt', 'before' => '1 year ago' ) ) ) ) as $p ) {
				$vieux[] = array( $p->post_title, 'modifié le ' . get_the_modified_date( 'j F Y', $p ), get_edit_post_link( $p->ID, 'raw' ) );
			}
			$v        = count( $vieux );
			$points[] = array( 0 === $v, $v ? sprintf( 'Relire %d article%s de plus d’un an', $v, $v > 1 ? 's' : '' ) : 'Articles relus depuis moins d’un an', 'Vérifiez les prix, les dates et les liens, puis cliquez sur « Mettre à jour » : Google préfère les pages tenues à jour.', '', '', $vieux, admin_url( 'edit.php?orderby=modified&order=asc' ) );
		}
	}
	return apply_filters( 'briise_points_accueil', $points );
}

function briise_onglet_accueil() {
	$points = briise_points_accueil();
	$faits  = count( array_filter( array_column( $points, 0 ) ) );
	$total  = max( 1, count( $points ) );
	$pct    = (int) round( 100 * $faits / $total );
	$reste  = $total - $faits;
	$a      = briise_reglage( 'briise_annonces' );
	$jour   = (int) wp_date( 'N' );
	$plages = array();
	if ( ! empty( $a['jours'][ $jour ]['ouvert'] ) ) {
		foreach ( (array) $a['jours'][ $jour ]['plages'] as $pl ) {
			if ( ! empty( $pl[0] ) && ! empty( $pl[1] ) ) {
				$h        = function ( $t ) {
					return preg_replace( '/^0?(\d+):(\d\d)$/', '$1 h $2', $t ) === $t ? $t : rtrim( preg_replace( '/ h 00$/', ' h', preg_replace( '/^0?(\d+):(\d\d)$/', '$1 h $2', $t ) ) );
				};
				$plages[] = $h( $pl[0] ) . ' – ' . $h( $pl[1] );
			}
		}
	}
	$ferme_auj = false;
	foreach ( briise_fermetures_a_venir() as $f ) {
		$ferme_auj = $ferme_auj || ( $f['du'] <= briise_aujourdhui() && $f['au'] >= briise_aujourdhui() );
	}
	$aujourdhui = $ferme_auj ? 'Fermeture exceptionnelle' : ( $plages ? 'Ouvert, ' . implode( ' et ', $plages ) : ( briise_horaires_renseignes() ? 'Fermé' : 'Horaires non renseignés' ) );
	$bandeau    = function_exists( 'briise_bandeau_messages' ) ? briise_bandeau_messages() : array();
	$peut       = function ( $onglet ) {
		$o = briise_onglets();
		return '' === $onglet || isset( $o[ $onglet ] );
	};
	?>
	<div class="br-accueil">
		<div class="br-accueil-tete">
			<div>
				<h2 class="br-grand">Bonjour, voici où en est votre site</h2>
				<p class="br-doux">Chaque point mène directement au bon réglage.</p>
			</div>
		</div>
		<section class="br-carte br-etat">
			<div class="br-anneau" role="img" aria-label="<?php echo esc_attr( $pct . ' % prêt' ); ?>" style="--br-pct:<?php echo (int) $pct; ?>"><span><?php echo (int) $pct; ?> %</span></div>
			<div>
				<p class="br-etat-titre"><?php echo $reste ? esc_html( sprintf( 'Encore %d chose%s à faire', $reste, $reste > 1 ? 's' : '' ) ) : 'Tout l’essentiel est en place'; ?></p>
				<p class="br-doux"><?php echo $reste ? 'Chacune prend quelques minutes. Le site reste visible pendant que vous les faites.' : 'Pensez à tenir les horaires et les annonces à jour.'; ?></p>
			</div>
		</section>
		<div class="br-colonnes">
			<section class="br-carte br-liste-faire">
				<h2>À faire</h2>
				<?php foreach ( $points as $pt ) : ?>
					<?php if ( $pt[0] ) { continue; } ?>
					<div class="br-point">
						<span class="br-rond" aria-hidden="true"></span>
						<div class="br-point-texte"><strong><?php echo esc_html( $pt[1] ); ?></strong><span><?php echo esc_html( $pt[2] ); ?></span>
							<?php if ( ! empty( $pt[5] ) ) : ?>
								<details class="br-details"><summary>Voir le détail</summary><ul>
									<?php foreach ( array_slice( $pt[5], 0, 40 ) as $d ) : ?>
										<li><strong><?php echo esc_html( $d[0] ); ?></strong> · <?php echo $d[2] ? '<a href="' . esc_url( $d[2] ) . '">' . esc_html( $d[1] ) . '</a>' : esc_html( $d[1] ); ?></li>
									<?php endforeach; ?>
								</ul></details>
							<?php endif; ?>
						</div>
						<?php if ( ! empty( $pt[6] ) ) : ?>
							<a class="button" href="<?php echo esc_url( $pt[6] ); ?>">Faire maintenant<span class="screen-reader-text"> : <?php echo esc_html( $pt[1] ); ?></span></a>
						<?php elseif ( $pt[3] && $peut( $pt[3] ) ) : ?>
							<a class="button" href="<?php echo esc_url( briise_onglet_url( $pt[3], $pt[4] ) ); ?>">Faire maintenant<span class="screen-reader-text"> : <?php echo esc_html( $pt[1] ); ?></span></a>
						<?php elseif ( ! $pt[3] ) : ?>
							<a class="button" href="<?php echo esc_url( admin_url( 'edit.php?post_type=page' ) ); ?>">Voir les pages</a>
						<?php endif; ?>
					</div>
				<?php endforeach; ?>
				<?php $fait = array_filter( $points, function ( $pt ) { return $pt[0]; } ); ?>
				<?php if ( $fait ) : ?>
					<div class="br-point br-point--fait">
						<span class="br-rond" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg></span>
						<div class="br-point-texte"><span>Fait : <?php echo esc_html( implode( ', ', array_map( function ( $pt ) { return preg_replace( '/^(Ajouter|Indiquer|Compléter|Décrire|Déposer|Relier|Créer|Remplacer) (les |l’|le |la |un |une )?/u', '', $pt[1] ); }, $fait ) ) ); ?></span></div>
					</div>
				<?php endif; ?>
			</section>
			<div class="br-pile">
				<section class="br-carte">
					<h2>En ce moment sur le site</h2>
					<div class="br-ligne"><span>Aujourd’hui</span><strong><?php echo esc_html( $aujourdhui ); ?></strong></div>
					<div class="br-ligne"><span>Bandeau en haut du site</span><strong><?php echo $bandeau ? esc_html( wp_html_excerpt( $bandeau[0]['texte'], 60, '…' ) ) : 'Aucun'; ?></strong></div>
					<a class="br-lien-fort" href="<?php echo esc_url( briise_onglet_url( 'annonces' ) ); ?>">Annoncer une fermeture ou une nouveauté</a>
				</section>
				<section class="br-carte">
					<h2>Modifier</h2>
					<div class="br-raccourcis">
						<?php
						foreach ( array( 'annonces' => 'Horaires et annonces', 'identite' => 'Coordonnées et logo', 'apparence' => 'Apparence', 'formulaires' => 'Formulaires' ) as $cle => $txt ) {
							if ( $peut( $cle ) ) {
								echo '<a href="' . esc_url( briise_onglet_url( $cle ) ) . '">' . esc_html( $txt ) . '</a>';
							}
						}
						?>
						<a href="<?php echo esc_url( admin_url( 'edit.php?post_type=page' ) ); ?>">Les pages</a>
						<a href="<?php echo esc_url( admin_url( 'upload.php' ) ); ?>">Les photos</a>
					</div>
				</section>
			</div>
		</div>
	</div>
	<?php
}

/* ----- Formulaires : choix et aperçu ----------------------------------------------- */

/**
 * Champs que le visiteur remplit, par formulaire (repris de briise_formulaire_definition()).
 * [ libellé, hauteur : 'l' ligne, 'z' zone de texte, 'c' liste ]
 */
function briise_formulaire_apercu_champs( $type ) {
	$lieux = function_exists( 'briise_reservation_lieux' ) ? briise_reservation_lieux() : array();
	$c     = array(
		'devis'       => array( array( 'Votre nom', 'l' ), array( 'Téléphone', 'l' ), array( 'E-mail (facultatif)', 'l' ), array( 'Commune', 'l' ), array( 'Votre projet', 'c' ), array( 'Votre projet en quelques mots', 'z' ) ),
		'contact'     => array( array( 'Votre nom', 'l' ), array( 'Téléphone', 'l' ), array( 'E-mail (facultatif)', 'l' ), array( 'Votre message', 'z' ) ),
		'rappel'      => array( array( 'Votre projet', 'c' ), array( 'Commune', 'l' ), array( 'Votre nom', 'l' ), array( 'Téléphone', 'l' ) ),
		'reservation' => array_merge( array( array( 'Prestation', 'c' ) ), $lieux ? array( array( 'Lieu', 'c' ) ) : array(), array( array( 'Date souhaitée', 'l' ), array( 'Votre nom', 'l' ), array( 'Téléphone', 'l' ), array( 'E-mail', 'l' ), array( 'Un mot pour préparer (facultatif)', 'z' ) ) ),
	);
	return $c[ $type ] ?? array();
}

function briise_onglet_formulaires() {
	if ( ! function_exists( 'briise_formulaires_types' ) ) {
		return;
	}
	$types = briise_formulaires_types();
	$pour  = array(
		'devis'       => 'Pour un artisan ou un prestataire : le visiteur décrit son projet.',
		'contact'     => 'Pour une simple question.',
		'rappel'      => 'Quatre champs, pour une demande express et les pages de publicité.',
		'reservation' => 'Pour un restaurant, un lieu, un métier sur rendez-vous : la date et la prestation.',
	);
	$apres = array(
		'devis'       => 'Vous recevez un e-mail avec la demande ; le visiteur reçoit une confirmation et peut y répondre avec ses photos.',
		'contact'     => 'Vous recevez le message par e-mail ; « Répondre » écrit directement au visiteur.',
		'rappel'      => 'Vous recevez le nom et le téléphone à rappeler.',
		'reservation' => 'Vous recevez la date et la prestation demandées ; le visiteur sait que rien n’est confirmé avant votre réponse.',
	);
	$premier = array_key_first( $types );
	foreach ( array_keys( $types ) as $t ) {
		if ( briise_formulaire_id( $t ) ) {
			$premier = $t;
			break;
		}
	}
	?>
	<p class="br-doux br-intro">Choisissez un formulaire : l’aperçu montre exactement ce que remplira le visiteur.</p>
	<div class="br-colonnes br-colonnes--apercu" data-br-formulaires>
		<div class="br-carte">
			<h2>Les formulaires</h2>
			<div class="br-choix-liste" role="radiogroup" aria-label="Formulaire à afficher">
				<?php foreach ( $types as $t => $nom ) : ?>
					<?php $id = briise_formulaire_id( $t ); ?>
					<button type="button" class="br-choix" role="radio" aria-checked="<?php echo $t === $premier ? 'true' : 'false'; ?>" data-type="<?php echo esc_attr( $t ); ?>">
						<strong><?php echo esc_html( $nom ); ?></strong>
						<span><?php echo esc_html( $pour[ $t ] ?? '' ); ?></span>
						<em class="br-etiquette<?php echo $id ? ' is-ok' : ''; ?>"><?php echo $id ? 'En place' : 'Pas encore créé'; ?></em>
					</button>
				<?php endforeach; ?>
			</div>
		</div>
		<section class="br-carte br-apercu-cadre" aria-label="Aperçu du formulaire">
			<?php foreach ( $types as $t => $nom ) : ?>
				<div class="br-apercu-form" data-type="<?php echo esc_attr( $t ); ?>"<?php echo $t === $premier ? '' : ' hidden'; ?>>
					<p class="br-apercu-legende">Ce que voit le visiteur</p>
					<div class="br-faux-site">
						<div class="br-faux-form">
							<?php foreach ( briise_formulaire_apercu_champs( $t ) as $c ) : ?>
								<div class="br-faux-champ br-faux-champ--<?php echo esc_attr( $c[1] ); ?>"><span><?php echo esc_html( $c[0] ); ?></span><i></i></div>
							<?php endforeach; ?>
							<span class="br-faux-bouton"><?php echo esc_html( briise_formulaire_mots( $t )['bouton'] ?? 'Envoyer' ); ?></span>
						</div>
					</div>
					<p class="br-doux"><?php echo esc_html( $apres[ $t ] ?? '' ); ?></p>
				</div>
			<?php endforeach; ?>
		</section>
	</div>
	<?php
}

/* ----- Onglet Horaires et annonces ------------------------------------------------ */

function briise_onglet_annonces( $o, $v ) {
	?>
	<h2 class="title">Horaires d’ouverture</h2>
	<p class="description">Affichés dans le pied de page et transmis à Google. Pour une journée continue, ne remplissez que la première plage.</p>
	<table class="br-jours" role="presentation">
		<?php foreach ( BRIISE_JOURS as $n => $nom ) : $j = $v['jours'][ $n ]; ?>
			<tr>
				<th scope="row"><label><input type="checkbox" name="<?php echo briise_nom( $o, array( 'jours', $n, 'ouvert' ) ); ?>" value="1" <?php checked( $j['ouvert'] ); ?>> <?php echo esc_html( ucfirst( $nom ) ); ?></label></th>
				<?php for ( $i = 0; $i < 2; $i++ ) : ?>
					<td>
						<input type="time" aria-label="<?php echo esc_attr( ucfirst( $nom ) . ', plage ' . ( $i + 1 ) . ', ouverture' ); ?>" name="<?php echo briise_nom( $o, array( 'jours', $n, 'plages', $i, 0 ) ); ?>" value="<?php echo esc_attr( $j['plages'][ $i ][0] ); ?>">
						à
						<input type="time" aria-label="<?php echo esc_attr( ucfirst( $nom ) . ', plage ' . ( $i + 1 ) . ', fermeture' ); ?>" name="<?php echo briise_nom( $o, array( 'jours', $n, 'plages', $i, 1 ) ); ?>" value="<?php echo esc_attr( $j['plages'][ $i ][1] ); ?>">
					</td>
				<?php endfor; ?>
			</tr>
		<?php endforeach; ?>
	</table>
	<p class="description">Case décochée : jour fermé. Rien de coché du tout : les horaires ne s’affichent pas sur le site.</p>
	<table class="form-table" role="presentation">
		<?php briise_texte( $o, $v, 'note', 'Précision', 'Facultatif. Ex. : « Sur rendez-vous uniquement », « Fermé les jours fériés ».' ); ?>
	</table>

	<h2 class="title">Fermetures exceptionnelles</h2>
	<p class="description">Congés, jours fériés travaillés ou non, travaux. Elles s’affichent sous les horaires jusqu’à leur dernier jour, puis disparaissent toutes seules.</p>
	<table class="br-jours" role="presentation">
		<?php foreach ( $v['fermetures'] as $i => $f ) : ?>
			<tr>
				<td>Du <input type="date" aria-label="Fermeture <?php echo (int) $i + 1; ?>, premier jour" name="<?php echo briise_nom( $o, array( 'fermetures', $i, 'du' ) ); ?>" value="<?php echo esc_attr( $f['du'] ); ?>"></td>
				<td>au <input type="date" aria-label="Fermeture <?php echo (int) $i + 1; ?>, dernier jour" name="<?php echo briise_nom( $o, array( 'fermetures', $i, 'au' ) ); ?>" value="<?php echo esc_attr( $f['au'] ); ?>"></td>
				<td><input type="text" class="regular-text" placeholder="Motif (facultatif) : congés d’été" aria-label="Fermeture <?php echo (int) $i + 1; ?>, motif" name="<?php echo briise_nom( $o, array( 'fermetures', $i, 'motif' ) ); ?>" value="<?php echo esc_attr( $f['motif'] ); ?>"></td>
			</tr>
		<?php endforeach; ?>
	</table>
	<?php if ( briise_fonction( 'bandeau' ) ) : ?>
		<p><label><input type="checkbox" name="<?php echo briise_nom( $o, 'annoncer' ); ?>" value="1" <?php checked( $v['annoncer'] ); ?>> Annoncer aussi chaque fermeture dans le bandeau du site, 7 jours avant</label></p>
	<?php else : ?>
		<input type="hidden" name="<?php echo briise_nom( $o, 'annoncer' ); ?>" value="<?php echo $v['annoncer'] ? '1' : ''; ?>">
	<?php endif; ?>

	<?php if ( briise_fonction( 'bandeau' ) ) : ?>
		<h2 class="title">Bandeau d’information</h2>
		<p class="description">Un message court en haut de toutes les pages. Les visiteurs peuvent le fermer ; il revient si vous changez le texte.</p>
		<table class="form-table" role="presentation">
			<?php
			briise_ligne( 'Afficher', '<label><input type="checkbox" name="' . briise_nom( $o, 'bandeau_actif' ) . '" value="1" ' . checked( $v['bandeau_actif'], true, false ) . '> Le bandeau est visible sur le site</label>' );
			briise_texte( $o, $v, 'bandeau_texte', 'Message', '160 caractères au plus. Ex. : « Nouveau : cours du samedi matin dès janvier ».', 'maxlength="160"' );
			briise_texte( $o, $v, 'bandeau_lien', 'Texte du lien', 'Facultatif. Ex. : « Voir le planning ».' );
			briise_texte( $o, $v, 'bandeau_url', 'Adresse du lien', 'Facultatif. Copiez l’adresse de la page visée.' );
			briise_ligne( 'Dernier jour d’affichage', '<input type="date" id="br-bandeau-fin" name="' . briise_nom( $o, 'bandeau_fin' ) . '" value="' . esc_attr( $v['bandeau_fin'] ) . '">', 'Facultatif. Le bandeau disparaît tout seul le lendemain.', 'br-bandeau-fin' );
			?>
		</table>
		<?php
		$palette = wp_get_global_settings( array( 'color', 'palette', 'theme' ) );
		$couleur = '#1d2327';
		foreach ( (array) $palette as $c ) {
			if ( in_array( $c['slug'] ?? '', array( 'accent', 'secondaire' ), true ) ) {
				$couleur = $c['color'];
				break;
			}
		}
		?>
		<div class="br-apercu-bandeau" data-br-bandeau style="--br-bandeau:<?php echo esc_attr( $couleur ); ?>">
			<p class="br-apercu-legende">Aperçu <span class="br-compteur" data-br-compteur></span></p>
			<div class="br-ab-ordi"><div class="br-ab-barre"><strong data-br-ab-texte></strong> <u data-br-ab-lien></u></div><div class="br-ab-entete"><span><?php echo esc_html( get_bloginfo( 'name' ) ); ?></span><i></i><i></i><i></i></div></div>
			<div class="br-ab-tel"><div class="br-ab-barre"><span data-br-ab-texte></span> <u data-br-ab-lien></u></div><div class="br-ab-entete"><span><?php echo esc_html( get_bloginfo( 'name' ) ); ?></span></div></div>
			<p class="br-doux br-ab-conseil" data-br-ab-conseil></p>
		</div>

	<?php endif; ?>

	<h2 class="title">Prochaines disponibilités</h2>
	<p class="description">Facultatif. « Prochaines visites possibles à partir du lundi 1er décembre » : sur la carte « Prochaine date libre » des pages qui en ont une<?php echo briise_fonction( 'bandeau' ) ? ', et dans le bandeau avec le bouton d’action du site' : ''; ?>. Elle disparaît toute seule une fois la date passée, ou 30 jours après la dernière mise à jour, pour ne jamais afficher une date fausse : pensez à la confirmer chaque mois.</p>
	<table class="form-table" role="presentation">
		<?php
		briise_ligne( 'À partir du', '<input type="date" id="br-dispo-date" name="' . briise_nom( $o, 'dispo_date' ) . '" value="' . esc_attr( $v['dispo_date'] ) . '">', 'Laissez vide pour ne rien afficher.', 'br-dispo-date' );
		briise_texte( $o, $v, 'dispo_texte', 'Début de la phrase', 'Ex. : « Prochaines visites possibles », « Prochains rendez-vous libres », « Prochaine intervention possible ».', 'maxlength="80"' );
		if ( $v['dispo_date'] && $v['dispo_maj'] ) {
			$expire = wp_date( 'Y-m-d', strtotime( $v['dispo_maj'] . ' 12:00:00' ) + 30 * DAY_IN_SECONDS );
			$etat   = briise_disponibilite() ? 'Affichée sur le site jusqu’au ' . briise_date( min( $expire, $v['dispo_date'] ), true ) . ' au plus tard.' : 'Plus affichée : la date est passée ou elle n’a pas été mise à jour depuis 30 jours.';
			briise_ligne( 'État', '<p style="margin:0">' . esc_html( $etat ) . '</p><label><input type="checkbox" name="' . briise_nom( $o, 'dispo_confirmer' ) . '" value="1"> La date est toujours juste (repart pour 30 jours)</label>' );
		}
		?>
	</table>
	<?php
}

/* ----- Onglet Entreprise -------------------------------------------------------- */

/**
 * Choix d'une image de la médiathèque (logo).
 */
function briise_media( $option, $cle, $id, $label, $aide = '', $fonce = false ) {
	$img  = $id ? wp_get_attachment_image_url( $id, 'medium' ) : '';
	$html = '<div class="br-media' . ( $img ? ' br-media-rempli' : '' ) . '">'
		. '<div class="br-media-apercu' . ( $fonce ? ' br-fonce' : '' ) . '">' . ( $img ? '<img src="' . esc_url( $img ) . '" alt="">' : '' ) . '</div>'
		. '<input type="hidden" name="' . briise_nom( $option, $cle ) . '" value="' . (int) $id . '">'
		. '<button type="button" class="button br-media-choisir">Choisir une image</button>'
		. '<button type="button" class="button-link br-media-retirer">Retirer</button></div>';
	briise_ligne( $label, $html, $aide );
}

function briise_onglet_identite( $o, $v ) {
	$manque = array();
	if ( ! $v['telephone'] && ! $v['email'] ) {
		$manque[] = 'un moyen de contact (téléphone ou e-mail)';
	}
	if ( ! $v['street'] || ! $v['city'] ) {
		$manque[] = 'l’adresse complète (ou la ville seule pour une activité à domicile)';
	}
	if ( 'LocalBusiness' === $v['type'] ) {
		$manque[] = 'un type d’activité plus précis que « générique », s’il existe';
	}
	if ( ! $v['description'] ) {
		$manque[] = 'la description de l’activité';
	}
	if ( '' === $v['latitude'] && $v['street'] ) {
		$manque[] = 'les coordonnées GPS (itinéraire plus précis)';
	}
	if ( ! $v['google'] ) {
		$manque[] = 'le lien de la fiche Google';
	}
	if ( ! briise_horaires_renseignes() ) {
		$manque[] = 'les horaires (onglet « Horaires et annonces »)';
	}
	?>
	<div class="br-a-faire<?php echo $manque ? '' : ' br-ok'; ?>">
		<strong>À recopier à l’identique de la fiche Google Business Profile</strong> (nom, adresse, téléphone, horaires) : la moindre différence affaiblit le référencement local.
		<?php if ( $manque ) : ?>
			<ul><?php foreach ( $manque as $m ) { echo '<li>Manque : ' . esc_html( $m ) . '</li>'; } ?></ul>
		<?php else : ?>
			<p style="margin:6px 0 0">Tout l’essentiel est renseigné.</p>
		<?php endif; ?>
	</div>

	<h2 class="title">Identité</h2>
	<table class="form-table" role="presentation">
		<?php
		briise_texte( $o, array( 'name' => get_bloginfo( 'name' ) ), 'name', 'Nom commercial', 'Le nom affiché partout, identique à la fiche Google. C’est aussi le titre du site dans WordPress.' );
		briise_texte( $o, array( 'slogan' => get_bloginfo( 'description' ) ), 'slogan', 'Slogan', 'Une phrase courte sous le nom, dans le pied de page.' );
		briise_media( $o, 'logo', (int) get_theme_mod( 'custom_logo' ), 'Logo', 'Affiché dans l’en-tête à la place du nom (le nom reste lu par Google et les lecteurs d’écran). Format conseillé : PNG transparent ou SVG converti en PNG, au moins 400 px de large. Sans logo, le nom s’affiche en texte.' );
		briise_media( $o, 'logo_clair', (int) $v['logo_clair'], 'Logo pour fond foncé', 'Facultatif : version claire du logo pour le pied de page, qui est sombre. Sans elle, le pied de page affiche le nom en texte.', true );
		briise_media( $o, 'pictogramme', (int) ( $v['pictogramme'] ?? 0 ), 'Pictogramme', 'Facultatif : la partie dessinée du logo, seule (sans le nom). Elle remplace le logo dans la barre du haut quand on fait défiler la page.', true );
		briise_media( $o, 'pictogramme_clair', (int) ( $v['pictogramme_clair'] ?? 0 ), 'Pictogramme pour fond foncé', 'Facultatif : sa version claire, pour les barres sombres.', true );
		?>
	</table>

	<h2 class="title">Activité</h2>
	<table class="form-table" role="presentation">
		<?php
		$select = '<select id="br-type" name="' . briise_nom( $o, 'type' ) . '">';
		foreach ( briise_types_activite() as $cle => $label ) {
			$select .= '<option value="' . esc_attr( $cle ) . '"' . selected( $v['type'], $cle, false ) . '>' . esc_html( $label ) . '</option>';
		}
		$select .= '</select>';
		briise_ligne( 'Type d’activité', $select, 'Indique à Google la nature exacte de l’entreprise. Choisir le plus précis.', 'br-type' );
		briise_zone( $o, $v, 'description', 'Description courte', 'Deux phrases : ce que fait l’entreprise, pour qui, où. Reprise par Google et les assistants IA.' );
		briise_texte( $o, $v, 'price_range', 'Gamme de prix', 'Facultatif. Ex. : « 25 € – 60 € » ou « €€ ».' );
		briise_zone( $o, $v, 'areas', 'Zone d’intervention', 'Une ville ou un secteur par ligne. Utile surtout pour les services à domicile.', 4 );
		?>
	</table>

	<h2 class="title">Coordonnées</h2>
	<table class="form-table" role="presentation">
		<?php
		briise_texte( $o, $v, 'street', 'Adresse', 'Numéro et rue. Laisser vide si l’activité n’accueille pas de public.' );
		briise_texte( $o, $v, 'postal_code', 'Code postal', '', 'inputmode="numeric" style="width:8em"' );
		briise_texte( $o, $v, 'city', 'Ville' );
		briise_texte( $o, array( 'telephone' => briise_telephone_lisible( $v['telephone'] ) ), 'telephone', 'Téléphone', 'Format libre : 06 12 34 56 78.', 'inputmode="tel"' );
		briise_texte( $o, $v, 'email', 'E-mail de contact', 'Affiché sur le site, protégé contre les robots collecteurs.', 'inputmode="email"' );
		briise_zone( $o, $v, 'destinataires', 'Autres adresses qui reçoivent les demandes', 'Une adresse par ligne. Elles reçoivent aussi les demandes des formulaires de devis et de contact, en plus de l’e-mail de contact. Non affichées sur le site.', 2 );
		$gps_aide = 'Facultatif. Sur Google Maps, clic droit sur l’emplacement exact, puis clic sur les chiffres pour les copier.';
		if ( $v['street'] ) {
			$gps_aide .= ' <a href="' . esc_url( 'https://www.google.com/maps/search/?api=1&query=' . rawurlencode( briise_adresse_ligne() ) ) . '" target="_blank" rel="noopener">Ouvrir l’adresse dans Google Maps</a>';
		}
		briise_ligne(
			'Coordonnées GPS',
			'<input type="text" aria-label="Latitude" placeholder="Latitude : 48.4045" style="width:12em" name="' . briise_nom( $o, 'latitude' ) . '" value="' . esc_attr( $v['latitude'] ) . '"> <input type="text" aria-label="Longitude" placeholder="Longitude : 2.4661" style="width:12em" name="' . briise_nom( $o, 'longitude' ) . '" value="' . esc_attr( $v['longitude'] ) . '">',
			$gps_aide
		);
		?>
	</table>

	<h2 class="title">Action principale</h2>
	<table class="form-table" role="presentation">
		<?php
		briise_texte( $o, $v, 'cta_label', 'Libellé du bouton', 'Le bouton de l’en-tête, du pied de page et du bouton fixe mobile. Ex. : « Prendre rendez-vous », « Demander un devis ».' );
		briise_pages( $o, $v, 'cta_page', 'Page visée', 'Par défaut : la page « contact » si elle existe.', '— Page « contact » —' );
		briise_texte( $o, $v, 'cta_url', 'Ou adresse externe', 'Facultatif, remplace la page : lien de réservation en ligne (Doctolib, Calendly, Planity…).' );
		?>
	</table>

	<h2 class="title">Avis Google</h2>
	<table class="form-table" role="presentation">
		<?php
		briise_texte( $o, $v, 'avis_note', 'Note moyenne', 'Votre vraie note Google, par exemple 4,8. Vide : aucune note n’est affichée. À mettre à jour de temps en temps.', 'style="width:6em"' );
		briise_texte( $o, $v, 'avis_nombre', 'Nombre d’avis', 'Le nombre d’avis Google réels.', 'style="width:6em" inputmode="numeric"' );
		?>
	</table>

	<h2 class="title">Personne mise en avant</h2>
	<table class="form-table" role="presentation">
		<?php
		briise_texte( $o, $v, 'person_name', 'Nom et prénom', 'Le dirigeant ou le praticien, si l’activité repose sur une personne. Sinon, laisser vide.' );
		briise_texte( $o, $v, 'person_job', 'Métier ou titre' );
		briise_pages( $o, $v, 'person_page', 'Page de présentation', 'La page « À propos » qui lui est consacrée.' );
		?>
	</table>

	<h2 class="title">Réseaux et fiche Google</h2>
	<table class="form-table" role="presentation">
		<?php
		briise_texte( $o, $v, 'google', 'Fiche Google', 'Lien « Partager » de la fiche Google Business Profile.' );
		briise_texte( $o, $v, 'instagram', 'Instagram' );
		briise_texte( $o, $v, 'facebook', 'Facebook' );
		briise_texte( $o, $v, 'linkedin', 'LinkedIn' );
		briise_texte( $o, $v, 'tiktok', 'TikTok' );
		briise_texte( $o, $v, 'youtube', 'YouTube' );
		briise_texte( $o, $v, 'pinterest', 'Pinterest' );
		briise_zone( $o, $v, 'autres', 'Autres profils', 'Une adresse par ligne (Pages Jaunes, annuaire professionnel…). Non affichés, seulement transmis à Google.', 2 );
		?>
	</table>

	<h2 class="title">Pages particulières</h2>
	<table class="form-table" role="presentation">
		<?php briise_pages( $o, $v, 'faq_page', 'Page de questions', 'Ses questions en accordéon sont transmises à Google. Par défaut : la page « faq ».', '— Page « faq » —' ); ?>
	</table>
	<?php
	?>
	<h2 class="title">Cartes Coordonnées et Zone d’intervention</h2>
	<p class="description">Facultatif. Ces précisions s’affichent dans les sections « Coordonnées (carte) » et « Zone d’intervention (carte) ». Le téléphone, l’e-mail, l’adresse et les horaires viennent des champs ci-dessus : rien n’est à taper deux fois.</p>
	<table class="form-table" role="presentation">
		<?php
		briise_texte( $o, $v, 'precision_telephone', 'Précision sous le téléphone', 'Exemple : « Le dirigeant décroche lui-même ». Vide : « Appel direct aux heures d’ouverture ».' );
		briise_texte( $o, $v, 'precision_email', 'Précision sous l’e-mail', 'Exemple : « Réponse sous 24 h ouvrées ». Uniquement si c’est tenu.' );
		briise_texte( $o, $v, 'precision_adresse', 'Précision sous l’adresse', 'Exemple : « À 15 min de Nice » ou « Atelier sur rendez-vous ».' );
		briise_texte( $o, $v, 'badge_coord_titre', 'Badge de la carte Coordonnées', 'Un argument fort, court. Exemple : « Urgences industrielles ». Vide : pas de badge.' );
		briise_texte( $o, $v, 'badge_coord_texte', 'Sous le badge', 'Exemple : « Intervention rapide possible ».' );
		briise_texte( $o, $v, 'badge_zone_titre', 'Badge de la carte Zone', 'Exemple : « Intervention mobile ». Vide : pas de badge.' );
		briise_texte( $o, $v, 'badge_zone_texte', 'Sous le badge', 'Exemple : « Sur site ou en atelier ».' );
		briise_texte( $o, $v, 'zone_soustitre', 'Sous-titre de la carte Zone', 'Vide : « Depuis notre atelier de [ville] ».' );
		briise_zone( $o, $v, 'zone_secteurs', 'Secteurs de la zone', 'Une ligne par commune, regroupées par secteur. « # Secteur | précision » ouvre un secteur (3 au plus conseillés) ; « Commune | précision » ajoute une commune ; « + texte » ajoute une étiquette en bas du secteur. Exemple :<br><code># Alpes-Maritimes | Autour de l’atelier</code><br><code>Carros | siège</code><br><code>Nice | et Côte d’Azur</code><br><code>+ Alpes-de-Haute-Provence</code><br>Vide : la carte reprend la liste « Zone d’intervention » ci-dessus.', 9 );
		briise_zone( $o, $v, 'zone_points', 'Communes du schéma de zone', 'Pour les sections « Zone d’intervention en liste » et « Zone d’intervention sur un plan » (distances calculées seules). Une commune par ligne : nom ; latitude ; longitude ; et, si vous voulez, le délai habituel de visite. La première ligne est votre adresse, au centre. Les coordonnées se lisent dans Google Maps (clic droit sur la commune). Exemple :<br><code>Saran ; 47.950 ; 1.877</code><br><code>Orléans ; 47.902 ; 1.909 ; 48 h</code><br>Le plan est fabriqué à l’enregistrement, à partir d’OpenStreetMap, et gardé sur votre site.', 6 );
		briise_texte( $o, $v, 'zone_rayon', 'Rayon d’intervention (km)', 'Dessine le cercle autour de votre adresse. Vide : pas de cercle.' );
		?>
	</table>

	<h2 class="title">Qualifications et assurances</h2>
	<p class="description">Uniquement des qualifications réelles et en cours : Qualibat, RGE, Qualifelec, garantie décennale, ISO 9001… Le lien « Vérifier » mène à l’annuaire officiel (france-renov.gouv.fr pour le RGE, qualibat.com pour Qualibat). Le lendemain de la date de fin, la ligne disparaît du site toute seule. Logo : le fichier officiel fourni par l’organisme.<?php echo briise_fonction( 'qualifications' ) ? '' : ' <strong>La fonction « Qualifications » est désactivée (onglet Fonctions) : rien ne s’affiche sur le site.</strong>'; ?></p>
	<table class="widefat striped br-qualifs-admin" role="presentation" style="max-width:1100px">
		<thead><tr><th>Nom</th><th>Précision</th><th>Numéro</th><th>Valable jusqu’au</th><th>Lien « Vérifier »</th><th>Logo</th></tr></thead>
		<tbody>
		<?php
		$qs = array_pad( (array) $v['qualifications'], BRIISE_QUALIFS_MAX, array() );
		foreach ( $qs as $i => $q ) {
			$q   = wp_parse_args( $q, array( 'nom' => '', 'detail' => '', 'numero' => '', 'fin' => '', 'lien' => '', 'logo' => 0 ) );
			$n   = (int) $i + 1;
			$img = $q['logo'] ? wp_get_attachment_image_url( $q['logo'], 'thumbnail' ) : '';
			echo '<tr>';
			echo '<td><input type="text" aria-label="Qualification ' . $n . ', nom" placeholder="Qualibat RGE" name="' . briise_nom( $o, array( 'qualifications', $i, 'nom' ) ) . '" value="' . esc_attr( $q['nom'] ) . '"></td>';
			echo '<td><input type="text" aria-label="Qualification ' . $n . ', précision" placeholder="Menuiseries extérieures" name="' . briise_nom( $o, array( 'qualifications', $i, 'detail' ) ) . '" value="' . esc_attr( $q['detail'] ) . '"></td>';
			echo '<td><input type="text" style="width:9em" aria-label="Qualification ' . $n . ', numéro" name="' . briise_nom( $o, array( 'qualifications', $i, 'numero' ) ) . '" value="' . esc_attr( $q['numero'] ) . '"></td>';
			echo '<td><input type="date" aria-label="Qualification ' . $n . ', valable jusqu’au" name="' . briise_nom( $o, array( 'qualifications', $i, 'fin' ) ) . '" value="' . esc_attr( $q['fin'] ) . '"></td>';
			echo '<td><input type="url" aria-label="Qualification ' . $n . ', lien de vérification" placeholder="https://" name="' . briise_nom( $o, array( 'qualifications', $i, 'lien' ) ) . '" value="' . esc_attr( $q['lien'] ) . '"></td>';
			echo '<td><div class="br-media' . ( $img ? ' br-media-rempli' : '' ) . '"><div class="br-media-apercu">' . ( $img ? '<img src="' . esc_url( $img ) . '" alt="">' : '' ) . '</div><input type="hidden" name="' . briise_nom( $o, array( 'qualifications', $i, 'logo' ) ) . '" value="' . (int) $q['logo'] . '"><button type="button" class="button br-media-choisir" aria-label="Choisir le logo de la qualification ' . $n . '">Choisir</button><button type="button" class="button-link br-media-retirer">Retirer</button></div></td>';
			echo '</tr>';
		}
		?>
		</tbody>
	</table>
	<table class="form-table" role="presentation">
		<?php
		briise_ligne( 'Pied de page', '<input type="hidden" name="' . briise_nom( $o, 'qualifs_pied' ) . '" value="0"><label><input type="checkbox" name="' . briise_nom( $o, 'qualifs_pied' ) . '" value="1" ' . checked( ! empty( $v['qualifs_pied'] ), true, false ) . '> Afficher aussi les qualifications dans le pied de page, sur toutes les pages</label>' );
		?>
	</table>
	<?php
}

/* ----- Onglet Mentions légales ---------------------------------------------------- */

function briise_onglet_legal( $o, $v ) {
	?>
	<p class="description" style="margin-top:1em">Ces informations alimentent la page Mentions légales, via le code court <code>[briise_mentions_legales]</code>. Un champ obligatoire vide y apparaît en « [à compléter] ».</p>

	<h2 class="title">Éditeur du site</h2>
	<table class="form-table" role="presentation">
		<?php
		briise_texte( $o, $v, 'raison_sociale', 'Raison sociale', 'Ou nom et prénom pour un entrepreneur individuel.' );
		briise_texte( $o, $v, 'forme', 'Forme juridique', 'Ex. : SAS, SARL, EURL, Entrepreneur individuel.' );
		briise_texte( $o, $v, 'capital', 'Capital social', 'Facultatif pour un entrepreneur individuel. Ex. : « 5 000 € ».' );
		briise_texte( $o, $v, 'siren', 'SIREN ou SIRET' );
		briise_texte( $o, $v, 'rcs', 'Immatriculation', 'Ex. : « RCS Évry 123 456 789 » ou « RM 123 456 789 ».' );
		briise_texte( $o, $v, 'tva', 'TVA intracommunautaire', 'Facultatif.' );
		briise_zone( $o, $v, 'siege', 'Siège social', 'Si différent de l’adresse de l’onglet « Entreprise ».', 2 );
		briise_texte( $o, $v, 'directeur', 'Directeur de la publication', 'En général le dirigeant.' );
		?>
	</table>

	<h2 class="title">Hébergeur</h2>
	<table class="form-table" role="presentation">
		<?php
		briise_texte( $o, $v, 'hebergeur_nom', 'Nom', 'Ex. : o2switch, OVH, Hostinger.' );
		briise_zone( $o, $v, 'hebergeur_adresse', 'Adresse', '', 2 );
		briise_texte( $o, $v, 'hebergeur_tel', 'Téléphone', 'Facultatif.' );
		?>
	</table>

	<h2 class="title">Profession réglementée</h2>
	<p class="description">Avocats, professions de santé, experts-comptables, architectes… Sinon, laisser vide.</p>
	<table class="form-table" role="presentation">
		<?php
		briise_texte( $o, $v, 'titre_pro', 'Titre professionnel', 'Et le pays où il a été obtenu. Ex. : « Masseur-kinésithérapeute (France) ».' );
		briise_texte( $o, $v, 'ordre', 'Ordre ou organisme', 'Ex. : « Ordre des masseurs-kinésithérapeutes de l’Essonne ».' );
		briise_texte( $o, $v, 'regles_url', 'Règles professionnelles', 'Lien vers le code de déontologie.' );
		?>
	</table>

	<h2 class="title">Médiateur de la consommation</h2>
	<p class="description">Obligatoire dès que l’entreprise vend à des particuliers.</p>
	<table class="form-table" role="presentation">
		<?php
		briise_texte( $o, $v, 'mediateur_nom', 'Nom du médiateur' );
		briise_texte( $o, $v, 'mediateur_url', 'Site du médiateur' );
		?>
	</table>

	<h2 class="title">Réalisation du site</h2>
	<table class="form-table" role="presentation">
		<?php
		briise_texte( $o, $v, 'realisation', 'Agence' );
		briise_texte( $o, $v, 'realisation_url', 'Site de l’agence', 'Facultatif.' );
		?>
	</table>
	<?php
}

/* ----- Onglet Fonctions ------------------------------------------------------------ */

function briise_onglet_fonctions( $o, $v ) {
	?>
	<h2 class="title">Fonctions du thème</h2>
	<p class="description">Une fonction désactivée ne charge aucun fichier.</p>
	<?php foreach ( briise_fonctions_liste() as $cle => $f ) : ?>
		<div class="br-fonction">
			<label><input type="checkbox" name="<?php echo briise_nom( $o, $cle ); ?>" value="1" <?php checked( $v[ $cle ] ); ?>> <strong><?php echo esc_html( $f[0] ); ?></strong></label>
			<p class="description"><?php echo esc_html( $f[1] ); ?></p>
		</div>
	<?php endforeach; ?>
	<table class="form-table" role="presentation">
		<?php
		$champ = '<select id="br-realisations-nom" name="' . briise_nom( $o, 'realisations_nom' ) . '">';
		foreach ( briise_realisations_noms() as $nom ) {
			$champ .= '<option value="' . esc_attr( $nom ) . '"' . selected( $v['realisations_nom'], $nom, false ) . '>' . esc_html( $nom ) . '</option>';
		}
		$champ .= '</select>';
		briise_ligne( 'Nom de la page des articles', '<input type="text" class="regular-text" id="br-blog-nom" name="' . briise_nom( $o, 'blog_nom' ) . '" value="' . esc_attr( $v['blog_nom'] ?? 'Actualités' ) . '">', 'Avec le blog activé : « Actualités », « Conseils », « Le journal »… La page est créée ou renommée à l’enregistrement. Le lien dans le menu reste à ajouter si vous le voulez.', 'br-blog-nom' );
		briise_ligne( 'Nom des réalisations', $champ, 'Menu de l’administration et adresse des fiches (ex. : /portfolio/mariage-a-fontainebleau/). « Portfolio » convient aux photographes et créatifs, « Chantiers » aux artisans du bâtiment.', 'br-realisations-nom' );
		briise_ligne( 'Texte du crédit', '<input type="text" class="regular-text" id="br-credit-texte" name="' . briise_nom( $o, 'credit_texte' ) . '" value="' . esc_attr( $v['credit_texte'] ?? 'Site réalisé par' ) . '">', 'Suivi du lien « Briise ». Exemples : « Site réalisé par », « Site créé par ». Le lien porte toujours le nom de l’agence, jamais des mots-clés.', 'br-credit-texte' );
		$forme = '<fieldset><label><input type="radio" name="' . briise_nom( $o, 'credit_forme' ) . '" value="texte"' . checked( $v['credit_forme'] ?? 'texte', 'texte', false ) . '> En texte : « Site réalisé par Briise »</label><br>'
			. '<label><input type="radio" name="' . briise_nom( $o, 'credit_forme' ) . '" value="logo"' . checked( $v['credit_forme'] ?? 'texte', 'logo', false ) . '> Avec le logo de l’agence à la place du mot « Briise »</label></fieldset>';
		briise_ligne( 'Forme du crédit', $forme, 'Le logo reste un lien vers le site de l’agence. Sans logo choisi ci-dessous, le texte s’affiche.' );
		briise_media( $o, 'credit_logo', (int) ( $v['credit_logo'] ?? 0 ), 'Logo de l’agence', 'Une version d’une seule couleur, qui reste lisible en petit (22 px de haut) sur le fond du pied de page de ce site.' );
		?>
	</table>
	<?php if ( function_exists( 'briise_seo_plugin_active' ) && briise_seo_plugin_active() ) : ?>
		<div class="br-a-faire">Une extension de référencement est active : le référencement intégré du thème est coupé, quel que soit ce réglage.</div>
	<?php endif; ?>

	<h2 class="title">Mesure d’audience et Search Console</h2>
	<table class="form-table" role="presentation">
		<?php
		briise_texte( $o, $v, 'bing', 'Bing Webmaster Tools', 'Collez la balise de validation Bing (msvalidate.01), ou importez le site depuis la Search Console. Bing alimente une partie des réponses de ChatGPT et de Copilot.' );
		briise_texte( $o, $v, 'gsc', 'Search Console', 'Collez la balise HTML de validation fournie par Google (ou seulement son code). Inutile si le domaine est validé par DNS.' );
		briise_texte( $o, $v, 'matomo_url', 'Adresse de Matomo', 'Ex. : https://stats.exemple.fr/. Matomo est chargé sans cookie : réglez aussi l’instance en mode « exemption » de la CNIL.' );
		briise_texte( $o, $v, 'matomo_id', 'Identifiant du site dans Matomo', '', 'inputmode="numeric" style="width:6em"' );
		?>
	</table>
	<p class="description">Google Analytics n’est volontairement pas proposé ici : il exige un bandeau de consentement, à installer avec une extension dédiée (Complianz).</p>
	<?php
}
