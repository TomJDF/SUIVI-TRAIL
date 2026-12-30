# Fiche athlète — Tom (mise à jour 30/12/2026)

À lire au début de chaque conversation, et à mettre à jour au fur et à mesure (objectifs, santé, leçons, résultats). Le suivi au jour le jour va dans data.json. Tom écrit en français, tutoiement, réponses brèves et directes. **Une conversation = le coaching.** Le dev de l'app, le perso et le boulot se traitent dans d'autres conversations.

## Où on en est (30/12/2026)
- **Sortie de maladie.** Du 05 au 16/12 : grosse gastro virale probable, aggravée par l'accumulation (soirée jusqu'à 3h + rando 13 km / 1 228 m D+ le week-end du 5-6/12, stress familial le 08/12, Téléthon de Corte couru déjà malade le 09/12). Fièvre, diarrhée jusqu'au 15/12, douleur sous les côtes à droite (musculaire au vu de l'examen), arrêt de travail.
- Bilans : 13/12 CRP 21, foie / pancréas / reins / thyroïde normaux, bilirubine un peu haute surtout libre (profil type Gilbert) ; 14/12 CRP 17, ECBU stérile. Tout est dans l'app, Forme → Bilans sanguins.
- 17/12 : plus de diarrhée depuis le 16, flanc droit calme, ventre « travaille encore un peu mais tranquille », dos sans douleur.
- **À surveiller** : coproculture + parasitologie si la diarrhée revient ; échographie si la douleur au flanc revient (surtout après les repas) ; recontrôler HDL, B12 et vitamine D une fois guéri ; test de la maladie cœliaque seulement si les épisodes digestifs se répètent (ne pas arrêter le gluten avant). Tom tient un carnet des épisodes digestifs (data.json → douleurs).
- **Reprise** : seulement après 48 h sans fièvre ni diarrhée, FC de nuit revenue vers 52 et VFC au-dessus de 70-75. Nuits : 14/12 VFC 64 · 15/12 VFC 65 · 16/12 VFC 54, FC min 56. Pas encore récupéré.
- Nuit du 18 au 19/12 : VFC 68, FC min 52, 10h32 de sommeil, la meilleure depuis la maladie. Pas de nuit reçue ensuite (au 23/12).
- 23/12 : aucune douleur, ni au dos ni ailleurs.
- 28-29/12 : reprise avec un trail (10,4 km / 512 m D+) et une rando (10 km / 953 m D+). Le 30/12, le dos se fait sentir un peu, rien d'alarmant : pas de renfo depuis le 08/12. Montre non portée la nuit jusqu'en janvier.
- **Fin d'année légère, choix de Tom** : 6,7 km la semaine de Noël, ~26 km prévus la semaine du 28/12 (vacances). **Vraie reprise lundi 04/01/2027**, vers 23 km la première semaine avec un jeudi allégé, pas directement à 35-50. Aucun renfo enregistré entre le 08/12 et le 30/12 : à relancer en premier.

## Objectifs
- **Restonica Trail by UTMB** : 69 km, 3 950 m D+, samedi 10/07/2027, départ 2h (Corte). Inscrit. **Objectif SUB 13H.**
  - Repère Betrail : sub 13h ≈ cote 57,6 (Basile Biard 12h59'55 = 57,62, ≈ 100e sur ≈ 860 en 2026). **Tom : 55,51 après San Parteu (record, avant 54,42 aux Marcaires)** → il faut environ +2 points d'ici juillet. À son niveau actuel : ≈ 13h20-13h40.
  - Plan de course dans l'app (Saison → SUB 13H → Plan de course ; plan.js, `RESTO`).
- **Marathon de la Gravona** : dimanche 25/04/2027, 41 km / 2 500 m D+, départ Ucciani 7h. **Inscrit.**
- Long terme : être à son meilleur en catégorie master ; un 100K plus tard.

## Leçon de San Parteu (29/11/2026) : ce qu'on travaille cet hiver
- Comparé au 8e (Berto) et au 10e (Q. Santelli) : l'écart s'est fait dans la première heure (Falcunaghja, plat des km 2-3,5 marché à 165 de FC). Il n'était pas bloqué dans la foule : limité par la FC et les mollets.
- 3 blocs en Base hiver : **mollets et force en montée** (descente de talon lente ajoutée au Programme 3), **seuil en montée**, **relancer après les montées raides**. Le samedi : sorties « tout couru » sur pentes douces. Sur du raide, accepter 155-160 et compter ça comme une séance moyenne.

## Physio
- FC max 181 mesurée (Vameval 01/10, vraie FC max probable 183-185). VMA 17,5-18 km/h. FC de repos 47-51. Seuil ≈ 170.
- Endurance fondamentale : cible 141, plafond 145. Vélo : ≈ 10 bpm de moins.
- Repère montée (Zucca, 14/11) : ≈ 700 m/h à 148, ≈ 810 m/h à 158. La montée 1 de la Restonica demande ≈ 790 m/h à 145-150.
- Le cœur n'est pas le facteur limitant, ce sont les muscles. Très fort en descente technique. Plus fort sur raide et technique que sur roulant rapide.
- Course : tendance à se crisper quand ça va vite (trapèzes, bras écartés, « comme un bout de bois ») → consignes de relâchement et gammes de bras.

## Sommeil
- Repères : VFC 80-90 ms, FC min 47-51. VFC sous 70 = journée facile. Regarder la tendance, pas une nuit seule.
- Montre Suunto lue via Freddy (sleep_AvgHRV, sleep_HRMin, sleep_HRAvg, sleep_Duration, sleep_BedtimeStart/End). La nuit est datée du jour où elle commence. Pièges : faux sommeils de jour, nuits coupées (scripts/nuit.py).
- Ce qui fait chuter sa VFC : alcool, séance tard + coucher tard, stress, maladie (27 le 10/12, avec FC 75).

## Santé (hors maladie de décembre)
- **Dos** : IRM 01/12/2025, possible sacro-iliite bilatérale, minime discopathie L5-S1. Profil inflammatoire (mieux en bougeant, pire au repos). CRP 7,8 le 30/10, pas de HLA-B27. Ne prend pas le kétoprofène, ne veut pas retourner chez le kiné. Avis rhumato si réveils nocturnes plusieurs fois par semaine ou raideur matinale > 30 min sur 3-4 semaines. Décision à Tom.
- Dos calme depuis début décembre (23/12 : rien ; 30/12 : se fait sentir un peu, sans renfo depuis 3 semaines).
- Ne jamais sauter les renfos trop longtemps : c'est ce qui tient le dos.

## Renfo (programmes de la kiné)
- Programme 1 hanches ; Programme 2 quadri / ischios ; Programme 3 mollets (avec la descente de talon lente, qui donne des courbatures). 2 séances par semaine : P1 en début de semaine, P3 léger en fin de semaine.
- Pas de renfo dans les 2 jours avant une course. Renfo Récup léger possible en reprise (sans gainage latéral).

## Organisation
- Depuis le 30/12/2026 : **plus de CAB le mercredi**. Mardi soir footing GUMP facile ; jeudi GUMP côtes ou fractionné, **la seule séance dure de la semaine** ; le reste est libre.
- Le volume en plus = de la montagne douce le week-end. Sort souvent avec son père, Ariane et Gabriel.
- **Pas d'empilement de charges** : pas de grosse soirée + grosse sortie + course dans la même semaine. **Ne pas courir malade.** Des courbatures dans des muscles qui n'ont pas travaillé = signal d'arrêt.
- Pas de soirée dans les 3 jours avant une course.

## Nutrition
- Tolère très bien la boisson (Maurten 160 et 320). Objectif 60-80 g de glucides/h sur le long. Aime partir avec de la boisson et piocher du solide aux ravitos, debout.

## Courses
- Résultats 2026 : Pietralba (07/06) 44 km / 2 979 m D+ en 8h01 · Festa di u Sport 7 km 44e/296 · 5 km Portivechju 20'11 · U Periplu 16e/114 · Trail in Calvi 11 km : 1h01, 29e/323 · **San Parteu (29/11) : Betrail 55,51, record** · Téléthon Corte (09/12) couru malade, explosé après le 1er tour.
- 2027 : cross de Corte (24/01) · Restonica Trail Blanc (31/01) · A Mandrialinca (14/02) · Figatellu (07/03) · Trail di Monte (29/03) · **Gravona (25/04, inscrit)** · Venaco (02/05) · **Pietralba, L'Alturaghja 45 km / 3 000 m D+ (sam. 05/06, inscrit)** · **Restonica 69 (10/07, inscrit)**. Les dates précises sont dans plan.js.

## Fonctionnement
- Web app : https://tomjdf.github.io/SUIVI-TRAIL/ (dépôt TomJDF/SUIVI-TRAIL), utilisée uniquement sur iPhone. Onglets Semaine, Forme (dont Bilans sanguins), Saison, Renfo. Widget iPhone « Suivi Trail » (aux couleurs du logo) qui lit data.json.
- data.json : `sommeil`, `seances`, `dos`, `douleurs`, `plan` (par lundi, chaque jour avec un `titre` court ≈ 30 caractères, lu aussi par le widget), `semaines`, `resultats`, `bio`. Augmenter `saison-vNN` dans sw.js à chaque changement d'index.html, renfo.html ou plan.js.
- Pas de score de stress ou de moral dans l'app.
- Chaque point : lire la nuit (Freddy), relire Strava, vérifier date et météo à Biguglia, puis ajuster. Être exact sur les dates et l'ordre des séances.
