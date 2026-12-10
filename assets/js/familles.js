/**
 * Briise : comportements des familles de sections.
 * Services en onglets : la liste devient des onglets, un service affiché à la fois.
 * Prix par catégorie : onglets (un groupe à la fois) ou menu latéral qui suit la lecture.
 * Services et avis en défilement : flèches « précédent » et « suivant ».
 * Ouverture en diaporama : les photos changent en fondu toutes les 6 secondes, bouton pause.
 * Ouverture avec vidéo : vidéo muette en boucle, bouton pause. Galerie de clips : une seule vidéo joue à la fois.
 * Logos qui défilent, galerie en bande, réalisations en défilement.
 * Sans ce script, chaque version reste lisible : les onglets restent une grille de cartes,
 * le défilement se fait au doigt, à la souris ou au clavier.
 */
( function () {
	'use strict';

	var calme = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	var compteur = 0;

	function items( liste ) {
		return Array.prototype.filter.call( liste.children, function ( el ) {
			return el.classList.contains( 'br-service' );
		} );
	}

	/* ----- Onglets (modèle « tabs » des recommandations ARIA) ---------------------- */
	function onglets( section ) {
		var liste = section.querySelector( '.br-services-liste' );
		if ( ! liste || section.classList.contains( 'br-onglets--actif' ) ) {
			return;
		}
		var panneaux = items( liste );
		if ( panneaux.length < 2 ) {
			return;
		}
		var barre = document.createElement( 'div' );
		barre.className = 'br-services-onglets';
		barre.setAttribute( 'role', 'tablist' );
		var titre = section.querySelector( 'h2' );
		if ( titre ) {
			titre.id = titre.id || 'br-services-titre-' + ( ++compteur );
			barre.setAttribute( 'aria-labelledby', titre.id );
		}
		var boutons = panneaux.map( function ( panneau, i ) {
			panneau.id = panneau.id || 'br-service-' + ( ++compteur );
			var nom = panneau.querySelector( '.br-service-nom, h3' );
			var b = document.createElement( 'button' );
			b.type = 'button';
			b.id = panneau.id + '-onglet';
			b.setAttribute( 'role', 'tab' );
			b.setAttribute( 'aria-controls', panneau.id );
			b.textContent = nom ? nom.textContent.trim() : 'Service ' + ( i + 1 );
			panneau.setAttribute( 'role', 'tabpanel' );
			panneau.setAttribute( 'aria-labelledby', b.id );
			barre.appendChild( b );
			return b;
		} );

		function choisir( i, focus ) {
			boutons.forEach( function ( b, j ) {
				var actif = i === j;
				b.setAttribute( 'aria-selected', actif ? 'true' : 'false' );
				b.tabIndex = actif ? 0 : -1;
				panneaux[ j ].hidden = ! actif;
			} );
			if ( focus ) {
				boutons[ i ].focus();
			}
		}

		barre.addEventListener( 'click', function ( e ) {
			var b = e.target.closest( '[role="tab"]' );
			if ( b ) {
				choisir( boutons.indexOf( b ) );
			}
		} );
		barre.addEventListener( 'keydown', function ( e ) {
			var i = boutons.indexOf( document.activeElement );
			if ( i < 0 ) {
				return;
			}
			var cible = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: boutons.length - 1 }[ e.key ];
			if ( cible === undefined ) {
				return;
			}
			e.preventDefault();
			choisir( ( cible + boutons.length ) % boutons.length, true );
		} );

		liste.parentNode.insertBefore( barre, liste );
		section.classList.add( 'br-onglets--actif' );
		choisir( 0 );
	}

	/* ----- Défilement : flèches ---------------------------------------------------- */
	// o : liste (sélecteur de la bande), precedent et suivant (libellés des flèches).
	function defilement( section, o ) {
		o = o || { liste: '.br-services-liste', precedent: 'Service précédent', suivant: 'Service suivant' };
		var liste = section.querySelector( o.liste );
		if ( ! liste || section.querySelector( '.br-services-fleches' ) ) {
			return;
		}
		var titre = section.querySelector( 'h2' );
		// La bande se fait défiler au clavier (flèches) une fois qu'elle a le focus.
		liste.setAttribute( 'tabindex', '0' );
		liste.setAttribute( 'role', 'region' );
		liste.setAttribute( 'aria-label', ( titre ? titre.textContent.trim() + ' : ' : '' ) + 'liste à faire défiler' );

		var nav = document.createElement( 'div' );
		nav.className = 'br-services-fleches';

		function pas() {
			var premier = liste.firstElementChild;
			var ecart = parseFloat( window.getComputedStyle( liste ).columnGap ) || 20;
			return premier ? premier.getBoundingClientRect().width + ecart : liste.clientWidth * 0.8;
		}
		function bouton( sens, libelle, fleche ) {
			var b = document.createElement( 'button' );
			b.type = 'button';
			b.setAttribute( 'aria-label', libelle );
			b.innerHTML = '<span aria-hidden="true">' + fleche + '</span>';
			b.addEventListener( 'click', function () {
				liste.scrollBy( { left: sens * pas(), behavior: calme ? 'auto' : 'smooth' } );
			} );
			return b;
		}
		var precedent = bouton( -1, o.precedent, '←' );
		var suivant = bouton( 1, o.suivant, '→' );
		function majour() {
			var max = liste.scrollWidth - liste.clientWidth - 2;
			nav.hidden = max <= 0;
			precedent.disabled = liste.scrollLeft <= 2;
			suivant.disabled = liste.scrollLeft >= max;
		}
		nav.appendChild( precedent );
		nav.appendChild( suivant );
		liste.insertAdjacentElement( 'afterend', nav );
		liste.addEventListener( 'scroll', majour, { passive: true } );
		window.addEventListener( 'resize', majour );
		majour();
	}

	/* ----- Bouton pause (diaporama, vidéo) ---------------------------------------- */
	var ICONE_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
	var ICONE_LECTURE = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>';
	function boutonPause( parent, arreter, reprendre, enPause ) {
		var b = document.createElement( 'button' );
		b.type = 'button';
		b.className = 'br-ouv-pause';
		function maj( pause ) {
			b.setAttribute( 'aria-label', pause ? 'Reprendre l’animation' : 'Mettre l’animation en pause' );
			b.innerHTML = pause ? ICONE_LECTURE : ICONE_PAUSE;
			b.setAttribute( 'aria-pressed', pause ? 'true' : 'false' );
		}
		var pause = !! enPause;
		maj( pause );
		b.addEventListener( 'click', function () {
			pause = ! pause;
			( pause ? arreter : reprendre )();
			maj( pause );
		} );
		parent.appendChild( b );
	}

	/* ----- Commandes d'une ouverture : bouton pause et repères, en bas de la section ----------
	   Posées sur la section (pas dans la zone photo) : aucune carte, aucun en-tête flottant ne les recouvre. */
	function commandes( section, etiquette ) {
		var c = section.querySelector( ':scope > .br-ouv-controles' );
		if ( ! c ) {
			c = document.createElement( 'div' );
			c.className = 'br-ouv-controles';
			c.setAttribute( 'role', 'group' );
			c.setAttribute( 'aria-label', etiquette );
			section.appendChild( c );
		}
		return c;
	}

	/* ----- Ouverture en diaporama : les photos changent en fondu, le texte reste ------- */
	function diaporama( section ) {
		var media = section.querySelector( '.br-ouv-media' );
		if ( ! media || media.classList.contains( 'br-diapo--actif' ) || media.querySelector( '.wp-block-video' ) ) {
			return;
		}
		var photos = Array.prototype.filter.call( media.children, function ( el ) {
			return el.classList.contains( 'br-ouv-photo' );
		} );
		if ( photos.length < 2 ) {
			return;
		}
		// Les photos suivantes se chargent tout de suite : le fondu ne montre jamais d'image vide.
		photos.forEach( function ( p, i ) {
			var img = p.querySelector( 'img' );
			if ( img && i ) {
				img.loading = 'eager';
			}
			if ( i ) {
				p.setAttribute( 'aria-hidden', 'true' );
			}
		} );
		var i = 0;
		var minuterie = null;
		var enPause = !! calme;
		var ctrl = commandes( section, 'Défilement des photos' );
		var points = [];
		function montrer( n ) {
			photos.forEach( function ( p, j ) {
				p.classList.toggle( 'is-visible', j === n );
			} );
			points.forEach( function ( b, j ) {
				b.setAttribute( 'aria-current', j === n ? 'true' : 'false' );
			} );
		}
		// Relance l'animation de remplissage du repère actif (reprise après une pause, clic sur un repère).
		function redemarrerRepere() {
			var b = points[ i ];
			if ( b ) {
				b.setAttribute( 'aria-current', 'false' );
				void b.offsetWidth;
				b.setAttribute( 'aria-current', 'true' );
			}
		}
		function suivante() {
			i = ( i + 1 ) % photos.length;
			montrer( i );
		}
		function arreter() {
			enPause = true;
			clearInterval( minuterie );
			minuterie = null;
			ctrl.classList.add( 'br-ouv-controles--pause' );
		}
		function reprendre() {
			enPause = false;
			ctrl.classList.remove( 'br-ouv-controles--pause' );
			if ( ! minuterie ) {
				minuterie = setInterval( suivante, 6000 );
			}
			redemarrerRepere();
		}
		media.classList.add( 'br-diapo--actif' );
		// Bouton pause d'abord, puis un repère par photo : « où en est-on », et un clic pour aller à une photo.
		if ( ! calme ) {
			boutonPause( ctrl, arreter, reprendre, false );
		}
		points = photos.map( function ( p, n ) {
			var b = document.createElement( 'button' );
			b.type = 'button';
			b.className = 'br-diapo-point';
			b.setAttribute( 'aria-label', 'Photo ' + ( n + 1 ) + ' sur ' + photos.length );
			b.addEventListener( 'click', function () {
				i = n;
				montrer( i );
				if ( minuterie ) {
					clearInterval( minuterie );
					minuterie = setInterval( suivante, 6000 );
				}
				redemarrerRepere();
			} );
			ctrl.appendChild( b );
			return b;
		} );
		montrer( 0 );
		if ( calme ) {
			// Moins d'animations demandé : pas de défilement, mais les repères permettent de changer de photo.
			ctrl.classList.add( 'br-ouv-controles--pause' );
			return;
		}
		minuterie = setInterval( suivante, 6000 );
	}

	/* ----- Ouverture avec vidéo : muette, en boucle, avec pause --------------------- */
	function video( section ) {
		var v = section.querySelector( '.br-ouv-media video[src]:not([src=""])' );
		if ( ! v || v.dataset.brPret ) {
			return;
		}
		v.dataset.brPret = '1';
		// Économie de données demandée : l'image d'attente reste, la vidéo ne se charge pas.
		var reseau = navigator.connection || {};
		if ( reseau.saveData ) {
			v.removeAttribute( 'autoplay' );
			v.preload = 'none';
			return;
		}
		v.muted = true;
		v.loop = true;
		v.playsInline = true;
		v.removeAttribute( 'controls' );
		v.setAttribute( 'aria-hidden', 'true' );
		if ( calme ) {
			v.pause();
			v.removeAttribute( 'autoplay' );
		} else {
			var lecture = v.play();
			if ( lecture && lecture.catch ) {
				lecture.catch( function () {} );
			}
		}
		boutonPause( commandes( section, 'Lecture de la vidéo' ), function () { v.pause(); }, function () { v.play(); }, calme );
	}

	/* ----- Galerie de clips : une seule vidéo joue à la fois ----------------------- */
	function clips( section ) {
		var videos = section.querySelectorAll( '.br-clip video' );
		videos.forEach( function ( v ) {
			v.addEventListener( 'play', function () {
				videos.forEach( function ( autre ) {
					if ( autre !== v && ! autre.paused ) {
						autre.pause();
					}
				} );
			} );
		} );
	}

	/* ----- Logos qui défilent : la rangée est doublée (copie cachée aux lecteurs d'écran) et glisse
	   en boucle ; pause au survol, au clavier ou avec le bouton. Moins d'animations : la rangée reste fixe. */
	function logosDefilants( section ) {
		var rangee = section.querySelector( '.br-logos' );
		if ( ! rangee || calme || rangee.classList.contains( 'br-logos--actif' ) || rangee.children.length < 3 ) {
			return;
		}
		// Une fenêtre fixe, centrée : seule la rangée bouge, le fondu reste sur la fenêtre.
		var fenetre = document.createElement( 'div' );
		fenetre.className = 'br-logos-fenetre';
		rangee.parentNode.insertBefore( fenetre, rangee );
		fenetre.appendChild( rangee );
		var originaux = Array.prototype.slice.call( rangee.children );
		// Chaque moitié de la rangée doit remplir la fenêtre, sinon un vide apparaît d'un côté en fin de course.
		var largeurSerie = Math.max( rangee.scrollWidth, 1 );
		var repetitions = Math.min( 6, Math.max( 1, Math.ceil( fenetre.clientWidth / largeurSerie ) ) );
		for ( var i = 0; i < repetitions * 2 - 1; i++ ) {
			originaux.forEach( function ( logo ) {
				var copie = logo.cloneNode( true );
				copie.setAttribute( 'aria-hidden', 'true' );
				copie.querySelectorAll( 'img' ).forEach( function ( img ) {
					img.setAttribute( 'alt', '' );
				} );
				copie.querySelectorAll( 'a' ).forEach( function ( a ) {
					a.setAttribute( 'tabindex', '-1' );
				} );
				rangee.appendChild( copie );
			} );
		}
		rangee.classList.add( 'br-logos--actif' );
		boutonPause( section, function () {
			section.classList.remove( 'br-logos--lecture' );
			section.classList.add( 'br-logos--pause' );
		}, function () {
			section.classList.remove( 'br-logos--pause' );
			section.classList.add( 'br-logos--lecture' );
		}, false );
		// La lecture voulue par le visiteur ne dure que tant qu'il est sur la bande : ensuite, la pause au survol revient.
		section.addEventListener( 'mouseleave', function () {
			section.classList.remove( 'br-logos--lecture' );
		} );
		section.addEventListener( 'focusout', function ( e ) {
			if ( ! section.contains( e.relatedTarget ) ) {
				section.classList.remove( 'br-logos--lecture' );
			}
		} );
	}


	/* ----- Abonnements : « Au mois » / « À l'année ». Sans script, les deux prix restent affichés. */
	function abonnement( section ) {
		var cartes = section.querySelector( '.br-prices' );
		if ( ! cartes || section.querySelector( '.br-abonnement-choix' ) ) {
			return;
		}
		var choix = document.createElement( 'div' );
		choix.className = 'br-abonnement-choix';
		choix.setAttribute( 'role', 'group' );
		choix.setAttribute( 'aria-label', 'Afficher les prix' );
		var boutons = [ [ 'mois', 'Au mois' ], [ 'an', 'À l’année' ] ].map( function ( c ) {
			var b = document.createElement( 'button' );
			b.type = 'button';
			b.textContent = c[ 1 ];
			b.addEventListener( 'click', function () {
				montrer( c[ 0 ] );
			} );
			choix.appendChild( b );
			return [ c[ 0 ], b ];
		} );
		function montrer( v ) {
			section.classList.toggle( 'is-mois', 'mois' === v );
			section.classList.toggle( 'is-an', 'an' === v );
			boutons.forEach( function ( b ) {
				b[ 1 ].setAttribute( 'aria-pressed', b[ 0 ] === v ? 'true' : 'false' );
			} );
		}
		var tete = section.querySelector( '.br-head' );
		( tete || cartes ).insertAdjacentElement( tete ? 'beforeend' : 'beforebegin', choix );
		montrer( 'mois' );
	}

	/* ----- Mot qui change : « mot 1 / mot 2 / mot 3 » dans un titre. Les lecteurs d'écran lisent
	   la liste entière ; moins d'animations : le premier mot reste. */
	function motsQuiChangent( el ) {
		if ( el.dataset.brPret ) {
			return;
		}
		var mots = el.textContent.split( ' / ' ).map( function ( m ) { return m.trim(); } ).filter( Boolean );
		if ( mots.length < 2 ) {
			return;
		}
		el.dataset.brPret = '1';
		el.textContent = '';
		var lu = document.createElement( 'span' );
		lu.className = 'screen-reader-text';
		lu.textContent = mots.slice( 0, -1 ).join( ', ' ) + ' ou ' + mots[ mots.length - 1 ];
		var zone = document.createElement( 'span' );
		zone.className = 'br-mots-zone';
		zone.setAttribute( 'aria-hidden', 'true' );
		var spans = mots.map( function ( m, i ) {
			var s = document.createElement( 'span' );
			s.textContent = m;
			if ( ! i ) {
				s.className = 'is-visible';
			}
			zone.appendChild( s );
			return s;
		} );
		el.appendChild( lu );
		el.appendChild( zone );
		if ( calme ) {
			return;
		}
		var i = 0;
		setInterval( function () {
			spans[ i ].classList.remove( 'is-visible' );
			i = ( i + 1 ) % spans.length;
			spans[ i ].classList.add( 'is-visible' );
		}, 2600 );
	}

	/* ----- Manifeste : les mots se colorent au fil de la lecture. */
	function manifeste( titre ) {
		if ( calme || titre.dataset.brPret ) {
			return;
		}
		titre.dataset.brPret = '1';
		var mots = [];
		Array.prototype.slice.call( titre.childNodes ).forEach( function ( n ) {
			if ( 3 !== n.nodeType ) {
				return;
			}
			var frag = document.createDocumentFragment();
			n.textContent.split( /(\s+)/ ).forEach( function ( t ) {
				if ( ! t.trim() ) {
					frag.appendChild( document.createTextNode( t ) );
					return;
				}
				var s = document.createElement( 'span' );
				s.className = 'br-mf';
				s.textContent = t;
				mots.push( s );
				frag.appendChild( s );
			} );
			n.parentNode.replaceChild( frag, n );
		} );
		function maj() {
			var r = titre.getBoundingClientRect();
			var vh = window.innerHeight;
			var p = Math.max( 0, Math.min( 1, ( vh * 0.8 - r.top ) / ( r.height + vh * 0.35 ) ) );
			var n = Math.round( p * mots.length );
			mots.forEach( function ( m, k ) {
				m.classList.toggle( 'is-lu', k < n );
			} );
		}
		window.addEventListener( 'scroll', maj, { passive: true } );
		window.addEventListener( 'resize', maj );
		maj();
	}


	/* ----- Prix par catégorie : onglets, ou menu latéral qui suit la lecture ------------------- */
	function prixOnglets( section ) {
		var liste = section.querySelector( '.br-pc-groupes' );
		var groupes = liste ? Array.prototype.slice.call( liste.children ).filter( function ( g ) {
			return g.classList.contains( 'br-pc-groupe' );
		} ) : [];
		if ( groupes.length < 2 || section.classList.contains( 'br-pc--onglets' ) ) {
			return;
		}
		var barre = document.createElement( 'div' );
		barre.className = 'br-pc-onglets';
		barre.setAttribute( 'role', 'tablist' );
		var boutons = groupes.map( function ( g, i ) {
			g.id = g.id || 'br-pc-' + ( ++compteur );
			var nom = g.querySelector( '.br-pc-groupe-nom' );
			var b = document.createElement( 'button' );
			b.type = 'button';
			b.id = g.id + '-onglet';
			b.setAttribute( 'role', 'tab' );
			b.setAttribute( 'aria-controls', g.id );
			b.textContent = nom ? nom.textContent.trim() : 'Groupe ' + ( i + 1 );
			g.setAttribute( 'role', 'tabpanel' );
			g.setAttribute( 'aria-labelledby', b.id );
			barre.appendChild( b );
			return b;
		} );
		function choisir( i, focus ) {
			boutons.forEach( function ( b, j ) {
				b.setAttribute( 'aria-selected', i === j ? 'true' : 'false' );
				b.tabIndex = i === j ? 0 : -1;
				groupes[ j ].hidden = i !== j;
			} );
			if ( focus ) {
				boutons[ i ].focus();
			}
		}
		barre.addEventListener( 'click', function ( e ) {
			var b = e.target.closest( '[role="tab"]' );
			if ( b ) {
				choisir( boutons.indexOf( b ) );
			}
		} );
		barre.addEventListener( 'keydown', function ( e ) {
			var i = boutons.indexOf( document.activeElement );
			var cible = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: boutons.length - 1 }[ e.key ];
			if ( i < 0 || cible === undefined ) {
				return;
			}
			e.preventDefault();
			choisir( ( cible + boutons.length ) % boutons.length, true );
		} );
		liste.parentNode.insertBefore( barre, liste );
		section.classList.add( 'br-pc--onglets' );
		// Un lien vers un groupe (ancre) ouvre l'onglet qui le contient.
		var ancre = groupes.map( function ( g ) { return g.id; } ).indexOf( ( location.hash || '' ).slice( 1 ) );
		choisir( ancre > -1 ? ancre : 0 );
		// La barre reste collée en haut : quand on change d'onglet depuis le milieu de la liste, on remonte au début du groupe.
		barre.addEventListener( 'click', function ( e ) {
			var b = e.target.closest( '[role="tab"]' );
			if ( b && barre.getBoundingClientRect().top <= 4 ) {
				groupes[ boutons.indexOf( b ) ].scrollIntoView( { block: 'start' } );
			}
		} );
	}

	// Carte cadeau : choisir un montant change la carte, la phrase et le bouton.
	function montantsCadeau( section ) {
		var pastilles = Array.prototype.slice.call( section.querySelectorAll( '.br-montants .wp-block-button' ) );
		var descs = Array.prototype.slice.call( section.querySelectorAll( '.br-montant-desc' ) );
		var carte = section.querySelector( '.br-cadeau-montant' );
		var bouton = section.querySelector( '.br-montant-bouton a' );
		if ( pastilles.length < 2 || section.classList.contains( 'br-cadeau-js' ) ) {
			return;
		}
		var texte = bouton ? bouton.textContent : '';
		var coupe = texte.lastIndexOf( ' de ' );
		var debut = coupe > -1 ? texte.slice( 0, coupe ) : texte;
		section.classList.add( 'br-cadeau-js' );
		function choisir( i ) {
			var lien = pastilles[ i ].querySelector( 'a' );
			var montant = lien.textContent.trim();
			pastilles.forEach( function ( p, j ) {
				p.classList.toggle( 'is-selected', i === j );
				p.querySelector( 'a' ).setAttribute( 'aria-pressed', i === j ? 'true' : 'false' );
			} );
			descs.forEach( function ( d, j ) {
				d.classList.toggle( 'is-actif', i === j );
			} );
			if ( carte ) {
				carte.textContent = montant;
			}
			if ( bouton ) {
				bouton.textContent = debut + ' de ' + montant;
				bouton.href = lien.href;
			}
		}
		pastilles.forEach( function ( p, i ) {
			p.querySelector( 'a' ).addEventListener( 'click', function ( e ) {
				e.preventDefault();
				choisir( i );
			} );
		} );
		choisir( 0 );
	}

	function prixLateral( section ) {
		var liste = section.querySelector( '.br-pc-groupes' );
		var groupes = liste ? Array.prototype.slice.call( liste.children ).filter( function ( g ) {
			return g.classList.contains( 'br-pc-groupe' );
		} ) : [];
		if ( groupes.length < 2 || section.classList.contains( 'br-pc--lateral' ) ) {
			return;
		}
		var nav = document.createElement( 'nav' );
		nav.className = 'br-pc-nav';
		nav.setAttribute( 'aria-label', 'Catégories' );
		var liens = groupes.map( function ( g, i ) {
			g.id = g.id || 'br-pc-' + ( ++compteur );
			var nom = g.querySelector( '.br-pc-groupe-nom' );
			var a = document.createElement( 'a' );
			a.href = '#' + g.id;
			a.textContent = nom ? nom.textContent.trim() : 'Groupe ' + ( i + 1 );
			nav.appendChild( a );
			return a;
		} );
		var corps = document.createElement( 'div' );
		corps.className = 'br-pc-corps';
		liste.parentNode.insertBefore( corps, liste );
		corps.appendChild( nav );
		corps.appendChild( liste );
		section.classList.add( 'br-pc--lateral' );
		function actif( i ) {
			liens.forEach( function ( a, j ) {
				if ( i === j ) {
					a.setAttribute( 'aria-current', 'true' );
				} else {
					a.removeAttribute( 'aria-current' );
				}
			} );
		}
		actif( 0 );
		if ( 'IntersectionObserver' in window ) {
			var vus = {};
			var obs = new IntersectionObserver( function ( entrees ) {
				entrees.forEach( function ( e ) {
					vus[ e.target.id ] = e.isIntersecting;
				} );
				for ( var i = 0; i < groupes.length; i++ ) {
					if ( vus[ groupes[ i ].id ] ) {
						actif( i );
						break;
					}
				}
			}, { rootMargin: '-15% 0px -65% 0px' } );
			groupes.forEach( function ( g ) {
				obs.observe( g );
			} );
		}
	}

	function demarrer() {
		document.querySelectorAll( '.br-abonnement' ).forEach( abonnement );
		document.querySelectorAll( '.br-mots' ).forEach( motsQuiChangent );
		document.querySelectorAll( '.br-manifeste-texte' ).forEach( manifeste );
		document.querySelectorAll( '.br-partenaires--defile' ).forEach( logosDefilants );
		document.querySelectorAll( '.br-galeries--bande' ).forEach( function ( s ) {
			defilement( s, { liste: '.br-galeries-photos', precedent: 'Photo précédente', suivant: 'Photo suivante' } );
		} );
		document.querySelectorAll( '.br-projets--defile' ).forEach( function ( s ) {
			defilement( s, { liste: '.br-projects', precedent: 'Réalisation précédente', suivant: 'Réalisation suivante' } );
		} );
		document.querySelectorAll( '.br-equipe--defile' ).forEach( function ( s ) {
			defilement( s, { liste: '.br-team', precedent: 'Personne précédente', suivant: 'Personne suivante' } );
		} );
		// Questions ouvertes : toutes les réponses visibles (sans script, l'accordéon reste utilisable).
		document.querySelectorAll( '.br-questions--ouvertes details' ).forEach( function ( d ) {
			d.open = true;
			d.querySelector( 'summary' ).addEventListener( 'click', function ( e ) {
				e.preventDefault();
			} );
		} );
		document.querySelectorAll( '.br-services--onglets' ).forEach( onglets );
		document.querySelectorAll( '.br-prixcat--onglets' ).forEach( prixOnglets );
		document.querySelectorAll( '.br-prixcat--lateral' ).forEach( prixLateral );
		document.querySelectorAll( '.br-cadeau-choix' ).forEach( montantsCadeau );
		document.querySelectorAll( '.br-services--defile' ).forEach( function ( s ) {
			defilement( s );
		} );
		document.querySelectorAll( '.br-temoignages--defile' ).forEach( function ( s ) {
			defilement( s, { liste: '.br-temoin-liste', precedent: 'Avis précédent', suivant: 'Avis suivant' } );
		} );
		document.querySelectorAll( '.br-ouverture--diaporama' ).forEach( diaporama );
		document.querySelectorAll( '.br-ouverture' ).forEach( video );
		document.querySelectorAll( '.br-clips' ).forEach( clips );
	}

	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', demarrer );
	} else {
		demarrer();
	}
}() );
