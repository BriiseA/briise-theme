/* Mon entreprise : choix d'image, barre d'enregistrement, aperçus. Sans dépendance hors wp.media. */
( function () {
	'use strict';

	// ----- Choix d'une image de la Médiathèque (logo, pictogramme)
	document.addEventListener( 'click', function ( e ) {
		var choisir = e.target.closest( '.br-media-choisir' ), retirer = e.target.closest( '.br-media-retirer' );
		if ( ! choisir && ! retirer ) {
			return;
		}
		e.preventDefault();
		var bloc = ( choisir || retirer ).closest( '.br-media' );
		var champ = bloc.querySelector( 'input[type=hidden]' ), apercu = bloc.querySelector( '.br-media-apercu' );
		if ( retirer ) {
			champ.value = '0';
			apercu.textContent = '';
			bloc.classList.remove( 'br-media-rempli' );
			champ.dispatchEvent( new Event( 'change', { bubbles: true } ) );
			return;
		}
		if ( ! window.wp || ! wp.media ) {
			return;
		}
		var cadre = wp.media( { title: 'Choisir une image', button: { text: 'Utiliser cette image' }, library: { type: 'image' }, multiple: false } );
		cadre.on( 'select', function () {
			var img = cadre.state().get( 'selection' ).first().toJSON();
			var el = document.createElement( 'img' );
			el.src = img.sizes && img.sizes.medium ? img.sizes.medium.url : img.url;
			el.alt = '';
			champ.value = img.id;
			apercu.textContent = '';
			apercu.appendChild( el );
			bloc.classList.add( 'br-media-rempli' );
			champ.dispatchEvent( new Event( 'change', { bubbles: true } ) );
		} );
		cadre.open();
	} );

	// ----- Barre d'enregistrement : prévient qu'il reste des changements à enregistrer
	document.querySelectorAll( '.br-form, .br-apparence form' ).forEach( function ( form ) {
		var etat = form.querySelector( '.br-barre-etat' );
		var modifie = false;
		var marquer = function () {
			if ( modifie || ! etat ) {
				return;
			}
			modifie = true;
			etat.textContent = 'Modifications non enregistrées';
			etat.classList.add( 'is-modifie' );
		};
		form.addEventListener( 'input', marquer );
		form.addEventListener( 'change', marquer );
		form.addEventListener( 'submit', function () {
			modifie = false;
		} );
		window.addEventListener( 'beforeunload', function ( e ) {
			if ( modifie ) {
				e.preventDefault();
				e.returnValue = '';
			}
		} );
	} );

	// ----- Formulaires : un choix, un aperçu
	document.querySelectorAll( '[data-br-formulaires]' ).forEach( function ( zone ) {
		var choix = zone.querySelectorAll( '.br-choix' );
		choix.forEach( function ( b ) {
			b.addEventListener( 'click', function () {
				choix.forEach( function ( x ) {
					x.setAttribute( 'aria-checked', x === b ? 'true' : 'false' );
				} );
				zone.querySelectorAll( '.br-apercu-form' ).forEach( function ( a ) {
					a.hidden = a.dataset.type !== b.dataset.type;
				} );
			} );
		} );
	} );

	// ----- Bandeau d'information : aperçu et compteur
	var bandeau = document.querySelector( '[data-br-bandeau]' );
	if ( bandeau ) {
		var champ = function ( cle ) {
			return document.querySelector( '[name="briise_annonces[' + cle + ']"]' );
		};
		var texte = champ( 'bandeau_texte' ), lien = champ( 'bandeau_lien' ), actif = document.querySelector( 'input[type=checkbox][name="briise_annonces[bandeau_actif]"]' );
		var compteur = bandeau.querySelector( '[data-br-compteur]' ), conseil = bandeau.querySelector( '[data-br-ab-conseil]' );
		var maj = function () {
			var t = texte ? texte.value.trim() : '', l = lien ? lien.value.trim() : '', n = t.length;
			bandeau.querySelectorAll( '[data-br-ab-texte]' ).forEach( function ( el ) {
				el.textContent = t || 'Votre message s’affichera ici';
			} );
			bandeau.querySelectorAll( '[data-br-ab-lien]' ).forEach( function ( el ) {
				el.textContent = l;
			} );
			bandeau.classList.toggle( 'is-cache', !! actif && ! actif.checked );
			compteur.textContent = n + ' / 90 conseillés';
			compteur.classList.toggle( 'is-long', n > 90 );
			conseil.textContent = actif && ! actif.checked
				? 'Le bandeau est masqué : cochez « Le bandeau est visible sur le site » pour l’afficher.'
				: ( n > 90 ? 'Un peu long : sur téléphone, le bandeau prendra trois lignes et repoussera la photo d’accueil.' : 'Bonne longueur : une ou deux lignes sur téléphone.' );
		};
		[ texte, lien, actif ].forEach( function ( el ) {
			if ( el ) {
				el.addEventListener( 'input', maj );
				el.addEventListener( 'change', maj );
			}
		} );
		maj();
	}

	// ----- Apparence : aperçu du vrai site, mis à jour à chaque choix
	var cadre = document.querySelector( '[data-br-site]' );
	if ( cadre ) {
		var iframe = cadre.querySelector( 'iframe' );
		var form = document.querySelector( '.br-apparence form' );
		var largeur = 1280, minuteur = null, cible = 'haut';
		var echelle = function () {
			var l = cadre.clientWidth;
			var s = Math.min( 1, l / largeur );
			iframe.style.width = largeur + 'px';
			iframe.style.height = Math.ceil( cadre.clientHeight / s ) + 'px';
			iframe.style.transform = 'scale(' + s + ')';
			iframe.style.left = Math.max( 0, ( l - largeur * s ) / 2 ) + 'px';
		};
		var adresse = function () {
			var u = new URL( cadre.dataset.brSite );
			new FormData( form ).forEach( function ( v, k ) {
				if ( 0 === k.indexOf( 'apparence[' ) ) {
					u.searchParams.set( 'briise_apercu[' + k.slice( 10, -1 ) + ']', v );
				}
			} );
			return u.toString();
		};
		var placer = function () {
			try {
				var d = iframe.contentDocument;
				if ( ! d ) {
					return;
				}
				d.documentElement.style.scrollBehavior = 'auto';
				if ( 'bas' === cible ) {
					iframe.contentWindow.scrollTo( { top: d.documentElement.scrollHeight, behavior: 'instant' } );
				} else if ( 'lien' === cible ) {
					var a = d.querySelector( '.br-arrow a' );
					if ( a ) {
						a.scrollIntoView( { block: 'center', behavior: 'instant' } );
					}
				}
			} catch ( err ) {}
		};
		var recharger = function () {
			cadre.classList.add( 'is-charge' );
			iframe.src = adresse();
		};
		iframe.addEventListener( 'load', function () {
			cadre.classList.remove( 'is-charge' );
			placer();
			setTimeout( placer, 500 ); // Après les photos et polices, la page a sa hauteur finale.
		} );
		form.addEventListener( 'change', function ( e ) {
			var n = e.target.name || '';
			if ( 0 !== n.indexOf( 'apparence[' ) ) {
				return;
			}
			cible = /pied/.test( n ) ? 'bas' : ( /fleches/.test( n ) ? 'lien' : 'haut' );
			clearTimeout( minuteur );
			minuteur = setTimeout( recharger, 250 );
		} );
		document.querySelectorAll( '.br-appareils button' ).forEach( function ( b ) {
			b.addEventListener( 'click', function () {
				document.querySelectorAll( '.br-appareils button' ).forEach( function ( x ) {
					x.setAttribute( 'aria-pressed', x === b ? 'true' : 'false' );
				} );
				largeur = +b.dataset.largeur;
				echelle();
			} );
		} );
		window.addEventListener( 'resize', echelle );
		echelle();
		recharger();
	}
}() );
