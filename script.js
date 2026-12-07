/* ==========================================================
   1. VOS RÉGLAGES : c'est la seule zone à modifier
   ========================================================== */

// Numéro WhatsApp (indicatif pays inclus, sans + ni espaces)
const WHATSAPP = "237654173511";

// Grande photo de la bannière d'accueil
const HERO_IMAGE = "image/hero 237.jpg";

// Vos catégories : l'ordre ici = l'ordre des onglets et des tuiles.
// "nom" doit être identique à "categorie" dans la liste des produits.
 const CATEGORIES = [
  { nom: "Chaussures", titre: "Chaussures de luxe", image: "image/Head chaussure.jpg" },
  {
    nom: "Montres", titre: "Montres de prestige", image: "image/Ensemble de montre.jpg",
    marques: [
      { nom: "Montre Royal Gold", prix: 85000, categorie: "Montres", image: "image/pathek phylip.jpg" },
      { nom: "Montre Chrono Acier", prix: 70000, categorie: "Montres", image: "image/PP2.jpg" },
      { nom: "Marque 1", image: "images/montres-marque1.jpg" },
      { nom: "Marque 2", image: "images/montres-marque2.jpg" }
    ]
  },
  { nom: "Sac a main", titre: "Sac premium", image: "image/sac a main 3.jpg" },
  { nom: "Vêtements", titre: "Vêtements haut de gamme", image: "image/télécharger (4).jpg" },
  { nom: "Ceintures", titre: "Ceintures de marque", image: "image/Prada ceinture.jpeg" }
];

// Vos produits (noms et prix donnés en exemple : à remplacer par les vrais).
// Pour en ajouter un : copiez une ligne, changez les valeurs.
const PRODUITS = [
  { nom: "BERLUTI",   prix: 45000, categorie: "Chaussures", marque : "Berluti", image: "image/belurti tenis 3a.jpg" 
    , photos: ["image/Berluti tenis 1a.jpg", "image/beluti 2a.jpg", "image/belurti tenis 3a.jpg"]
   },
  { nom: "WESTON — UNE COLLECTION, PLUSIEURS STYLES",    prix: 52000, categorie: "Chaussures" ,marque : "Weston",  image: "image/j weston din 1.jpg" },
  { nom: "PATEK PHILIPPE GENEVE – Modèles Tourbillon Chronographe",  prix: 85000, categorie: "Montres",marque : "PatekPhylippe" ,  image: "image/pathek phylip.jpg" },
  { nom: "PATEK PHILIPPE GENEVE – Modèles Tourbillon Chronographe", prix: 70000, categorie: "Montres" ,marque : "PatekPhylippe",  image: "image/RichardMille.jpg" },
  { nom: "BERLUTI PARIS – Serviette Cuir Patiné Calligraphié", prix: 25000, categorie: "Sac a main",marque : "Berlurti", image: "image/sac a main 3.jpg" },
];

/* ==========================================================
   2. LE MOTEUR DU SITE : pas besoin d'y toucher
   ========================================================== */

const $ = id => document.getElementById(id);
const fmt = n => n.toLocaleString("fr-FR") + " FCFA";
const wa = msg => "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);

// Apparition douce au défilement
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
const surveiller = els => els.forEach(el => io.observe(el));

// Liens WhatsApp généraux et photo de bannière
const msgGeneral = "Bonjour KTI Prestige, je souhaite avoir des informations.";
["waTop", "waHero", "waCta"].forEach(id => { $(id).href = wa(msgGeneral); });
$("heroBg").style.backgroundImage =
  "linear-gradient(rgba(27,8,48,0.55), rgba(27,8,48,0.9)), url('" + HERO_IMAGE + "')";

// Bandeau défilant
const mots = CATEGORIES.map(c => c.titre).concat(["Livraison à travers l’Afrique", ]);
const bloc = mots.map(m => "<span>" + m + "</span>").join("");
$("marquee").innerHTML = bloc.repeat(4);

// Tuiles de catégories
$("cats").innerHTML = CATEGORIES.map((c, i) =>
  '<a class="cat reveal" href="#collection" data-cat="' + c.nom + '" style="--d:' + (i * 120) + 'ms">' +
    '<div class="cat-img" style="background-image:url(\'' + c.image + '\')"></div>' +
    '<div class="cat-label"><h3>' + c.titre + '</h3><span>Voir les articles</span></div>' +
  '</a>'
).join("");
surveiller(document.querySelectorAll(".cat"));

// Onglets de filtre
const onglets = ["Tous"].concat(CATEGORIES.map(c => c.nom));
$("filters").innerHTML = onglets.map((nom, i) =>
  '<button class="filter' + (i === 0 ? " active" : "") + '" data-cat="' + nom + '">' + nom + "</button>"
).join("");

// Affichage des produits
function afficher(categorie) {
  const liste = categorie === "Tous" ? PRODUITS : PRODUITS.filter(p => p.categorie === categorie);
  $("grid").innerHTML = liste.map((p, i) => {
    const msg = "Bonjour KTI Prestige, je souhaite commander : " + p.nom + " (" + fmt(p.prix) + ")";
    return '<article class="card reveal" style="--d:' + (i * 90) + 'ms">' +
      '<div class="card-img"><img src="' + p.image + '" alt="' + p.nom + '" loading="lazy" onerror="this.remove()"></div>' +
      '<div class="card-body">' +
        '<span class="tag">' + p.categorie + "</span>" +
        "<h3>" + p.nom + "</h3>" +
        '<p class="price">' + fmt(p.prix) + "</p>" +
        '<a class="btn btn-violet" href="' + wa(msg) + '" target="_blank" rel="noopener">Commander sur WhatsApp</a>' +
      "</div></article>";
  }).join("");
  surveiller(document.querySelectorAll(".card"));
}

function choisir(categorie) {
  document.querySelectorAll(".filter").forEach(b =>
    b.classList.toggle("active", b.dataset.cat === categorie)
  );
  afficher(categorie);
}

$("filters").addEventListener("click", e => {
  if (e.target.matches(".filter")) choisir(e.target.dataset.cat);
});
document.querySelectorAll(".cat").forEach(c =>
  c.addEventListener("click", () => choisir(c.dataset.cat))
);

// En-tête qui devient plein au défilement
const header = $("header");
const surDefilement = () => header.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", surDefilement, { passive: true });
surDefilement();

// Menu téléphone
$("burger").addEventListener("click", () => $("nav").classList.toggle("open"));
document.querySelectorAll(".nav a").forEach(a =>
  a.addEventListener("click", () => $("nav").classList.remove("open"))
);
// ===== MARQUES PAR CATÉGORIE (ajouté) =====
const MARQUES = {
  "Chaussures": [
      { nom: "Berluti", image: "image/Berluti vert.jpeg" },
    { nom: "Weston", image: "image/JM Weston tennis.jpg" },
        { nom: "Santoni", image: "image/Santoni.jpeg" },
    { nom: "Loro Piana", image: "image/loro piana.jpeg" },
    { nom: "Zegna", image: "Zegna c2.jpeg" },
    { nom: "Louis Vuitton", image: "image/Louis vuitton.jpeg" },
    { nom: "Brunello Cucinelli", image: "image/Brunello cucineli.jpeg" },
    { nom: "Dior", image: "image/chaussures-dior.jpg" },
    { nom: "Boss", image: "image/hugo boss.jpeg" },
    { nom: "Stefano Ricci", image: "image/chaussures-stefanoricci.jpg" },
    { nom: "Brioni", image: "image/Brioni.jpeg" },
    { nom: "Dolce & Gabbana", image: "image/chaussures-dolcegabbana.jpg" },
    { nom: "Giorgio Armani", image: "image/chaussures-armani.jpg" },
    { nom: "Kiton", image: "image/chaussures-kiton.jpg" },
    { nom: "Versace", image: "image/chaussures-versace.jpg" },
    { nom: "John Lobb", image: "image/chaussures-johnlobb.jpg" },
    { nom: "Burberry", image: "image/chaussures-burberry.jpg" },
    { nom: "Ferragamo", image: "image/ferragamo.jpeg" },
    { nom: "Givenchy", image: "image/chaussures-givenchy.jpg" },
    { nom: "Moncler", image: "image/chaussures-moncler.jpg" },
    { nom: "Valentino", image: "image/chaussures-valentino.jpg" },
    { nom: "Prada", image: "image/Prada.jpeg" },
    { nom: "Gucci", image: "image/chaussures-gucci.jpg" },
    { nom: "Balenciaga", image: "image/chaussures-balenciaga.jpg" },
    { nom: "Loewe", image: "image/chaussures-loewe.jpg" },
    { nom: "Saint Laurent", image: "image/chaussures-saintlaurent.jpg" },
{ nom: "Chanel", image: "image/chaussures-chanel.jpg" },
{ nom: "Christian Louboutin", image: "image/louboutin.jpeg" },
{ nom: "Amiri", image: "image/chaussures-amiri.jpg" },
{ nom: "Jimmy Choo", image: "image/chaussures-jimmychoo.jpg" },
{ nom: "On", image: "image/chaussures-on.jpg" },
{ nom: "Zilli", image: "image/chaussures-zilli.jpg" },
{ nom: "Kenzo", image: "image/chaussures-kenzo.jpg" },
{ nom: "Henderson Baracco", image: "image/chaussures-henderson.jpg" },
{ nom: "Dunhill", image: "image/chaussures-dunhill.jpg" },
{ nom: "Vans", image: "image/chaussures-vans.jpg" },
{ nom: "Timberland", image: "image/chaussures-timberland.jpg" },
{ nom: "New Balance", image: "image/chaussures-newbalance.jpg" },
{ nom: "Diesel", image: "image/chaussures-diesel.jpg" },
{ nom: "Birkenstock", image: "image/chaussures-birkenstock.jpg" },
{ nom: "Descente", image: "image/chaussures-descente.jpg" },
{ nom: "The North Face", image: "image/chaussures-northface.jpg" },
{ nom: "Off-White", image: "image/chaussures-offwhite.jpg" },
{ nom: "Alexander McQueen", image: "image/chaussures-mcqueen.jpg" },
{ nom: "Adidas", image: "image/chaussures-adidas.jpg" },
{ nom: "Hermès", image: "image/Hermes.jpeg" },
{ nom: "MM6", image: "image/chaussures-mm6.jpg" }
  ],
  "Montres": [
    { nom: "Patek Philippe", image: "image/PP2.jpg" },
    { nom: "Richard Mile", image: "image/RichardMille.jpg" },
        { nom: "Audemars Piguet", image: "image/AP.jpeg" },
    { nom: "Richard Mille", image: "image/RichardMille.jpg" },
    { nom: "Rolex", image: "image/montres-rolex.jpg" },
    { nom: "Hublot", image: "image/Hublot.jpeg" },
    { nom: "Versace", image: "image/montres-versace.jpg" },
    { nom: "GC Guess Collection", image: "image/montres-gc.jpg" },
    { nom: "Cartier", image: "image/Cartier.jpeg" },
    { nom: "Corum", image: "image/montres-corum.jpg" },
    { nom: "Tissot", image: "image/montres-tissot.jpg" },
    { nom: "Hugo Boss", image: "image/montres-hugoboss.jpg" },
    { nom: "Maserati", image: "image/montres-maserati.jpg" },
    { nom: "IWC", image: "image/IWC.jpeg" },
    { nom: "Swatch", image: "image/montres-swatch.jpg" },
    { nom: "Festina", image: "image/montres-festina.jpg" },
    { nom: "Seiko", image: "image/montres-seiko.jpg" },
    { nom: "Tag Heuer", image: "image/montres-tagheuer.jpg" },
    { nom: "Gucci", image: "image/montres-gucci.jpg" },
    { nom: "Bovet", image: "image/montres-bovet.jpg" },
    { nom: "Jacob & Co", image: "image/montres-jacobco.jpg" },
    { nom: "Tudor", image: "image/montres-tudor.jpg" },
    { nom: "U-Boat", image: "image/montres-uboat.jpg" },
    { nom: "Franck Muller", image: "image/montres-franckmuller.jpg" },
    { nom: "Roger Dubuis", image: "image/montres-rogerdubuis.jpg" },
    { nom: "Vacheron Constantin", image: "VC.jpeg" },
    { nom: "Jaeger-LeCoultre", image: "image/montres-jaeger.jpg" },
    { nom: "Chopard", image: "image/montres-chopard.jpg" },
    { nom: "Rado", image: "image/montres-rado.jpg" },
    { nom: "Bvlgari", image: "image/montres-bvlgari.jpg" },
    { nom: "Fossil", image: "image/montres-fossil.jpg" },
  ],
   "Vêtements": [
    { nom: "Casquettes", image: "image/vetements-casquettes.jpg" },
    { nom: "Chemises & T-shirts", image: "image/vetements-chemises.jpg" },
    { nom: "Pantalons", image: "image/vetements-pantalons.jpg" },
    { nom: "Polos", image: "image/vetements-polos.jpg" },
  ] ,
  "Ceintures": [
    { nom: "Hermès", image: "image/ceintures-hermes.jpg" },
    { nom: "Louis Vuitton", image: "image/ceintures-louisvuitton.jpg" },
    { nom: "Gucci", image: "image/ceintures-gucci.jpg" },
    { nom: "Dior", image: "image/ceintures-dior.jpg" },
    { nom: "Ferragamo", image: "image/ceintures-ferragamo.jpg" },
    { nom: "Fendi", image: "image/ceintures-fendi.jpg" },
    { nom: "Burberry", image: "image/ceintures-burberry.jpg" },
    { nom: "Prada", image: "image/Prada ceinture.jpeg" },
    { nom: "Versace", image: "image/ceintures-versace.jpg" },
    { nom: "Saint Laurent", image: "image/ceintures-saintlaurent.jpg" },
    { nom: "Balenciaga", image: "image/ceintures-balenciaga.jpg" },
    { nom: "Dolce & Gabbana", image: "image/ceintures-dolcegabbana.jpg" },
  ]
};
let marqueChoisie = null;
let dernierCat = "Tous";
// ===== CARTES DE MARQUES (ajouté) =====
const ancienAfficher = afficher;
afficher = function (categorie) {
  if (categorie !== dernierCat) { marqueChoisie = null; dernierCat = categorie; }
  const marques = MARQUES[categorie];
  if (marques && marqueChoisie === null) {
    $("grid").innerHTML = marques.map((m, i) =>
      '<article class="card reveal" style="--d:' + (i * 100) + 'ms">' +
        '<div class="card-img"><img src="' + m.image + '" alt="' + m.nom + '" onerror="this.remove()"></div>' +
        '<div class="card-body">' +
          '<span class="tag">' + categorie + '</span>' +
          '<h3>' + m.nom + '</h3>' +
         '<button class="btn btn-violet voir" data-marque="' + m.nom + '">' + (categorie === "Vêtements" ? "Voir " + m.nom : "Voir les " + categorie.toLowerCase() + " " + m.nom) + '</button>' +
        '</div></article>'
    ).join("");
    surveiller(document.querySelectorAll(".card"));
    return;
  }
  ancienAfficher(categorie);
};
// ===== CLIC SUR "VOIR LES ..." (ajouté) =====
$("grid").addEventListener("click", e => {
  const b = e.target.closest(".voir");
  if (b) { marqueChoisie = b.dataset.marque; afficher(dernierCat); }
});
// ===== CARTE D'UN MODÈLE (ajouté) =====
function carteModele(p, i) {
  const msg = "Bonjour KTI Prestige, je souhaite commander : " + p.nom + " (" + fmt(p.prix) + ")";
  const photos = (p.photos && p.photos.length)
    ? p.photos
    : (p.image ? [p.image] : []);

  const parties = (p.nom || "").split(/\s+[–—-]\s+/);
  const titrePrincipal = parties[0] || p.nom;
  const sousTitre = p.sousTitre || (parties.length > 1 ? parties.slice(1).join(" - ") : "Collection KTI Prestige");

  const minis = photos.length
    ? '<div class="miniatures miniatures-cachees">' + photos.map((src, k) =>
        '<img class="mini' + (k === 0 ? ' actif' : '') + '" src="' + src + '" alt="" onerror="this.remove()">'
      ).join("") + '</div>'
    : "";

  const imgPrincipale = photos[0] || p.image || "";

  return '<article class="card reveal" style="--d:' + (i * 90) + 'ms">' +
    '<div class="card-img">' +
      (imgPrincipale ? '<img class="principale" src="' + imgPrincipale + '" alt="' + p.nom + '" loading="lazy" onerror="this.remove()">' : '') +
    '</div>' +
    minis +
    '<div class="card-body">' +
      '<span class="tag">' + p.marque + '</span>' +
      '<h3>' + titrePrincipal + '</h3>' +
      '<p class="subtitle">' + sousTitre + '</p>' +
      '<p class="price">' + fmt(p.prix) + '</p>' +
      '<a class="btn btn-violet" href="' + wa(msg) + '" target="_blank" rel="noopener">Commander sur WhatsApp</a>' +
    '</div></article>';
}

// ===== MODÈLES DE LA MARQUE CHOISIE (ajouté) =====
const afficherMarques = afficher;
afficher = function (categorie) {
  if (marqueChoisie !== null && categorie === dernierCat && MARQUES[categorie]) {
       const nettoyer = t => (t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
    const liste = PRODUITS.filter(p => p.categorie === categorie &&
      (nettoyer(p.marque) === nettoyer(marqueChoisie) || nettoyer(p.nom).includes(nettoyer(marqueChoisie))));
    $("grid").innerHTML =
      '<div style="grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px">' +
        '<h3 style="font-size:2rem;color:var(--violet)">' + marqueChoisie + '</h3>' +
        '<button class="filter retour">Retour aux marques</button>' +
      '</div>' +
      (liste.length ? liste.map(carteModele).join("")
        : '<p style="grid-column:1/-1;text-align:center;padding:40px 0">Les modèles de cette marque arrivent bientôt.</p>');
    surveiller(document.querySelectorAll(".card"));
    return;
  }
  afficherMarques(categorie);
};
// ===== BOUTON RETOUR AUX MARQUES (ajouté) =====
$("grid").addEventListener("click", e => {
  if (e.target.closest(".retour")) { marqueChoisie = null; afficher(dernierCat); }
});
// ===== MENU DÉROULANT DES UNIVERS (ajouté) =====
const menuUnivers = $("menuUnivers");
CATEGORIES.forEach(c => menuUnivers.add(new Option(c.titre, c.nom)));
menuUnivers.addEventListener("change", () => {
  if (!menuUnivers.value) return;
  choisir(menuUnivers.value);
  $("collection").scrollIntoView({ behavior: "smooth" });
  menuUnivers.selectedIndex = 0;
});
// ===== "TOUS" AFFICHE LES MARQUES (ajouté) =====
const afficherSansTous = afficher;
afficher = function (categorie) {
  if (categorie !== dernierCat) { marqueChoisie = null; dernierCat = categorie; }
  if (categorie === "Tous") {
    let cartes = "", n = 0;
    Object.keys(MARQUES).forEach(cat => {
      MARQUES[cat].forEach(m => {
        cartes += '<article class="card reveal" style="--d:' + (n++ * 80) + 'ms">' +
          '<div class="card-img"><img src="' + m.image + '" alt="' + m.nom + '" onerror="this.remove()"></div>' +
          '<div class="card-body">' +
            '<span class="tag">' + cat + '</span>' +
            '<h3>' + m.nom + '</h3>' +
            '<button class="btn btn-violet voir" data-cat="' + cat + '" data-marque="' + m.nom + '">' + (cat === "Vêtements" ? "Voir " + m.nom : "Voir les " + cat.toLowerCase() + " " + m.nom) + '</button>' +
          '</div></article>';
      });
    });
    $("grid").innerHTML = cartes;
    surveiller(document.querySelectorAll(".card"));
    return;
  }
  afficherSansTous(categorie);
};
// ===== CLIC SUR UNE MARQUE DEPUIS "TOUS" (ajouté) =====
$("grid").addEventListener("click", e => {
  const b = e.target.closest(".voir");
  if (b && b.dataset.cat) {
    marqueChoisie = b.dataset.marque;
    dernierCat = b.dataset.cat;
    document.querySelectorAll(".filter").forEach(f => f.classList.toggle("active", f.dataset.cat === dernierCat));
    afficher(dernierCat);
  }
});
// ===== CARTE AVEC PLUSIEURS PHOTOS (ajouté) =====

// ===== CARTE AVEC MINIATURES AU CLIC (ajouté) =====
function carteModele(p, i) {
  const msg = "Bonjour KTI Prestige, je souhaite commander : " + p.nom + " (" + fmt(p.prix) + ")";
  const photos = (p.photos && p.photos.length)
    ? p.photos
    : (p.image ? [p.image] : []);

  const minis = photos.length
    ? '<div class="miniatures miniatures-cachees">' + photos.map((src, k) =>
        '<img class="mini' + (k === 0 ? ' actif' : '') + '" src="' + src + '" alt="" onerror="this.remove()">'
      ).join("") + '</div>'
    : "";

  const imgPrincipale = photos[0] || p.image || "";

  return '<article class="card reveal" style="--d:' + (i * 90) + 'ms">' +
    '<div class="card-img">' +
      (imgPrincipale ? '<img class="principale" src="' + imgPrincipale + '" alt="' + p.nom + '" loading="lazy" onerror="this.remove()">' : '') +
    '</div>' +
    minis +
    '<div class="card-body">' +
      '<span class="tag">' + p.marque + '</span>' +
      '<h3>' + p.nom + '</h3>' +
      '<p class="price">' + fmt(p.prix) + '</p>' +
      '<a class="btn btn-violet" href="' + wa(msg) + '" target="_blank" rel="noopener">Commander sur WhatsApp</a>' +
    '</div></article>';
}
// ===== CLIC SUR UNE MINIATURE (ajouté) =====
$("grid").addEventListener("click", e => {
  const m = e.target.closest(".mini");
  if (!m) return;
  const carte = m.closest(".card");
  const grande = carte.querySelector(".principale");
  if (grande) grande.src = m.src;
  carte.querySelectorAll(".mini").forEach(x => x.classList.toggle("actif", x === m));
});
// ===== FAIRE SORTIR LES MINIATURES AU CLIC SUR L'ARTICLE (ajouté) =====
$("grid").addEventListener("click", e => {
  if (e.target.closest("a, button, .mini")) return;
  const carte = e.target.closest(".card");
  if (!carte) return;
  const zoneMinis = carte.querySelector(".miniatures");
  if (zoneMinis) {
    zoneMinis.classList.toggle("miniatures-cachees");
  }
});
// ===== RECHERCHE DE MARQUE DANS "CHOISISSEZ VOTRE UNIVERS" (ajouté) =====
const rechercheMarque = $("rechercheMarque");
const listeMarques = $("listeMarques");

Object.keys(MARQUES).forEach(cat => {
  MARQUES[cat].forEach(m => {
    const opt = document.createElement("option");
    opt.value = m.nom + " (" + cat + ")";
    listeMarques.appendChild(opt);
  });
});

rechercheMarque.addEventListener("change", () => {
  const valeur = rechercheMarque.value.trim();
  if (!valeur) return;
  const match = valeur.match(/^(.+?)\s*\((.+?)\)$/);
  if (match) {
    const nomMarque = match[1];
    const cat = match[2];
    marqueChoisie = nomMarque;
    dernierCat = cat;
    document.querySelectorAll(".filter").forEach(f =>
      f.classList.toggle("active", f.dataset.cat === cat)
    );
    afficher(cat);
    $("collection").scrollIntoView({ behavior: "smooth" });
    rechercheMarque.value = "";
  }
});

// ===== LECTURE AUTOMATIQUE DU GOOGLE SHEET (ILLIMITÉ EN PHOTOS) =====
const LIEN_TABLEAU = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQqmXit1RzLjSI_0m7IhSsIWsi9l0TfnN5haPFFSlBPGd_S-1J9mHnd3kzP1Jq0ZKL4si2v1O8OOWEg/pub?gid=0&single=true&output=csv";

function lireCSV(texte) {
  const lignes = [];
  let ligne = [], champ = "", entre = false;
  for (let i = 0; i < texte.length; i++) {
    const c = texte[i];
    if (entre) {
      if (c === '"' && texte[i + 1] === '"') { champ += '"'; i++; }
      else if (c === '"') entre = false;
      else champ += c;
    } else if (c === '"') entre = true;
    else if (c === ",") { ligne.push(champ); champ = ""; }
    else if (c === "\n") { ligne.push(champ); lignes.push(ligne); ligne = []; champ = ""; }
    else if (c !== "\r") champ += c;
  }
  ligne.push(champ);
  lignes.push(ligne);
  return lignes;
}

function vraieCategorie(t) {
  const x = (t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (x.startsWith("chauss")) return "Chaussures";
  if (x.startsWith("montr")) return "Montres";
  if (x.startsWith("sac")) return "Sac a main";
  if (x.startsWith("vet")) return "Vêtements";
   if (x.startsWith("ceint")) return "Ceintures";
  return "";
}

function devinerMarqueOuSousCat(nom, cat) {
  const n = (nom || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (cat === "Vêtements") {
    if (n.includes("casquette")) return "Casquettes";
    if (n.includes("chemise") || n.includes("t-shirt") || n.includes("tshirt") || n.includes("tee-shirt")) return "Chemises & T-shirts";
    if (n.includes("pantalon") || n.includes("jean")) return "Pantalons";
    if (n.includes("polo")) return "Polos";
  }
  return nom;
}

fetch(LIEN_TABLEAU + (LIEN_TABLEAU.includes("?") ? "&" : "?") + "t=" + Date.now())
  .then(r => {
    if (!r.ok) throw new Error("Erreur HTTP " + r.status);
    return r.text();
  })
  .then(texte => {
    lireCSV(texte).slice(1).forEach(l => {
      const decalage = /^\d{1,2}\/\d{1,2}\/\d{4}/.test((l[0] || "").trim()) ? 1 : 0;
      const nom = (l[0 + decalage] || "").trim();
      const prix = parseInt((l[1 + decalage] || "").replace(/\D/g, ""), 10) || 0;
      const cat = vraieCategorie(l[2 + decalage]);

      // Lit toutes les colonnes à partir de D (illimité) ET tous les liens séparés par virgule, ; ou |
      const seriePhotos = l.slice(3 + decalage)
        .join(",")
        .split(/[|;,]+/)
        .map(s => s.trim())
        .filter(s => s.startsWith("http") || s.startsWith("image/"));

      if (!nom || !cat) return;

      const indexExistant = PRODUITS.findIndex(p => p.nom === nom && p.categorie === cat);
      const article = {
        nom: nom,
        prix: prix,
        categorie: cat,
        marque: devinerMarqueOuSousCat(nom, cat),
        image: seriePhotos[0] || "",
        photos: seriePhotos.length > 1 ? seriePhotos : undefined
      };

      if (indexExistant !== -1) {
        PRODUITS[indexExistant] = article;
      } else {
        PRODUITS.push(article);
      }
    });

    afficher(dernierCat || "Tous");
  })
  .catch(err => console.error("Erreur lecture Google Sheets :", err));


afficher("Tous");



