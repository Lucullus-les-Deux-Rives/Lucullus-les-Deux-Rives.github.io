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
["Balthazar Mezziotti","Voyageur · Libraire","Voyageur et libraire à Bella Riva.",A+"0fc1e8ca66a089e30e13.png","#fiche/personnage-balthazar-mezziotti"],
["Klems Bougnat","Vie publique","Maire de Lucullus et figure de la résistance.",A+"e199167578cf0ef02426.png","#fiche/4229b1f3b04a80f38d53f3540093334b"],
["Patéo Miette","Les Bas-Faubourgs","Ancien organisateur des Croapoteurs, candidat des Bas-Faubourgs.",I+"personnages/pateo/03-les-bas-faubourgs.webp","#fiche/personnage-pateo-miette"]];
for(const [name,kicker,desc,src,href]of records){const a=create("a");a.href=href;const copy=create("div","premium-portrait-text");copy.append(create("span","premium-caption",kicker),create("h2","",name),create("p","",desc));a.append(photo(src,name),copy);s.appendChild(a)}return s}
const CONFIG={
 geographie:{kicker:"Atlas de la Principauté",first:"36 territoires.",second:"Un seul Lucullus.",description:"Du cœur de la capitale aux villages de la métropole, explore les paysages, les lieux et les histoires qui font les Deux Rives.",links:[["Explorer les territoires","#geographie-territoires"],["Voir la carte","#geographie-circonscriptions",true]]},
 histoire:{kicker:"Histoire et culture",first:"Des siècles.",second:"Des destins.",description:"Remonte le temps, des premières cités des Deux Rives à la Principauté contemporaine.",links:[["Explorer la chronologie","#histoire-chronologie"],["Rencontrer les personnages","#personnages",true]]},
 personnages:{kicker:"Glossaire · personnages",first:"Des vies.",second:"Une Principauté.",description:"Explorateurs, souverains, inventeurs, habitants… Chaque visage raconte une autre facette de Lucullus.",links:[["Rechercher un personnage","#ldr-character-search"]]},
 agenda:{kicker:"Agenda de la Principauté",first:"Les Deux Rives.",second:"Au fil des jours.",description:"Fêtes, traditions locales, grands événements et commémorations : retrouve les moments qui rassemblent les Lucellois.",links:[["Découvrir les rendez-vous","#agenda-a-venir"],["Ouvrir le calendrier","#agenda-calendrier",true]]},
 societe:{kicker:"La Principauté aujourd’hui",first:"Une ville.",second:"Une vie collective.",description:"Institutions, économie, vie quotidienne et projets : découvre comment Lucullus se construit chaque jour.",links:[["Institutions","#societe-institutions"],["Projets et urbanisme","#societe-projets",true]]},
 elections:{kicker:"Élections parlementaires 2027",first:"Deux tours.",second:"Une décision.",description:"Premier tour le 7 février, second tour le 14 février 2027. Découvrez les candidatures, les programmes et les affiches. Aucun résultat officiel n’est encore proclamé.",links:[["Candidats et programmes","#elections-programmes"],["Affiches de campagne","#elections-affiches",true]]},
 quiz:{kicker:"Le Grand Quiz de LDR",first:"Connais-tu",second:"les Deux Rives ?",description:"20 questions par partie, pour explorer les personnages, l’histoire et les territoires à ton rythme.",links:[["Jouer au Grand Quiz","#ldr-quiz-frame"]]}
};
function applyHome(){const hero=document.getElementById("hero-accueil");if(!hero||hero.dataset.premium)return;hero.dataset.premium="true";title(hero,{kicker:"Lucullus-les-Deux-Rives · Principauté populaire indépendante",first:"Une Principauté.",second:"Mille histoires.",description:"Deux rives, une capitale et des territoires à découvrir. Explore les habitants, les institutions et la mémoire de Lucullus.",links:[["Découvrir la Principauté","#explorer-ldr"],["Explorer l’atlas","#geographie",true]]});hero.after(panorama(I+"banniere-accueil.jpg","Panorama de Lucullus-les-Deux-Rives","Bienvenue à Lucullus","Deux rives. Une ville à part.","Une métropole façonnée par des siècles d’histoire et les rêves de ses habitants."));}
function applyTop(id){const config=CONFIG[id];const container=document.querySelector("#"+id+">.container");if(!container||container.querySelector(":scope > .premium-intro"))return;const old=id==="quiz"?container.querySelector(":scope > .ux-quiz-heading"):container.querySelector(":scope > .editorial-banner");
 if(!old)return;const intro=create("div","premium-intro");title(intro,config);old.before(intro);
 // Les anciennes bannières éditoriales ne portaient que leur titre et une image décorative.
 // Les sections, cartes, fiches, boutons et les ancres de contenu restent en place.
 if(id==="geographie"){old.replaceWith(panorama(I+"banniere-accueil.jpg","Panorama de Lucullus-les-Deux-Rives","Capitale de la Principauté","Une ville à part.","Un paysage façonné par des siècles d’histoire et les rêves de ses habitants."),stats([["36","Circonscriptions"],["24","Territoires de la capitale"],["12","Territoires au-delà de la capitale"]]))}
 else if(id==="histoire")old.replaceWith(story(),epochs());
 else if(id==="personnages")old.replaceWith(portraits());
 else if(id==="societe")old.replaceWith(panorama(I+"banniere-accueil.jpg","La métropole de Lucullus","La Principauté aujourd’hui","Au cœur de la vie lucelloise.","Un territoire vivant, porté par ses institutions, commerces et projets."));
 else if(id==="agenda"||id==="elections"||id==="quiz"){old.remove()}
}
function apply(){applyHome();for(const id of Object.keys(CONFIG))applyTop(id)}
window.applyLDRPremiumLayout=apply;
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",apply,{once:true});else apply();
})();
