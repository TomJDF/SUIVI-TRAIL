/* Le plan de saison (fixe). Les données réalisées sont dans data.json. */
/* sem : [km max, D+ max, répartition en km]. Séances fixes de Tom : mardi 10 km, jeudi 6 à 8 km. La somme des séances = le max de la semaine.
   Durées de montagne : (km + D+/100) / 9 à l'heure, pauses courtes comprises (repère : ses sorties faciles à 145 de FC). Séances solo : en côte. */
const PHASES = [
  { id:'pre', name:'Avant le plan', c:'--pr', start:'2026-09-28', end:'2026-10-25', km:[0,0], dp:[0,0], pre:true,
    sub:'Les 4 semaines qui ont lancé la saison',
    week:[],
    focus:['Vameval : FC max 181, VMA 17,5-18 km/h','U Periplu : 16e sur 114, 91 % de FC max pendant 1h45','Point de départ : environ 35 km et 1 200 m de D+ par semaine'],
    races:['pv5k','periplu'] },
  { id:'nov', name:'Bloc novembre', c:'--p0', start:'2026-10-26', end:'2026-11-29', km:[30,40], dp:[1000,1800],
    sub:'30-40 km/sem · San Parteu le 29/11',
    week:[['Lun','Renfo kiné (programme du cycle)'],['Mar','GUMP, footing sous 141'],['Mer','CAB : côtes, pas de sprint'],['Jeu','Renfo kiné (programme suivant)'],['Ven','Footing 40 min sous 141'],['Sam','Sortie montagne'],['Dim','Repos ou marche']],
    focus:['Aine : plus rien depuis début novembre, dossier classé le 12/11','Calvi : sub 1h, montée de départ à 170-173, pas de sprint final','14-15/11 : reco du San Parteu ou deux tours de Zucca','San Parteu : FC moyenne 158-162, 165 max en montée, bâtons, 60 g de glucides par heure','San Parteu, matériel obligatoire : 1 L d\'eau, veste à capuche, couverture de survie, sifflet, téléphone, gobelet, réserve alimentaire','San Parteu : ravitos aux km 10,3 et 15,8 · barrière au sommet à 12h30'],
    races:['calvi','parteu'] },
  { id:'recup', name:'Récup', c:'--pr', start:'2026-11-30', end:'2026-12-13', km:[25,25], dp:[500,500],
    sub:'Footings courts, randos, point aine et dos',
    week:[['Lun','Renfo léger'],['Mar','GUMP tranquille'],['Mer','Footing ou vélo'],['Jeu','Mobilité'],['Ven','Repos'],['Sam','Rando'],['Dim','Libre']],
    focus:['Faire le point sur l\'aine et le dos','Rien d\'intense, on recharge'],
    races:['borgo'] },
  { id:'base', name:'Base hiver', c:'--p1', start:'2026-12-14', end:'2027-02-14', km:[23,38], dp:[650,1300],
    sub:'23 → 38 km/sem max à partir du 4/01 · le renfo revient',
    week:[['Lun','Renfo P1, léger si montagne la veille'],['Mar','GUMP, footing sous 141'],['Mer','Renfo P3 léger, pas de course (P2 quadri le 03/02)'],['Jeu','GUMP fractionné ou côtes, la séance dure'],['Ven','Repos ou mobilité (première séance solo le 12/02)'],['Sam','Montagne douce 1h20 → 2h30, samedi ou dimanche selon la météo'],['Dim','Repos, ou la montagne']],
    focus:['Une seule séance dure : le jeudi avec GUMP, fractionné ou côtes selon le groupe. La séance solo du vendredi arrive quand la semaine approche 40 km, le 12/02','Mardi 10 km et jeudi 6-8 km ne bougent pas : c\'est la sortie du week-end qui fait monter le total, puis la 4e séance à partir du 12/02','Priorité : deux renfos par semaine, c\'est ce qui tient le dos','Les semaines du 4 et du 11/01 restent douces : décembre a été presque vide. La vraie montée commence le 18/01','Trail Blanc du 31/01 en séance de qualité : pas d\'objectif de chrono','Repère Corte : sub 13h ≈ 57,6 sur Betrail (Restonica 2026). Toi : 55,5 à San Parteu → il faut +2 points d\'ici juillet','Chantiers de San Parteu : mollets et force en montée, relancer en courant après une montée raide'],
    sem:[[10,450,'Fin de maladie'],
      [7,0,'Noël'],
      [26,1500,'Vacances : trail et rando'],
      [23,650,'Reprise. Mardi 10 · jeudi 6, à moitié · montagne 7 (1h20)'],
      [28,850,'Mardi 10 · jeudi 7 · montagne 11 (2h)'],
      [31,1150,'Mardi 10 · jeudi 7 · montagne 14 (2h30)'],
      [28,750,'Mardi 10 · jeudi sauté · Trail Blanc dimanche 18'],
      [26,750,'Semaine allégée. Mardi 10 · jeudi 6 facile · montagne 10 (1h45)'],
      [38,1300,'On passe à 4 séances. Mardi 10 · jeudi 7 facile · vendredi solo 7 : 6 × 2 min, la première · montagne 14 (2h30)']],
    races:['cross','blanc','mandria'] },
  { id:'constr', name:'Construction', c:'--p2', start:'2027-02-15', end:'2027-04-11', km:[42,57], dp:[1600,2400],
    sub:'42 → 57 km/sem max · côtes en solo le vendredi · sorties longues jusqu\'à 5h30',
    week:[['Lun','Renfo P1, léger si montagne la veille'],['Mar','GUMP, footing sous 141'],['Mer','Renfo P3 ou P2 quadri, en alternance, pas de course'],['Jeu','GUMP facile avec le groupe'],['Ven','Séance solo en côte, la séance dure : 160-165 sur les blocs longs'],['Sam','Repos'],['Dim','Montagne douce 3h → 5h30']],
    focus:['La vraie séance se fait en solo le vendredi, le jeudi reste facile. Si le jeudi a été appuyé, le vendredi devient un footing','Montagne selon la météo, dimanche de préférence. À partir de 3h30 : le dimanche. Si elle tombe le samedi, le vendredi devient facile et la séance dure passe au jeudi ou saute','Séance solo : 20 min d\'échauffement, côte régulière, récup en trottinant dans la descente, 10 min de retour au calme. Efforts réguliers, jamais à fond ; la dernière au même rythme que la première','Nutrition 60-70 g/h sur chaque sortie de plus de 2h30','La plus longue sortie (5h30) tombe trois semaines avant la Gravona','Renfo quadri (P2) le mercredi 17/02, 03/03, 17/03 et 07/04, pour les descentes. Descentes de box sans charge et moitié moins au début ; on ne leste que si les jambes sont fraîches le vendredi','Une course courte remplace la séance solo du vendredi, elle ne s\'ajoute pas'],
    sem:[[42,1600,'Mardi 10 · jeudi 7 · vendredi solo 8 : 5 × 3 min · montagne 17 (3h)'],
      [45,1700,'Mardi 10 · jeudi 7 · vendredi solo 8 : 6 × 3 min · dimanche 20 (3h30)'],
      [48,1900,'Mardi 10 · jeudi 7 · vendredi solo 8 : 5 × 4 min · dimanche 23 (4h)'],
      [34,1000,'Semaine allégée. Mardi 10 · jeudi 7 · vendredi solo 6 : 5 × 1 min, simple rappel · montagne 11 (2h)'],
      [50,2000,'Mardi 10 · jeudi 7 · vendredi solo 9 : 4 × 6 min · dimanche 24 (4h15)'],
      [53,2100,'Monte, en dedans. Mardi 10 · jeudi 7 · vendredi 9 facile · samedi 14 en montagne douce (2h30) · dimanche Monte 13. Si Monte tombe ailleurs : vendredi solo 9, 4 × 8 min · dimanche 27 (4h45)'],
      [57,2400,'Le pic avant la Gravona. Mardi 10 · jeudi 7 · vendredi 9 facile (sans Monte : solo 3 × 8 min) · dimanche 31 (5h30)'],
      [37,1200,'Semaine allégée. Mardi 10 · jeudi 7 · vendredi solo 6 : 5 × 1 min, simple rappel · montagne 14 (2h30)']],
    races:['figatellu','monte'] },
  { id:'spe', name:'Spécifique', c:'--p3', start:'2027-04-12', end:'2027-06-13', km:[42,70], dp:[1500,3800],
    sub:'Gravona, deux grosses semaines en mai (70 km max), Pietralba',
    week:[['Lun','Renfo P1, 2 tours, léger si montagne la veille'],['Mar','GUMP, footing sous 141'],['Mer','Renfo P3 ou P2 quadri, léger, pas de course'],['Jeu','GUMP facile avec le groupe, ou séance solo les deux grosses semaines'],['Ven','Séance solo en côte ; repos les deux grosses semaines'],['Sam','Repos ; montagne longue les deux grosses semaines (5h, puis 6h30)'],['Dim','Montagne 2h → 3h30']],
    focus:['Gravona en gérant : répétition de la nutrition et du matériel','Pic du 17 au 23/05 : 70 km et 3 800 m de D+. Samedi 6h30 (~2 300 m) et dimanche 3h30 en rando-course (~1 000 m) autour de Corte, côtes le jeudi, footings en plus','Feu vert du pic après la semaine du 10/05 : aucun signal rouge. Sinon on refait 58 km, sans dépasser le D+ de cette semaine-là','Venaco le 8 ou 9/05 : le D+ de la semaine monte à ~2 150 m au lieu de 1 300, c\'est compensé la semaine d\'après (2 000 m au lieu de 2 700). Au moindre signal rouge après la Gravona, on ne le court pas','Renfo quadri le 05/05, puis plus avant Pietralba','Une sortie qui part vers 2h-3h du matin, à la frontale','Pietralba en contrôle, à 145-150 de FC','Pas de séance dure la semaine d\'une course ni celle d\'après'],
    sem:[[38,1200,'On baisse. Mardi 10 · jeudi 7 · vendredi solo 9 : 3 × 6 min · montagne 12 (2h)'],
      [51,2600,'Mardi 10 · jeudi sauté · Gravona dimanche 41'],
      [15,300,'Récupération. Mardi sauté · jeudi 6 facile · dimanche 9 en douceur'],
      [35,2150,'Venaco, en dedans, si dos et jambes OK après la Gravona. Mardi 10 · jeudi 6 facile · dimanche Venaco 19 (2 000 m). Sans Venaco : 34 km et 1 300 m max, montagne 17 (3h) le dimanche, jeudi 7'],
      [58,2000,'Grosse semaine 1, sans intensité après Venaco. Mardi 10 · jeudi 9 facile · samedi 27 (4h30, 1 400 m) · dimanche 12 (2h). Sans Venaco : 2 700 m max, samedi en 5h, jeudi solo 4 × 6 min'],
      [70,3800,'Grosse semaine 2, à Corte. Mardi 10 · jeudi solo 8 : 3 × 6 min · samedi 34 (6h30) · dimanche 18 (3h30)'],
      [32,900,'On baisse avant Pietralba. Mardi 10 · jeudi 7 · vendredi solo 6 : 5 × 2 min · dimanche 9 (1h30)'],
      [55,3200,'Mardi 10 · jeudi sauté · Pietralba samedi 45, en contrôle'],
      [19,600,'Récupération. Mardi sauté · jeudi 7 facile · dimanche 12 (2h)']],
    races:['gravona','venaco','pietralba'] },
  { id:'aff', name:'Affûtage', c:'--p4', start:'2027-06-14', end:'2027-07-10', km:[50,25], dp:[2400,800],
    sub:'Un dernier week-end long, puis on baisse',
    week:[['Lun','Renfo mobilité et activation'],['Mar','Footing court'],['Mer','Repos'],['Jeu','Footing court'],['Ven','Séance solo de plus en plus courte'],['Sam','Repos'],['Dim','Sortie de plus en plus courte']],
    focus:['19-20/06 : dernier week-end long, départ de nuit le samedi','Pause GUMP ensuite : coucher tôt, zéro alcool, footings seul','Matériel et nutrition figés','Dernière semaine : 4 × 30 s vives le mardi, puis repos, et grosses nuits du lundi au jeudi','Sieste le vendredi après-midi avant le départ de 2h'],
    sem:[[50,2300,'Dernier week-end long. Mardi 10 · jeudi solo 8 : 3 × 8 min, la dernière grosse · samedi 21 de nuit (4h) · dimanche 11 (2h)'],
      [38,1200,'On baisse. Mardi 10 · jeudi 7 · vendredi solo 8 : 4 × 4 min · dimanche 13 (2h15)'],
      [25,700,'Mardi 10 · vendredi solo 6 : 5 × 1 min, simple rappel · dimanche 9 (1h30)'],
      [75,4000,'Mardi 6 avec 4 × 30 s · Restonica samedi 69']],
    races:[] }
];

/* Le plan est un maximum (décidé par Tom le 30/12/2026) : quand on réduit. */
const LIMITES = {
  txt:'Calé sur le sub 13h. Chaque semaine est un maximum, km et D+ : on ne passe pas au-dessus, même en forme, et on ne rattrape jamais une semaine manquée.',
  rows:[
    ['Dos','4/10 ou plus dans la journée, deux jours de suite'],
    ['Poids','moyenne sur 7 jours en baisse, ou sous 56,5 kg'],
    ['Fatigue','VFC sous 70 trois nuits de suite, FC min au-dessus de 55, ou jambes lourdes plus de 3 jours'],
    ['Renfos','moins de deux dans la semaine (hors semaine de course)']
  ],
  un:'Un signal : la semaine suivante ne monte pas, et on refait la même séance solo.',
  deux:'Deux signaux : 30 % de moins et pas de séance dure.',
  malade:'Malade : zéro course, et on reprend à la moitié.'
};

const RACES = {
  pv5k:     { d:'2026-10-04', label:'04/10',   name:'5 km Porto-Vecchio', f:'5 km route' },
  periplu:  { d:'2026-10-18', label:'18/10',   name:'U Periplu', f:'11 km · 1 060 D+' },
  calvi:    { d:'2026-11-07', label:'07/11',   name:'Trail in Calvi', note:'objectif sub 1h', f:'Giru di a Serra · 11 km · 324 D+ · une montée de 240 m' },
  parteu:   { d:'2026-11-29', label:'29/11',   name:'San Parteu', note:'Trail di a Sant\'Andria, Felicetu · départ 9h · inscrit', f:'A Teppa di San Parteu · 23 km · 1 958 D+', key:true },
  borgo:    { d:'2026-12-12', label:'12/12',   name:'Urban Trail de Borgo', note:'pas couru (malade)', f:'9 km · 300 D+ · nocturne' },
  cross:    { d:'2027-01-24', label:'24/01',   name:'Cross de Corte', note:'championnat de Corse · plutôt non : 7 jours avant le Trail Blanc', f:'cross', opt:true },
  blanc:    { d:'2027-01-31', label:'31/01',   name:'Restonica Trail Blanc', note:'forêt de Valdu Niellu, secteur Vergio · départ 10h · PPS ou licence', f:'18 km · 625 D+', ins:true },
  mandria:  { d:'2027-02-14', label:'mi-fév.', name:'Mandrialinca', note:'date à confirmer (le 15/02 en 2026)', f:'9,2 km · 950 D+ · Borgo', opt:true },
  figatellu:{ d:'2027-03-07', label:'mars', name:'Figatellu o Pane Seccu', note:'date à confirmer (le 08/03 en 2026)', f:'10 km · 600 D+ · Ghisoni', opt:true },
  monte:    { d:'2027-03-28', label:'fin mars', name:'Trail in Monte', note:'date à confirmer, sans doute dim. 28/03 · en dedans, jambes fatiguées · 2026 : 1h32\'44, 12e/98', f:'13 km · 800 D+', prevu:true },
  gravona:  { d:'2027-04-25', label:'25/04',   name:'Gravona', note:'Marathon de la Gravona · départ 7h', f:'41 km · 2 500 D+ · Ucciani', key:true, ins:true },
  venaco:   { d:'2027-05-08', label:'déb. mai', name:'Venaco', note:'date à confirmer, sans doute le 8 ou 9/05 · en dedans, si dos et jambes OK après la Gravona', f:'19 km · 2 000 D+', prevu:true },
  pietralba:{ d:'2027-06-05', label:'05/06',   name:'Pietralba', note:'en contrôle', f:'L\'Alturaghja 45 km · 3 000 D+', key:true, ins:true }
};


/* Fiche San Parteu (29/11) : bilan et profil tiré du GPX (un point tous les 200 m).
   Le détail du plan d'avant-course est dans l'historique git (avant le 30/12/2026).
   Une fiche de course à venir peut aussi avoir : fc, avant, essentiel, planb, infos, sac, test.
   Le GPX donne 22,2 km / 1 830 D+ (le règlement annonce 23 km / 1 958 D+). */
const RACEPLAN = {
  parteu: {
    titre:'San Parteu', date:'Dim. 29/11 · départ 9h · place de Felicetu', obj:'Arrivée vers 12h30-12h45', km:22.2, dp:1830, step:0.2,
    officiel:'23,5 km · 1 950 m D+',
    bilan:{
      res:"3h32'21 · 11e homme · 12e au scratch · 2e senior · Betrail 55,51 (record, avant 54,42)",
      sous:"Top 10 à 2'18 (Quentin Santelli, 10e en 3h30'03). Pronostic : 12e-15e en 3h30-3h40. Nuit dans le van à 20 min du départ, couru en t-shirt.",
      rows:[
        ['Sommet San Parteu','10h30','10h34','mur à 953 m/h, FC 163, mollets qui chauffent ; 15e-20e place'],
        ['Ravito 1','11h10','10h57','partie raide du sommet en 15 min (4e temps Strava, Lambert 13\'50) ; ~1\'30 d\'arrêt, 4 places perdues'],
        ['Col (km 14,6)','11h45','11h43','remontée à 156 : gros souffle mais le cardio ne monte pas au-dessus de 160'],
        ['Ravito 2','11h50','~11h46',''],
        ['Arrivée','12h30-12h45','12h33','descente finale en 40 min (1 235 m/h), quadriceps cuits, ventre serré ; plat encore couru à 5\'00-5\'20']
      ],
      notes:[
        'Départ et mur exécutés pile au plan. 2e moitié : places reprises dans la remontée (avec la 1re féminine).',
        'LA leçon (segments Strava comparés au 8e Julien Berto et au 10e Quentin Santelli) : au sommet, ils avaient ~4\'45 à 6\' d\'avance. L\'écart se crée dans la 1re heure : Falcunaghja (+1\'25 à +1\'45) et surtout le replat avant le mur, km 2 → 3,5 (+1\'30 à +3\', marché à 50-70 % avec une FC à 165). Après le sommet, tu es aussi rapide ou plus rapide qu\'eux sur les grands segments (descente face Est −1\'45 à −2\'). Pas coincé : cardio déjà haut et mollets qui brûlent après les 2 premiers km raides. C\'est physique. Chantiers : mollets et force en montée, seuil en côte, et relancer en courant après une montée raide.',
        'Cardio bloqué à 155-160 en 2e partie malgré l\'effort : ce sont les jambes (fatigue musculaire) qui limitaient, pas le cœur. Puissance et FC en baisse d\'environ 5 % en 2e moitié à pente égale, avec la même efficacité : c\'est l\'endurance musculaire après 2 h qui manque. Chantiers de l\'hiver : excentrique pour les descentes raides, sorties avec la partie dure à la fin, courir les montées douces sur jambes fatiguées.',
        'Nutrition : ~200 g en 3h32 (~57 g/h), 320 + 160 + 320 CAF, rien de solide. Ça passe, mais trop concentré et pas assez d\'eau : ventre serré en fin de course. Pour le long : 1 flasque d\'eau + 1 produit, à tester cet hiver.',
        'Ravito 1 à revoir : poudre sur les doigts et les bâtons, ~1\'30 et 4 places. Pré-doser et s\'entraîner à recharger.',
        'Ceinture chargée qui descend en fin de course : pour le long, un sac (le 12 L Salomon à Corte de toute façon).'
      ]
    },
 // règlement v3 (le site annonce 23,05 km / 1 958 m) ; le profil vient du GPX lissé (22,2 km / 1 830 m)
    prof:[357,376,410,447,466,521,553,601,618,658,704,712,693,670,667,675,682,689,732,793,866,934,1004,1100,1217,1292,1361,1446,1515,1592,1625,1533,1421,1330,1251,1205,1188,1121,1109,1074,1071,1058,1055,1050,1038,1014,989,959,938,912,900,861,821,805,779,754,761,767,764,754,764,762,789,805,832,858,886,918,938,968,1011,1059,1082,1092,1055,1027,1022,998,972,959,941,911,879,884,900,900,872,843,832,822,783,736,694,638,579,526,483,450,432,390,375,357,318,307,296,281,284,285,291,312,341,353],
    marks:[
      { km:6.0, n:'San Parteu', alt:1688, t:'10h30', bar:'barrière 12h30', top:true },
      { km:10.3, n:'Ravito 1', s:'Bocca di Scuperta', t:'11h10', rav:true },
      { km:14.6, n:'Col', t:'11h45', top:true, small:true },
      { km:15.8, n:'Ravito 2', s:'Croce d\'Olu', t:'11h50', bar:'barrière 14h45', rav:true }
    ],
    // ce que je bois sur le profil (100 % liquide depuis le 23/11)
    food:[ { km:6.0, l:'160' }, { km:10.3, l:'320 CAF' }, { km:15.8, l:'eau' } ],
    // cardio visé, affiché en bande sous le profil (lvl 0 = libre, 1 = modéré, 2 = fort, 3 = à fond)
    fcz:[ { a:0, b:2, l:'160-165, marche active dans les passages raides', s:'165', lvl:1 }, { a:2, b:3.4, l:'155-165, ça se court', s:'cours', lvl:1 }, { a:3.4, b:6, l:'160-167, aux jambes (plafond 170)', s:'167', lvl:2 }, { a:6, b:10.3, l:'libre', lvl:0 }, { a:10.3, b:14.6, l:'165-170', lvl:2 }, { a:14.6, b:20.9, l:'libre', lvl:0 }, { a:20.9, b:22.2, l:'170+, tout ce qui reste', s:'max', lvl:3 } ],
    // tronçons : up = montée (flasque A, 320), sinon descente (flasque B, 160)
    segs:[
      { a:0, b:6.0, up:true, fc:'160-165 puis 160-167', n:'Montée au San Parteu', dv:'+1 290 m', t:'1h30', what:'Flasque A : toute la Maurten 320 (80 g), sans caféine', how:'Km 0-2 : ça monte déjà (+350 m, 17 % de moyenne, des passages à 20-28 %) : tu cours les replats et les pentes douces, tu marches fort aux bâtons dès que ça dépasse ~15 %, 160-165. Km 2-3,4 : replat puis petite descente, là tu cours. Le mur du km 3,4 → 6 (+930 m sur 2,6 km) : 160-167, plafond 170. Ce sont tes jambes qui fixent le rythme, pas le cardio : si les cuisses brûlent, tu lèves le pied même à 160. Une gorgée toutes les 8-10 min, la flasque doit être vide au sommet (testé le 21/11 : 80 g en 1h10, sans souci).', g:80 },
      { a:6.0, b:10.3, up:false, fc:'libre · jambes à 80 %', n:'Grande descente', dv:'−900 m', t:'40 min', what:'Flasque B : Maurten 160 par gorgées', how:'Rien à mâcher. Descente à 80 % : petits pas rapides, pas de sauts ni de grandes marches, tu ne doubles personne. Repère : un cran en dessous de la descente de la Zucca du 21/11 (les cuisses l\'ont sentie le lendemain). Attendu 38-42 min avec la fatigue de la montée. Si les cuisses brûlent, tu lèves le pied.', g:30 },
      { a:10.3, b:14.6, up:true, fc:'165-170', n:'Ravito 1 et remontée', dv:'+350 m', t:'35 min', what:'Sachet 320 CAF dans la A · sachet 160 dans la B · un gobelet d\'eau', how:'Debout, 1 min max : sachets ouverts dans la descente, tu remplis, tu bois un gobelet d\'eau sur place et tu repars en secouant. La caféine arrive pour la remontée et la descente finale, là où se joue le classement. La moitié de la A dans la remontée (40 g). Montée courte : 165-170 jusqu\'au col.', g:45 },
      { a:14.6, b:22.2, up:false, fc:'lâche les chevaux, puis tout', n:'Ravito 2 et descente finale', dv:'−815 m', t:'45 min', what:'Un gobelet d\'eau au ravito 2 et tu repars', how:'Ici plus rien derrière : tu descends comme tu sais, à fond. Le reste de la A (CAF) et de la B par gorgées dans les passages roulants. La petite remontée finale (+75 m) : tout ce qui reste, 170 et plus.', g:55 },
    ],
  }
};

/* Plan de course Restonica (objectif sub 13h, départ 2h). Heures et rythmes estimés à partir du GPX de la course :
   à recaler avec les sorties longues de l'hiver et Pietralba. Chaque partie a sa séance type pour imprimer le rythme. */
const RESTO = {
  pass: [
    { t:'2h00', n:'Départ Corte', km:0, alt:430 },
    { t:'4h35', n:'Aleri', km:13, alt:1580, dp:1510, bar:'7h05', rav:'boisson + petite nourriture' },
    { t:'7h00', n:'Inzecche', km:26.6, alt:1710, dp:2150, bar:'10h45', rav:'repas chaud' },
    { t:'7h25', n:'Ninu', km:29.8, alt:1750, dp:2210, rav:'pointage' },
    { t:'9h40', n:'Bocca a Soglia', km:41.6, alt:2010, dp:2910, rav:'eau seulement' },
    { t:'10h25', n:'Grotelle chez Téo', km:45.7, alt:1370, dp:2910, rav:'repas chaud' },
    { t:'11h15', n:'Tragone-César', km:51, alt:1020, dp:2940, bar:'17h05', rav:'boisson' },
    { t:'12h20', n:'Alzu', km:56, alt:1580, dp:3570, rav:'repas chaud' },
    { t:'14h40', n:'Arrivée Corte', km:68.5, alt:430, dp:3690 }
  ],
  parts: [
    { n:'Montée 1', up:true, km:'0 → 8', alt:'430 → 1 810 m', d:'+1 450 m', dur:'1h50', rythme:'~790 m/h', fc:'145-150, pas plus', note:'De nuit, à la frontale. Tout le monde part trop vite : laisse partir, tu reprendras le temps dans les descentes.',
      seance:'Montée continue de 45 min à 1h à 145-150, en visant 750-800 m/h (Zucca, Cima). Une fois par mois à la frontale.' },
    { n:'Descente 1', up:false, km:'8 → 16', alt:'1 810 → 1 160 m', d:'−720 m', dur:'1h20', rythme:'~6 km/h', fc:'relâché', note:'Encore de nuit. On descend propre, sans se cramer les cuisses : il reste 50 km.',
      seance:'Descente technique à la frontale, allure facile, regard loin devant.' },
    { n:'Montée 2', up:true, km:'16 → 27', alt:'1 160 → 1 770 m', d:'+680 m', dur:'1h55', rythme:'~5,5 km/h', fc:'140-150', note:'Longue montée roulante, le jour se lève. Alterner course et marche. Repas chaud à Inzecche.',
      seance:'Sortie de 2h en montée douce, en alternant 4 min courues et 1 min marchée, sans dépasser 150.' },
    { n:'Faux-plat', up:false, km:'27 → 34', alt:'1 770 → 1 540 m', d:'−250 m', dur:'1h10', rythme:'~6,3 km/h', fc:'135-145', note:'Courir en relâché et manger : c\'est là qu\'on remplit le réservoir avant le point haut.',
      seance:'Footing vallonné de 1h en mangeant 60 g de glucides : habituer l\'estomac à manger en courant.' },
    { n:'Montée 3', up:true, km:'34 → 39', alt:'1 540 → 2 210 m', d:'+680 m', dur:'1h05', rythme:'~630 m/h', fc:'145-155', note:'Le point haut, après 7h de course. C\'est le moment de ton coup de mou de Pietralba : arriver avec des glucides avalés depuis le départ. À Bocca a Soglia, il n\'y a que de l\'eau.',
      seance:'Une montée de 600-700 m en fin de sortie longue, après 3h ou plus d\'effort.' },
    { n:'Grande descente', up:false, km:'39 → 49', alt:'2 210 → 1 010 m', d:'−1 230 m', dur:'1h50', rythme:'~5,8 km/h', fc:'libre', note:'Ton point fort. Doubler, mais garder des cuisses pour la suite. Repas chaud à Grotelle.',
      seance:'Longue descente technique de 1 000 m en fin de sortie longue. Au renfo, la descente de box.' },
    { n:'Montée 4', up:true, km:'49 → 53', alt:'1 010 → 1 640 m', d:'+640 m', dur:'1h00', rythme:'~640 m/h', fc:'145-155', note:'Raide, vers midi, en pleine chaleur. S\'arroser, sel dans les flasques. Alzu en haut : ne pas s\'asseoir.',
      seance:'Montée raide de 600 m en milieu de journée quand il fait chaud (printemps, été).' },
    { n:'Descente finale', up:false, km:'53 → 68,5', alt:'1 640 → 430 m', d:'−1 320 m', dur:'2h25', rythme:'~5,5 km/h', fc:'libre', note:'13 km jusqu\'à Corte, dans la chaleur de l\'après-midi. Si les jambes et le carburant sont là, c\'est là que tu doubles du monde.',
      seance:'Enchaîner une longue descente à la fin d\'une sortie de 5h ou plus.' }
  ]
};
