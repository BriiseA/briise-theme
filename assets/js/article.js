/* Sommaire de l'article : surligne la section en cours ; replié par défaut sur téléphone. */
( function () {
	'use strict';
	var nav = document.querySelector( '.br-sommaire' );
	if ( ! nav ) {
		return;
	}
	var details = nav.querySelector( 'details' );
	if ( details && window.matchMedia( '(max-width: 960px)' ).matches ) {
		details.open = false;
	}
	var liens = Array.prototype.slice.call( nav.querySelectorAll( 'a[href^="#"]' ) );
	var titres = liens.map( function ( a ) {
		return document.getElementById( decodeURIComponent( a.getAttribute( 'href' ).slice( 1 ) ) );
	} );
	if ( ! ( 'IntersectionObserver' in window ) ) {
		return;
	}
	var actif = -1;
	var obs = new IntersectionObserver( function () {
		var i = -1;
		titres.forEach( function ( t, n ) {
			if ( t && t.getBoundingClientRect().top < window.innerHeight * 0.35 ) {
				i = n;
			}
		} );
		if ( i !== actif ) {
			actif = i;
			liens.forEach( function ( a, n ) {
				a.parentNode.classList.toggle( 'is-actif', n === i );
				if ( n === i ) {
					a.setAttribute( 'aria-current', 'location' );
				} else {
					a.removeAttribute( 'aria-current' );
				}
			} );
		}
	}, { rootMargin: '0px 0px -60% 0px', threshold: [ 0, 1 ] } );
	titres.forEach( function ( t ) {
		if ( t ) {
			obs.observe( t );
		}
	} );
	if ( details ) {
		nav.addEventListener( 'click', function ( e ) {
			if ( e.target.closest( 'a' ) && window.matchMedia( '(max-width: 960px)' ).matches ) {
				details.open = false;
			}
		} );
	}
}() );
