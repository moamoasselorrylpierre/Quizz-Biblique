import type {Q} from '../game/types'
type R=[string,number,string,string[],string,string,string]
const C:Record<string,string>={AT:'ancien_testament',NT:'nouveau_testament',LI:'lieux',LT:'liturgie',SA:'saints',HE:'histoire_eglise',AC:'actualite'}
const rows:R[]=[
["AT",1,"Quel est le nom du premier homme ?",["Adam"],"Gn 2, 7","Dieu façonne l’homme avec la glaise du sol.","book"],
["AT",1,"Quel est le nom de la première femme ?",["Ève","Eve"],"Gn 3, 20","Adam l’appelle Ève, « mère des vivants ».","book"],
["AT",1,"Quel frère est tué par Caïn ?",["Abel"],"Gn 4, 8","Premier meurtre rapporté par la Bible.","book"],
["AT",1,"Quel patriarche est prêt à sacrifier son fils Isaac ?",["Abraham"],"Gn 22","Dieu arrête son geste au dernier moment.","mountain"],
["AT",2,"Quel prophète est enlevé au ciel sur un char de feu ?",["Élie","Elie"],"2 R 2, 11","Élisée recueille son manteau.","flame"],
["AT",2,"Quel homme succède à Moïse à la tête du peuple ?",["Josué","Josue"],"Jos 1, 1","Il conduit Israël en Terre promise.","mountain"],
["AT",2,"Quel juge perd sa force lorsqu’on lui coupe les cheveux ?",["Samson"],"Jg 16","Dalila révèle le secret de sa force.","book"],
["AT",2,"Quel prophète est jeté dans la fosse aux lions ?",["Daniel"],"Dn 6","Dieu ferme la gueule des lions.","book"],
["AT",1,"Comment s’appelle l’épouse d’Abraham ?",["Sara","Sarah"],"Gn 17, 15","Elle devient mère d’Isaac dans sa vieillesse.","star"],
["AT",1,"Quel roi est le père de Salomon ?",["David"],"1 R 2, 1","David désigne Salomon comme successeur.","book"],
["NT",1,"Dans quelle ville Jésus est-il né ?",["Bethléem","Bethlehem"],"Mt 2, 1","Naissance à Bethléem de Judée.","star"],
["NT",1,"Comment s’appelle la mère de Jésus ?",["Marie"],"Lc 1, 27","Une vierge de Nazareth, fiancée à Joseph.","dove"],
["NT",1,"Comment s’appelle l’époux de Marie ?",["Joseph","Saint Joseph"],"Mt 1, 18-20","Descendant de David, il est charpentier.","star"],
["NT",2,"Quel apôtre Jésus surnomme-t-il le Rocher ?",["Pierre","Saint Pierre","Simon Pierre"],"Mt 16, 18","« Sur cette pierre je bâtirai mon Église. »","church"],
["NT",2,"Quel collecteur d’impôts Jésus appelle-t-il à le suivre ?",["Matthieu","Lévi","Levi"],"Mt 9, 9","Il devient l’un des douze apôtres.","book"],
["NT",2,"Quel petit homme monte dans un sycomore pour voir Jésus ?",["Zachée","Zachee"],"Lc 19, 1-4","Jésus se rend chez lui à Jéricho.","book"],
["NT",2,"Quel premier martyr chrétien est lapidé ?",["Étienne","Etienne","Saint Étienne"],"Ac 7, 59","Saul approuve sa mort.","cross"],
["NT",1,"Comment s’appelle la sœur de Marthe et de Lazare ?",["Marie","Marie de Béthanie"],"Lc 10, 38-42","Elle écoute Jésus à ses pieds.","book"],
["NT",1,"Quel est le dernier livre de la Bible ?",["Apocalypse","L’Apocalypse"],"Ap 22","Il s’achève sur l’espérance du retour du Christ.","book"],
["LI",1,"Quelle ville sainte abrite le Temple ?",["Jérusalem","Jerusalem"],"1 R 8","Salomon y construit le Temple.","church"],
["LI",2,"Dans quelle ville est né le roi David ?",["Bethléem","Bethlehem"],"1 S 16, 1","Samuel y vient oindre David.","star"],
["LI",2,"Dans quel jardin Jésus prie-t-il avant son arrestation ?",["Gethsémani","Gethsemani","Gethsémané"],"Mt 26, 36","C’est au pied du mont des Oliviers.","cross"],
["LT",1,"Comment s’appelle la prière enseignée par Jésus ?",["Notre Père","Pater","Pater noster"],"Mt 6, 9-13","Elle commence par « Notre Père qui es aux cieux ».","dove"],
["LT",1,"Quel sacrement pardonne les péchés par la confession ?",["Pénitence","Réconciliation","Confession"],"CEC 1422","Appelé aussi sacrement de la réconciliation.","church"],
["LT",2,"Comment appelle-t-on le dimanche qui ouvre la Semaine sainte ?",["Rameaux","Dimanche des Rameaux"],"Mt 21, 1-11","On commémore l’entrée de Jésus à Jérusalem.","cross"],
["SA",1,"Quel saint d’Assise a reçu les stigmates ?",["François d’Assise","François","Francois d Assise"],"Hagiographie","Il fonde l’ordre des Frères mineurs.","dove"],
["SA",1,"Quelle sainte est surnommée la « petite fleur » de Lisieux ?",["Thérèse de Lisieux","Thérèse","Thérèse de l’Enfant-Jésus"],"Hagiographie","Elle est Docteur de l’Église depuis 1997.","flame"],
["SA",2,"Quel évêque d’Hippone a écrit les Confessions ?",["Augustin","Saint Augustin"],"Hagiographie","Il est Docteur de l’Église.","book"],
["HE",2,"Quel empereur romain publie l’édit de Milan en 313 ?",["Constantin","Constantin Ier"],"Histoire de l’Église","Il accorde la liberté de culte aux chrétiens.","cross"],
["AC",1,"Quel nom a pris le pape élu en mai 2025 ?",["Léon XIV","Leon XIV","Leon 14"],"Conclave 2025","Il succède au pape François.","church"]
]
export const seedQro=():Q[]=>rows.map((r,i)=>({id:`r-${String(i+1).padStart(4,'0')}`,category:C[r[0]],difficulty:r[1],type:'qro',prompt:r[2],choices:[],correct:[],answers:r[3],reference:r[4],explanation:r[5],svg:r[6]}))