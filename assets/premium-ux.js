/* LDR.world — mise en page premium. Aucun changement de données ou de route. */
(()=>{
"use strict";
const A="/assets/notion/", I="/images/";
const create=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n};
function photo(src,alt){const im=create("img");im.src=src;im.alt=alt;im.loading="lazy";im.decoding="async";return im}
function link(label,href,secondary=false){const a=create("a","premium-btn"+(secondary?" secondary":""),label);a.href=href;return a}
function title(intro,config){intro.classList.add("premium-intro");const kicker=create("div","premium-kicker",config.kicker);const h=create("h1");h.setAttribute("aria-label",config.kicker+" — "+config.first+" "+config.second);h.append(document.createTextNode(config.first),create("span","",config.second));intro.replaceChildren(kicker,h,create("p","",config.description));if(config.links?.length){const actions=create("div","premium-actions");for(const [label,href,secondary]of config.links)actions.appendChild(link(label,href,secondary));intro.appendChild(actions)}}
function panorama(src,alt,kicker,heading,desc){const box=create("div","premium-panorama");const im=photo(src,alt);const copy=create("div","premium-panorama-copy");copy.append(create("span","premium-caption",kicker),create("h2","",heading),create("p","",desc));box.append(im,copy);return box}
function stats(values){const grid=create("div","premium-stats");for(const [num,label]of values){const cell=create("div");cell.append(create("strong","",num),create("span","",label));grid.appendChild(cell)}return grid}
function story(){const s=create("section","premium-story");const copy=create("div","premium-story-copy");copy.append(create("span","premium-caption","Le récit à la une · 1232"),create("h2","","Le Mont Lucullus."),create("p","","Un affrontement décisif, une capitale unifiée. Plonge dans l’un des chapitres fondateurs des Deux Rives."),link("Découvrir le récit","#fiche/4249b1f3b04a809c9704c3657bd22d04"));const fig=create("figure","premium-story-art");fig.append(photo(A+"6188db93d0c64892e5ee.png","Illustration de la bataille du Mont Lucullus"),create("figcaption","","Septembre 1232 · Les archives de LDR"));s.append(copy,fig);return s}
function epochs(){
 const section=create("section","premium-epochs");const head=create("div","premium-epochs-head");const text=create("div");text.append(create("span","premium-caption","Les grandes dates"),create("h2","","Le temps, en un regard."));head.append(text,link("Chronologie complète","#histoire-chronologie",true));
 const cards=create("div","premium-epochs-grid");const records=[
 ["1098","La naissance du royaume","Baboush Ier rassemble les premières cités.",A+"c3addc52372956855e1a.png","#histoire-chronologie"],
 ["1232","La bataille du Mont Lucullus","Les chroniques de l’unification de la capitale.",A+"6188db93d0c64892e5ee.png","#fiche/4249b1f3b04a809c9704c3657bd22d04"],
 ["1871","La Révolution du 17 juillet","La naissance de la Principauté populaire.",A+"19f77b12cdec0af002c7.png","#histoire-chronologie"],
 ["2025","Le retour à la mairie","La résistance et le retour de Klems Bougnat.",I+"coup/04-retour-mairie.webp","#fiche/coup-etat-enfants-chauves"]];
 for(const [date,name,desc,src,href]of records){const a=create("a","premium-epoch-card");a.href=href;const copy=create("div");copy.append(create("strong","",date),create("h3","",name),create("p","",desc));a.append(photo(src,name),copy);cards.appendChild(a)}
 section.append(head,cards);return section
}
function portraits(){const s=create("section","premium-people");s.setAttribute("aria-label","Personnages à découvrir");const records=[
["Balthazar Mezziotti","Voyageur · Libraire","Voyageur et libraire à Bella Riva.",I+"personnages/balthazar/portrait-individuel.webp","#fiche/personnage-balthazar-mezziotti"],
["Klems Bougnat","Vie publique","Maire de Lucullus et figure de la résistance.",A+"e199167578cf0ef02426.png","#fiche/4229b1f3b04a80f38d53f3540093334b"],
["Patéo Miette","Les Bas-Faubourgs","Ancien organisateur des Croapoteurs, candidat des Bas-Faubourgs.",I+"personnages/pateo/03-les-bas-faubourgs.webp","#fiche/personnage-pateo-miette"]];
for(const [name,kicker,desc,src,href]of records){const a=create("a");a.href=href;const copy=create("div","premium-portrait-text");copy.append(create("span","premium-caption",kicker),create("h2","",name),create("p","",desc));a.append(photo(src,name),copy);s.appendChild(a)}return s}
const CONFIG={
 geographie:{kicker:"Atlas de la Principauté",first:"L’atlas des",second:"Deux Rives.",description:"Une carte, un repère, une nouvelle découverte. Choisis l’échelle qui t’intéresse et explore chaque territoire.",links:[]},
 histoire:{kicker:"Histoire et culture",first:"Des siècles.",second:"Des destins.",description:"Remonte le temps, des premières cités des Deux Rives à la Principauté contemporaine.",links:[["Explorer la chronologie","#histoire-chronologie"],["Rencontrer les personnages","#personnages",true]]},
 personnages:{kicker:"Glossaire · personnages",first:"Des vies.",second:"Une Principauté.",description:"Explorateurs, souverains, inventeurs, habitants… Chaque visage raconte une autre facette de Lucullus.",links:[["Rechercher un personnage","#ldr-character-search"]]},
 agenda:{kicker:"Agenda de la Principauté",first:"Les Deux Rives.",second:"Au fil des jours.",description:"Fêtes, traditions locales, grands événements et commémorations : retrouve les moments qui rassemblent les Lucellois.",links:[["Découvrir les rendez-vous","#agenda-a-venir"],["Ouvrir le calendrier","#agenda-calendrier",true]]},
 societe:{kicker:"La Principauté aujourd’hui",first:"Une ville.",second:"Une vie collective.",description:"Institutions, économie, vie quotidienne et projets : découvre comment Lucullus se construit chaque jour.",links:[["Institutions","#societe-institutions"],["Projets et urbanisme","#societe-projets",true]]},
 elections:{kicker:"Élections parlementaires 2027",first:"Deux tours.",second:"Une décision.",description:"Premier tour le 7 février, second tour le 14 février 2027. Découvrez les candidatures, les programmes et les affiches. Aucun résultat officiel n’est encore proclamé.",links:[["Candidats et programmes","#elections-programmes"],["Affiches de campagne","#elections-affiches",true]]},
 quiz:{kicker:"LucuQuizz",first:"Connais-tu",second:"les Deux Rives ?",description:"20 questions par partie, pour explorer les personnages, l’histoire et les territoires à ton rythme.",links:[["Jouer à LucuQuizz","#ldr-quiz-frame"],["Découvrir LucuGuessr","#lucuguessr",true]]}
};
function homeEditorialCard(record,cls){const [kicker,heading,description,src,href]=record;const a=create("a","home-editorial-card "+(cls||""));a.href=href;const im=photo(src,"");const copy=create("div","home-editorial-copy");copy.append(create("span","premium-caption",kicker),create("h3","",heading),create("p","",description),create("span","home-editorial-arrow","Découvrir ↗"));a.append(im,copy);return a}
function homeShortcut(icon,heading,description,href){const a=create("a","home-fast-link");a.href=href;const pict=create("span","home-fast-icon",icon);pict.setAttribute("aria-hidden","true");const copy=create("span","home-fast-copy");copy.append(create("strong","",heading),create("small","",description));const arrow=create("span","home-fast-arrow","↗");arrow.setAttribute("aria-hidden","true");a.append(pict,copy,arrow);return a}
function applyHome(){
 const hero=document.getElementById("hero-accueil");if(!hero||hero.dataset.premium)return;hero.dataset.premium="true";hero.classList.add("home-welcome-hero");
 const copy=create("div","home-welcome-copy");const h=create("h1");h.append(document.createTextNode("Bienvenue à"),create("span","","Lucullus."));copy.append(create("span","premium-kicker","Portail officiel · Principauté populaire indépendante"),h,create("p","","Une Principauté à explorer, de la capitale aux villages des Deux Rives. Bienvenue chez nous."));
 const actions=create("div","premium-actions");actions.append(link("Explorer les Deux Rives ↗","#geographie"),link("Découvrir la Principauté ↓","#explorer-ldr",true));copy.append(actions);
 const im=photo(A+"9ca9a0ed1b67358c89e2.jpg","Vue de la mairie et du Château du Lucullus depuis le centre-ville");im.className="home-welcome-photo";im.loading="eager";im.fetchPriority="high";
 hero.replaceChildren(im,copy,create("span","home-welcome-caption","01 · Le Cœur de Lucullus"));
 const quick=hero.parentElement.querySelector(".mobile-quick-nav");if(quick){quick.className="home-fast-nav";quick.replaceChildren(homeShortcut("⌖","Atlas","Explorer les territoires","#geographie"),homeShortcut("↗","En Route !","Préparer ton trajet","#transports-trajets"),homeShortcut("▦","Agenda","Les prochains événements","#agenda-calendrier"),homeShortcut("✦","LucuQuizz","À toi de jouer","#quiz"),homeShortcut("⌖","LucuGuessr","Retrouve le lieu","#lucuguessr"));hero.before(quick)}
 const expedition=document.getElementById("explorer-ldr");if(expedition){
  expedition.querySelector("h2").textContent="Aujourd’hui à LDR.";
  expedition.querySelector(".home-expedition-intro").textContent="Un nouveau lieu, un prochain rendez-vous, une station à découvrir. Reviens chaque jour pour vivre les Deux Rives.";
  const grid=expedition.querySelector(".home-expedition-grid");const side=grid?.querySelector(".home-expedition-side");if(side){grid.append(...side.children);side.remove();}
  const map=expedition.querySelector(".home-feature-map");if(map){const stage=map.querySelector(".home-map-stage"),selection=map.querySelector(".home-place"),area=create("div","home-compact-map");if(stage&&selection){stage.before(area);area.append(stage,selection)}const atlas=map.querySelector('a[href="#geographie-circonscriptions"]');if(atlas)atlas.href="#geographie";}
  const station=expedition.querySelector(".home-feature-station");if(station){const label=station.querySelector('label[for="home-station-select"]'),select=station.querySelector("#home-station-select"),actions=station.querySelector(".home-station-actions");if(actions&&label&&select)actions.before(label,select);}
  const event=expedition.querySelector(".home-feature-event");if(event)event.querySelector("h3").textContent="Prochain rendez-vous";
  const main=create("section","home-featured-actions");const head=create("div","home-section-title");head.append(create("span","premium-kicker","À découvrir et à vivre"),create("h2","","Les rendez-vous de LDR."));main.append(head);
  const items=create("div","home-featured-grid");
  items.append(homeEditorialCard(["FÊTES, TRADITIONS & RENCONTRES","Agenda.","Retrouve les fêtes, événements et dates de la Principauté.",A+"1a184d3c7e1088eafd6c.png","#agenda"],"home-agenda-feature"),homeEditorialCard(["1000 QUESTIONS · 20 PAR MANCHE","LucuQuizz.","À toi de jouer : explore les Deux Rives à travers leurs histoires.",A+"6188db93d0c64892e5ee.png","#quiz"],"home-quiz-feature"),homeEditorialCard(["CAPITALE & TERRITOIRES · DEUX MODES","LucuGuessr.","Retrouve le lieu d’une photo, de la circonscription à la position exacte sur la carte.",I+"carte-circonscriptions-ldr-sans-contours.svg","#lucuguessr"],"home-guessr-feature"));main.append(items);expedition.after(main);
  const escapes=create("section","home-escapes");const eh=create("div","home-section-title");eh.append(create("span","premium-kicker","Nos territoires"),create("h2","","Trois idées d’escapade."),link("Voir les 36 territoires ↗","#geographie-territoires",true));const cards=create("div","home-escapes-grid");for(const record of [
  ["29 · CÔTE DE KERLWENN","Au bord de l’eau.","Kerlwenn · Duché maritime",I+"circonscriptions/29/01-ville-portuaire-de-kerlwenn.webp","#fiche/41b9b1f3b04a8146bc77cc0cca4d4507"],
  ["33 · TRIADE CORSE","Au fil des canaux.","Porto-Boustillano · La Venise du Lucullus",I+"circonscriptions/33/01-porto-boustillano.webp","#fiche/41b9b1f3b04a8156a4e9e10547eda74b"],
  ["14 · LA LINEA","Un autre horizon.","Quatre districts · Un quartier à part",I+"circonscriptions/14/01-la-linea-entre-ses-deux-murs-mer-jaune-dun-cote-le-fut.webp","#fiche/41b9b1f3b04a81458939f74e2370825d"]])cards.append(homeEditorialCard(record,"home-escape-card"));escapes.append(eh,cards);main.after(escapes);
 }
 const elections=hero.parentElement.querySelector("section > .panel:has(#days)");if(elections){elections.classList.add("home-election-panel");const eyebrow=elections.querySelector(".eyebrow"),heading=elections.querySelector("h2"),count=elections.querySelector(".clock"),dates=elections.querySelector(".dates"),button=elections.querySelector("a.button");if(heading&&count&&dates&&button){const c=create("div","home-election-copy");const stats=elections.querySelector(":scope > p");c.append(eyebrow,heading);if(stats)c.append(stats);elections.prepend(c);count.after(button);}}
}
function applyTop(id){const config=CONFIG[id];const container=document.querySelector("#"+id+">.container");if(!container||container.querySelector(":scope > .premium-intro"))return;const old=id==="quiz"?container.querySelector(":scope > .ux-quiz-heading"):container.querySelector(":scope > .editorial-banner");
 if(!old)return;const intro=create("div","premium-intro");title(intro,config);old.before(intro);
 // Les anciennes bannières éditoriales ne portaient que leur titre et une image décorative.
 // Les sections, cartes, fiches, boutons et les ancres de contenu restent en place.
 if(id==="geographie"){intro.classList.add("premium-atlas-intro");intro.append(stats([["36","Territoires"],["24","Capitale"],["12","Métropole"]]));const brief=container.querySelector(":scope > .ldr-reading-brief"),more=container.querySelector("#ux-atlas-panel > details.ux-secondary-guide");if(brief&&more)more.querySelector("summary")?.after(brief);old.remove();}
 else if(id==="histoire")old.replaceWith(story(),epochs());
 else if(id==="personnages")old.replaceWith(portraits());
 else if(id==="societe")old.replaceWith(panorama(I+"banniere-accueil.jpg","La métropole de Lucullus","La Principauté aujourd’hui","Au cœur de la vie lucelloise.","Un territoire vivant, porté par ses institutions, commerces et projets."));
 else if(id==="agenda"||id==="elections"||id==="quiz"){old.remove()}
}
function apply(){applyHome();for(const id of Object.keys(CONFIG))applyTop(id)}
window.applyLDRPremiumLayout=apply;
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",apply,{once:true});else apply();
})();
