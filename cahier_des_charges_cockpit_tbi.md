# Cahier des charges — Application Cockpit TBI (Flux temporel & Supports de cours)

## 1. Contexte et objectifs
* **Objectif principal** : disposer d’une interface unique plein écran conçue pour le TBI/VPI permettant de piloter le **flux temporel d’une séance** (et sa position dans la séquence) tout en affichant les supports de cours (**Google Slides**, **Google Docs**, **sites internet**) sans jongler entre de multiples onglets.
* **Principe directeur** : la saisie et la maintenance de la progression se font exclusivement dans un **Google Sheet privé**. L’application TBI agit comme un **cockpit de lecture et de pilotage de classe** rapide, tactile et résilient aux aléas réseau.

---

## 2. Ergonomie et agencement visuel (Layout TBI)
L’interface est pensée pour la projection (gros contrastes, cibles tactiles larges, raccourcis clavier) et se divise en **3 zones fixes** :

* **Zone centrale (dominante)** :
  * Lecteur unifié affichant le support de l’étape active (`iframe` Google Slides, Google Docs ou site web).
  * Bouton **« Ouvrir en externe »** systématiquement accessible pour basculer dans un onglet/fenêtre dédié en cas de blocage d’intégration.
  * Accès rapide aux **fonds de tableau / types de feuilles** sans quitter la séance.
* **Dock latéral gauche (pilotage de classe)** :
  * **Minuteur d’activité** : décompte indépendant du chrono EDT (presets rapides type 2, 5, 10, 15 min, pause/reprise, +1 min).
  * **Outils TBI** : utilitaires légers de gestion de classe (écran noir / feuilles, tirage au sort, bruitomètre, raccourci correction).
  * **Cahier de texte / Export Pronote** : tiroir affichant les champs issus du tableur (*Contenu de la séance* et *Travail à faire*) avec un bouton **« Copier pour Pronote »** en texte brut propre et confirmation visuelle.
  * **Bouton « Actualiser / Refresh »** : déclenche la synchronisation manuelle avec Google Apps Script et affiche la date/heure de la dernière mise à jour du cache.
* **Bandeau inférieur (flux temporel séquence / séance)** :
  * Frise horizontale proportionnelle aux durées prévues de la séance, avec état visuel (*passé*, *en cours*, *à venir*).
  * Navigation directe par clic sur un bloc d’étape.
  * Repère de position dans la séquence (ex. *Séance 2/5*).
  * Décompte du **temps restant avant la fin officielle de séance** (calé sur l’EDT).

---

## 3. Synchronisation EDT et gestion du temps
* **Référentiel horaire établissement** : les créneaux horaires (début/fin par établissement et/ou jour) sont définis dans l’onglet `EDT` du Google Sheet.
* **Association séance ↔ créneau** : suggestion automatique d’un créneau par défaut (`edt_id_defaut`) ou sélection manuelle au lancement.
* **Décompte de fin de séance** : calculé sur `heure_fin_edt - heure_actuelle` afin d’absorber un retard de sonnerie ou un démarrage décalé.
* **Alerte -5 minutes** : déclenchée exactement 5 minutes avant `heure_fin_edt` par un signal visuel non intrusif (badge/bordure sans masquer la consigne) accompagné d’un signal sonore doux optionnel (coupable en 1 clic).
* **Recalage rapide** : possibilité d’ajuster le rythme en cours de séance (indicateur d’écart entre temps prévu et temps réel).

---

## 4. Fonds de tableau / Types de feuilles
En complément de l’écran noir, l’enseignant peut basculer en 1 clic dans la zone centrale vers une feuille dédiée sans perdre l’état de la séance ni le bandeau EDT :

* **Écran noir** : masquage complet (pause d’attention, transition).
* **Tableau blanc / craie** : surface libre pour écrire ou schématiser à la volée.
* **Feuille quadrillée** (grands / petits carreaux) : schémas, tableaux, mise en page structurée.
* **Feuille lignée** (type cahier) : rédaction d’une trace écrite collective.
* **Feuille pointillée** (dot grid) : croquis rapides, cartes mentales.
* **Feuille isométrique** : quadrillage en perspective (lignes à 30° et 150°) pour schémas techniques, cubes et vues en axonometrie.
* **Feuille vierge / Modèle de séance** : zone de synthèse rapide ou « À retenir ».

Comportements attendus :
* Annotation tactile/stylet simple (trait, gomme, quelques couleurs).
* Sauvegarde temporaire locale (`localStorage`) pendant la séance avec option d’effacement et export PNG éventuel.
* Bouton **« Reprendre le support »** pour revenir instantanément au Google Slides / Docs / site de l’étape en cours.

---

## 5. Architecture technique & Accès aux données

### 5.1 Application client
* **Format** : application web légère (HTML/CSS/JS autonome, déployable sur GitHub Pages ou exécutable en local), sans serveur backend dédié et **sans éditeur JSON intégré**.
* **Persistance locale (`localStorage`)** :
  * Cache de la dernière progression valide synchronisée depuis Google Sheets (démarrage instantané et fonctionnement hors ligne en salle).
  * État temporaire de la séance en cours (étape active, écarts de temps, annotations sur les feuilles).

### 5.2 Accès aux supports Google (non publics)
* **Confidentialité par défaut** : aucun fichier Google Drive, Slides ou Docs n’a besoin d’être rendu public.
* **Mode nominal** : affichage direct via la **session Google active** du navigateur du TBI (URLs `/embed` ou `/preview`).
* **Repli systématique** : ouverture externe en 1 clic si l’intégration `iframe` est bloquée (`X-Frame-Options`, CSP, proxy) ou si la session Google n’est pas authentifiée.
* **Secours optionnel** : champ `url_secours` permettant de pointer vers un fichier local (ex. PDF) en cas de coupure réseau.

### 5.3 Gestion de la progression (Google Sheets + Apps Script)
* **Source maître unique** : un classeur Google Sheets privé.
* **Lecture via Web App Google Apps Script** : expose un flux JSON en lecture seule (déploiement *« Exécuter en tant que moi »*).
* **Stratégie cache + Refresh** :
  1. Chargement immédiat du cache `localStorage` au démarrage.
  2. Mise à jour à la demande via le bouton **« Actualiser / Refresh »** (avec *timeout* ~5–8 s).
  3. Remplacement sécurisé du cache uniquement si la réponse JSON est valide ; en cas d’échec réseau, maintien du cache existant sans erreur bloquante.

---

## 6. Structure du Google Sheet (4 onglets relationnels)

### 6.1 Onglet `EDT` (référentiel horaire par établissement)
| Colonne | Type | Exemple | Rôle |
| :--- | :--- | :--- | :--- |
| `edt_id` | texte | `clg_a_m1_sA` | Identifiant unique du créneau |
| `etablissement` | texte | `Collège Nord` | Profil d’établissement |
| `semaine` | texte | `A / B` | A, B, ou AB si le créneau est identique les deux semaines |
| `jour` | texte | `mardi` | Jour de la semaine |
| `libelle` | texte | `M1` | Nom du créneau affiché |
| `heure_debut` | `HH:MM` | `08:00` | Début officiel |
| `heure_fin` | `HH:MM` | `08:55` | Fin officielle (décompte + alerte -5 min) |
| `classe` | texte | `5e2` | Classe associée (optionnel si créneau libre) |
| `niveau` | texte | `5e` | Niveau associé (filtre automatique des séances) |

### 6.1bis Onglet `Calendrier_AB` (alternance des semaines)
| Colonne | Type | Exemple | Rôle |
| :--- | :--- | :--- | :--- |
| `date_debut` | `YYYY-MM-DD` | `2026-09-07` | Premier jour de la semaine (lundi) |
| `date_fin` | `YYYY-MM-DD` | `2026-09-11` | Dernier jour de la semaine (vendredi / samedi) |
| `semaine` | texte | `A / B / vacances` | Type de semaine actif sur la plage |
| `commentaire` | texte | `Rentrée / Toussaint` | Repère facultatif (utile lors de la saisie annuelle) |

### 6.2 Onglet `Sequences` (organisation annuelle)
| Colonne | Type | Exemple | Rôle |
| :--- | :--- | :--- | :--- |
| `seq_id` | texte | `5e_seq03` | Identifiant unique de séquence |
| `niveau` | texte | `5e` | Filtre rapide par niveau |
| `titre` | texte | `Chaîne d'énergie` | Titre affiché dans le cockpit |
| `ordre` | entier | `3` | Rang dans la progression annuelle |
| `nb_seances_prevues` | entier | `5` | Repère visuel (ex. *Séance 2/5*) |

### 6.3 Onglet `Seances` (métadonnées & texte Pronote)
| Colonne | Type | Exemple | Rôle |
| :--- | :--- | :--- | :--- |
| `seance_id` | texte | `5e_seq03_s02` | Identifiant unique de séance |
| `seq_id` | texte | `5e_seq03` | Rattachement à la séquence |
| `rang_dans_seq` | entier | `2` | Position dans la séquence |
| `titre` | texte | `Identifier les sources` | Titre de la séance |
| `edt_id_defaut` | texte | `clg_a_m1` | Créneau suggéré au lancement |
| `pronote_contenu` | texte long | `Découverte des sources...` | Texte « Contenu de la séance » |
| `pronote_taf` | texte long | `QCM en ligne (10 min)` | Texte « Travail à faire » |
| `objectifs` | texte long | `Identifier une source d'énergie / Compléter la chaîne d'énergie` | Liste des objectifs affichés aux élèves (1 objectif par ligne ou séparé par `;`) |
| `statut` | texte | `active` / `archive` | Masque les brouillons dans le cockpit |

### 6.4 Onglet `Etapes` (blocs du bandeau inférieur & lecteur central)
| Colonne | Type | Exemple | Rôle |
| :--- | :--- | :--- | :--- |
| `etape_id` | texte | `s02_e01` | Identifiant unique |
| `seance_id` | texte | `5e_seq03_s02` | Rattachement à la séance |
| `ordre` | entier | `1` | Ordre sur la frise inférieure |
| `titre` | texte | `Accroche` | Libellé du bloc |
| `duree_min` | entier | `10` | Largeur proportionnelle sur la frise |
| `type_phase` | texte | `consigne` / `tp` / `bilan` | Couleur / catégorie de bloc |
| `support_type` | texte | `slide` / `doc` / `site` / `feuille` | Choix du lecteur central |
| `url` | URL | `https://docs.google.com/...` | Lien Google Slides / Docs / site |
| `slide_index` | entier | `3` | Diapo cible (si `slide`) |
| `mode_ouverture` | texte | `embed` / `externe` | Force l’onglet externe si besoin |
| `url_secours` | URL / chemin | `local/fiche.pdf` | Repli optionnel si blocage/hors-ligne |
| `feuille_defaut` | texte | `quadrillee` / `noir` / `blanc` | Feuille de repli si `support_type = feuille` |

### 6.5 Onglet `Liens_Classes` (liens externes spécifiques par classe)
| Colonne | Type | Exemple | Rôle |
| :--- | :--- | :--- | :--- |
| `titre_etape` | texte | `Classroom` | Correspond au champ `titre` de l'onglet `Etapes` |
| `classe` | texte | `5e2` | Classe active issue de l'onglet `EDT` |
| `url` | URL | `https://classroom.google.com/c/...` | Lien externe spécifique à la classe |
| `mode_ouverture` | texte | `externe` | Optionnel (`externe` / `embed`) |

**Règle de comportement** : au chargement d'une étape, le cockpit recherche dans `Liens_Classes` une entrée dont `titre_etape` correspond au champ `titre` de l'étape (ex. `Classroom`) et dont `classe` correspond à la classe active du créneau EDT sélectionné (ex. `5e2`).

* Oui → il utilise l'URL spécifique à cette classe et affiche un petit badge visuel `Lien 5e2` près du bouton d'ouverture.
* Non → il utilise l'`url` par défaut définie dans l'onglet `Etapes`.

**Conventions de lecture Apps Script** :
* Ignorer les lignes vides (où l’identifiant principal est vide) et filtrer les séances dont le `statut` est `archive`.
* L’application assemble `pronote_contenu` et `pronote_taf` en texte brut propre (avec sauts de ligne, sans balises HTML) lors du clic sur *« Copier pour Pronote »*.

---

## 7. Périmètre MVP (V1) vs évolutions (V2)
* **Inclus en V1 (MVP)** :
  * Layout 3 zones (lecteur central, dock gauche, bandeau inférieur séquence/séance).
  * Lecteur unifié (Google Slides, Docs, sites) via session Google active + ouverture externe en repli.
  * Synchronisation EDT et alerte **-5 min** (visuelle + option sonore).
  * Minuteur d’activité indépendant et outils TBI essentiels.
  * Sélecteur de fonds de tableau (*écran noir, blanc/craie, quadrillée, lignée, pointillée, modèle de séance*) avec annotation simple.
  * Tiroir Pronote alimenté par le tableur avec copie texte brut en 1 clic.
  * Lecture Google Sheets via Apps Script + cache `localStorage` + bouton **Refresh**.
* **Hors V1 (reporté en V2)** :
  * Éditeur de progression intégré à l’application TBI.
  * Co-édition temps réel ou authentification OAuth complète côté client.
  * Intégration API directe avec Pronote / ENT.
  * Historique statistique pluriannuel des écarts de temps.

---

## 8. Critères d’acceptation (recette V1)
* **Navigation & flux temporel** : le passage d’une étape à l’autre depuis le bandeau inférieur est instantané sans perdre ni le minuteur d’activité ni les annotations de feuille.
* **Fiabilité EDT** : le décompte de fin de séance reste exact face à l’horloge système (même après un démarrage tardif ou une mise en veille courte) ; l’alerte **-5 min** se déclenche à l’échéance sans masquer la consigne.
* **Repli non bloquant** : si un support Google ou un site refuse l’intégration `iframe`, un message clair et un bouton d’ouverture externe en 1 clic sont immédiatement disponibles.
* **Fonds de tableau** : basculer sur n’importe quel type de feuille conserve l’état du minuteur/EDT et permet de revenir au support actif en 1 clic.
* **Export Pronote** : le bouton *« Copier pour Pronote »* copie un texte brut propre issu du Google Sheet avec confirmation visuelle.
* **Résilience synchro** : au démarrage hors ligne, l’appli charge le cache `localStorage` sans erreur ; en cas d’échec lors d’un *Refresh*, le cache précédent est intégralement préservé.

---

## 9. Risques identifiés et parades
| Risque | Impact | Parade prévue |
| :--- | :--- | :--- |
| **Blocage `iframe` / Proxy établissement** | Écran blanc en pleine séance | Bouton d’ouverture externe permanent sur chaque étape + `url_secours` locale |
| **Session Google déconnectée / mauvais compte** | Refus d’accès aux Slides/Docs privés | Rappel visuel discret + ouverture externe dans le navigateur habituel |
| **Horloge système du poste TBI décalée** | Alerte -5 min avancée ou retardée | Affichage de l’heure système près du chrono + réglage d’offset manuel rapide |
| **Réseau lent ou coupé lors du Refresh** | Interface bloquée | Cache `localStorage` chargé d’emblée, *timeout* court (5–8 s), conservation du cache existant |
| **Dérive du temps pendant la séance** | Bilan ou devoirs coupés par la sonnerie | Alerte -5 min + accès direct au tiroir Pronote et aux feuilles de synthèse |