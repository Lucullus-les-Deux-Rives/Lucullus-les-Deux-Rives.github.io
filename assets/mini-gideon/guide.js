(() => {
"use strict";
if(window.top!==window.self || new URLSearchParams(location.search).has('integre') || document.getElementById('mini-gideon')) return;
const markup="<div class=\"invitation\" id=\"mg-invite\" hidden><button class=\"invite\" id=\"mg-read-invite\">✦ Une rumeur du coin à te raconter…</button><button class=\"quiet\" id=\"mg-dismiss\" aria-label=\"Ignorer l’invitation\">×</button></div>\n<button class=\"launcher\" id=\"mg-launcher\" aria-expanded=\"false\" aria-controls=\"mg-panel\"><img class=\"face\" alt=\"\" src=\"/assets/mini-gideon/portrait.webp\"> <span>Parler à Gidéon</span></button>\n<section class=\"panel\" id=\"mg-panel\" aria-labelledby=\"mg-panel-title\" hidden>\n<header class=\"ph\"><img class=\"face\" alt=\"\" src=\"/assets/mini-gideon/portrait.webp\"><div><h2 id=\"mg-panel-title\">Mini Gidéon</h2><div class=\"sub\">Explorateur verdelin · Guide de LDR.world</div></div><button class=\"quiet\" id=\"mg-close\" aria-label=\"Fermer Mini Gidéon\">×</button></header>\n<div class=\"tabs\" aria-label=\"Mode de Gidéon\"><button id=\"mg-guide-tab\" aria-controls=\"mg-guide\" aria-pressed=\"true\">Trouver une fiche</button><button id=\"mg-story-tab\" aria-controls=\"mg-story\" aria-pressed=\"false\">Mes histoires</button></div>\n<div class=\"pane\" id=\"mg-guide\">\n<div class=\"thread\" id=\"mg-thread\" role=\"log\" aria-label=\"Conversation avec Gidéon\" aria-live=\"polite\"><p class=\"msg\">Salut, moi c’est Gidéon. Je connais quelques chemins dans l’Atlas. Qu’est-ce que tu cherches&nbsp;?</p></div>\n<div class=\"examples\" aria-label=\"Exemples de questions\"><button type=\"button\" data-ask=\"Où trouver l’arbre des Cody ?\">Arbre des Cody</button><button type=\"button\" data-ask=\"Raconte-moi l’histoire de Saint-Pierre\">Saint-Pierre</button><button type=\"button\" data-ask=\"Où passe la ligne 11 ?\">Ligne 11</button></div>\n<form class=\"compose\" id=\"mg-ask\"><input id=\"mg-question\" name=\"question\" aria-label=\"Question pour Gidéon\" placeholder=\"Où est-ce que je trouve… ?\" maxlength=\"140\" autocomplete=\"off\" style=\"font-size:16px\" required><button>Envoyer</button></form>\n</div>\n<div class=\"pane tale\" id=\"mg-story\" hidden><div class=\"tag\">Carnet de Gidéon · Anecdote inventée</div><label class=\"story-choice\" for=\"mg-story-choice\">Lieu <select id=\"mg-story-choice\"><option value=\"saint\">Saint-Pierre-des-Savignates</option><option value=\"asteroide\">Astéroïde City</option><option value=\"linea\">La Linea</option></select></label><h3 id=\"mg-tale-title\"></h3><p id=\"mg-tale-body\"></p><a class=\"result\" id=\"mg-tale-link\">Ouvrir la fiche du lieu ↗</a></div>\n<div class=\"footer\">Guide de LDR.world · Tes questions restent sur cet appareil.</div>\n</section>\n";
const atlas="#geographie-territoires";
const places={
 saint:{story:'La statue qui avait froid aux pieds',body:'Ce matin-là, quelqu’un avait tricoté deux chaussettes immenses pour les Pieds de Saint-Pierre. À midi, on les avait déjà réquisitionnées pour faire des voiles au premier bateau du canal. J’aurais demandé au sculpteur son avis, mais il n’a pas bougé d’un orteil.',href:'#fiche/43d9b1f3b04a81cc9711fed233cdded8'},
 asteroide:{story:'Le galet qui voulait être shérif',body:'On a trouvé un galet sur la chaise du shérif, avec une minuscule étoile au-dessus. Personne n’a vu qui l’avait élu. Il serait resté en poste toute la semaine si un courant d’air ne l’avait pas fait rouler hors du bureau.',href:'#fiche/41b9b1f3b04a8113b028e78ff094b422'},
 linea:{story:'La rame qui attendait le goûter',body:'Un jour, sur la ligne 11, une rame serait restée à quai le temps que les employés finissent leur goûter. Depuis, j’emporte toujours deux biscuits : un pour moi, et un au cas où elle déciderait de s’arrêter de nouveau.',href:'#fiche/41b9b1f3b04a81458939f74e2370825d'}
};
const index=[
 {words:['m9','ligne 9','metro 9'],title:'Métro · Ligne 9 (M9)',desc:'Les neuf stations et leurs correspondances.',href:'#fiche/41b9b1f3b04a81bbaa0cffccf7358e15',say:'Pour la M9, voilà la fiche de la ligne.'},
 {words:['cody','jack cody','buffalo jack','genealogie'],title:'Jack Cody II et l’arbre des Cody',desc:'L’arbre est sur la fiche du dernier shérif, avec les six générations depuis Buffalo Jack.',href:'#fiche/4219b1f3b04a810aac78c5d860f51147',say:'Pour remonter la famille Cody, commence par le dernier shérif. Son arbre renvoie à ses ancêtres.'},
 {words:['saint pierre','savignat','savignates','san pietro','oscar','naufrage','benedictin','repos electoral'],title:'Histoire de Saint-Pierre-des-Savignates',desc:'San Pietro, le naufrage, l’exode d’Oscar et le retour des habitants.',href:'#fiche/43d9b1f3b04a81a2bc37cd0aa951c8ab',say:'Soulève d’abord la carte, puis suis le canal : l’histoire de Saint-Pierre est là.'},
 {words:['linea','ligne 11','m11','metro 11','linea go','solakaia','aerien'],title:'La Linea · 14ᵉ circonscription',desc:'La ligne 11 survole La Linea. La fiche de la circonscription présente ses quatre districts.',href:places.linea.href,say:'Pour la ligne 11, commence par La Linea : c’est par là que passe le métro aérien.'},
 {words:['asteroide','asteroide city','mine','centrale hydroelectrique','confins'],title:'Les Confins de l’Ouest · Astéroïde City',desc:'Le village, la gare, le bureau du shérif et l’entrée des mines.',href:places.asteroide.href,say:'Je connais un arrêt à la petite gare d’Astéroïde City. Voici la fiche du coin.'},
 {words:['trm','metro','transport','transports','tbl','sncl','train','gare'],title:'Transports de Lucullus',desc:'Plans interactifs, lignes du métro TRM et trains du réseau SNCL.',href:'#transports',say:'Pour les lignes et les stations, ouvre le plan des transports.'},
 {words:['vert bois','verdelin','gideon','explorateur'],title:'Gidéon, explorateur verdelin',desc:'Ses détours, ses cartes et sa vie à Vert-Bois-Rives.',href:'#fiche/personnage-gideon',say:'Tu me cherchais ? Le Glossaire a gardé quelques pages de mon carnet.'},
 {words:['quartier','circonscription','atlas','territoire','circo','carte','geographie'],title:'Atlas des territoires',desc:'Les circonscriptions de Lucullus, leurs fiches et leurs galeries.',href:atlas,say:'Voici l’Atlas. Tu peux y retrouver un territoire par son nom.'},
 {words:['election','elections','programme','candidats','candidat','vote','parlement'],title:'Élections parlementaires 2027',desc:'Candidatures et programmes par circonscription.',href:'#elections',say:'Les candidats et leurs programmes sont dans la rubrique Élections.'}
];
const $ = id => document.getElementById("mg-" + id);
const norm = value => String(value).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
const root = document.createElement("aside");
root.id = "mini-gideon";
root.setAttribute("aria-label","Mini Gidéon");
root.innerHTML = markup;
document.body.appendChild(root);
const panel = $("panel"), launcher = $("launcher");
const spa = location.pathname === "/" || location.pathname === "/index.html";
const toUrl = href => spa ? href : "/" + href;
const stops = new Set("ou est se ce cet la le les un une des du de d l a au aux en sur dans par que qui quel quelle quels quelles puis je peux tu me moi trouver trouve raconte comment stp voir pour savoir fiche".split(" "));
const contextLinks = {
 "43d9b1f3b04a81cc9711fed233cdded8":"saint","43d9b1f3b04a81a2bc37cd0aa951c8ab":"saint","43d9b1f3b04a8163b430f49315ba3ad1":"saint","43d9b1f3b04a8175b25fdce1bf74feab":"saint",
 "41b9b1f3b04a8113b028e78ff094b422":"asteroide","4219b1f3b04a810aac78c5d860f51147":"asteroide","personnage-jack-cody-ii":"asteroide",
 "41b9b1f3b04a81458939f74e2370825d":"linea"
};
let place = "saint", timer, shown = false;
try { shown = sessionStorage.getItem("ldr-guide-rumour") === "shown"; } catch {}
function hideInvite() { $("invite").hidden = true; }
function updatePage(){
  clearTimeout(timer);
  hideInvite();
  const id = location.hash.replace(/^#fiche\//,"").split(/[/?]/)[0];
  const nearby = contextLinks[id];
  if (!nearby) return;
  place = nearby;
  $("story-choice").value = place;
  if (!$("story").hidden) renderTale();
  if (shown || Math.random() > .38) return;
  timer = setTimeout(() => {
    if (shown || !panel.hidden || document.hidden || !isAvailable()) return;
    shown = true;
    try { sessionStorage.setItem("ldr-guide-rumour","shown"); } catch {}
    $("invite").hidden = false;
  },5400);
}
function isAvailable(){
  return !document.body.classList.contains("portail-actif") &&
    !document.querySelector("dialog[open]");
}
function syncViewport(){
  const v = window.visualViewport;
  root.style.setProperty("--mg-vh",Math.floor(v?.height || innerHeight)+"px");
  root.style.setProperty("--mg-occlusion",Math.max(0,innerHeight-(v?.height||innerHeight)-(v?.offsetTop||0))+"px");
}
function setMode(mode){
  const story = mode === "story";
  $("guide").hidden=!story ? false : true;
  $("story").hidden=!story;
  $("guide-tab").setAttribute("aria-pressed",String(!story));
  $("story-tab").setAttribute("aria-pressed",String(story));
  if(story)renderTale();
}
function open(mode="guide"){
  if (!isAvailable()) return;
  clearTimeout(timer);hideInvite();syncViewport();
  panel.hidden=false;launcher.hidden=true;
  root.setAttribute("data-open","");
  launcher.setAttribute("aria-expanded","true");
  setMode(mode);
  $(mode === "story" ? "story-tab" : "panel-title").focus({preventScroll:true});
}
function close(restoreFocus=true){
  if(panel.hidden)return;
  panel.hidden=true;launcher.hidden=false;
  root.removeAttribute("data-open");
  launcher.setAttribute("aria-expanded","false");
  if(restoreFocus)launcher.focus({preventScroll:true});
}
function renderTale(){
  const story=places[place];
  $("tale-title").textContent=story.story;
  $("tale-body").textContent=story.body;
  $("tale-link").setAttribute("href",toUrl(story.href));
}
function find(raw){
  const key=norm(raw), query=" "+key+" ";
  const named=index.map(entry=>({entry,score:Math.max(0,...entry.words.map(w=>query.includes(" "+w+" ")?w.length+1:0))}))
    .filter(x=>x.score).sort((a,b)=>b.score-a.score);
  const specific=named.filter(x=>x.score>=6 || x.entry.href.startsWith("#fiche/"));
  const clean=key.split(" ").filter(t=>!stops.has(t)).join(" ");
  const encyclopedia=clean.length>=3 ? (window.ldrGuideSearch?.(clean)||[]) : [];
  const fallback=named.map(x=>x.entry);
  const ordered=specific.length ? [...specific.map(x=>x.entry),...encyclopedia,...fallback] : [...encyclopedia,...fallback];
  return [...new Map(ordered.slice().reverse().map(x=>[x.href,x])).values()].reverse().slice(0,3);
}
function addResult(parent,{title,desc,href}){
  if(!/^#[\w/-]+$/.test(href))return;
  const a=document.createElement("a");
  a.className="result";a.href=toUrl(href);a.textContent=title+" ↗";
  const small=document.createElement("small");
  small.textContent=desc;a.append(small);parent.append(a);
}
function ask(raw){
  const q=raw.trim().slice(0,140);
  if(!q)return;
  const thread=$("thread"), user=document.createElement("p"), response=document.createElement("div");
  user.className="msg you";user.textContent=q;
  response.className="msg";
  const found=find(q);
  response.textContent=found.length ? found[0].say || "Voilà des fiches qui pourraient t’aider." :
    "Je n’ai pas trouvé cette fiche. Essaie le nom d’un lieu, d’une ligne ou d’un personnage.";
  if(found.length)found.forEach(result=>addResult(response,result));
  else addResult(response,{title:"Ouvrir l’encyclopédie",desc:"Recherche complète sur LDR.world.",href:"#encyclopedie"});
  thread.append(user,response);
  while(thread.childElementCount>25)thread.children[1]?.remove();
  thread.scrollTop=thread.scrollHeight;
}
$("panel-title").tabIndex=-1;
launcher.addEventListener("click",()=>open());
$("close").addEventListener("click",()=>close());
$("guide-tab").addEventListener("click",()=>setMode("guide"));
$("story-tab").addEventListener("click",()=>setMode("story"));
$("dismiss").addEventListener("click",hideInvite);
$("read-invite").addEventListener("click",()=>open("story"));
$("story-choice").addEventListener("change",e=>{place=e.target.value;renderTale()});
$("ask").addEventListener("submit",e=>{e.preventDefault();ask($("question").value);$("question").value=""});
root.querySelectorAll("[data-ask]").forEach(b=>b.addEventListener("click",()=>ask(b.dataset.ask)));
root.addEventListener("click",e=>{if(e.target.closest("a")&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)close(false)});
window.addEventListener("hashchange",updatePage);
window.addEventListener("resize",syncViewport);
window.visualViewport?.addEventListener("resize",syncViewport);
window.visualViewport?.addEventListener("scroll",syncViewport);
document.getElementById("entrer-ldr")?.addEventListener("click",updatePage);
document.addEventListener("keydown",e=>{
  if(e.key!=="Escape" || !isAvailable())return;
  if(!panel.hidden){close();e.preventDefault();}
  else hideInvite();
});
syncViewport();updatePage();

})();
