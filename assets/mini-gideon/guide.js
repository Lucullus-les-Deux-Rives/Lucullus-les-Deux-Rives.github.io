(() => {
"use strict";
if(window.top!==window.self || new URLSearchParams(location.search).has('integre') || document.getElementById('mini-gideon')) return;
const markup="<div class=\"invitation\" id=\"mg-invite\" hidden><button class=\"invite\" id=\"mg-read-invite\">✦ Une rumeur du coin à te raconter…</button><button class=\"quiet\" id=\"mg-dismiss\" aria-label=\"Ignorer l’invitation\">×</button></div>\n<button class=\"launcher\" id=\"mg-launcher\" aria-expanded=\"false\" aria-controls=\"mg-panel\"><img class=\"face\" alt=\"\" src=\"/assets/mini-gideon/portrait.webp\"> <span>Parler à Gidéon</span></button>\n<section class=\"panel\" id=\"mg-panel\" aria-labelledby=\"mg-panel-title\" hidden>\n<header class=\"ph\"><img class=\"face\" alt=\"\" src=\"/assets/mini-gideon/portrait.webp\"><div><h2 id=\"mg-panel-title\">Mini Gidéon</h2><div class=\"sub\">Explorateur verdelin · Guide de LDR.world</div></div><button class=\"quiet\" id=\"mg-close\" aria-label=\"Fermer Mini Gidéon\">×</button></header>\n<div class=\"tabs\" aria-label=\"Mode de Gidéon\"><button id=\"mg-guide-tab\" aria-controls=\"mg-guide\" aria-pressed=\"true\">Trouver une fiche</button><button id=\"mg-story-tab\" aria-controls=\"mg-story\" aria-pressed=\"false\">Mes histoires</button></div>\n<div class=\"pane\" id=\"mg-guide\">\n<div class=\"thread\" id=\"mg-thread\" role=\"log\" aria-label=\"Conversation avec Gidéon\" aria-live=\"polite\"><p class=\"msg\" id=\"mg-greeting\">Salut, moi c’est Gidéon. J’ai la carte presque à l’endroit. Qu’est-ce que tu cherches&nbsp;?</p><a id=\"mg-village-detour\" class=\"result\" hidden>Aller plutôt à Vert-Bois-Rives ↗</a><div id=\"mg-chatter\" class=\"msg\" hidden><small id=\"mg-chatter-label\">Anecdote inventée</small><p id=\"mg-chatter-text\" style=\"margin:.35em 0 0\"></p></div></div>\n<div class=\"examples\" aria-label=\"Exemples de questions\"><button type=\"button\" data-ask=\"Où trouver l’arbre des Cody ?\">Arbre des Cody</button><button type=\"button\" data-ask=\"Raconte-moi l’histoire de Saint-Pierre\">Saint-Pierre</button><button type=\"button\" data-ask=\"Où passe la ligne 11 ?\">Ligne 11</button></div>\n<form class=\"compose\" id=\"mg-ask\"><input id=\"mg-question\" name=\"question\" aria-label=\"Question pour Gidéon\" placeholder=\"Où est-ce que je trouve… ?\" maxlength=\"140\" autocomplete=\"off\" style=\"font-size:16px\" required><button>Envoyer</button></form>\n</div>\n<div class=\"pane tale\" id=\"mg-story\" hidden><div class=\"tag\">Carnet de Gidéon · Anecdote inventée</div><label class=\"story-choice\" for=\"mg-story-choice\">Choisir une page <select id=\"mg-story-choice\"></select></label><h3 id=\"mg-tale-title\"></h3><p id=\"mg-tale-body\"></p><a class=\"result\" id=\"mg-tale-link\">Explorer cette page ↗</a><button type=\"button\" class=\"result\" id=\"mg-next-story\">Une autre histoire</button><span id=\"mg-story-count\" aria-live=\"polite\"></span></div>\n<div class=\"footer\">Guide de LDR.world · Tes questions restent sur cet appareil.</div>\n</section>\n";
const atlas="#geographie-territoires";
const places={
 saint:{story:'La statue qui avait froid aux pieds',body:'Ce matin-là, quelqu’un avait tricoté deux chaussettes immenses pour les Pieds de Saint-Pierre. À midi, on les avait déjà réquisitionnées pour faire des voiles au premier bateau du canal. J’aurais demandé au sculpteur son avis, mais il n’a pas bougé d’un orteil.',href:'#fiche/43d9b1f3b04a81cc9711fed233cdded8'},
 asteroide:{story:'Le galet qui voulait être shérif',body:'On a trouvé un galet sur la chaise du shérif, avec une minuscule étoile au-dessus. Personne n’a vu qui l’avait élu. Il serait resté en poste toute la semaine si un courant d’air ne l’avait pas fait rouler hors du bureau.',href:'#fiche/41b9b1f3b04a8113b028e78ff094b422'},
 linea:{story:'La rame qui attendait le goûter',body:'Un jour, sur la ligne 11, une rame serait restée à quai le temps que les employés finissent leur goûter. Depuis, j’emporte toujours deux biscuits : un pour moi, et un au cas où elle déciderait de s’arrêter de nouveau.',href:'#fiche/41b9b1f3b04a81458939f74e2370825d'}
};
const tales = {
 "accueil": [
  "Les Deux Rives",
  "#accueil",
  [
   [
    "Le banc qui voulait voir les deux rives",
    "J’ai trouvé sur les quais un banc orienté pile vers le fleuve. Un matin, des riverains l’ont tourné vers leur rive. Le soir, ceux d’en face sont venus le retourner. Au bout d’une semaine, le banc avait des dossiers des deux côtés et plus personne ne savait comment s’asseoir."
   ],
   [
    "La clé de la ville",
    "On m’a demandé de rapporter la clé de la ville à la mairie. Elle tenait à peine dans mon sac. À l’arrivée, le gardien a sorti une toute petite clé pour ouvrir la vitrine de la grande. Depuis, je ne sais plus laquelle ouvre vraiment la ville."
   ]
  ]
 ],
 "geographie": [
  "Atlas des territoires",
  "#geographie-territoires",
  [
   [
    "L’île qui bougeait sur la carte",
    "En recopiant le plan près du fleuve, j’ai posé mon sandwich sur une île pour que le papier ne s’envole pas. Quand j’ai repris mon crayon, l’île avait disparu. Il m’a fallu un déjeuner entier pour comprendre qu’elle n’avait pas bougé : c’était une miette."
   ],
   [
    "La boussole susceptible",
    "Une dame m’a prêté une boussole qui ne donnait le nord que si on lui disait bonjour. Je lui ai dit au revoir par politesse. Elle m’a ramené exactement devant la dame."
   ]
  ]
 ],
 "histoire": [
  "Histoire et culture",
  "#histoire",
  [
   [
    "Les deux dates du même mardi",
    "J’ai retrouvé deux chroniques qui racontaient le même mardi à un an d’écart. J’allais écrire un traité sur le mystère quand l’archiviste m’a fait remarquer que j’avais pris la date de retour du livre pour celle du récit."
   ],
   [
    "La bataille du bas de page",
    "Un copiste avait oublié le nom d’un village. Il a laissé un blanc, et son apprenti y a dessiné une chèvre. Trois lecteurs ont ensuite cru que le village s’appelait La Chèvre. J’ai regardé la marge : même son nom était écrit plus lisiblement que le reste."
   ]
  ]
 ],
 "transports": [
  "Métros et transports",
  "#transports",
  [
   [
    "Le ticket qui connaissait le chemin",
    "Un voyageur m’a assuré que son billet le ramenait toujours à sa station. Je l’ai suivi : il descendait dès qu’il reconnaissait sa boulangerie. En fait, le seul à connaître le chemin, c’était son nez."
   ],
   [
    "La correspondance pliée en quatre",
    "Quelqu’un avait plié son plan de métro pour rapprocher deux stations. Il m’a demandé pourquoi la correspondance prenait toujours aussi longtemps. Je lui ai proposé d’essayer avec les yeux fermés. Il a surtout perdu son plan."
   ]
  ]
 ],
 "personnages": [
  "Le glossaire",
  "#personnages",
  [
   [
    "Le portrait mal rangé",
    "Au glossaire, j’ai trouvé mon portrait rangé à la lettre C. J’ai demandé si c’était à cause de mon chapeau. La dame m’a répondu que non : c’était le portrait du chapeau, et que moi, j’étais en bas à droite."
   ],
   [
    "L’habitant entre deux lettres",
    "J’ai vu un monsieur passer sa journée entre les rayons M et N. J’ai cru qu’il cherchait son nom. Pas du tout : c’était le seul endroit du glossaire où le soleil chauffait assez pour faire sa sieste."
   ]
  ]
 ],
 "agenda": [
  "Les fêtes de Lucullus",
  "#agenda",
  [
   [
    "Le réveil du jour férié",
    "J’ai mis mon réveil à l’heure de la fête. Il a sonné un jour trop tôt. Le voisin, ravi, a proposé qu’on en fasse une tradition : la veille du jour férié où on vérifie que tout le monde sait encore se lever."
   ],
   [
    "Le marchand du lendemain",
    "Au Marché des Sept Cloches, j’ai demandé à un marchand quand reviendrait sa brioche. « Demain », m’a-t-il dit. Le lendemain, son écriteau portait toujours le même mot. J’ai fini par acheter du pain : lui, au moins, était écrit au présent."
   ]
  ]
 ],
 "elections": [
  "Les élections",
  "#elections",
  [
   [
    "Le pupitre qui se présentait",
    "Un organisateur avait collé par erreur un portrait de pupitre sur une affiche. Le pupitre n’a tenu aucun discours, n’a pas interrompu les autres et a gardé le silence sur ses promesses. Je l’ai trouvé très convaincant, jusqu’à ce qu’on me rappelle qu’il n’était pas candidat."
   ]
  ]
 ],
 "quiz": [
  "LucuQuizz",
  "#quiz",
  [
   [
    "La quatrième réponse",
    "J’ai longtemps coché la réponse D les yeux fermés. Ça marchait assez bien jusqu’à la question où il n’y avait que trois réponses. Depuis, je garde un œil ouvert : pas plus, sinon on m’accuse de lire les questions."
   ],
   [
    "Le champion des cloches",
    "Un joueur a affirmé pouvoir répondre à tout sur le Marché des Sept Cloches. Il en a compté huit, sa propre sonnette comprise. Je lui ai laissé le point pour l’inventivité, mais le jeu n’en a rien voulu savoir."
   ]
  ]
 ],
 "saint": [
  "Saint-Pierre-des-Savignates",
  "#fiche/43d9b1f3b04a81cc9711fed233cdded8",
  [
   [
    "L’ombre de la tour",
    "Un matin, j’ai pris l’ombre de la tour SIPEX pour un raccourci jusqu’à la mairie. Le temps de remonter chercher mon carnet, elle avait changé de trottoir. Depuis, j’utilise les ombres pour pique-niquer, pas pour m’orienter."
   ],
   [
    "Le détour de la lisière",
    "À la lisière de la forêt, j’ai suivi des empreintes en pensant qu’un habitant de Saint-Pierre me précédait. Au bout du chemin, j’ai retrouvé mes propres bottes, posées chez le cordonnier. J’avais pris des traces de semelles toutes neuves pour une piste secrète."
   ]
  ]
 ],
 "asteroide": [
  "Astéroïde City",
  "#fiche/41b9b1f3b04a8113b028e78ff094b422",
  [
   [
    "Le grincement recherché",
    "La porte du bureau du shérif grinçait si fort qu’un habitant a proposé de mettre son portrait sur un avis de recherche. Le lendemain, la porte était huilée. Depuis, je soupçonne quelqu’un d’avoir touché la prime en apportant une burette."
   ],
   [
    "La cloche du dernier train",
    "À la petite gare, j’ai demandé au préposé ce qu’annonçait la cloche. « Le dernier train », m’a-t-il dit. Il l’a sonnée trois fois de plus pendant notre conversation. Ce n’était pas le dernier train de la journée : c’était le dernier dont il se souvenait."
   ]
  ]
 ],
 "linea": [
  "La Linea",
  "#fiche/41b9b1f3b04a81458939f74e2370825d",
  [
   [
    "On est vraiment obligés de rester ?",
    "Ah. La Linea. C’est le coin de mon cousin. Il t’a sûrement déjà dit que sa ligne aérienne avait la meilleure vue de Lucullus. Moi aussi, j’ai une vue imprenable : de chez moi, je ne vois pas du tout La Linea. Tu veux que je te montre ?"
   ],
   [
    "Quatre districts, pas un de trop",
    "Mon cousin dit qu’il y a quatre bonnes raisons de venir à La Linea. Je me suis fait avoir : c’est exactement le nombre de districts qu’il m’a fait visiter. À chaque fois que je croyais qu’on avait fini, il ajoutait : « Attends, t’as pas vu le suivant. »"
   ],
   [
    "La sieste entre les murs",
    "À La Linea, un promeneur disait pouvoir faire la sieste d’un bout à l’autre de la ville sans bouger. Son secret ? Il changeait seulement le sens de sa chaise quand passait la ligne 11 et disait que c’était le paysage qui voyageait."
   ]
  ]
 ],
 "kerlwenn": [
  "Kerlwenn",
  "#fiche/41b9b1f3b04a8146bc77cc0cca4d4507",
  [
   [
    "La sardine qui prenait le train",
    "J’ai trouvé une boîte de La Sardine Kerlwannaise sur un banc de la gare. J’ai demandé au guichet si elle attendait le train ou le bateau. « Les deux », m’a-t-on répondu. C’est la seule passagère du coin à voyager déjà en conserve."
   ],
   [
    "Le panier du port",
    "Un pêcheur m’a prêté un panier pour rapporter une bricole du marché couvert. À peine arrivé, trois marchands avaient déposé quelque chose dedans en pensant qu’il leur appartenait. Je lui ai rapporté le panier, du merlan et deux versions opposées du prix du merlan."
   ]
  ]
 ],
 "caillettes": [
  "Les Caillettes",
  "#fiche/41b9b1f3b04a818fa3c2f5c76b40b514",
  [
   [
    "Le port vu du bon côté",
    "Aux Caillettes, j’ai voulu dessiner le port vu de la mer. J’ai posé mon carnet bien à plat dans une barque. Quand j’ai levé le nez, c’est le carnet qui dérivait. On m’a rapporté un dessin fait par l’eau : le port y ressemblait surtout à une grosse flaque."
   ],
   [
    "Le débat des deux marchés",
    "Aux deux marchés, on m’a juré vendre le panier le plus léger du quartier. J’ai testé les deux. Sur le chemin du retour, ils pesaient exactement pareil : j’avais mangé tout ce qu’il y avait dedans."
   ]
  ]
 ],
 "malmizer": [
  "Malmizer",
  "#fiche/41b9b1f3b04a8174a0c7d8783c769f7e",
  [
   [
    "L’étoile de Casablanca",
    "Depuis l’Observatoire, j’ai pointé une lumière qui clignotait à heures fixes. J’allais baptiser ma première étoile quand on m’a pris la lunette des mains : je regardais du côté de la gare Casablanca, et la lumière suivait les trains."
   ],
   [
    "La course aux halles",
    "À Malmizer, j’ai suivi trois personnes qui couraient toutes dans la même direction. J’ai cru à un entraînement du Racing. En fait, le premier avait signalé la dernière tarte aux Halles gourmandes ; les deux autres couraient pour la même raison que moi."
   ]
  ]
 ],
 "air": [
  "Air BeHobbit",
  "#fiche/41b9b1f3b04a81b5a101ee56488f0b3b",
  [
   [
    "La sonnette de la montagne",
    "J’ai cherché la sonnette d’une maison creusée dans la montagne. J’ai frappé sur la roche. Trois voisins ont ouvert à trois hauteurs différentes et m’ont demandé, chacun, qui j’étais venu voir. Au moins, dans le quartier, personne ne rate une visite."
   ],
   [
    "La vue de la chambre",
    "À l’agence Air BeHobbit, j’ai demandé une chambre avec vue sur la montagne. On m’a donné une chambre dans la montagne. Ce n’était pas faux : il me suffisait d’ouvrir les yeux."
   ]
  ]
 ],
 "bourgluc": [
  "Bourg-Lucullus",
  "#fiche/41b9b1f3b04a8105918bdefff75e858c",
  [
   [
    "Le métro et la muraille",
    "Je cherchais la porte la plus rapide pour entrer dans Bourg-Lucullus. Un habitant m’a montré le métro aérien. Quand j’ai demandé où étaient les gonds, il m’a dit de regarder sous la rame. Il a attendu que je me penche pour rire."
   ],
   [
    "Le renfort des Pélicans",
    "En sortant des murailles, j’ai demandé si les Pélicans avaient recruté un grand joueur. On m’a montré le panier du stade : ils avaient simplement abaissé le filet pour une journée d’initiation. Pour la première fois, j’ai vu le ballon tomber de très près."
   ]
  ]
 ],
 "boto": [
  "Boto",
  "#fiche/41b9b1f3b04a81e08a25c544c69fb7b5",
  [
   [
    "La lanterne en retard",
    "J’ai arrêté une lanterne à Boto pour lui demander mon chemin. Un artisan est venu la reprendre : elle séchait simplement au vent. Il m’a indiqué la rue, mais j’ai gardé l’impression que la lanterne avait essayé de me répondre avant lui."
   ]
  ]
 ],
 "azulejos": [
  "Azulejos et Vulcane",
  "#fiche/41b9b1f3b04a8102884cfd296c0a958b",
  [
   [
    "La porte d’à côté",
    "Je suis entré au marché souterrain côté Azulejos avec une liste pour me repérer. Je suis ressorti côté Vulcane avec des oranges, une tasse et la liste de quelqu’un d’autre. À en croire les courses, il voulait juste traverser aussi."
   ]
  ]
 ],
 "ruffiac": [
  "Ruffiac-le-Château",
  "#fiche/41b9b1f3b04a8188bd36de153e50e2f9",
  [
   [
    "La source et la statue",
    "J’ai demandé à la statue qui protège la source du Lucullus de me montrer le point exact. Elle n’a rien dit. C’est la première fois qu’on me donne une leçon de discrétion sans que j’aie besoin de prendre de notes."
   ],
   [
    "La descente du chalet",
    "À Ruffiac 3000, j’ai demandé quelle piste ramenait au chalet. « La bleue », m’a-t-on dit. J’ai passé vingt minutes à suivre le bonnet bleu d’un skieur qui rentrait chez lui. J’ai au moins appris où il habitait."
   ]
  ]
 ],
 "verdeline": [
  "Vert-Bois-Rives",
  "#fiche/41b9b1f3b04a81e79199d9ec56ea912f",
  [
   [
    "Le détour du chapeau",
    "À Vert-Bois-Rives, j’ai laissé mon chapeau sur une souche le temps de dessiner la lisière. Un voisin a commencé à saluer la souche, persuadé que c’était moi. Il a discuté avec elle plus longtemps qu’avec moi, et prétend encore qu’elle écoute mieux."
   ],
   [
    "Le détour pour rentrer chez moi",
    "Enfant, je dessinais le chemin du retour avec tous les virages, même ceux qui ne servaient à rien. Aujourd’hui, je pourrais rentrer deux fois plus vite. Mais je raterais le coin où j’aime m’arrêter pour écouter le village avant qu’on m’entende arriver."
   ],
   [
    "Le sac trop léger",
    "Pour ma première grande expédition, un ancien de Vert-Bois-Rives m’a demandé pourquoi mon sac était si léger. J’avais pris trois cartes et aucun goûter. Il a glissé une tartine dedans et m’a dit que les cartes servaient à se perdre, mais qu’il fallait bien du pain pour avoir envie de rentrer."
   ],
   [
    "La carte des voix",
    "J’ai voulu faire une carte de Vert-Bois-Rives rien qu’avec les voix. J’ai mis un gros point là où les anciens racontaient leurs histoires. Le soir, ils avaient tous changé de place pour suivre le soleil. J’ai enfin compris pourquoi ma carte manquait d’ombres."
   ],
   [
    "La plume dans les branches",
    "Un jour, je suis rentré sans la plume de mon chapeau. On m’en a rendu quatre : celle d’un oiseau, celle d’un plumeau et deux que les voisins avaient découpées dans du papier. J’ai gardé la dernière. Elle résiste très mal à la pluie, mais c’est celle qui me plaît le plus."
   ],
   [
    "Le village au bout du doigt",
    "Quand j’étais petit, je demandais aux anciens de poser le doigt sur Vert-Bois-Rives avant de me dérouler une carte. Les premières fois, je pensais qu’ils m’aidaient à me repérer. Plus tard, j’ai compris qu’eux aussi commençaient toujours leurs voyages par la maison."
   ]
  ]
 ],
 "orients": [
  "Les Trois Orients",
  "#fiche/41b9b1f3b04a8197a149d9d3fadf2a18",
  [
   [
    "Les trois rendez-vous",
    "J’ai donné rendez-vous « aux Trois Orients » à trois amis. L’un m’a attendu à Chong-Chong, le deuxième sur l’île de Ryogan, le dernier au pont de la Plénitude. Le soir, c’est moi qui leur ai dit qu’ils auraient pu être plus précis."
   ],
   [
    "Le premier spectateur",
    "À la Jean-Guile Arena, j’ai entendu applaudir avant même que le stade ouvre. J’ai fait le tour : le gardien tapait ses tapis. J’y suis retourné à l’ouverture pour l’applaudir à mon tour."
   ]
  ]
 ],
 "hautes": [
  "Les Hautes Collines",
  "#fiche/41b9b1f3b04a81eeba6ff3c81094d676",
  [
   [
    "Cochonnou et le bouquet",
    "J’ai vu un passant laisser un bouquet à Cochonnou. Le lendemain, quelqu’un lui avait ajouté du persil. Je voulais comprendre le symbole. On m’a dit que le fleuriste était simplement passé par le marché du quartier Genoux."
   ],
   [
    "Le siège au Grand LEX",
    "Au Grand LEX, j’ai pris trois fois la même place pour voir si le film changeait selon le fauteuil. Rien n’a changé, sauf la personne derrière moi, qui m’a demandé à la troisième séance de retirer mon chapeau."
   ]
  ]
 ],
 "plaine": [
  "La Grande Plaine",
  "#fiche/41b9b1f3b04a81e1b73ad8bee4a11f9b",
  [
   [
    "Le banc du LMOMA",
    "Au LMOMA, je me suis assis devant une œuvre pendant dix bonnes minutes. Un visiteur m’a demandé s’il pouvait photographier l’installation. Je me suis levé bien vite. « Non, restez », m’a-t-il dit, « le banc était moins intéressant sans vous. »"
   ],
   [
    "Le visiteur du Plexpo",
    "Un matin, j’ai poussé la porte du Plexpo avec mon sac de cartes. On m’a pris pour un exposant et on m’a prêté une table. À midi, j’avais expliqué trois fois comment mon sac se fermait. Je n’avais toujours pas trouvé l’exposition."
   ]
  ]
 ],
 "jack": [
  "Jack Cody II",
  "#fiche/4219b1f3b04a810aac78c5d860f51147",
  [
   [
    "La chaise du shérif",
    "Un jour, Jack Cody II m’a laissé feuilleter les archives de sa famille. J’ai cru reconnaître une vieille photo du bureau. Il m’a montré le dossier de sa chaise : c’était bien le même, sauf que les cinq shérifs d’avant n’avaient pas oublié leur écharpe dessus."
   ],
   [
    "L’étoile en papier",
    "J’ai demandé à Jack Cody II si je pouvais essayer son étoile. Il m’en a découpé une dans un coin de papier. Je l’ai portée deux heures avant de découvrir ce qui était écrit au dos : « Penser à lui rendre son chapeau. »"
   ]
  ]
 ],
 "oscar": [
  "Oscar Bénedictinos",
  "#fiche/43d9b1f3b04a8163b430f49315ba3ad1",
  [
   [
    "Le nom sur la malle",
    "Dans un coin des Bénédictins, un brocanteur m’a montré une vieille malle qu’il disait avoir appartenu à Oscar. J’ai aperçu « O. B. » sur le couvercle. J’ai ouvert : la même main avait écrit « Outils de bricolage » à l’intérieur. J’ai laissé la malle, mais emprunté le marteau."
   ]
  ]
 ],
 "pietro": [
  "San Pietro",
  "#fiche/43d9b1f3b04a8175b25fdce1bf74feab",
  [
   [
    "Le cachet de Pierre",
    "Un marchand du canal m’a vendu un prétendu cachet de San Pietro : un P gravé sur un bout de bois. J’ai voulu faire une empreinte et le P est sorti à l’envers. Le marchand m’a assuré que c’était la preuve de son âge. J’ai surtout compris pourquoi personne n’en avait acheté un deuxième."
   ]
  ]
 ],
 "clement": [
  "Clément de Malmizer",
  "#fiche/4219b1f3b04a81f085bcdf0cd9b2a744",
  [
   [
    "Le tabouret du duc",
    "Au château de Malmizer, on me montrait une chaise immense en me jurant que Clément s’y asseyait. Un enfant a soulevé le coussin pour voir s’il était encore chaud. On y a trouvé l’étiquette de l’atelier qui l’avait livrée le mardi précédent."
   ]
  ]
 ],
 "m9": [
  "Métro M9",
  "#fiche/41b9b1f3b04a81bbaa0cffccf7358e15",
  [
   [
    "Le reflet de Midnight City",
    "Sur la M9, au niveau de Midnight City, j’ai pris mon reflet dans la vitre pour un passager de la rame d’en face. Je lui ai fait signe. Il m’a répondu. Si tu prends la M9 de nuit, méfie-toi : tout le monde est un peu trop poli dans ces vitres."
   ]
  ]
 ]
};
for (const key of ["saint","asteroide","linea"]) tales[key][2].push([places[key].story,places[key].body]);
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

const storyChoice=$("story-choice"), byRoute=new Map(), optionGroups=new Map(), byAgendaTitle=new Map();
const normRoute=value=>value.startsWith("#fiche/") || value.startsWith("#agenda/fete/")
  ? value.slice(0,value.lastIndexOf("/")+1)+value.slice(value.lastIndexOf("/")+1).replace(/-/g,"").toLowerCase()
  : value;
function groupFor(label){
  if (!optionGroups.has(label)) {
    const group=document.createElement("optgroup");group.label=label;
    optionGroups.set(label,group);storyChoice.append(group);
  }
  return optionGroups.get(label);
}
function register(key,label,href,group,addOption=true){
  byRoute.set(normRoute(href),key);
  if(addOption) groupFor(group).append(new Option(label,key));
}
for (const [key,[label,href]] of Object.entries(tales)) {
  const match=href.match(/^#fiche\/([a-z0-9]+)$/);
  if(match) contextLinks[match[1]]=key;
  register(key,label,href,"Les premiers récits");
}
let fullReady=false, fullRequest;
function loadMore(){
  if (fullRequest) return fullRequest;
  fullRequest=fetch("/assets/mini-gideon/stories.json?v=2",{credentials:"same-origin"})
    .then(res=>{if(!res.ok)throw new Error("Carnet indisponible");return res.json();})
    .then(({entries,aliases})=>{
      const choice=wanted=>Array.from(storyChoice.options).some(o=>o.value===wanted);
      const grouped=Object.entries(entries).sort((a,b)=>a[1][1].localeCompare(b[1][1],"fr") || a[1][0].localeCompare(b[1][0],"fr",{numeric:true}));
      for (let i=0;i<grouped.length;i++){
        const [href,[label,group,story]]=grouped[i];
        if(!/^#[a-zA-Z0-9/-]+$/.test(href) || normRoute(href)==="#fiche/personnagegideon")continue;
        let key=byRoute.get(normRoute(href));
        const festival=group==="Fêtes et agenda" && /^(#agenda\/fete\/|#fiche\/(?:4239|4229))/.test(href);
        const festivalName=festival?norm(label):null;
        if(!key && festivalName && byAgendaTitle.has(festivalName)){
          key=byAgendaTitle.get(festivalName);
          byRoute.set(normRoute(href),key);
          continue;
        }
        if(key){
          if(!tales[key][2].some(s=>s[0]===story[0] || s[1]===story[1]))tales[key][2].push(story);
        }else{
          key="page-"+i;
          tales[key]=[label,href,[story]];
          register(key,label,href,group);
        }
        if(festivalName)byAgendaTitle.set(festivalName,key);
      }
      for(const [href,target] of Object.entries(aliases)){
        const key=byRoute.get(normRoute(target));
        if(key)byRoute.set(normRoute(href),key);
      }
      fullReady=true;
      const saved=storyChoice.value, wasManual=manualStoryChoice;
      updatePage();
      if(!panel.hidden && !$("story").hidden && wasManual && choice(saved)){
        storyChoice.value=saved;place=saved;renderTale();
      }
    }).catch(()=>{fullRequest=null;});
  return fullRequest;
}
Object.assign(contextLinks,{
 "41e9b1f3b04a80759085f233eecb4e7d":"kerlwenn",
 "4219b1f3b04a809986abf498ee778c14":"ruffiac",
 "41f9b1f3b04a812a8d1cfd49b062b05a":"orients",
 "41f9b1f3b04a81c5bf24ccd804874217":"verdeline",
 "4259b1f3b04a8128a26feb4b65e95869":"bourgluc",
 "personnage-jack-cody-ii":"jack"
});
const normalGreeting=$("greeting").textContent;
const geographyRoutes=new Set(["geographie","geographie-territoires","explorer","carte"]);
const taleCursor=new Map(), chatSeen=new Map();
let place="accueil", nearby="accueil", routeKey=null, presentedKey=null, timer, shown=false, manualStoryChoice=false;
try { shown = sessionStorage.getItem("ldr-guide-rumour") === "shown"; } catch {}
function hideInvite() { $("invite").hidden = true; }
function resolvePlace(){
  if(!spa) return location.pathname.startsWith("/trajets")?"transports":location.pathname==="/quiz.html"?"quiz":null;
  let hash;
  try { hash=decodeURIComponent(location.hash.slice(1)).split("?")[0]; } catch { return null; }
  const [route,detail,extra]=hash.split("/");
  if(route==="fiche"){
    const id=detail?.replace(/-/g,"").toLowerCase();
    if(id==="personnagegideon")return null;
    return byRoute.get(normRoute("#fiche/"+(detail||""))) ||
      (Object.hasOwn(contextLinks,id)?contextLinks[id]:Object.hasOwn(contextLinks,detail)?contextLinks[detail]:null);
  }
  if(route==="agenda" && detail==="fete" && extra){
    return byRoute.get(normRoute("#agenda/fete/"+extra)) || null;
  }
  const direct=byRoute.get("#"+hash);
  if(direct)return direct;
  if(geographyRoutes.has(route)) return "geographie";
  if(route==="encyclopedie") return "personnages";
  if(!route) return "accueil";
  return Object.hasOwn(tales,route)?route:null;
}
function updatePage(){
  clearTimeout(timer);
  hideInvite();
  const key=location.pathname+location.hash, previousKey=routeKey, previousNearby=nearby;
  routeKey=key;
  if (previousKey!==key) manualStoryChoice=false;
  nearby=resolvePlace();
  if (nearby && (previousKey!==key || previousNearby!==nearby)) chatSeen.set(nearby, ((chatSeen.get(nearby) ?? -1)+1) % (nearby==="linea"?1:tales[nearby][2].length));
  place=nearby || "accueil";
  $("story-choice").value=place;
  const ownFiche=spa && /^#fiche\/personnage-?gideon(?:\/|\?|$)/i.test(location.hash);
  $("greeting").textContent=ownFiche?"Je te laisse lire ma fiche. Dans le carnet, je préfère te parler des Deux Rives.":nearby==="linea"?"Ah. La Linea. Le coin de mon cousin. On est sûrs de ne pas s’être trompés de page ?"
    :nearby==="verdeline"?"Bienvenue chez moi ! J’ai commencé une carte des raccourcis de Vert-Bois-Rives. Le problème, c’est que j’adore tellement mes détours que je les ai tous gardés."
    :normalGreeting;
  $("chatter").hidden=!nearby;
  if (nearby) {
    const [,body]=tales[nearby][2][chatSeen.get(nearby)??0];
    $("chatter-text").textContent=body;
  }
  $("village-detour").hidden=nearby!=="linea";
  $("village-detour").href=toUrl(tales.verdeline[1]);
  if (!$("story").hidden) renderTale();
  if (!nearby || shown || Math.random() > (nearby==="verdeline"?.62:.38)) return;
  timer = setTimeout(() => {
    if (shown || !panel.hidden || document.hidden || !isAvailable()) return;
    shown = true;
    try { sessionStorage.setItem("ldr-guide-rumour","shown"); } catch {}
    $("read-invite").textContent=nearby==="linea"?"✦ Et si on allait plutôt chez moi… ?"
      :nearby==="verdeline"?"✦ Attends, j’en ai une bonne sur mon village !"
      :"✦ Une rumeur du coin à te raconter…";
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
  else if(presentedKey!==routeKey || $("thread").childElementCount<=3) {
    $("thread").scrollTop=0;
    presentedKey=routeKey;
  }
}
function open(mode="guide"){
  if (!isAvailable()) return;
  clearTimeout(timer);hideInvite();syncViewport();
  panel.hidden=false;launcher.hidden=true;
  if(!fullReady)loadMore();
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
  const [label,href,stories]=tales[place];
  const i=taleCursor.get(place) || 0;
  const [title,body]=stories[i];
  $("tale-title").textContent=title;
  $("tale-body").textContent=body;
  const redirect=place==="linea" && i===0;
  const link=$("tale-link");
  link.textContent=redirect?"Aller à Vert-Bois-Rives ↗":"Explorer : "+label+" ↗";
  link.href=toUrl(redirect?tales.verdeline[1]:href);
  $("next-story").hidden=stories.length<2;
  $("story-count").textContent=stories.length>1?"Histoire "+(i+1)+" sur "+stories.length:"";
  $("story-count").style.fontSize=".8rem";
}
let factRequest, lastFactSubject;
function loadFacts(){
  if(!factRequest) factRequest=fetch("/assets/mini-gideon/facts.json?v=1",{credentials:"same-origin"})
    .then(r=>{if(!r.ok)throw Error();return r.json()})
    .catch(()=>{factRequest=null;return null;});
  return factRequest;
}
const factIntents=[
 ["lieu_naissance", /\b(?:ou .*\b(?:ne|nee)|lieu de naissance|ville natale|ou est ne[e]?)\b/],
 ["repos", /\b(?:repos electoral|repos)\b/],
 ["restitution", /\b(?:restitu\w*|rend(?:u|re|it)? les terres|rendu leurs terres)\b/],
 ["naufrage", /\bnaufrage\b/],
 ["evacuation", /\b(?:evacu\w*|refug\w*|exode|a mis les habitants a l abri)\b/],
 ["destination", /\b(?:pelerinage|pelerins|destination|ou (?:allait|se rendait|voulait aller))\b/],
 ["restitution", /\b(?:rendu la ville|redonne les terres)\b/],
 ["taille", /\b(?:taille|combien (?:mesure|fait)|mesure combien|hauteur|grand(?:e)? comment|fait combien|mesure t il|mesure t elle|mesurait)\b/],
 ["age", /\b(?:age|quel age|combien d annees a|a combien d annees)\b/],
 ["poids", /\b(?:poids|pese|pesait)\b/],
 ["naissance", /\b(?:naissance|ne|nee)\b/],
 ["mort", /\b(?:deces|mort|morte|decede|decedee|est mort|est morte|meurt)\b/],
 ["mandat", /\b(?:mandat|depuis quand .*sherif|sherif depuis|quand .*sherif|date.*sherif|en quelle annee .*sherif|elu.*sherif|de quand a quand)\b/],
 ["parti", /\b(?:parti|etiquette|sigle|affiliation|sous quelles couleurs)\b/],
 ["terminus", /\b(?:terminus|quelles extremites)\b/],
 ["stations", /\b(?:stations|arrets)\b/],
 ["couleur", /\bcouleur\b/],
 ["districts", /\b(?:districts|nombre de districts)\b/],
 ["desserte", /\b(?:dessert|desservi\w*|quelle ligne|quel metro|metro pour)\b/],
 ["numero", /\b(?:quelle circo(?:nscription)?|numero|dans quelle circo(?:nscription)?|combien la circonscription)\b/],
 ["ville", /\b(?:quelle ville|quelle commune)\b/],
 ["fondateur", /\b(?:fondateur|fondatrice|cofondateur|qui a fonde|qui a ouvert|qui a cree|fonde par|cree par)\b/],
 ["fondation", /\b(?:fondation|origine de la ville|comment .*fond|quand .*fond|quand .*cre)\b/],
 ["ouverture", /\b(?:ouverture|quand .*ouvert|depuis quand .*ouvert)\b/],
 ["enfance", /\b(?:enfance|a grandi|grandit|ou .*grandi)\b/],
 ["origine", /\b(?:origine|originaire|d ou vient|d ou venait|racines)\b/],
 ["etudes", /\b(?:etudes|etudie|etudiait|quelle ecole|diplome)\b/],
 ["commande", /\b(?:confie|commande|demande).*\b(?:identite|refonte|logo)\b/],
 ["club", /\b(?:club|equipe de rugby)\b/],
 ["horaire", /\b(?:horaire|horaires|quelle heure|tournee|quand passe)\b/],
 ["surnom", /\b(?:surnom|sobriquet)\b/],
 ["trophee", /\b(?:trophee|recompense)\b/],
 ["vainqueur", /\b(?:gagn\w*|remport\w*|vainqueur)\b/],
 ["organisateurs", /\b(?:quels quartiers|quels cousins|qui s affronte)\b/],
 ["metier", /\b(?:metier|profession|travaille|travail|que fait|fait quoi|boulot|role|fonction|poste|job)\b/],
 ["date", /\b(?:quand|date|annee|quelle annee|en quelle annee)\b/],
];
const factFiller=new Set(("a as au aux ce cette c de des du d est etaient etait et elle fait faisait il ils l la le les en un une y n ne je tu moi me peut peux pourrais pourrais vous nous s si stp plait merci te dis sais savait svp son sa ses quel quelle quels quelles quoi combien t ca donc et e de pour on que qu a-t etait combien connais").split(" "));
function currentFactPage(db){
  const href=location.hash.match(/^#fiche\/[\w-]+/)?.[0];
  return href && db[href] ? href : null;
}
async function answerFact(q,onRoute){
  const key=norm(q);
  const intent=factIntents.find(([,re])=>re.test(key));
  if(!intent)return null;
  const contextual=lastFactSubject;
  const [kind,pattern]=intent, db=await loadFacts();
  const field=kind==="stations"&&!/\b(?:combien|nombre)\b/.test(key) ? "liste_stations" : kind;
  if(!db)return {say:"Je n’arrive pas à ouvrir mes fiches pour vérifier ce détail. Réessaie dans un instant."};
  const query=" "+key+" ";
  const names=Object.entries(db).flatMap(([href,entry])=>entry[1]
    .filter(alias=>alias.length>=2&&query.includes(" "+alias+" "))
    .map(alias=>({href,alias}))).sort((a,b)=>b.alias.length-a.alias.length);
  const longest=names[0]?.alias;
  let candidates=longest ? [...new Set(names.filter(n=>n.alias.length===longest.length).map(n=>n.href))] : [];
  // An explicit choice of field can distinguish a territory from its historical
  // dossier. A longer name always takes precedence over a related shorter name.
  const have=candidates.filter(h=>db[h][2][field]);
  if(have.length===1)candidates=have;
  if(candidates.length>1){
    const same=candidates.every(h=>db[h][2][field]&&db[h][2][field]===db[candidates[0]][2][field]);
    if(same)candidates=candidates.slice(0,1);
    else return {say:"J’ai plusieurs fiches qui correspondent. Laquelle as-tu en tête ?",links:candidates.slice(0,3).map(href=>({href,title:db[href][0],desc:"Consulter la fiche"}))};
  }
  if(!candidates.length){
    const residual=key.replace(pattern," ").trim().split(/\s+/).filter(w=>w&&!factFiller.has(w));
    if(!residual.length){
      const implied=contextual||(routeKey===onRoute&&currentFactPage(db));
      if(implied)candidates=[implied];
    }
  }
  if(!candidates.length)return {say:"Je n’ai pas trouvé ce détail dans mes fiches. Tu peux préciser le nom du personnage, du lieu ou de la ligne ?"};
  const href=candidates[0], [title,,facts]=db[href];
  if(routeKey===onRoute) lastFactSubject=href;
  // A year qualifier should not silently be ignored for dated occasions.
  const specifiedYear=key.match(/\b(?:19|20)\d{2}\b/)?.[0];
  const restricted=field==="taille"&& /\b(?:\d+ ans|enfant|adolescent)\b/.test(key) || ["stations","liste_stations"].includes(field)&& /\bentre\b/.test(key);
  const measurementsWithObject=field==="taille"&&/\b(?:bonnet|chapeau|chaussure|bottes?|vestes?|manteau|maison|replique|portrait|photo|statue|main|pieds?)\b/.test(key);
  const ageAtMoment=field==="age"&&/\b(?:quand|lors|au moment|a son mariage|s est marie)\b/.test(key);
  const ans=!restricted&&!measurementsWithObject&&!ageAtMoment&&facts[field];
  const incompatible=specifiedYear&&ans&&["age","parti","numero","vainqueur","date"].includes(field)&&
    /\b(?:19|20)\d{2}\b/.test(ans)&&!ans.includes(specifiedYear);
  return {verified:Boolean(ans&&!incompatible),restricted:Boolean(restricted||incompatible),say:ans&&!incompatible ? ans : "Je n’ai pas trouvé de réponse sûre à ce détail dans mes fiches.",links:[{href,title,desc:ans&&!incompatible?"Fiche source":"Consulter la fiche"}]};
}

let publicRequest;
function publicSources(){
  if(window.ldrGuideSources)return Promise.resolve(window.ldrGuideSources());
  if(publicRequest)return publicRequest;
  publicRequest=new Promise(resolve=>{
    let frame, timer;
    function done(value){
      clearTimeout(timer);
      removeEventListener("ldr:guide-sources-ready",local);
      removeEventListener("message",remote);
      frame?.remove();
      resolve(value);
    }
    function local(){done(window.ldrGuideSources?.()||null);}
    function remote(e){
      if(e.origin!==location.origin||e.source!==frame?.contentWindow||e.data!=="ldr:guide-sources-ready")return;
      try{done(frame.contentWindow.ldrGuideSources?.()||null);}catch{done(null);}
    }
    timer=setTimeout(()=>done(null),11000);
    if(spa)addEventListener("ldr:guide-sources-ready",local,{once:true});
    else{
      addEventListener("message",remote);
      frame=document.createElement("iframe");
      frame.hidden=true;frame.tabIndex=-1;frame.title="Sources publiques de Mini Gidéon";
      frame.src="/?guide-sources=1";
      document.body.append(frame);
    }
  }).then(value=>{if(!value)publicRequest=null;return value;});
  return publicRequest;
}

const genericWords=new Set([...factFiller,...("quelle quel quoi qui qu est ce pourquoi comment quand ou dont que ont sont sont sera seraient dit dis donne raconter trouve indiquer savoir directement nom s appelle appelais appellent connu connais connue info propos peux peut etait avait a t parle parler apprendre press precis info infos informations exactement vraiment detail sujet personnage lieu ville fiche public publiques dans site cites presente plein environ peu tres avait ete etre quoi sur dire service donne donne moi autre annees annee date plus fois premier premiere premieres premiers").split(" ")]);
const synonymGroups=[
 ["bateau","embarcation","navire","barque","canot","chaloupe"],
 ["adjoint","adjoints","assesseur"],["surnom","sobriquet","alias"],
 ["naissance","natal","natale","naquit","nee","ne"],["deces","mort","morte","decede","mourut","meurt"],
 ["travail","profession","metier","boulot","fonction","job"],
 ["ecole","etudes","etudie","etudier","diplome"],
 ["suffixe","sigle","acronyme","abreviation"],["creer","cree","cree","creation","fonde","fondation","fondateur","fondatrice"],
 ["invente","invention","inventeur","imagine","inventrice"],
 ["tournee","horaires","horaire"],["sherif","sheriff"],
 ["enfants","enfant","fille","fils"],["epouse","mari","mariee","mariage","femme","epoux","marie"],
 ["prison","detention","detenu","captivite"],["metro","metropolitain"],
 ["pont","passerelle"],["ouvert","ouverture","inaugure","inauguration"],["restitue","restitution","rend","rendu","redonne"],
 ["tour","tower"],["cout","prix","coute","tarif"],["populaire","habitants","population"],["hauteur","taille","mesure"],
 ["poids","pese","pesait"],["couleur","teinte"],["palais","chateau"]
];
const lemma=new Map(synonymGroups.flatMap(group=>group.map(w=>[w,group[0]])));
const wordRoot=w=>lemma.get(w)||(w.length>4?w.replace(/(?:s|x)$/,""):w);
const wordsOf=text=>norm(text).split(" ").filter(Boolean);
const glossWords=text=>wordsOf(text).filter(w=>w.length>=2&&!genericWords.has(w)).map(wordRoot);
const dateRe=/\b(?:10|11|12|13|14|15|16|17|18|19|20)\d{2}\b/;
const specificity={
 taille:/\b(?:\d{1,3}\s*(?:centimetres?|cm)\b|[12]\s+(?:m|metres?)\b|[12]\s*m\s*\d\d\b|(?:son |un |d[eu] )metre [a-z]+|deux metres)\b/,
 poids:/\b\d+(?: \d+)?\s*(?:kg|kilogrammes?|tonnes?)\b/,
 age:/\b(?:\d{1,3}|dix|vingt|trente|quarante|cinquante|soixante|septante|octante|nonante)(?: \w+)? ans?\b/,
 naissance:/\b(?:est ne|est nee|naquit|naissance)\b/,
 lieu_naissance:/\b(?:ne[e]? (?:a|aux|au|dans|sur|en [a-z])|ville natale|lieu de naissance)\b/,
 mort:/\b(?:meurt|mort[e]?|deces|decede[e]?|mourut|disparait|ne survit pas)\b/,
 prix:/\b\d+(?: \d+)?\s*(?:euros?|ducats?|lucullins?)\b/,
 population:/\b\d+(?: \d{3})*\s*(?:habitants|personnes)\b/,
 distance:/\b\d+(?: \d+)?\s*(?:km|kilometres?|metres?)\b/,
 secteur:/\b(?:quartier|village|rue|place|commune|ile|circonscription|district|au nord|au sud)\b/
};
const moreIntents=[
 ["prix",/\b(?:prix|tarif|cout|coute)\b/],["population",/\b(?:population|combien d habitants)\b/],
 ["distance",/\b(?:distance|longueur|a combien de kilometres)\b/],["secteur",/\b(?:ou se trouve|ou est situe|situe ou|dans quel quartier)\b/]
];
const hintTerms={
 taille:["taille"],poids:["poids"],age:["ans"],naissance:["naissance"],lieu_naissance:["naissance"],
 mort:["deces"],fondateur:["creer"],fondation:["creer"],metier:["travail"],etudes:["ecole"],surnom:["surnom"],
 ouverture:["ouvert"],origine:["originaire"],enfance:["grandi","enfance"],prix:["cout"],population:["populaire"],
 distance:["distance","kilometre"],secteur:["quartier","village","ile"],mandat:["mandat"],desserte:["metro"],
 repos:["repos"],restitution:["restitue"],horaire:["tournee"],trophee:["trophee"],date:[],
};
const directQuery=key=>/^(?:et |combien |quel |quelle |quels |quelles |qui |que |quand |comment |pourquoi |ou |est ce |d ou |parle moi de |dis moi |tu sais )/.test(key);
const searchNavigation=key=>/^(?:lien|page|fiche|ouvrir|montre(?: moi)? (?:la fiche|la page)|ou (?:lire|trouver)|ou voir (?:la fiche|la page))\b/.test(key);
const sentenceSplitter=typeof Intl.Segmenter==="function"?new Intl.Segmenter("fr",{granularity:"sentence"}):null;
const sentences=text=>{
  const clean=text.replace(/\s+/g," ").trim();
  return sentenceSplitter?[...sentenceSplitter.segment(clean)].map(x=>x.segment.trim()):clean.split(/(?<=[.!?])\s+/);
};
const rareSubjectStops=new Set("lucullus rives histoire culture atlas metro ligne gare programme election parti circonscription district principaute ville monde quartiers fleuve centre bataille".split(" "));
let corpusRef, enrichedCorpus;
function prepareCorpus(rows, hand){
  if(corpusRef===rows)return enrichedCorpus;
  corpusRef=rows;
  const drafts=rows.map(([href,title,aliases,blocks])=>{
    const display=title.replace(/^\s*\d{1,2}\s+[–—.-]\s*/,"");
    const bare=display.replace(/\s*\([^)]{2,24}\)\s*$/,"");
    const simple=bare.replace(/^(?:la |le |les |l[’'])/i,"");
    const nick=[...display.matchAll(/[«“]([^»”]+)[»”]/g)].map(x=>x[1]);
    const mainAliases=[title,display,bare,simple,...aliases,...nick,...(hand?.[href]?.[1]||[])];
    if(/^Réseau .+ [—–]/.test(title))mainAliases.push(title.split(/ [—–] /)[0]);
    const venues=new Set();
    if(/^\d{1,2}\s+[–—.-]/.test(title))for(const [section,line] of blocks){
      const label=line.match(/^Ville [—–] (.+)$/i)?.[1];
      if(label&&label!=="Lucullus-les-Deux-Rives")venues.add(norm(label));
      if(/\b(?:quartiers|localites) et lieux recenses\b/.test(norm(section))&&line.length>=5&&line.length<=75&&!/[.:!?]/.test(line))venues.add(norm(line));
    }
    const primary=new Set(mainAliases.map(norm).filter(x=>x.length>=2));
    return {href,title,blocks,primary,venues,names:new Set([...primary,...venues]),kind:href.startsWith("#fiche/personnage-")||aliases.length?"personne":"fiche"};
  });
  const firsts=new Map();
  for(const d of drafts)if(d.kind==="personne"){
    const first=norm(d.title).split(" ")[0];
    if(first.length>=3&&!rareSubjectStops.has(first))firsts.set(first,firsts.has(first)?null:d);
  }
  for(const [first,d] of firsts)if(d){d.names.add(first);d.primary.add(first);}
  return enrichedCorpus=drafts;
}
function makePassages(doc){
  if(doc.passages)return doc.passages;
  return doc.passages=doc.blocks.flatMap(([section,block],bi)=>{
    if(!block||/^https?:|^www\./i.test(block))return [];
    const ss=sentences(block), head=new Set(glossWords(section));
    const qualifier=ss[0]&&/\b(?:legende|tradition|selon|aurait|rumeur|dit on|on raconte|incertain|temoignages|contest|non confirme|projet)\b/.test(norm(ss[0]));
    return ss.flatMap((s,si)=>{
      if(s.length>530||s.length<13)return [];
      if(/^(?:en savoir plus|consulter|source|retour|fichier|lien|voir aussi|a renseigner)\b/.test(norm(s)))return [];
      const before=si>0&&qualifier?ss[0]:"";
      const full=before&&before.length+s.length<520?before+" "+s:s;
      return [{s,full,next:ss[si+1]||"",head,terms:new Set(glossWords(s)),raw:norm(s),bi,si}];
    });
  });
}
function showSource(doc,say){
  return {say,links:[{href:doc.href,title:doc.title,desc:say.startsWith("Je n’ai")?"Consulter la fiche":"Fiche source"}]};
}
function usable(p,field,key,explicit, anchors){
  if(!p)return false;
  const rule=specificity[field];
  if(rule&&!rule.test(p.raw))return false;
  if(field==="taille"&&/\b(?:\d+ ans|enfant|adolescent)\b/.test(key)&&!/\b(?:enfant|adolescent)\b/.test(p.raw))return false;
  if(["date","mandat","naissance","mort","ouverture"].includes(field)&&
      /\b(?:quand|date|annee|depuis|ne|deces)\b/.test(key)&&!dateRe.test(p.raw)&&!/\b(?:inconnu|inconnue|non etablie|pas connue)\b/.test(p.raw))return false;
  if(field==="naissance"&&explicit&&/\b(?:fils|fille|enfants|pere|mere)\b/.test(p.raw.split(/\b(?:est ne|est nee|naquit|naissance)\b/)[0])&&!anchors.some(t=>wordsOf(p.raw.split(/\b(?:est ne|est nee|naquit|naissance)\b/)[0]).includes(t)))return false;
  return true;
}
async function answerCorpus(q,onRoute,hand){
  const key=norm(q);
  if(searchNavigation(key))return null;
  const isQuestion=q.includes("?")||directQuery(key);
  const knownIntent=[...moreIntents,...factIntents].find(([,re])=>re.test(key));
  const field=knownIntent?.[0];
  const seekingNames=/^(?:qui sont|quels sont|quelles sont|comment s appelle|comment s appellent|quel est le nom)\b/.test(key);
  const rows=await publicSources();
  if(!rows)return isQuestion||field?{say:"Je n’arrive pas à ouvrir mes fiches publiques pour vérifier. Réessaie dans un instant."}:null;
  const corpus=prepareCorpus(rows,hand), query=" "+key+" ";
  const matches=corpus.flatMap(d=>[...d.names].filter(n=>query.includes(" "+n+" ")).map(n=>({doc:d,n})))
    .sort((a,b)=>b.n.length-a.n.length);
  const matchedName=matches[0]?.n;
  let docs=matchedName?[...new Map(matches.filter(m=>m.n===matchedName).map(m=>[m.doc.href,m.doc])).values()]:[];
  let residual=matchedName?query.replace(" "+matchedName+" "," ").trim():key;
  const knownShip=/\b(?:bateau|embarcation|navire|barque)\b/.test(residual);
  const focus=glossWords(residual);
  const residualWithoutIntent=glossWords(knownIntent?residual.replace(knownIntent[1]," "):residual);
  const route=location.hash.match(/^#fiche\/[\w-]+/)?.[0];
  const followup=routeKey===onRoute&&(lastFactSubject||route)&&!docs.length&&
    (/^(?:et |son |sa |ses |il |elle )/.test(key)||(!residualWithoutIntent.length&&Boolean(field)));
  if(followup)docs=corpus.filter(d=>d.href===(lastFactSubject||route));
  // A root title alone, or a request to introduce the entity, gets its own lead.
  const overview=!field&&Boolean(matchedName)&&(!focus.length||/^(?:qui est|qu est ce que|parle moi (?:de|du|des)|presente moi)\b/.test(key)&&focus.every(w=>["presente","definition"].includes(w)));
  if(!isQuestion&&!field&&!overview&&!focus.length)return null;
  if(!isQuestion&&!field&&!matchedName)return null;
  const local=docs.length>0;
  if(!local&&focus.length<2)return isQuestion?{say:"Je n’ai pas trouvé ce détail. Quel personnage, lieu ou événement as-tu en tête ?"}:null;
  const explicit=!!matchedName;
  if(overview&&docs.length===1){
    const doc=docs[0], lead=makePassages(doc).filter(p=>p.s.length>34&&!/^(?:circonscription \d+|edition |statut )/i.test(p.s));
    const hit=doc.primary.has(matchedName)?lead[0]:lead.find(p=>(" "+p.raw+" ").includes(" "+matchedName+" "));
    if(hit){if(routeKey===onRoute)lastFactSubject=doc.href;return showSource(doc,hit.full);}
  }
  const scores=[];
  const primary=new Set(residualWithoutIntent.length?residualWithoutIntent:focus);
  const hints=hintTerms[field]||[];
  const requiredYear=(key.match(dateRe)||[])[0];
  const locationName=n=>n.length>=3&&!rareSubjectStops.has(n);
  for(const doc of local?docs:corpus){
    const ranked=[];
    const nameTokens=(matchedName||norm(doc.title)).split(" ").filter(locationName);
    for(const p of makePassages(doc)){
      if(!usable(p,field,key,explicit,nameTokens))continue;
      if(requiredYear&&!wordsOf(p.raw).includes(requiredYear))continue;
      const hits=[...primary].filter(t=>p.terms.has(t));
      const headHits=[...primary].filter(t=>p.head.has(t)&&!p.terms.has(t));
      const hint=hints.some(t=>p.terms.has(wordRoot(t))||p.head.has(wordRoot(t)));
      const isGenericField=Boolean(field)&&!residualWithoutIntent.length;
      const numeric=Boolean(specificity[field])||field==="date"&&dateRe.test(p.raw);
      if(!local&&(hits.length<2||hits.length<Math.ceil(primary.size*.67)))continue;
      if(local&&!isGenericField&&(hits.length<1||hits.length+headHits.length<Math.ceil(primary.size*.67)))continue;
      if(local&&isGenericField&&!hint&&!numeric&&!hits.length&&!headHits.length)continue;
      let score=hits.length*5+headHits.length*2+(hint?2:0)+(numeric?2:0)+(p.bi<3?0.6:0);
      if(nameTokens.some(n=>wordsOf(p.raw).includes(n)))score+=1.3;
      if(matchedName&&(" "+p.raw+" ").includes(" "+matchedName+" "))score+=1.5;
      if(field==="lieu_naissance"&&/\b(?:est ne|est nee|naquit)\b/.test(p.raw))score+=5;
      if(/^(?:en bref|rep[eè]res)/i.test(doc.blocks[p.bi]?.[0]||""))score+=.4;
      if(knownShip&&/\b(?:il a garde|est baptise|sa petite embarcation|s appelait|son .* s appelle|nomme)\b/.test(p.raw))score+=2;
      if(seekingNames&&/\([A-ZÀ-Ü][^)]{4,70}\)/.test(p.s))score+=2.5;
      if(seekingNames&&/^(?:les premier(?:s|es) sont|il s agit de|ce sont|ils s appellent|elles s appellent|on y trouve)\b/.test(norm(p.next)))score+=3;
      if(p.s.length<22)score-=1.5;
      ranked.push({p,score,doc});
    }
    ranked.sort((a,b)=>b.score-a.score);
    if(ranked.length)scores.push(ranked[0]);
  }
  scores.sort((a,b)=>b.score-a.score);
  const best=scores[0];
  if(!best||!local&&scores[1]&&best.score-scores[1].score<2&&best.p.s!==scores[1].p.s){
    if(docs.length===1){
      if(routeKey===onRoute)lastFactSubject=docs[0].href;
      return showSource(docs[0],"Je n’ai pas trouvé de réponse sûre à ce détail dans mes fiches.");
    }
    const shortlist=docs.length?docs:scores.slice(0,3).map(x=>x.doc);
    return {say:shortlist.length>1?"Plusieurs fiches en parlent. Laquelle as-tu en tête ?":"Je n’ai pas trouvé de réponse sûre à ce détail dans mes fiches.",links:shortlist.slice(0,3).map(doc=>({href:doc.href,title:doc.title,desc:"Consulter la fiche"}))};
  }
  if(routeKey===onRoute)lastFactSubject=best.doc.href;
  const continuation=seekingNames&&best.p.next.length&&best.p.full.length+best.p.next.length<380&&/^(?:les premier(?:s|es) sont|il s agit de|ce sont|ils s appellent|elles s appellent|on y trouve)\b/.test(norm(best.p.next));
  return showSource(best.doc,best.p.full+(continuation?" "+best.p.next:""));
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
async function ask(raw,navigationShortcut=false){
  const q=raw.trim().slice(0,140);
  if(!q)return;
  const thread=$("thread"), user=document.createElement("p"), response=document.createElement("div");
  user.className="msg you";user.textContent=q;
  response.className="msg";
  thread.append(user,response);
  const localRequest=/^(?:raconte(?: moi)? )?(?:une |une autre |l |l histoire de cette page |encore une |une petite )?(?:histoire|anecdote|rumeur)(?: (?:d ici|ici|du coin|sur cette page|de cette page|stp|s il te plait))*$|^(?:raconte(?: moi)? )?(?:cette page|ce lieu|ce personnage|une autre|encore)$/.test(norm(q));
  if(localRequest){
    const stories=nearby && tales[nearby][2];
    if(stories){
      const k=((chatSeen.get(nearby)??-1)+1)%stories.length;
      chatSeen.set(nearby,k);
      const note=document.createElement("small"), text=document.createElement("p");
      note.textContent="Anecdote inventée"; text.textContent=stories[k][1];text.style.margin=".35em 0 0";
      response.append(note,text);
      if(nearby==="linea")addResult(response,{title:"On va plutôt chez moi ?",desc:"Vert-Bois-Rives",href:tales.verdeline[1]});
    }else{
      response.textContent="Pas de récit sur cette page. Essaie une circonscription ou une fiche du glossaire : j’ai de quoi te faire prendre un détour.";
    }
  }else{
    const previousRoute=routeKey;
    const quick=navigationShortcut?null:await answerFact(q,previousRoute);
    const fact=navigationShortcut||quick?.verified||quick?.restricted?quick:
      await answerCorpus(q,previousRoute,await loadFacts())||quick;
    if(fact){
      response.textContent=fact.say;
      (fact.links||[]).forEach(result=>addResult(response,result));
    }else{
      const found=find(q);
      response.textContent=found.length ? found[0].say || "Voilà des fiches qui pourraient t’aider." :
        "Je n’ai pas trouvé cette fiche. Essaie le nom d’un lieu, d’une ligne ou d’un personnage.";
      if(found.length)found.forEach(result=>addResult(response,result));
      else addResult(response,{title:"Ouvrir l’encyclopédie",desc:"Recherche complète sur LDR.world.",href:"#encyclopedie"});
    }
  }
  while(thread.childElementCount>25)thread.children[3]?.remove();
  thread.scrollTop=thread.scrollHeight;
}
$("panel-title").tabIndex=-1;
launcher.addEventListener("click",()=>open());
$("close").addEventListener("click",()=>close());
$("guide-tab").addEventListener("click",()=>setMode("guide"));
$("story-tab").addEventListener("click",()=>setMode("story"));
$("dismiss").addEventListener("click",hideInvite);
$("read-invite").addEventListener("click",()=>{
  if(nearby){place=nearby;$("story-choice").value=place;}
  open("guide");
  $("thread").scrollTop=0;
});
$("story-choice").addEventListener("change",e=>{manualStoryChoice=true;place=e.target.value;renderTale()});
$("next-story").addEventListener("click",()=>{
  taleCursor.set(place,((taleCursor.get(place)||0)+1)%tales[place][2].length);
  renderTale();
});
$("ask").addEventListener("submit",e=>{e.preventDefault();ask($("question").value);$("question").value=""});
root.querySelectorAll("[data-ask]").forEach(b=>b.addEventListener("click",()=>ask(b.dataset.ask,true)));
root.addEventListener("click",e=>{if(e.target.closest("a")&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)close(false)});
window.addEventListener("hashchange",()=>{lastFactSubject=null;updatePage()});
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
if("requestIdleCallback" in window)window.requestIdleCallback(loadMore,{timeout:1600});
else setTimeout(loadMore,450);

})();
