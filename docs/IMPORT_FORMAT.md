# Format d'import des questions

Formats : `.json`, `.csv`, `.txt` (UTF-8). Import strict : une seule erreur bloque tout l'import.
Modèles : page Import de l'application, ou dossier `templates/`.

## Champs
| Champ (CSV/TXT) | Champ (JSON) | Obligatoire | Règle |
|---|---|---|---|
| id | id | non | Si présent, la question existante portant cet id est mise à jour. Sinon un nouvel id est créé. |
| categorie | category | oui | ancien_testament, nouveau_testament, personnages, lieux, miracles, liturgie, saints, histoire_eglise, actualite |
| difficulte | difficulty | non (1) | 1, 2 ou 3 |
| type | type | non (qcm) | qcm ou qro |
| enonce | prompt | oui | Texte de la question |
| propositions | choices | qcm | 1 à 5 propositions |
| bonnes | correct | qcm | 1 à 3 numéros de propositions, à partir de 1 |
| reponses | answers | qro | Réponse principale puis variantes |
| reference | reference | non | Référence biblique ou source |
| explication | explanation | non | Courte explication |
| svg | svg | non (book) | cross, dove, ark, mountain, boat, star, book, church, fish, flame |

Les listes s'écrivent avec `|` en CSV et TXT (`Nazareth|Bethléem`) et en tableau en JSON.
Une question `qro` sert aussi au mode Lettres mélangées si sa première réponse fait 15 lettres ou moins.
Droits d'auteur : ne pas recopier de longs passages de la TOB, utiliser des références et des formulations courtes.

## JSON
Tableau d'objets (ou `{"questions":[...]}`), clés anglaises. Voir `templates/questions.json`.

## CSV
Première ligne = en-têtes français, séparateur `;`, enregistrer en « CSV UTF-8 ». Texte contenant `;` : le mettre entre guillemets.

## TXT
Un bloc par question, blocs séparés par une ligne vide, une ligne `champ: valeur` par champ. Les blocs commençant par `#` sont ignorés.