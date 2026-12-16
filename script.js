// ==================== BASCULE VGC / BSS ====================
// crée une variable "tousLesGraphiques" qui récupère tous les éléments de classe "graphique"
var tousLesGraphiques = document.querySelectorAll('.graphique');

// pour chaque graphique de la liste, lance une fonction qui reçoit le graphique en cours
tousLesGraphiques.forEach(function(graphique) {
  // crée une variable "image" qui récupère l'image du graphique en cours
  var image = graphique.querySelector('.graphique-image');
  // crée une variable "imageHaut" qui récupère l'image mobile des places 1 à 10
  var imageHaut = graphique.querySelector('.graphique-haut');
  // crée une variable "imageBas" qui récupère l'image mobile des places 11 à 20
  var imageBas = graphique.querySelector('.graphique-bas');
  // crée une variable "bouton" qui récupère le bouton du graphique en cours
  var bouton = graphique.querySelector('.graphique-bouton');

  // écoute s'il y a un clic sur le bouton et lance la fonction
  bouton.addEventListener('click', function() {
    // crée une variable "formatActuel" qui récupère la valeur de "data-format" du graphique
    var formatActuel = graphique.dataset["format"];
    // crée une variable "reglement" qui récupère la valeur de "data-reglement" du graphique
    var reglement = graphique.dataset["reglement"];
    // crée une variable "nouveauFormat" qui est vide pour l'instant
    var nouveauFormat;
    // crée une variable "autreFormat" qui est vide pour l'instant
    var autreFormat;

    // si le format actuel est "vgc"
    if (formatActuel == 'vgc') {
      // "nouveauFormat" devient "bss"
      nouveauFormat = 'bss';
      // "autreFormat" devient "VGC" (c'est le format qu'on pourra afficher au prochain clic)
      autreFormat = 'VGC';
    // sinon (le format actuel est "bss")
    } else {
      // "nouveauFormat" devient "vgc"
      nouveauFormat = 'vgc';
      // "autreFormat" devient "BSS"
      autreFormat = 'BSS';
    }

    // change la valeur de "data-format" du graphique avec le nouveau format
    graphique.dataset["format"] = nouveauFormat;
    // change la source de l'image avec le fichier du dossier "Graphiques" : règlement en majuscules, espace, puis format en majuscules
    image.setAttribute('src', 'assets/Graphiques/' + reglement.toUpperCase() + '%20' + nouveauFormat.toUpperCase() + '.svg');
    // change le texte alternatif de l'image avec le règlement et le nouveau format en majuscules
    image.setAttribute('alt', 'Top des usages, règlement ' + reglement.toUpperCase() + ', format ' + nouveauFormat.toUpperCase());
    // crée une variable "debutSource" avec le début du nom des deux images mobiles
    var debutSource = 'assets/Graphiques/' + reglement.toUpperCase() + '%20' + nouveauFormat.toUpperCase() + '%20';
    // crée une variable "debutTexte" avec le début du texte alternatif des images mobiles
    var debutTexte = 'Top des usages, règlement ' + reglement.toUpperCase() + ', format ' + nouveauFormat.toUpperCase();
    // change la source de l'image du haut
    imageHaut.setAttribute('src', debutSource + '1.svg');
    // change le texte alternatif de l'image du haut
    imageHaut.setAttribute('alt', debutTexte + ', places 1 à 10');
    // change la source de l'image du bas
    imageBas.setAttribute('src', debutSource + '2.svg');
    // change le texte alternatif de l'image du bas
    imageBas.setAttribute('alt', debutTexte + ', places 11 à 20');
    // change le texte du bouton pour annoncer l'autre format
    bouton.innerHTML = 'Afficher le format ' + autreFormat;
  });
});


// ==================== CHOIX D'UN POKÉMON ====================
// crée une variable "toutesLesPastilles" qui récupère toutes les éléments de classe "pastille"
var toutesLesPastilles = document.querySelectorAll('.pastille');
// crée une variable "imageDetail" qui récupère l'image qui a l'id "image-detail"
var imageDetail = document.querySelector('#image-detail');

// pour chaque pastille de la liste, lance une fonction qui reçoit la pastille en cours
toutesLesPastilles.forEach(function(pastille) {
  // écoute s'il y a un clic sur la pastille en cours et lance la fonction
  pastille.addEventListener('click', function() {
    // pour chaque pastille de la liste, lance une fonction qui reçoit l'autre pastille
    toutesLesPastilles.forEach(function(autrePastille) {
      // enlève la classe "active" à l'autre pastille
      autrePastille.classList.remove('active');
    });

    // ajoute la classe "active" à la pastille cliquée
    pastille.classList.add('active');
    // change la source de l'image avec la courbe du pokémon cliqué, dans le dossier "Courbe svg"
    imageDetail.setAttribute('src', 'assets/Courbe%20svg/' + pastille.dataset["courbe"] + '.svg');
    // change le texte alternatif de l'image avec le nom du pokémon cliqué
    imageDetail.setAttribute('alt', 'Usage mensuel de ' + pastille.dataset["nom"] + ' en VGC et BSS (2026)');
  });
});
