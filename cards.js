const CATS = {
  humour: ['laugh', 'Humour', 'yellow'],
  amitie: ['users', 'Amitié & relations', 'blue'],
  defis: ['bolt', 'Défis amusants', 'orange'],
  soi: ['brain', 'Connaissance de soi', 'violet'],
  perso: ['eye', 'Questions personnelles', 'mint'],
  amour: ['heart', 'Amour & romance', 'pink'],
  couple: ['spark', 'Couple & complicité', 'rose'],
  audacieux: ['flame', 'Audacieux', 'red'],
  mine: ['cards', 'Mes cartes', 'purple']
};

const LV = ['Doux', 'Moyen', 'Audacieux'];

const COL = [
  '#E85D93',
  '#8e44ad',
  '#e67e22',
  '#16a085',
  '#2980b9',
  '#c0392b',
  '#d35400',
  '#5b6abf'
];

// Format : [catégorie, type ('a' = action, 'v' = vérité), niveau (1..3), texte]
const D = [
  // Amour et romance
  ['amour', 'v', 1, 'Quel est ton plus beau souvenir avec la personne qui t’a le plus fait rêver ?'],
  ['amour', 'v', 1, 'Qu’est-ce que tu aimes le plus chez moi ?'],
  ['amour', 'v', 1, 'As-tu déjà eu un vrai coup de foudre ? Raconte ce que tu as ressenti.'],
  ['amour', 'v', 2, 'À quel moment as-tu compris que tu étais amoureux(se) pour la première fois ?'],
  ['amour', 'v', 2, 'Donne le prénom de la personne qui te plaît ou qui fait battre ton cœur.'],
  ['amour', 'v', 2, 'Est-ce que je te plais vraiment ?'],
  ['amour', 'v', 3, 'Quel geste d’affection te fait fondre immédiatement ?'],
  ['amour', 'a', 1, 'Écris ou dis un compliment sincère à quelqu’un du groupe.'],
  ['amour', 'a', 1, 'Chante une chanson d’amour (ou quelques paroles) avec émotion.'],
  ['amour', 'a', 1, 'Dis un mot doux sincère à la personne de ton choix.'],
  ['amour', 'a', 2, 'Décris ton rendez-vous idéal en trois phrases, comme dans un film.'],
  ['amour', 'a', 2, 'Envoie un message d’amour ou déclare ta flamme de façon romantique.'],
  ['amour', 'a', 2, 'Écris le prénom de la personne de ton choix sur ta plus belle photo et montre-la.'],
  ['amour', 'a', 3, 'Murmure un secret doux ou un compliment à l’oreille de la personne de ton choix, avec son accord.'],

  // Couple et complicité
  ['couple', 'v', 1, 'Quelle petite habitude de ton/ta partenaire te rend heureux(se) au quotidien ?'],
  ['couple', 'v', 1, 'Quelle chanson décrit le mieux votre histoire ou votre complicité ?'],
  ['couple', 'v', 2, 'Quel projet à deux aimerais-tu réaliser cette année ?'],
  ['couple', 'v', 2, 'Quel a été le moment le plus mémorable depuis que vous êtes ensemble ?'],
  ['couple', 'v', 2, 'As-tu déjà embrassé quelqu’un en public sans te soucier du regard des autres ?'],
  ['couple', 'v', 3, 'Quelle chose aimerais-tu qu’on essaie ensemble pour sortir de la routine ?'],
  ['couple', 'a', 1, 'Dis trois choses que tu admires chez ton/ta partenaire.'],
  ['couple', 'a', 1, 'Prenez un selfie ensemble maintenant pour garder un souvenir de ce moment.'],
  ['couple', 'a', 1, 'Fais un câlin sincère de 15 secondes à ton/ta partenaire, avec son accord.'],
  ['couple', 'a', 2, 'Reproduis votre première rencontre en une minute de mime.'],
  ['couple', 'a', 2, 'Regardez-vous dans les yeux pendant 20 secondes sans rire ni détourner le regard.'],
  ['couple', 'a', 2, 'Viens près de ton/ta partenaire et embrasse-le/la tendrement, avec son accord.'],
  ['couple', 'a', 3, 'Prépare une déclaration de trente secondes et dis-la les yeux dans les yeux.'],

  // Humour
  ['humour', 'v', 1, 'Quelle est la chose la plus ridicule que tu aies faite pour impressionner quelqu’un ?'],
  ['humour', 'v', 1, 'Quelle est ta pire gaffe ou ton moment le plus gênant (mais drôle aujourd’hui) ?'],
  ['humour', 'v', 2, 'Quel est ton pire fou rire en public, à un moment où il ne fallait surtout pas rire ?'],
  ['humour', 'v', 2, 'Si ta vie était une comédie, quel en serait le titre ?'],
  ['humour', 'a', 1, 'Imite un animal jusqu’à ce que le groupe devine lequel.'],
  ['humour', 'a', 1, 'Raconte une histoire drôle ou complètement improvisée en 30 secondes.'],
  ['humour', 'a', 2, 'Raconte une blague nulle avec le plus grand sérieux possible.'],
  ['humour', 'a', 2, 'Fais une publicité télé improvisée de 20 secondes pour vendre un objet posé près de toi.'],

  // Amitié et relations
  ['amitie', 'v', 1, 'Quel est le meilleur souvenir que tu partages avec une personne présente ici ?'],
  ['amitie', 'v', 1, 'Quelle personne autour de toi te connaît le mieux, et pourquoi ?'],
  ['amitie', 'v', 2, 'Qui, dans ta vie, mérite un message de remerciement ce soir ?'],
  ['amitie', 'v', 2, 'Si on partait en voyage demain entre amis, quel serait le rôle de chacun ?'],
  ['amitie', 'a', 1, 'Fais un compliment original et sincère à chaque joueur.'],
  ['amitie', 'a', 1, 'Montre une photo mémorable de toi avec tes amis et raconte l’histoire derrière.'],
  ['amitie', 'a', 2, 'Devine le plat préféré de la personne à ta droite.'],
  ['amitie', 'a', 2, 'Porte un toast positif et drôle à tout le groupe !'],

  // Connaissance de soi
  ['soi', 'v', 1, 'Quelle qualité te définit le mieux selon toi ?'],
  ['soi', 'v', 1, 'Quel est le plus beau compliment qu’on t’ait jamais fait ?'],
  ['soi', 'v', 2, 'De quelle décision es-tu le plus fier(ère) dans ta vie ?'],
  ['soi', 'v', 2, 'Quelle chose n’as-tu jamais faite et aimerais-tu essayer un jour ?'],
  ['soi', 'v', 3, 'Quelle peur aimerais-tu enfin surmonter cette année ?'],
  ['soi', 'a', 1, 'Complète à voix haute : « Ce qui me rend unique, c’est… »'],
  ['soi', 'a', 2, 'Donne un conseil sincère à la version de toi qui avait 15 ans.'],

  // Questions personnelles
  ['perso', 'v', 1, 'Quel est ton plus grand rêve que peu de gens connaissent ?'],
  ['perso', 'v', 1, 'Imagine et pose trois questions libres à la personne de ton choix.'],
  ['perso', 'v', 2, 'Quelle chanson te rappelle un moment très fort de ta vie ?'],
  ['perso', 'v', 2, 'Quel est ton plus beau secret ou un souvenir précieux que tu gardes pour toi ?'],
  ['perso', 'v', 2, 'Quel petit défaut chez un(e) proche te fait finalement sourire ?'],
  ['perso', 'v', 3, 'Qu’est-ce que tu n’as jamais osé demander ou dire à une personne qui compte pour toi ?'],
  ['perso', 'a', 1, 'Montre la dernière photo de ta galerie qui peut être partagée et explique-la.'],
  ['perso', 'a', 1, 'Envoie ou prends une photo amusante de ce que tu es en train de faire maintenant.'],
  ['perso', 'a', 2, 'Raconte un souvenir d’enfance marquant en moins d’une minute.'],

  // Défis amusants
  ['defis', 'v', 1, 'Si tu devais jouer dans un film ou une comédie romantique, quel serait ton rôle ?'],
  ['defis', 'v', 2, 'Quel talent caché aimerais-tu maîtriser du jour au lendemain ?'],
  ['defis', 'a', 1, 'Danse pendant 15 secondes sur une chanson fredonnée par le groupe.'],
  ['defis', 'a', 1, 'Parle avec l’accent de ton choix pendant les deux prochains tours.'],
  ['defis', 'a', 1, 'Enregistre ou chante en direct le refrain de ta chanson du moment.'],
  ['defis', 'a', 2, 'Invente une mini chanson avec trois mots choisis par le groupe.'],
  ['defis', 'a', 2, 'Fais deviner un film célèbre uniquement par des gestes.'],
  ['defis', 'a', 2, 'Fais un rap ou un slam improvisé en direct (ou en vocal) sur la soirée.'],
  ['defis', 'a', 2, 'Imite avec bienveillance la démarche ou les expressions d’un autre joueur.'],

  // Audacieux (séduction, tension positive et confidences osées)
  ['audacieux', 'v', 2, 'Quelle est la chose la plus audacieuse que tu aies osé dire ou faire pour séduire quelqu’un ?'],
  ['audacieux', 'v', 2, 'As-tu déjà embrassé quelqu’un dès le premier rendez-vous ?'],
  ['audacieux', 'v', 2, 'Quelle tenue ou quel parfum te fait immédiatement craquer chez l’autre ?'],
  ['audacieux', 'v', 3, 'Quel fantasme de soirée ou de rendez-vous romantique avoues-tu rarement ?'],
  ['audacieux', 'v', 3, 'Comment s’est passé ton premier baiser vraiment inoubliable ?'],
  ['audacieux', 'v', 3, 'Quelle partie du visage ou du corps attire le plus ton regard chez la personne qui te plaît ?'],
  ['audacieux', 'v', 3, 'Es-tu plutôt doux(ce) et patient(e), ou passionné(e) et spontané(e) dans l’intimité ?'],
  ['audacieux', 'v', 3, 'Que ferais-tu si je te prenais par la taille ou si je te caressais la joue maintenant ?'],
  ['audacieux', 'v', 3, 'As-tu déjà envoyé un message très osé que tu as totalement assumé ensuite ?'],
  ['audacieux', 'a', 2, 'Fais ton regard le plus séducteur pendant cinq secondes vers la personne de ton choix.'],
  ['audacieux', 'a', 2, 'Décris en une phrase ce qui te fait le plus craquer chez la personne en face de toi.'],
  ['audacieux', 'a', 3, 'Fais un massage des épaules ou des mains de 30 secondes à la personne de ton choix, avec son accord.'],
  ['audacieux', 'a', 3, 'Prends une pose de mannequin ou très charismatique et tiens-la 10 secondes.'],
  ['audacieux', 'a', 3, 'Approche-toi et dis à l’oreille de la personne de ton choix ce que tu aimes chez elle, avec son accord.'],
  ['audacieux', 'a', 3, 'Lance un défi charme à la personne en face de toi, qu’elle peut refuser sans explication.']
];
