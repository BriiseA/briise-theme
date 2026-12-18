# Historique des versions

## 1.24.0

- **Nouvelle page d'article.** En tête : catégorie, titre, auteur et son métier, date (« Mis à jour le » quand l'article a été revu), temps de lecture. Grande photo de couverture. Un sommaire à gauche, tiré des intertitres, qui suit la lecture et surligne la section en cours, avec le bouton de l'action principale ; replié en haut de l'article sur téléphone. Colonne de lecture plus confortable, photos arrondies avec légende. En fin d'article : encadré de l'auteur (sa présentation du profil WordPress) et « À lire aussi » (trois articles de la même catégorie, sinon les plus récents). Aucune photo extérieure pour l'auteur : une pastille à initiales.
- **Profil : « Métier ».** Profil de l'utilisateur > Signature des articles : le métier affiché sous le nom de l'auteur (sinon celui de la personne de Mon entreprise quand c'est elle qui signe).
- **Blocs d'article habillés par le thème** (`br-essentiel`, `br-encadre-cta`, `br-cta-final`) : prêts pour Briise Rédaction, et lisibles sans elle.
- **Le service lié.** Dans l'éditeur d'un article, encadré « Service lié » : on choisit la page du service que l'article concerne. En fin d'article, une carte (photo, titre, description Google de la page, lien « Découvrir ») mène au service. Lien interne utile au référencement, et chemin direct vers l'offre pour le lecteur.
- **Accueil de Mon entreprise : articles à relire.** Quand un article n'a pas été modifié depuis un an, l'Accueil affiche « Relire 1 article de plus d'un an », avec la liste et un lien vers les articles triés du plus ancien au plus récent.
- **Pictos de la carte.** Dans une liste de prix, taper `[végé]`, `[végan]`, `[piment]`, `[piment 2]` ou `[piment 3]` après le nom d'un plat : la page montre une feuille (contour pour végétarien, pleine pour végan) ou un à trois piments, avec un texte lu par les lecteurs d'écran (« Épicé, force 2 sur 3 »). Une légende s'ajoute sous la carte, seulement avec les pictos utilisés.
- **Section dans un article.** Une section de la bibliothèque glissée dans un article se range dans la colonne de lecture (titre à la taille d'un intertitre, colonnes empilées, pas de fond pleine largeur).

## 1.23.0

- **Mon entreprise, nouvelle présentation.** Un menu à gauche remplace les onglets. Les rubriques du client d'abord ; « Fonctions », « Démarrage », « Contrôle » et « Fin de collaboration » sont rangées sous « Pour l'agence ».
- **Accueil « où en est votre site ».** La page s'ouvre sur l'état du site : un pourcentage, la liste de ce qui reste à faire (horaires, coordonnées, logo, mentions légales, fiche Google, formulaire, photos d'exemple, informations entre crochets), chacune avec un bouton qui mène au bon réglage. À droite : l'état du jour (ouvert, fermé) et le bandeau en cours. Filtre `briise_points_accueil` pour ajouter un point.
- **Apparence avec aperçu du vrai site.** Chaque choix (barre du haut, bas de page, liens, cartes…) recharge l'accueil dans un cadre, sur ordinateur ou sur téléphone, sans rien changer pour les visiteurs tant qu'on n'a pas enregistré. Le cadre descend tout seul au bas de page ou aux liens quand c'est eux qu'on change.
- **Formulaires : une rubrique à part, avec aperçu.** On choisit devis, contact, réservation ou rappel et on voit les champs que remplira le visiteur, avec ce que reçoivent l'entreprise et le visiteur.
- **Bandeau d'information avec aperçu.** Le texte s'affiche tel qu'il apparaîtra sur ordinateur et sur téléphone, avec un compteur (90 caractères conseillés).
- **Correction : horaires du pied de page mélangés.** Les jours et les heures se plaçaient sur deux colonnes qui ne correspondaient plus aux lignes (« Fermé Mardi – samedi »). Chaque groupe de jours tient maintenant sur sa ligne.
- **Accueil : le détail de ce qui reste.** « Remplacer 3 photos d'exemple » et « Compléter 11 informations entre crochets » s'ouvrent sur la liste : le nom de chaque photo attendue, chaque texte entre crochets, et la page où il se trouve (lien direct vers l'éditeur).
- **Menu plein écran : trois traits et une croix.** Le bouton « Menu » devient l'icône à trois traits, et « Close » une croix ronde.
- **Crédit de l'agence en logo.** Mon entreprise > Fonctions : « Forme du crédit », en texte ou avec le logo de l'agence (lien vers le site de l'agence, texte alternatif « Briise »).
- **Producteurs sur un vrai plan.** La section « Fournisseurs sur une carte » accepte les coordonnées de l'entreprise et de chaque fournisseur : Briise Socle fabrique alors un vrai plan OpenStreetMap à l'enregistrement de la page (une seule fois, servi depuis le site : pas de cookie, rien d'extérieur pour le visiteur), pose les numéros au bon endroit et calcule les distances. Sans coordonnées ou sans le socle, le schéma dessiné reste.
- **Blog : la page des articles est créée.** Activer « Blog » dans Fonctions crée la page « Actualités » (nom réglable, renommée à l'enregistrement), la déclare comme page des articles, ferme les commentaires par défaut, et ajoute « Écrire le premier article » à l'Accueil de Mon entreprise. Le lien dans le menu reste au choix.
- **Barre « Enregistrer » toujours visible**, qui prévient quand des changements ne sont pas enregistrés.

## 1.22.0

- **En-têtes « Transparent sur la photo » et « Verre dépoli »** : la barre se pose directement sur la grande image d'ouverture (bannière, diaporama, vidéo, photo unique). Pleine au défilement, classique ailleurs et sur téléphone.
- **Ouverture avec le logo en grand.** Option `br-ouv--logo` (builder : `ouverture({ logo: true })`) : le logo pour fond foncé de Mon entreprise tient lieu de titre au centre de l'image, avec les deux boutons et l'état du jour. Ni étiquette, ni phrase, ni atouts, et plus de ville répétée (`[briise_infos_ouverture ville="non"]`). Le logo est le h1 de la page, avec le nom et la ville en texte alternatif. En haut de page, la barre ne garde que le menu.
- **Pictogramme dans la barre.** Deux nouveaux champs dans Mon entreprise > Identité : « Pictogramme » et « Pictogramme pour fond foncé » (clés `pictogramme` et `pictogramme_clair` du fichier de site). La partie dessinée du logo remplace le logo complet dans la barre, sur toutes les pages ; le logo complet reste en grand dans l'ouverture et le pied de page.
- **Liens en boutons.** Nouvelle option de personnalité `fleches` (`oui` par défaut, `non` : boutons à contour sans flèche). Classe `br-arrow--plein` pour le bouton plein, une seule fois par section.
- **Section « Formules avec grande photo ».** Une photo à gauche, la liste des formules à droite (nom, détail, prix, précision), deux boutons, fond uni, texte foncé.
- **Section « Fournisseurs sur une carte ».** Une carte dessinée (sans service tiers ni cookies) avec un repère numéroté par fournisseur, et la liste à côté : nom, produit, distance. Raccourci `[briise_carte_dessin]`.
- **Boutons jumeaux.** Dans un même groupe, tous les boutons ont la même taille (côte à côte ou empilés) ; sur téléphone, ils s'empilent sur toute la largeur. Un bouton seul ne change pas.
- **Ouverture centrée moins floue.** Le flou des photos passe de 5 à 2 px ; un voile plus dense derrière le texte centré, léger vers les bords, garde le logo lisible.
- **Prix par catégorie.** Onglets collés en haut pendant la lecture, photo facultative en tête de chaque groupe (`img` et `alt` dans le builder), bouton « Télécharger la carte en PDF » (`pdf: [texte, nom-du-fichier]`, repère `{{FICHIER:nom}}` : le PDF de la Médiathèque qui porte ce nom).
- **Section « Carte cadeau : montants à choisir ».** Pastilles de montant, carte qui affiche le montant choisi, phrase et bouton qui suivent. Sans script, chaque pastille mène à la page d'action avec `?montant=` dans l'adresse.
- **Section « Formules en cartes avec photo ».** Deux à quatre formules : photo, nom, prix, pour qui, ce qui est compris.
- **Correction : formulaire qui débordait dans le pied de page.** Une carte qui partage sa colonne avec un titre ou un texte (formulaire de réservation, de devis) prend maintenant la hauteur de son contenu, au lieu de celle de la colonne.
- **Sécurité.** `[briise_info]` n'affiche plus que les informations publiques de l'entreprise (nom, adresse, e-mail de contact…), jamais les adresses qui reçoivent les demandes. Import d'un fichier de site par un compte sans le droit « HTML non filtré » (multisite) : les styles globaux passent par le nettoyage de WordPress et les valeurs « custom » qui ressemblent à du code sont écartées.
- **WordPress 7.2 : photos sans versions réduites.** WordPress 7.2 prépare les photos dans le navigateur et envoie chaque version réduite à part ; sur un petit serveur ou Playground ces envois échouent et la photo se charge en taille réelle. Quand « Photos en WebP » est actif, le socle repasse les photos par le serveur, comme en 7.1.
- **Chargement des photos.** Chaque section dit la place que prennent ses photos (`sizes`) : une tuile de mosaïque ne télécharge plus la version pleine largeur ; filtre `briise_tailles_photos` pour une section ajoutée. Dans le diaporama d'ouverture, la première photo passe en priorité et les suivantes attendent. Une photo restée sans versions réduites après un téléversement coupé est réparée par « Placer les photos de la Médiathèque », quatre à la fois (huit secondes au plus par clic) pour ne jamais faire tomber la page ; le bouton dit combien il en reste.
- **Socle : photos plus légères sans plantage.** La photo est réduite à 2 560 px avant sa conversion en WebP (une photo de téléphone épuisait la mémoire du serveur) ; au-delà de 60 millions de pixels, ou si le serveur manque de mémoire, elle est gardée telle quelle. La conversion ne touche que la photo d'origine envoyée depuis la Médiathèque : pas les versions réduites ni les envois faits par l'interface des WordPress récents (traitement des images dans le navigateur), où WordPress enregistre lui-même les versions réduites en WebP.
- **Galerie en mosaïque** : chaque photo peut porter son propre texte alternatif dans le builder.
- **Repère de progression du diaporama** : petits points cliquables avec une barre qui se remplit, bouton pause regroupé avec eux.
- **Correction** : le bouton pause du diaporama était impossible à cliquer sous un en-tête flottant ; il est maintenant en bas de l'ouverture.

- **Ouverture « Vidéo plein écran ».** Une boucle muette de quelques secondes sur toute la largeur, le texte posé dessus, avec bouton pause. Pensée pour un restaurant ou un lieu : vidéo de 10 à 15 secondes, 720 p, 3 Mo au plus, déposée dans la Médiathèque (pas de YouTube, donc pas de cookie en plus). Une image d'attente s'affiche tout de suite. Sans vidéo, ou si le visiteur a demandé de réduire les animations ou d'économiser ses données, la photo reste seule.
- **Galerie de clips.** Trois courtes vidéos avec leur image d'attente. Rien ne se charge avant le clic, et une seule vidéo joue à la fois.
- **Prix par catégorie.** Une section pour présenter ce que vous proposez par moment ou par type (le midi, le soir, le dimanche ; ou coupe, couleur, soin). Trois versions : onglets, menu latéral, colonnes. Une ligne sans prix s'affiche sans pointillés.
- **Menu sans cadre.** Une version de « Formules et tarifs » en simple liste, sans contour, pour une carte de restaurant.
- **Grain.** Nouvelle option de personnalité (Mon entreprise > Apparence) : `non`, `fin` ou `marque`. Une légère texture papier sur les fonds colorés des sections pleine largeur.
- **Signature manuscrite.** Une petite classe `br-signature` pour clore une section « Notre histoire ».
- **Logo de l'en-tête.** Le logo en image ne déborde plus de sa boîte. Le nom du site en texte ne passe plus sous le menu. L'en-tête « capsule » ne dépasse plus de l'écran entre 782 et 1180 px.
- **Contrôle des collisions de classes.** `node collisions.js site.json` (dans `.github/outils`) signale une classe de section de votre site qui porte déjà le nom d'un composant du thème et en reprendrait les règles.

## 1.21.1

- **Comparaison « Sur la photo ».** « Ce que vous évitez avec nous » peut se poser sur une grande photo sous un voile sombre : « ce qu’on voit souvent » en verre sombre à gauche, votre colonne en clair à droite. Sur téléphone, chaque sujet devient une paire empilée. C’est maintenant la version par défaut de la section ; « Deux colonnes » et « Lignes face à face » restent disponibles.
- **Deux ouvertures retirées de la liste.** « Mosaïque en tuiles » (version d’ouverture) et « Accueil en mosaïque de réalisations » (modèle d’ouverture) ne sont plus proposées. Le style reste dans le thème : un site qui les utilise déjà s’affiche comme avant.
- **Fonds trop proches.** Le contrôle de contraste signale deux fonds voisins presque identiques (écart sous 1,07:1), qui se liraient comme un seul bloc.
- **Note et avis Google repris de Mon entreprise.** Les repères [note] et [nombre] sont remplacés par les vraies valeurs quand elles sont renseignées, jamais inventées.
- **Ouverture « Bannière » et « Diaporama » alignée sur l’en-tête.** Le titre, le texte et les boutons suivent la même colonne que le logo et le menu, au lieu d’être décalés vers le bord de l’écran. Le voile sombre sur la photo est allégé : la pièce se voit davantage. Pour une photo qui reste très sombre à gauche, voir « Photos du hero » dans le README.
- **Mot surligné.** En « aplat », le mot n’a plus de soulignement en plus de son fond, et ce fond ne déborde plus sur la ligne du dessus.
- **Corrections de mise en page** vues en composant les sites de test (tailles de titres, mouvement, espacements, détection des têtes de page à titre H1).

## 1.21.0

- **Plus de contrôle anti-ressemblance.** L’outil qui refusait une combinaison d’habillage trop proche des sites déjà livrés est retiré. L’habillage se choisit d’après le métier et la revue du site, pas d’après les sites précédents. Le catalogue des pièces (`variantes.json`) reste.
- **Corrections vues en composant une auto-école de test.** La barre d’infos et les pieds de page ne disent plus « Intervention à … » ni « Nous intervenons à … », mais « À [ville] et alentours », ce qui convient aussi aux clients qui viennent chez vous. Le pied « Grand appel » dit « Une question ? Appelez-nous. » au lieu de « Une question, un projet ? ». Avec les titres « Grand numéro », le numéro reste lisible sur une section foncée. Les chiffres ne prennent plus le titre dans la marge, où ils manquaient de place. Avec le relief « Bordure », le texte des étapes en photos et des fiches de l’équipe ne colle plus au cadre, et le bouton sous les étapes en photos est centré, avec de l’air. Ouverture « En biais » : le trait de couleur suit exactement la coupe de la photo, et la photo ne flotte plus (elle se décalait du trait). Appel sur photo : le bouton principal est maintenant clair. Il était de la couleur du texte, presque invisible sur la photo assombrie (Lison en profite aussi).
- **Une photo dès le premier écran sur téléphone.** Dans les ouvertures où la photo est à côté du texte, une bande photo courte passe maintenant au-dessus du titre sur téléphone ; le titre et le bouton restent visibles sans défiler.
- **Corrections vues en composant un site de test.** Les portraits ronds de l’équipe restent ronds quelle que soit la forme des photos du site ; le titre géant de l’appel final ne touche plus la phrase dessous.
- **Aperçu d’un site avant l’import.** `node apercu.js site-client.json` (dans .github/outils) monte le site dans WordPress Playground, avec de vraies photos si on les donne (`--photos`). La méthode de création demande une revue de designer de chaque page avant de la montrer.
- **Les tentatives de connexion sont limitées.** Après 5 mots de passe faux depuis la même adresse, la connexion est refusée pendant 15 minutes. Les robots qui essaient des mots de passe en masse sont freinés ; une connexion réussie remet le compteur à zéro. Actif avec les protections de sécurité (Mon entreprise > Fonctions).
- **Couleurs de base : noir, blanc et gris.** Sans couleurs dans le fichier de site, le thème s’affiche désormais en noir, blanc et gris (fond blanc, cartes gris clair, texte et accent noirs). Les couleurs de chaque client se donnent dans son fichier de site (clé `couleurs`) ; les sites qui en ont déjà ne changent pas, Lison compris.
- **Sept sections de plus, tirées de vos références.** « Est-ce pour vous ? » (deux listes franches : oui, si… / plutôt non, si…). « Manifeste » (votre conviction en grand, avec deux petites photos entre les mots ; les mots se colorent au fil de la lecture). « Notre histoire » (les dates qui comptent, à côté d’une photo). « Ils nous font confiance (noms) », quand les logos ne peuvent pas être affichés. « Ouverture : une question pour commencer » (une carte avec deux ou trois gros choix, chacun vers la bonne page). « Ouverture avec raccourcis » (des pastilles vers vos pages de service, posées sur la photo). « Abonnements », avec un sélecteur « Au mois / À l’année ».
- **De nouvelles versions.** Services : « Aperçu photo » (la photo du service survolé s’affiche en grand) et « Cartes empilées » (chaque carte reste en haut de l’écran, la suivante se pose dessus). Étapes : « Cartes empilées ». Formules : « Vedette sombre ».
- **Un mot qui change dans un titre.** Dans l’éditeur, sélectionnez « mot 1 / mot 2 / mot 3 » puis le bouton « Mots qui changent » : sur le site, les mots se succèdent. Les lecteurs d’écran lisent la liste entière ; il reste fixe si le visiteur demande moins d’animations.
- **Votre note Google, seulement si elle est vraie.** Mon entreprise > Entreprise > Avis Google : la note et le nombre d’avis. Remplis, ils s’affichent dans la carte d’infos de l’ouverture, avec le lien vers votre fiche Google. Vides, rien ne s’affiche.
- **Des textes d’exemple pour tous les métiers.** Les sections ne parlent plus de devis, de chantier ou de garantie décennale par défaut : leurs textes d’exemple conviennent aussi à une photographe, un cabinet ou un salon. Les chiffres d’exemple sont devenus des marques à remplir (« [00] ans », « [note]/5 ») : impossible de publier un faux chiffre par oubli.
- **Six familles de plus, chacune avec son panneau « Version ».** « Où en êtes-vous ? » (cartes, lignes, conversation en bulles, avec photo, frise, profils avec photo). « Étapes » (frise, fil vertical, cartes numérotées, zigzag). « Questions fréquentes » (titre à côté, centrée, deux colonnes, réponses ouvertes en cartes). « Présentation de la personne » (photo à gauche, à droite, citation en grand). « Équipe » (grille, portraits ronds, nom sur la photo, défilement). « Formules et tarifs » (cartes, cartes sobres, menu avec pointillés, bandes). « Appel à l’action » (bandeau, carte, bande fine, titre géant).
- **Deux nouvelles sections.** « Aides et financement » : les aides, prises en charge ou paiements en plusieurs fois, chacune avec le lien vers le site officiel et la date de vérification. « On recrute » : les postes ouverts, avec une photo de l’équipe.
- **Deux en-têtes et deux pieds de page de plus.** En-têtes « Menu plein écran » (le menu s’ouvre sur tout l’écran, même sur ordinateur) et « Deux étages » (logo centré, menu dessous entre deux filets). Pieds « Centré » et « Clair » (sans bloc sombre en bas de page). Dans Mon entreprise > Apparence, ou `"entete": "menu-plein"`, `"pied": "clair"` dans le fichier de site.
- **Engagements : la bande de confiance en trois versions.** La carte qui chevauche le bas de l’ouverture reste la version de base, sans changement. Deux nouvelles formes se posent n’importe où dans la page : une bande foncée pleine largeur, et des pastilles discrètes et centrées (par exemple juste avant un formulaire). Même contenu : quatre engagements avec leur icône. Dans l’éditeur : panneau « Version » ; dans le fichier de site : `br-engagements--bande` ou `br-engagements--pastilles`. Qualifications et assurances, et Garanties à télécharger, restent des sections à part : leur contenu vient de Mon entreprise ou de vrais fichiers PDF.
- **Preuves : quatre familles de plus.** « Galerie » (mosaïque, grille régulière, bande qui défile avec flèches, photos posées en vrac dans un cadre blanc, une photo en grand avec des vignettes dessous ; chaque photo s'agrandit au clic). « Logos » (en ligne, en cartes, en bande qui défile en boucle avec un bouton pause, discrets entre deux filets). « Avant / après » (côte à côte, à faire glisser, l'avant en médaillon posé sur l'après). « Réalisations » sur « Dernières réalisations » et « Réalisations de ce service » (grille, liste avec vignette, la dernière en grand, défilement avec flèches). Moins d'animations demandé : les logos restent fixes. Elles remplacent « Galerie : photos agrandies au clic », « Galerie en mosaïque », « Avant / après à faire glisser » et « Clients ou partenaires qui défilent ». Dans les fichiers de site : `br-galeries--polaroid`, `br-partenaires--defile`, `br-transformation--medaillon`, `br-projets--liste`…
- **Les cartes d'une bande qui défile apparaissent toutes.** Dans une bande qu'on fait glisser de côté (services, photos, réalisations), les cartes hors de l'écran à droite restaient invisibles : l'animation d'apparition ne les déclenchait jamais.
- **Chaque section ne propose que les places de titre qui lui vont.** Le titre à droite n'est proposé qu'au-dessus d'un contenu symétrique (grilles de cartes, galeries, réalisations, équipe, articles, avis en grille, rangées de chiffres), et jamais quand une phrase d'introduction suit le titre : toute autre section, y compris une section nouvelle, ne le propose pas ; la marge n'est plus proposée pour les tableaux, galeries, frises, plans et bandes qui défilent ; le titre géant est réservé aux titres courts ; « côte à côte » demande une phrase. Le panneau « Titre » signale une position devenue inadaptée. L'en-tête de page n'a plus de panneau « Titre ». Le catalogue liste les positions permises de chaque section.
- **Des titres qui ne sont plus toujours à gauche.** Chaque famille a sa place de titre par défaut (Services : titre et phrase côte à côte ; Avis : centré ; Chiffres : titre et filet ; Comparaison : à droite). Et, comme pour les fonds, deux sections voisines n'ont jamais leur titre au même endroit sur les pages du site de base et les modèles de page ; chaque page commence à un endroit différent. Les sections Témoignages, Avis avec la note Google, Avis qui défilent, Chiffres clés et Chiffres en tuiles sont remplacées par les familles Avis et Chiffres, y compris dans les modèles de page.
- **Preuves : trois nouvelles familles.** « Avis » (grille, note en avant, un avis en grand avec la photo de la réalisation, mur d'avis, défilement avec flèches) ; « Chiffres » (en ligne, en cartes, en tuiles avec une photo, sur une bande foncée, posés sur la photo ; les chiffres comptent toujours jusqu'à leur valeur) ; « Ce que vous évitez avec nous » (deux colonnes ou lignes face à face, avec une photo : ce qu'on voit souvent dans le métier, et ce que vous faites autrement, sans jamais viser un concurrent). Chacune a son panneau « Version » et son panneau « Titre ». Dans les fichiers de site : `br-temoignages--mur`, `br-chiffres--bande`, `br-comparaison--lignes`…
- **Une ouverture, dix versions.** Nouvelle section « Ouverture » pour le haut de l'accueil : pastille, grand titre, phrase, bouton d'action et second bouton, trois atouts, photos. Dans le panneau « Version » : photo à côté, bannière plein écran, photo coupée en biais, moitié-moitié, arche, titre géant, diaporama (les quatre photos en fondu toutes les 6 secondes, bouton pause, le titre reste fixe), mosaïque en tuiles, titre avec photos (de petites photos glissées entre les mots), photo qui s'agrandit au défilement. Une courte vidéo sans son peut remplacer la photo dans toutes les versions (bloc Vidéo), avec un bouton pause. Moins d'animations demandé : ni fondu, ni vidéo, ni agrandissement. Deux options : une carte d'infos posée sur la photo (ouvert aujourd'hui, prochaine date libre, ville : uniquement des données de Mon entreprise, rien sans elles) et une bande de services qui défile (composition « Ouverture avec bande de services »). Sur photo ou fond foncé, le mot surligné du titre passe en blanc souligné de la couleur d'accent. Le panneau « Titre » place aussi le texte de l'ouverture : à gauche, centré, ou à droite (la photo passe alors à gauche), dans toutes les versions ; sur téléphone, le texte revient en haut. La première photo de l'ouverture est chargée en priorité. Elle remplace « Hero avec image », « Accueil texte et photo avec étiquettes », « Hero bannière plein écran » et « Accueil sombre, photo coupée en biais » ; « Hero texte seul » (du texte sans image) est retiré. Dans le fichier de site : la classe `br-ouverture--tuiles` (ou une autre version).
- **De nouvelles formes, client par client.** Mon entreprise > Apparence > Angles propose deux formes de plus : « Feuille » (deux coins opposés arrondis) et « Coins coupés » (angles droits, photos coupées en biais). Un nouveau réglage, « Forme des photos », donne aux photos de contenu une arche (haut en demi-cercle) ou une forme de galet. Dans le fichier de site : `"angles": "feuille"`, `"photos": "arche"`.
- **Services : la version liste est redessinée.** Deux colonnes, une ligne par service avec sa vignette, son numéro, son nom, deux phrases et un bouton rond fléché. Pour une offre large (6 services et plus).
- **Une section, plusieurs versions : la famille Services.** Une seule section « Services » (photo, nom, deux phrases et lien pour chaque service) prend sept formes : grille, grille asymétrique, liste en deux colonnes, service phare, défilement avec flèches, onglets, volets qui s'ouvrent au survol. Dans l'éditeur, sélectionnez la section : le panneau « Version » à droite change la forme sans toucher au texte ni aux photos. Le client (compte Éditeur) y a accès aussi. Dans le fichier de site : la classe `br-services--bento` (ou `grille`, `liste`, `phare`, `defile`, `onglets`, `volets`). Elle remplace les deux sections « Trois cartes de service » (avec ou sans photos). Les autres familles (avis, étapes, zone…) suivront le même modèle.
- **La place du titre, section par section.** Toute section qui a un titre reçoit un panneau « Titre » dans l'éditeur : à gauche, centré, à droite, titre et phrase côte à côte, titre géant, titre et filet et en marge à gauche ou à droite (le titre reste visible pendant la lecture). « Selon le site » garde le réglage général de Mon entreprise > Apparence > Titres. Sur téléphone, le titre revient en haut ; seul le titre centré reste centré. La section Services a maintenant une phrase d'introduction facultative. Dans le fichier de site : la classe `br-titre--centre` (ou `gauche`, `droite`, `cote`, `geant`, `filet`, `marge-gauche`, `marge-droite`) sur la section.
- **Titres en capitales : un titre de section posé à côté de son lien ne s'écrase plus** (un mot par ligne). Le défaut touchait tous les sites réglés sur « Titres en capitales : Oui ».
- **Plus d'ambiances : chaque site prend les couleurs et les polices de son client.** Les huit ambiances (Galet, Lumière, Atelier, Acier, Cabinet, Comptoir, Galerie, Charte du client) étaient pensées pour un métier. Elles sont retirées : toutes les sections servent à tous les métiers. Le fichier de site donne les couleurs (`couleurs`) et les polices (`polices`) ; une couleur absente garde sa valeur de base. Le rapport de l'import signale une couleur qui rend un texte difficile à lire. Les onze polices livrées restent proposées dans Mon entreprise > Apparence > Polices. Arrondis, ombres et capitales se choisissent site par site dans Apparence : « Angles » prend la valeur « Standard » au lieu de « Selon l'ambiance », et « Titres en capitales » est sur « Non » par défaut. La clé `ambiance` d'un ancien fichier de site est ignorée, et le rapport le dit.
- **Des réglages de style propres à un site.** La clé `styles` du fichier de site règle ce qui ne passe ni par les couleurs ni par les polices : arrondis, forme des décors, titres, boutons (par exemple des boutons dans la couleur d'accent).
- **Un seul site d'exemple : Lison Vautrin** (photographe fictive à Olivet), à l'identique : mêmes couleurs, polices, arrondis et boutons framboise qu'avant. Les cas Atelier Ferlune et Vérac Plomberie sont retirés. Le banc d'essai importe maintenant le site de Lison, vérifie que ses couleurs sont appliquées et lisibles, et contrôle ses pages.
- **Une personnalité par site, au-delà des couleurs.** Mon entreprise > Apparence règle maintenant les angles (standard, doux, droits), le relief des cartes (ombre, bordure, à plat), les étiquettes de section (texte ou numérotées « 01 / Interventions »), le mot surligné (couleur ou aplat de marqueur) et un titre en marge, à gauche du contenu. Une quatrième police, pour les chiffres (prix, durées, compteurs), se choisit avec les autres. L'éditeur montre le même rendu que le site.
- **Le bouton d’appel ne déborde plus sur téléphone.** « Appeler Thomas : 06 00 00 00 00 » passe à la ligne au lieu de sortir de sa carte (ouverture « Deux portes », pages Devis et Contact) ; le numéro reste d’un seul tenant.
- **Un menu qui se range seul.** Quand une page parente (« Nos services ») est ajoutée au menu, ses sous-pages déjà présentes passent dans son sous-menu. L’onglet Contrôle signale les sous-pages restées au premier niveau sans leur page parente.
- **Pages de service plus courtes sur téléphone.** Avec « Cartes en défilement », les trois bénéfices en photos se font aussi glisser.

## 1.20.1

- **Le cache des pages se vide tout seul.** Avec une extension de cache (W3 Total Cache, WP Rocket, LiteSpeed, WP Super Cache, WP Fastest Cache, SiteGround, Cache Enabler, Breeze, Hummingbird), un changement dans Mon entreprise, Apparence ou Polices, dans le menu, l'en-tête, le pied de page ou les styles, et la mise à jour du thème ou de l'extension vident maintenant le cache des pages. Avant, les visiteurs pouvaient voir l'ancienne version pendant des jours, comme un logo qui n'apparaissait pas.

## 1.20.0

- **Nouvelle section « Où en êtes-vous ? ».** Quatre cartes qui partent de la situation du visiteur (« J'ai un site, mais il ne m'apporte rien. »), chacune avec la réponse, le prix et le lien vers la bonne page, toutes visibles sans clic. Deux icônes de plus : loupe et flèches. Le site Briise l'utilise à la place de sa version faite à la main.
- **Un accueil plus court sur téléphone.** Mon entreprise > Apparence > Sur téléphone, cartes et galeries : « En défilement ». Les rangées de trois cartes ou plus se font glisser de gauche à droite au lieu de s'empiler, et les galeries montrent quatre photos puis un bouton pour voir les autres. Rien n'est retiré de la page. Sur l'accueil d'exemple de Lison Vautrin : 11,6 écrans de téléphone au lieu de 14,6. Dans le fichier de site : `"cartes_mobile": "defilement"`.
- **Titres en capitales sans CSS.** Mon entreprise > Apparence > Titres en capitales, ou la clé `capitales` du fichier de site : selon l'ambiance (par défaut), oui ou non. Avec « Oui », les grands titres passent en capitales, en un peu plus petit. Sur téléphone, un titre dont un mot est trop long pour l'écran est réduit au lieu d'avoir le mot coupé en deux.
- **Les compteurs animés ne comptent plus que les vrais chiffres.** Un texte comme « Formule + 290 € » ou « Dès 690 € HT » s'animait comme un chiffre, et « 2 890 € HT » comptait de 0 à 2 devant « 890 ». Désormais, seule une valeur purement numérique compte : un nombre, éventuellement précédé de « + » ou « ~ », suivi au plus d'une unité courte (« 98 % », « 4,9/5 », « 15 ans », « 48 h », « 500+ », « 12 000 m² »). Les prix, les phrases et les textes avec un mot devant restent affichés tels quels. Les grands nombres gardent leur espace des milliers pendant l'animation.
- **Les polices d'une charte se choisissent sans CSS.** Mon entreprise > Apparence > Polices : une liste pour les titres, une pour le texte, une pour le mot d'accent. Elle reprend les polices du thème et celles téléversées dans Styles > Typographie. Le choix reste en place si vous changez d'ambiance. Dans le fichier de site : la clé `polices`, avec le nom de chaque police.
- **Un mot de titre dans une autre police.** Le mot passé au Surlignage dans un titre prend la police d'accent, en italique si vous cochez la case, et un peu plus grand si cette police paraît petite à côté des titres (« Taille du mot d'accent »). Sans police d'accent, rien ne change.
- **Les logos dans le fichier de site.** Les clés `logo` et `logo_clair` donnent le logo et le logo pour fond foncé par leur nom dans la Médiathèque, comme les photos. Un logo absent est signalé à l'import, puis placé par « Placer les photos de la Médiathèque ».
- **Le logo dans plus de pieds de page.** Grand titre, Compact et Grand appel affichent le logo pour fond foncé à la place du nom, quand il existe. Les sites qui en ont déjà un le verront apparaître à la mise à jour.

## 1.19.2

- **Le CSS additionnel ne casse plus le thème.** Une seule ligne tapée dans Apparence > Éditeur > Styles > CSS additionnel remplaçait tout le CSS du thème (sections, cartes, en-têtes) : WordPress ne les additionne pas. Le thème remet désormais son CSS devant celui de l'utilisateur, qui garde le dernier mot. Utile pour la charte d'un client (titres en capitales, police d'accent).

## 1.19.1

- **Cartes lisibles dans une section foncée dont le texte est réglé en clair.** Quand une section « Fond foncé » a aussi une couleur de texte claire (comme une bande d'appel à l'action), les cartes posées dessus gardaient un texte clair sur leur fond clair : leurs titres disparaissaient. Le texte des cartes reste désormais foncé dans tous les cas.

## 1.19.0

- **Toutes les sections servent à tous les métiers.** Les parcours quittent le thème : Démarrage propose d'importer le fichier de site (la façon normale : l'agence compose chaque site section par section dans toute la bibliothèque) ou de créer un site de base (accueil avec une ouverture au choix parmi toutes, contact, merci, pages légales).
- **Catalogue des sections** (`.github/outils/catalogue-sections.md`) : à quoi sert chaque section et ce dont elle a besoin pour être vraie (photos, prix réels, avis réels, fiches, communes…), vérifié par le banc d'essai.
- Les descriptions des sections parlent de situations (« quand les photos sont le meilleur argument »), plus de métiers.
- `parcours.json` devient une grille de réflexion : les questions du visiteur et les preuves qui y répondent.

## 1.18.0

- **Cinq parcours remplacent les trois kits** dans Mon entreprise > Démarrage : urgence et dépannage, projet sur devis, réservation d'une prestation, conseil et profession libérale, commerce et lieu à visiter. Chacun part de la question du visiteur : l'ordre de l'accueil, les preuves, les pages et le bas d'écran sur téléphone en découlent.
- **Ouverture au choix** pour chaque parcours (de trois à six), pour que deux sites du même parcours ne se ressemblent pas ; le rythme des couleurs de l'accueil s'ajuste à l'ouverture choisie.
- **Bande de preuves propre à chaque parcours** (prix annoncé pour l'urgence, horaires et labels pour le commerce…) ; aucune note ni aucun avis pour les professions réglementées.
- Chaque parcours crée une **page Merci** hors menu, réglée d'office pour recevoir les visiteurs après l'envoi d'un formulaire.
- Les sites installés avec un ancien kit gardent leurs liens (prestataire → réservation, artisan → projet, profession libérale → conseil). Pages légales et modèles de page inchangés.
- Les pages des parcours sont dans `inc/parcours.json`, lu seulement à l'écran Démarrage : l'éditeur reste aussi léger qu'avant.

## 1.17.0

- **Estimateur de budget** : le barème est un tableau que le client modifie ; le visiteur voit sa fourchette, puis demande son devis.
- **Formulaire de devis en trois étapes** (`etapes="1"`) : projet, détails, coordonnées ; chaque étape vérifiée avant la suivante.
- **Préparez votre demande** et **Garanties et documents à télécharger**.
- **Page merci** : section et modèle de page ; les formulaires Briise y mènent après l'envoi (réglage dans Fonctions > Formulaires, ou à l'import) ; page retirée de Google automatiquement.
- Import : un formulaire est créé aussi quand la page l'utilise avec des options (`etapes="1"`).

## 1.16.0

- **Bandes qui défilent** : preuves, avis, clients. Pause au survol, au clavier et par un bouton ; immobiles si le visiteur a demandé moins d'animations ; sans script, une bande fixe.
- **FAQ avec recherche et thèmes** : champ de recherche et boutons par intertitre ajoutés seuls ; message « aucune question ne correspond » modifiable.
- **Orientation en une phrase** : « Je cherche … pour … », le bouton mène à la page qui répond.
- **Une réalisation racontée** et **L'équipe en une photo et quatre faits**.
- **Galerie de réalisations filtrable** (`forme="galerie"`) ; nombre de réalisations sur chaque filtre.
- **Zone d'intervention sur un plan** : plan OpenStreetMap fabriqué une fois et gardé sur le site, distance et délai de visite par commune ; schéma dessiné en secours.
- **Apparence** : trois habillages des cartes de service (photo en fond, photo en haut, liste à filets) et trois des titres de section (titre et lien, titre et texte côte à côte, grand numéro), aussi par le fichier de site (`cartes`, `titres`).
- Extension : apparence de secours pour les qualifications, la zone, le plan et la galerie avec un autre thème.

## 1.15.0

- **Six nouvelles ouvertures d'accueil** (Sections · Ouverture) : deux portes « urgent ou projet », mosaïque de réalisations, grande photo et carte de garanties, avant / après à faire glisser, fond sombre avec photo coupée en biais, grande photo et demande express.
- **Formulaire « Demande de rappel »** : projet, commune, nom et téléphone, rien de plus. Pour l'ouverture « demande express » et les pages de publicité. Créé dans Mon entreprise > Fonctions, ou seul à l'import d'un fichier de site qui l'utilise.
- Les nouvelles sections ont leur propre feuille de style, chargée aussi dans l'éditeur : la page se modifie comme elle s'affiche.

## 1.14.0

- **Huit en-têtes au choix** (Mon entreprise > Apparence, ou `"entete"` dans le fichier de site) : classique, capsule flottante, îlots semi-transparents, logo au centre avec liens en pastilles, médaillon, encadré, bandeau pleine largeur, barre d'infos (ouvert ou fermé aujourd'hui, prochaine disponibilité, zone, téléphone). Les en-têtes capsule, îlots et bandeau flottent au-dessus d'une page qui s'ouvre sur une grande photo.
- **Six pieds de page** (`"pied"`) : colonnes, grand titre, nom géant, grand appel (téléphone en très grand), plan et horaires, compact.
- **Barre d'actions sur téléphone** (`"mobile": "barre"`) : Appeler, l'action principale et Itinéraire en bas de l'écran, à la place des deux boutons.
- Rien ne change pour un site existant : sans réglage, l'en-tête reste classique, le pied en colonnes et le bas d'écran en deux boutons.

## 1.13.7

- **Correction : bande « Qualifié et assuré »** : posée dans une section qui a déjà un fond, elle affichait un deuxième encadré gris, d’une autre teinte, qui ne prenait pas toute la largeur. L’encadré disparaît dans ce cas, et les qualifications s’alignent en haut (une qualification avec le lien « Vérifier » ne décale plus les autres).

## 1.13.6

- **Photo principale des pages** : dans le fichier de site, `"image": "nom-de-la-photo"` sur une page lui donne son image mise en avant (en-tête avec photo des pages de service), comme pour les fiches de réalisation. La photo est cherchée dans la Médiathèque ; si elle arrive après l'import, « Placer les photos de la Médiathèque » la pose.
- **Accueil avec photo sur mobile** : la photo prend toute la largeur, au format 4/3, au lieu d'être réduite au centre.
- **Bande d’appel finale** : les ambiances Atelier et Acier n’ont plus les formes orange en coin, qui ressemblaient à un défaut (réglage `custom.cta.deco` des ambiances).

## 1.13.5

- **Correction : étiquette de l’accueil** (« Métallerie sur mesure · Saran ») : depuis la 1.13.0, elle se plaçait dans le coin de la section au lieu d’être au-dessus du titre. Seule la pastille posée sur une photo de lieu reste en surimpression.
- **Zones tactiles** : le bouton du menu mobile passe à 44 × 44 px (24 px avant).
- **Questions fréquentes** : chaque question fait au moins 44 px de haut, avec un signe + qui tourne en × à l’ouverture, à la place du petit triangle du navigateur.
- **Textes trop petits** : les étiquettes « Aujourd’hui », « Téléphone », « Adresse »… passent de 11,5 px à 12,8 px.

## 1.13.4

- **Correction : prochaine date libre** : les champs « Prochaines disponibilités » (Mon entreprise > Horaires et annonces) n’apparaissaient que si le bandeau d’information était activé. Sur un site sans bandeau, la carte « Prochaine date libre » des pages ne pouvait donc pas être mise à jour. Ils sont maintenant toujours visibles, pour l’administrateur comme pour le compte Éditeur.

## 1.13.3

- **Éditeur plus clair pour le client** : les blocs automatiques (`[briise_disponibilite]`, `[briise_fil_ariane]`, `[briise_formulaire]`, `[briise_realisations]`…) ne s’affichent plus sous forme de code dans l’éditeur. Une étiquette dit ce que c’est, où ça se règle, et qu’il ne faut pas supprimer le bloc. Un compte Éditeur lit « demandez à la personne qui gère votre site » pour ce qui relève de l’administrateur ; un administrateur peut toujours afficher le code. Sur le site, rien ne change.

## 1.13.2

- **Photos du client par la Médiathèque** : on dépose les photos dans Médias, nommées comme dans le fichier de site (`naissance-lange.jpg` pour le repère `{{IMG:naissance-lange}}`), puis on importe. Chaque image prend la photo du même nom, y compris si WordPress l’a convertie en WebP ou renommée (`-scaled`, `-1`). Les images sont reliées à la Médiathèque : WordPress sert la bonne taille à chaque écran.
- **Bouton « Placer les photos de la Médiathèque »** (Mon entreprise > Démarrage) : pour des photos déposées après l’import, il remplace chaque image d’exemple par la photo du même nom, dans les pages et les fiches de réalisation.
- **Fiches de réalisation** : la clé `image` du fichier de site donne leur photo principale.
- À la fin de l’import, la liste des photos absentes de la Médiathèque s’affiche.

## 1.13.1

- **Photos dans le fichier de site** : une liste `images` (nom => adresse) remplace les images d’exemple par les vraies photos à l’import, dans les pages comme dans les fiches de réalisation. Une adresse qui commence par `/` est complétée avec celle du site. Un nom inconnu affiche une image d’exemple au lieu d’une image cassée.
- **Fiches de réalisation importées** : leurs liens `{{URL:…}}` et photos `{{IMG:…}}` sont remplis comme ceux des pages.
- Nouvelles classes pour les pages de prestation : tête avec trois chiffres (`br-stats`) et photo qui porte la prochaine date libre, cartes de formules (`br-formule`, `is-mise-en-avant`), liste cochée simple (`br-liste-simple`), texte d’article (`br-article-texte`). Les liens écrits dans l’appel à l’action sur photo restent lisibles ; les cartes de faits restent visibles sur fond clair.
- **Deuxième site d’exemple** : Lison Vautrin, photographe à Olivet (cliente fictive, ambiance Galerie), 14 pages et 5 histoires du portfolio, construit par `.github/outils/exemples/build_lison.js`. Le banc vérifie ses blocs et la longueur des titres et descriptions Google.

## 1.13.0

- **Ambiance Galerie** pour les métiers de l’image et de l’événement : fond très clair, rose poudré, framboise en accent, grands titres serrés en Bricolage Grotesque, texte en Geist (police libre, fournie avec le thème), photos et boutons très arrondis. Contraste AA vérifié.
- **Quatorze sections** (62 au total), nées de la maquette d’une photographe et utiles à d’autres métiers sur rendez-vous : liste des prestations qui change la photo au survol (sans script), titre et photos en éventail, lieux de la prestation, faits concrets avec icônes (douze icônes au choix par classe), étapes en photos numérotées, journée racontée en photos, ce que vous recevez (sur un téléphone), le temps derrière le prix (barre dessinée depuis le tableau), carte cadeau, tarifs en liste avec vignettes, avis avec la note Google, galerie agrandie au clic, formulaire de réservation, appel à l’action sur photo.
- **Formulaire de réservation** (Fluent Forms) : prestation en boutons à choix, lieu (facultatif, `reservation_lieux`), date souhaitée, coordonnées et un mot facultatif. E-mails et message de confirmation adaptés : rien n’est réservé ni payé avant confirmation.
- **Carte « Prochaine date libre »** (`[briise_disponibilite]`) : la date de Horaires et annonces posée sur une photo ; jamais affichée si elle n’est plus à jour.
- Pied de page : le grand lien d’action s’efface aussi quand la page finit par l’appel à l’action sur photo.

## 1.12.0

- **Qualifications et assurances** (fonction activable, onglet Fonctions) : jusqu’à six lignes dans Mon entreprise > Entreprise (nom, précision, numéro, date de fin, lien « Vérifier », logo). Elles s’affichent dans la nouvelle section « Qualifications » (une ligne discrète de logos) et, si c’est coché, dans une rangée du pied de page. Une qualification périmée disparaît seule le lendemain de sa date de fin ; décocher la fonction les masque partout sans les effacer. Elles sont transmises à Google (`hasCredential`).
- **Chiffres en tuiles** : la grande tuile accepte une photo de fond, assombrie en bas pour garder le texte lisible ; la tuile large peut recevoir une trame de plan (`br-tuile--plan`). Sans photo, la tuile reste sombre.
- **Cartes de service avec photos** (nouvelle section `trois-cartes-photos`) : la photo occupe la carte, titre et texte sur un dégradé sombre, toute la carte mène au service. Une carte dont on retire la photo reprend l’aspect simple.
- **Zone d’intervention en liste** (`[briise_zone_liste]`, section `zone-liste`) : les communes groupées par distance, calculée seule depuis les coordonnées déjà saisies, puis une invitation à appeler. Elle remplace la section en schéma, peu lisible sur mobile ; le code court `[briise_zone_schema]` reste disponible et mieux réparti (échelle adoucie, noms qui ne se chevauchent plus).
- 48 sections. Démo Ferlune : photo derrière les chiffres, cartes d’ouvrages avec photos (sans les prix), zone en liste, deux qualifications fictives.

## 1.11.0

- **Prochaines disponibilités** (option, dans Mon entreprise > Horaires et annonces, avec le bandeau d’information) : une date et le début de la phrase, par exemple « Prochaines visites possibles à partir du lundi 1er décembre », avec le bouton d’action du site. La ligne disparaît toute seule une fois la date passée, ou 30 jours sans mise à jour ; une case « La date est toujours juste » la relance pour 30 jours. Le même bandeau continue d’annoncer les fermetures et congés 7 jours avant.
- **Ce que comprend le prix** : deux listes courtes, compris et non compris, sous le tableau des prix de la section « Déroulé et prix », et une nouvelle section `prix-compris` (46 sections). Démo : page Escaliers.

## 1.10.0

- **Étapes sans photo** : la section « Étapes » devient une frise numérotée qui se remplit au défilement, avec une étiquette de durée par étape (« Gratuite », « Sous 5 jours ouvrés »…). Sur mobile, la frise devient un fil vertical.
- **Déroulé et prix, côte à côte** (nouvelle section `etapes-prix`, 45 sections) : les étapes sur un fil vertical qui se remplit, le tableau des prix dans la colonne de gauche qui reste à l’écran. Le modèle « Page de service » l’utilise à la place de la version en photos, qui reste dans la bibliothèque.
- **Sous-menu** : une liste simple, sans image ni prix. Chaque lien peut avoir une courte description (`menu_description` dans le fichier de site, ou Apparence > Éditeur > Navigation). La page en cours est marquée d’un point ; son entrée dans le menu principal porte une pastille.
- Démo Ferlune : frise sur l’accueil, fil et prix sur les cinq pages d’ouvrages, descriptions dans le sous-menu.

## 1.9.1

- **Bande de confiance** : la carte est posée à cheval entre l'ouverture et la section suivante, sans bande de couleur parasite en dessous ; elle n'entre plus dans le contrôle du rythme des couleurs.
- **Survol** : les icônes de la bande pivotent légèrement et les tuiles de chiffres se soulèvent ; rien ne bouge si le visiteur a demandé à réduire les animations.
- **Vitesse** : les deux petites feuilles de style du thème sont écrites dans la page (deux requêtes bloquantes de moins). Mesure mobile sur le banc, avec compression comme chez un hébergeur : 98 à 100, LCP 1,6 à 2,3 s, CLS 0 à 0,03.

## 1.9.0

- **Système d'ambiance** : chaque ambiance règle ses arrondis de cartes, de boutons et de photos et son ombre ; titres en minuscules (capitales seulement dans Acier) ; Atelier et Acier passent sur fond blanc avec une seule teinte d'accompagnement.
- **Nouvelles sections** : Accueil texte et photo avec étiquettes, Bande de confiance (carte de quatre garanties avec icônes), Chiffres en tuiles, Zone d'intervention en schéma (`[briise_zone_schema]`, réglages « Communes du schéma » et « Rayon d'intervention »). Kit Artisan : ouverture avec photo, bande de confiance et tuiles ; modèle Page de service : bande de confiance sous l'en-tête.
- **En-tête et pied de page** : téléphone cliquable dans l'en-tête, option « En-tête flottant », barre mobile Appeler + action principale, menu mobile en grands caractères, pages de service et communes dans le pied de page.
- **Animations** : cartes cliquables en entier avec soulèvement au survol, chiffres qui comptent, numéros d'étapes qui s'allument, étiquettes de l'accueil, schéma de zone qui se dessine, transitions entre les pages ; tout respecte « réduire les animations ».
- **Banc d'essai** : vérifie les nouvelles sections, l'en-tête et la barre mobile ; captures prises avec les animations coupées.
- **Site d'exemple renommé** : le client fictif Delaunay (Étampes) devient l'Atelier Ferlune, métallerie à Saran, avec ses chantiers dans la métropole d'Orléans (Ingré, Olivet, Fleury-les-Aubrais, Saint-Jean-de-Braye, Chécy). Contact de démonstration : contact@briise.fr, adresse fictive sans numéro de rue. Fichiers : `exemples/build_ferlune.js` et `exemples/site-ferlune.json`.

## 1.8.0

- **Banc d'essai** : à chaque envoi, GitHub installe un WordPress neuf, le thème, l'extension, Fluent Forms et FluentSMTP, importe Delaunay et vérifie blocs, fichiers générés, Contrôle, formulaires, gabarits, pages (en ligne, sans erreur, un seul titre principal), sécurité, conversion WebP et accessibilité (100 sur six pages). Une version n'est publiée que si tout est au vert. Captures téléchargeables dans l'onglet Actions. En local : `bash .github/outils/banc/lancer.sh`.
- **Photos en WebP** : chaque photo JPEG ou PNG envoyée est enregistrée en WebP (environ 3 à 8 fois plus légère sur nos tests), option dans Fonctions, activée par défaut.
- Outils de l'agence rangés dans le dépôt : chemins relatifs, fichier de site d'exemple Delaunay dans `.github/outils/exemples/`.

## 1.7.0

- **Sécurité** (Mon entreprise > Fonctions > Protections de sécurité, activé par défaut) : identifiants de connexion cachés (`?author=` et liste des utilisateurs de l'API fermés aux visiteurs), XML-RPC fermé, en-têtes de sécurité (nosniff, SAMEORIGIN, Referrer-Policy, Permissions-Policy), éditeur de code désactivé, version de WordPress cachée, message d'erreur de connexion neutre.
- **Contrôle > Sécurité** : compte « admin », HTTPS absent, site caché aux moteurs, erreurs PHP visibles, mises à jour en attente, extensions désactivées, double authentification absente.
- **Avant / après à faire glisser** (nouvelle section) : curseur à la souris (survol ou glisser), au doigt et au clavier ; les deux photos côte à côte sans JavaScript.
- **Bouton d'appel** `[briise_appel]` sur les sections formulaire de devis et de contact : « Appeler : 06… », bien visible, cliquable sur mobile.
- **Héros** : titre à une taille raisonnable par défaut (3 lignes au lieu de 5 sur Delaunay), colonne plus large, bannière moins haute (68 % de l'écran).
- **Étapes numérotées** : une photo par étape.
- **Pages liées** : colonnes choisies selon le nombre de pages (5 sur une ligne, 6 en 3 + 3) : plus de carte seule sur sa ligne.
- 40 sections.

## 1.6.1

- **Sections plus compactes** : marge haute et basse des sections ramenée de 120 à 88 px sur ordinateur, de 64 à 44 px sur mobile. Le surtitre colle au titre, le titre est à 18 px du contenu au lieu de 48 px. Les sections sont 10 à 15 % moins hautes, sans rien perdre en lisibilité.

## 1.6.0

- **Nouvel en-tête de page avec photo** : texte à gauche, photo nette à droite (l'image mise en avant), sans voile. La photo s'affiche presque à sa taille réelle : nette dès 1 400 px de large, quelle que soit sa forme. Variante **avec trois photos** (mosaïque). L'ancien bandeau pleine largeur devient « En-tête bandeau photo pleine largeur », réservé aux photos de 2 400 px et plus.
- **Pages de service racontées et illustrées** : trois nouvelles sections avec photos, « Ce que ça change », « Quel modèle choisir » (une carte par modèle) et « Déroulé et prix ». Le modèle « Page de service » suit l'ordre des questions du visiteur : ce que c'est, ce que ça change, lequel choisir, la preuve, le déroulé et le prix, les questions, l'action.
- **Contrôle** : signale une photo d'en-tête manquante ou trop petite (floue à l'écran).
- **Crédit de l'agence** en pied de page (« Site réalisé par Briise », lien de marque en nofollow), désactivé par défaut, coupé automatiquement en fin de collaboration.
- Une page qui commence par un en-tête du thème prend d'elle-même le gabarit sans titre.
- 39 sections. Vérifié sur Delaunay : 0 bloc invalide, Contrôle sans alerte (hors photo trop petite testée exprès), accessibilité 100.

## 1.5.2

- **Tableaux comparatifs lisibles sur mobile** : un tableau de 4 colonnes ou plus devient, sur téléphone, une fiche par ligne, chaque valeur précédée du titre de sa colonne. Automatique, sans JavaScript, pour tous les tableaux du thème (« Quel modèle choisir ? », comparatifs de prix).
- Vérifié sur Delaunay : accessibilité 100 sur les pages escaliers, escalier hélicoïdal, portails et le guide quart tournant.

## 1.5.1

- **En-tête avec photo plus clair** : voile à 68 % derrière le texte seulement (au lieu de 84 %), qui s'efface en douceur pour laisser la photo nette et lumineuse sur la droite ; 68 % aussi sur tablette et mobile (au lieu de 78 %). C'est le minimum qui garde le texte lisible (contraste AA) même sur une zone blanche de la photo, dans toutes les ambiances. Légère ombre sous le texte pour les photos très claires.

## 1.5.0

- Formulaires : **autres adresses qui reçoivent les demandes**, dans Mon entreprise > Entreprise (une par ligne, adresses invalides ignorées), ajoutées à l'e-mail de l'entreprise pour tous les formulaires Briise.
- **Fluent Forms et FluentSMTP installés et activés en un clic** depuis Mon entreprise > Fonctions > Formulaires.
- En-tête avec photo aussi pour les pages À propos, Le cabinet et le modèle « Page équipe ».
- Vérifié : installation en un clic, demande envoyée à trois adresses, accessibilité 100.

## 1.4.0

- **En-tête de page avec photo** (nouvelle section) : bandeau avec la photo de la page (son image mise en avant), dégradé sous le texte, ouvrage visible à droite ; voile uniforme sur tablette et mobile. Contraste vérifié dans le pire cas (photo blanche). Utilisé par défaut pour les pages de service des kits.
- **Formulaires de devis et de contact** (extension, avec Fluent Forms gratuit) : création en un clic dans Mon entreprise > Fonctions, ou automatique à l'import ; champs réduits à l'utile, messages en français, e-mail à l'entreprise avec réponse directe au visiteur, confirmation au visiteur (photos en réponse), champ piège contre les robots, styles de l'ambiance. Sans Fluent Forms, la section propose d'appeler ou d'écrire.
- Mesure des contacts : un formulaire Fluent Forms n'est compté qu'une fois envoyé avec succès.
- Vitesse : styles de Fluent Forms chargés sans bloquer l'affichage, jQuery en bas de page et sans jQuery Migrate.
- Fin de collaboration : le formulaire figé reste un vrai formulaire Fluent Forms.
- Politique de confidentialité (kits) : données des formulaires et outil utilisé.
- 34 sections. Vérifié sur Delaunay : 0 bloc invalide, demande réelle envoyée (enregistrée, e-mail à l'entreprise avec « Répondre » au visiteur, confirmation au visiteur), accessibilité, bonnes pratiques et SEO à 100 sur la page Devis.

## 1.3.0

- **Réalisations dynamiques** (extension) : menu « Réalisations » pour publier une fiche par réalisation (photo principale, galerie agrandie au clic, demande, solution, ville, date, service, catégorie). Grilles automatiques sur l'accueil, la page des réalisations (filtres par catégorie, sans rechargement) et chaque page de service ; chaque fiche a sa page, renvoie vers son service et propose d'autres réalisations du même service. Nom réglable : Réalisations, Portfolio, Chantiers ou Projets.
- Fiche de moins de 150 mots : visible sur le site, mais hors de Google et du plan du site ; signalée dans Contrôle (et dans la fiche, avec le nombre de mots).
- Contrôle : les fiches comptent dans le maillage (grilles et lien vers le service).
- Fichier de site : liste `realisations` à l'import ; export complet et conversion des fiches en pages ordinaires (même adresse) dans Fin de collaboration.
- Thème : gabarit de fiche, trois sections automatiques (Dernières réalisations, Toutes les réalisations avec filtres, Réalisations de ce service), l'ancienne grille reste disponible « à la main » ; kits mis à jour (32 sections).
- **Réseaux sociaux en icônes** dans le pied de page, avec TikTok, YouTube et Pinterest en plus ; nom lu par les lecteurs d'écran, zone cliquable de 44 px.
- Vérifié sur Delaunay (9 fiches) : 0 bloc invalide, Lighthouse accessibilité, bonnes pratiques et SEO à 100 sur l'accueil, la page des réalisations, une fiche et une page de service ; export puis réimport sans écart ; site figé lisible sans l'extension, adresses des fiches conservées ; extension seule avec Twenty Twenty-Five.

## 1.2.0

Briise devient un thème et une extension. **À l'installation ou à la mise à jour : installer et activer `briise-socle.zip`, puis mettre à jour le thème.** Les réglages existants sont conservés tels quels.

- Nouvelle extension **Briise Socle** : tout le fonctionnement sort du thème (Mon entreprise, Contrôle, référencement, données structurées, robots.txt, cartes, codes courts, bandeau d'information, mesure des contacts). Un client qui change de thème garde ses réglages et ses fonctions ; un site fait avec un autre thème peut utiliser l'extension seule (apparence simple pour les cartes, les horaires et le bandeau).
- Le thème garde l'apparence : ambiances, sections, styles de section, kits et import (onglet Démarrage), animations, retour en haut. Sans l'extension, il s'affiche sans erreur et prévient l'administrateur.
- Mises à jour automatiques : l'extension propose les nouvelles versions du thème et de l'extension publiées sur GitHub, dans Tableau de bord > Mises à jour. Dépôt privé possible avec une clé en lecture seule.
- Nouvel onglet **Fin de collaboration** : export du fichier de site (réimportable), figer les contenus (les codes Briise deviennent des blocs ordinaires, texte et liens identiques, une révision gardée), liste des comptes et accès à remettre.
- Chaque version publie deux fichiers, `briise.zip` et `briise-socle.zip`, avec le même numéro.
- Vérifié : import Delaunay identique (0 bloc invalide, Contrôle inchangé, Lighthouse accessibilité, bonnes pratiques et SEO à 100), mise à jour réelle depuis une version publiée, export puis réimport sur un site vierge sans écart, site figé lisible sans l'extension, extension seule avec le thème Twenty Twenty-Five.

## 1.1.0

- Styles de section en un clic : sur n'importe quelle section, onglet Styles > « Fond clair », « Fond teinté », « Fond nuancé » ou « Fond foncé ». Les couleurs viennent de l'ambiance active ; en fond foncé, textes, étiquettes, boutons, tableaux et horaires s'inversent, les cartes restent claires. Contraste AA vérifié sur les 29 sections dans trois ambiances (accessibilité Lighthouse 100).
- Même filet de sécurité quand un fond foncé (secondaire, sombre, accent) est choisi dans le nuancier sans couleur de texte.
- Mon entreprise > Contrôle reconnaît ces styles pour signaler deux sections voisines de même fond, foncé compris.
- Étiquettes un peu plus sombres sur fond nuancé (contraste AA dans l'ambiance Acier).
- Tableau de planning : plus de mots coupés en deux dans une colonne étroite.

## 1.0.0

Première version stable : le thème a servi à monter de bout en bout un site client test (Métallerie Delaunay) avec le process Briise, sans code ajouté. Contenu identique à la 0.11.0 :
- 7 ambiances vérifiées en contraste AA, dont Acier pour les métiers du métal ;
- 29 sections, dont les cartes Coordonnées et Zone d'intervention ;
- kits artisan, prestataire et libéral, import d'un fichier de site ;
- Mon entreprise : coordonnées, logo, horaires, mentions légales, fonctions, démarrage, contrôle du maillage et des couleurs ;
- référencement : titres et descriptions, données structurées, plan du site, robots.txt pour les moteurs et les IA, Bing et IndexNow ;
- page d'atterrissage pour la publicité, mesure des contacts ;
- accessibilité WCAG 2.2 AA, polices préchargées.

## 0.11.0

- Deux nouvelles sections : « Coordonnées (carte) » et « Zone d'intervention (carte) ». Elles se remplissent depuis Mon entreprise (téléphone, e-mail, adresse, horaires résumés automatiquement, itinéraire, zone) et prennent les couleurs de l'ambiance. Icônes Tabler intégrées en SVG, sans police externe.
- Nouveaux champs facultatifs dans Mon entreprise : précisions sous le téléphone, l'e-mail et l'adresse, badge de chaque carte, sous-titre et secteurs de la zone. Aussi acceptés dans le fichier de site.
- Kits : les pages Contact, Devis et Rendez-vous utilisent la carte Coordonnées ; la page Zone d'intervention, la carte Zone.
- Mobile : 4 colonnes, puis 2, puis 1 ; boutons du bandeau en pleine largeur. Contraste vérifié (accessibilité Lighthouse 100).

## 0.10.0

Retours sur le site test Métallerie Delaunay.

- Logo : nouveau champ dans Mon entreprise > Entreprise (médiathèque). Il remplace le nom en texte dans l'en-tête, page d'atterrissage comprise ; un logo pour fond foncé facultatif remplace le nom dans le pied de page. Le logo sert aussi d'image de partage et dans les données structurées.
- Bande d'appel à l'action plus compacte : marges divisées par deux, titre une taille en dessous, texte à gauche et bouton à droite sur ordinateur (hauteur divisée par 2,5). Le lien « Demander un devis » du pied de page s'efface quand la page a déjà sa bande.
- Nouvelle ambiance « Acier » pour les métiers du métal : gris acier froids, graphite, rouille en accent. « Atelier » reste l'ambiance du bâtiment et des artisans du bois.

## 0.9.2

- Menu : sur un WordPress neuf (Playground, nouvel hébergement), WordPress crée un menu automatique qui liste toutes les pages, légales comprises. L'import et la case « Afficher dans le menu » le remplacent désormais par les seules pages prévues, y compris lors d'une réimportation sur un site déjà importé.
- En-tête : le bouton d'action ne se coupe plus sur plusieurs lignes quand le menu est long.

## 0.9.1

Corrections trouvées pendant le test complet du process sur un client fictif (Métallerie Delaunay).

- Bannière plein écran : sur mobile, le texte touchait le bord de l'écran ; il s'aligne désormais sur les autres sections.
- Vitesse : les polices des titres et du texte de l'ambiance active sont préchargées. Le grand titre ne change plus de hauteur au chargement (décalage de mise en page ramené de 0,16 à 0 sur une page de service).
- Vitesse : le grand titre de l'accueil n'est plus masqué puis animé au chargement. C'est l'élément que Google mesure pour la vitesse d'affichage ; seuls les titres plus bas dans la page s'animent encore.
- Type d'activité : « Locksmith » est présenté comme « Serrurier (dépannage, serrures) » ; un métallier choisit « Bâtiment et habitat ».
- README : `name` et `slogan` du fichier de site documentés (nom du site, logo, pied de page).

## 0.9.0

Le rythme des couleurs.

- Kits et modèles de page : deux sections voisines n'ont plus jamais le même fond clair. Le fond passe à une teinte voisine de l'ambiance (blanc, surface, nuance) ; les bandes foncées et les photos ne bougent pas. Avant : 32 sections collées à une voisine de même couleur, dont trois sections blanches d'affilée sur la page Réalisations.
- Mon entreprise > Contrôle signale les sections voisines de même couleur, page par page, avec leur titre, pour les pages modifiées à la main.
- Testé sur WordPress 7.1 : kit artisan sans aucun doublon, détection d'un doublon ajouté à la main, aucun bloc invalide.

## 0.8.0

Le maillage interne.

- Cartes de service de l'accueil : le nom de chaque service et un lien vers sa page (« Garde-corps en détail »), remplis à l'installation du kit ou du fichier de site (`{{SERVICE:n}}`, `{{URL:service-n}}`).
- Nouvelle section « Pages liées (automatique) » et code court `[briise_pages_liees]` : la page des services liste chaque service, chaque page de service liste les autres. Texte du lien : le nom de la page ; résumé : sa description Google. Section masquée s'il n'y a rien à montrer ; pages exclues de Google jamais listées.
- Nouvel onglet Mon entreprise > Contrôle : liens reçus par page, clics depuis l'accueil, pages orphelines, liens cassés, liens vers une page exclue de Google, textes de lien vagues.
- Plus aucun « En savoir plus » seul dans les sections.
- Les modèles de page proposés dans l'éditeur relient la page des services du kit installé.
- Testé sur WordPress 7.1 (kit artisan, quatre services) : pages de service reliées depuis 4 à 5 pages au lieu de 0, aucun bloc invalide, contrôle conforme à une mesure faite depuis le site public.

## 0.7.0

Mieux lu par les moteurs et les IA, plus accessible, prêt pour la publicité.

- `robots.txt` : moteurs et robots de recherche des IA (OAI-SearchBot, PerplexityBot, Claude-SearchBot…) explicitement autorisés ; nouvelle fonction pour bloquer les seuls robots d'entraînement.
- Champ de validation Bing Webmaster Tools.
- IndexNow : chaque page publiée ou modifiée est signalée à Bing et aux moteurs partenaires (site en ligne uniquement).
- Nouveau gabarit « Page d'atterrissage (publicité) » : en-tête sans menu avec téléphone et bouton, pied de page réduit, bouton d'appel fixe sur mobile, noindex et hors plan du site. Disponible comme modèle dans le fichier de site (`"modele": "atterrissage"`).
- Code court `[briise_telephone]`.
- Événement `briise_contact` (téléphone, e-mail, formulaire) pour Tag Manager et Matomo.
- WCAG 2.2 : flèches de sous-menu à 24 × 24 px minimum, élément ciblé au clavier jamais masqué par l'en-tête fixe ou le bouton fixe mobile.
- Testé sur WordPress 7.1 : page d'atterrissage valide dans l'éditeur (93 blocs), aucun lien cassé, aucun élément masqué au clavier.

## 0.6.0

Des sites sur mesure, et un menu que le client gère seul.

- Démarrage en deux temps : choisir un kit, puis l'ajuster (pages décochées ou renommées, pages en plus, services du client, libellé du bouton, pages publiées ou en brouillon).
- Une page par service, rangée sous la page des services et ajoutée en sous-menu, avec un titre Google « Service à Ville | Nom » quand la ville est renseignée.
- Import d'un fichier de site (JSON) : pages, sous-pages, contenus, référencement, menu, informations de l'entreprise, horaires, mentions légales, ambiance et couleurs, en une fois.
- Si une section renvoie vers une page non retenue, son lien mène à la page des services et l'écran le signale.
- Case « Afficher dans le menu » sur chaque page, utilisable par l'éditeur ; sous-pages en sous-menu ; libellé tenu à jour ; page mise à la corbeille retirée du menu ; brouillon coché ajouté à sa publication.
- Modèles proposés à la création d'une nouvelle page (service, simple, tarifs, réalisations, équipe, FAQ, zone, avis, contact) ; leur titre principal suit le titre de la page.
- Un seul titre principal par page : le titre du modèle « Pages » se masque quand la page a sa propre ouverture.
- Bouton « retour en haut » (fonction activable) : longues pages seulement, après deux écrans, au-dessus du bouton fixe mobile, utilisable au clavier.
- Sous-menus aux couleurs de l'ambiance.
- Données structurées questions-réponses sur toute page qui contient des accordéons, pages de service comprises.
- Testé sur WordPress 7.1 : kit ajusté avec trois services, création d'une page par un compte Éditeur depuis un modèle avec la case menu cochée, aucun lien cassé, aucun bloc invalide.

## 0.5.0

Phase 4 : les kits de démarrage.

- Nouvel onglet « Démarrage » dans Mon entreprise (administrateurs) : trois kits qui créent toutes les pages d'un site en un clic.
- Prestataire de services (7 pages), Artisan et entreprise locale (6 pages), Profession libérale (6 pages), plus quatre pages légales prêtes à compléter (confidentialité et cookies rédigées, marquées « [à compléter] » là où il faut une information du client).
- Le kit choisit la page d'accueil, crée le menu principal, relie le bouton d'action, la page FAQ et la page de présentation, active le blog pour le kit prestataire et déclare la page de confidentialité.
- Une page existante n'est jamais écrasée ; relancer un kit ne crée que les pages manquantes.
- Sur la page d'action elle-même, le pied de page et le bouton fixe mobile ne renvoient plus vers elle.
- Le bloc contact complet ne contient plus de bouton vers la page de contact (il y figurait parfois sur cette même page).
- Pages légales : texte aligné sur le titre, intertitres à taille de lecture.
- Testé sur WordPress 7.1 : les trois kits installés sur un site vierge, chaque lien interne vérifié (aucune page introuvable), aucun bloc invalide.
- Les scripts de fabrication de l'agence sont versionnés dans `.github/outils/`.

## 0.4.0

Phase 3b : la bibliothèque de sections.

- 26 sections réparties en sept familles dans l'éditeur (« Sections · Ouverture », « Sections · Offre et tarifs »…), testées avec les six ambiances, sur ordinateur et sur mobile.
- Nouvelles sections : hero bannière plein écran, logos ou labels, avant / après, bloc contact complet, zone d'intervention, emplacement de formulaire ou de réservation, galerie en mosaïque.
- Hero bannière : voile sombre jamais sous 70 % (texte lisible sur toute photo), photo chargée en priorité, hauteur adaptée au mobile.
- Nouveaux codes courts : `[briise_fil_ariane]`, `[briise_zone]`, `[briise_contact_rapide]`.
- Images de remplacement neutres et légères (SVG), à remplacer par les photos du client.
- Vérifié dans l'éditeur de WordPress 7.1 : 368 blocs, aucun bloc invalide. Lighthouse sur la page des 26 sections : accessibilité, bonnes pratiques et SEO à 100, performance à 93.

## 0.3.0

Phase 3a : les ambiances.

- Cinq nouvelles ambiances dans Styles : Lumière, Atelier, Cabinet, Comptoir, et « Charte du client » à remplir avec la charte graphique d'un client. Galet reste l'ambiance par défaut.
- Toutes vérifiées en contraste AA (vérifiées automatiquement à chaque envoi sur GitHub) ; polices hébergées dans le thème, sous licence libre OFL.
- Noms de couleurs génériques, communs à toutes les ambiances (`fond`, `texte`, `accent`, `sombre`…) à la place des noms propres à Galet (`lin`, `nuit`, `ocre`…). Changement incompatible avec un contenu qui utiliserait les anciens noms : aucun site client n'existe encore.
- Polices nommées `titres` et `texte` au lieu de `bricolage` et `figtree`.
- Arrondis et formes décoratives réglés par ambiance (anguleux pour Atelier, arches pour Lumière, rondeurs pour Comptoir).
- Couleurs du code CSS reliées à la palette : rien n'est plus codé en dur.
- Avertissement sur le tableau de bord si une couleur modifiée rend un texte illisible.
- Fond sombre distinct du texte, pour le pied de page et le bandeau.

## 0.2.1

- Correctif : la page de politique de confidentialité créée par WordPress (`privacy-policy`) n'était pas exclue de Google. Le thème reconnaît désormais la page déclarée dans Réglages > Confidentialité, ainsi que les adresses anglaises et les CGV.
- Testé sur WordPress 7.1.4 : l'encadré « Référencement (Google) » enregistre bien titre, description et exclusion.

## 0.2.0

Phase 2 : tout se règle depuis l'administration, sans toucher au code.

- Page « Mon entreprise » en quatre onglets. L'éditeur ne voit que « Horaires et annonces » ; le reste est réservé aux administrateurs.
- Horaires par jour (deux plages), précision libre et jusqu'à six fermetures exceptionnelles, qui disparaissent d'elles-mêmes une fois passées.
- Bandeau d'information avec date de fin, refermable par le visiteur ; annonce automatique des fermetures 7 jours avant.
- Pied de page : colonne Horaires avec le jour en cours mis en avant, liens vers les réseaux, liens légaux affichés seulement si la page existe.
- Mentions légales générées par le code court `[briise_mentions_legales]`.
- Neuf fonctions activables ; une fonction désactivée ne charge rien.
- Référencement : encadré « Référencement (Google) » dans l'éditeur de page avec compteur et aperçu du résultat Google ; pages légales automatiquement hors de Google et du plan du site ; plan du site sans pages auteurs ; horaires, fermetures, carte et raison sociale dans les données structurées.
- Image de partage : logo ou icône du site au lieu de la capture du thème.
- Search Console (balise) et Matomo sans cookie, sans extension.
- Correctif : le bouton de l'en-tête restait visible sur mobile.
- Le fichier `inc/entreprise.php` ne contient plus de réglages à modifier : le filtre `briise_entreprise` reste disponible.

## 0.1.0

Première version de la base, issue de Galet Yoga 1.1.0.

- Renommage complet en Briise (fonctions, classes CSS, scripts, catégories).
- Retrait de tout le contenu propre à Galet Yoga : pages, articles, visuels, création automatique de contenu.
- En-tête générique : titre du site et menu WordPress.
- Pied de page générique, alimenté par les informations de l'entreprise.
- Données structurées génériques : type d'activité, personne et page FAQ configurables.
- Bouton fixe mobile et appel principal configurables (libellé et page).
