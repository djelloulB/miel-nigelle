---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

## Direction contract

THESIS: La boutique est la ruche ouverte — chaque gamme est un cadre numéroté que le visiteur soulève pour découvrir les produits de son besoin ; on refuse la grille crème + serif + photo de pot que toutes les boutiques de miel (NAHL comprise) livrent par défaut. Exécution résolument épurée : aplats nets, blanc généreux, une idée par écran, aucune dentelle rustique.

OWN-WORLD: Papier cire #F7F2E7, encre brun ruche #221A10, bois #8A5F34 en structure seule, miel #D9992B comme unique accent saturé (jamais en texte courant), craie #8A7A5C en marges. Composants : cadres de ruche (panneau cire + numéro pochoir + étiquette besoin), toiture sombre en en-tête, annotations craie en marge (jamais en eyebrow), boutons encre-sur-miel, ombres douces décalées.

STORY: Le visiteur comprend en cinq secondes que cette boutique vend par besoin (Immunité, Respiration, Digestion, Énergie), pas un catalogue ; il croit la pureté parce que chaque produit affiche origine, lot et durée d'infusion ; il soulève un cadre ou répond au diagnostic et ajoute au panier sans quitter la page.

FIRST VIEWPORT: Toiture bois sombre (wordmark, navigation, panier) sur toute la largeur ; à gauche, titre « Chaque besoin a son cadre. » en Zilla Slab, sous-titre, double action (Trouver mon cadre / Voir les miels bruts) ; à droite, la ruche SVG en coupe avec trois cadres, le cadre central soulevé laisse couler un filet de miel et révèle ses produits ; annotations craie en marge.

FORM: Candidat n°6 de la liste ordonnée (ruche en coupe architecturale), seed:b32ad6a6704f0276. Renforcements nommés : profondeur en plans (multiplane), attention-comme-lumière (understory), diagnostic une-question (terminal), matière fluide (ebru), durées honnêtes (darkroom).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

DEVIATIONS (appliquées pour satisfaire le plancher de qualité, à consigner au moment du verdict) :
- Papier cire conservé à #F7F2E7 ; bois recadré de #8A5F34 (structure) vers un en-tête/pied en #8A5F34 avec texte #F2EBDD (4,7:1) car la craie d'origine #8A7A5C sur bois tombait à 1,5:1.
- Encre #221A10 conservée ; ajout de --ink-2 #2E2414 pour poser les panneaux du diagnostic sur la bande encre.
- Miel #D9992B conservé pour les aplats (boutons, pastilles, filet de miel) ; le texte sur clair utilise --honey-deep #985C0E (4,9:1) et le texte miel sur fond sombre --honey-glow #E8B440 (9,0:1). Le miel n'est jamais du texte sur papier.
- Craie recadrée de #8A7A5C à #6E5F42 (5,6:1 sur papier) — les annotations restent en marge, jamais en eyebrow.
- Police d'affichage : **Zilla Slab** livrée comme prévu au contrat, auto-hébergée en woff2 (SIL OFL 1.1). Corps en **Cabin** (OFL, variable) et annotations en **Kalam** (OFL) — les remplaçants propriétaires initialement copiés depuis le système (Rockwell/Monotype, Corbel et Inkfree/Microsoft) ont été retirés : ils n'étaient pas redistribuables et Rockwell n'était pas la police du contrat.
- Aucune requête vers un CDN de polices : les 12 fichiers woff2 sont servis depuis assets/fonts/.
- Suppression de l'annotation craie « cadre n°02 soulevé » côté SVG : elle débordait du viewBox et redoublait les puces produits ; l'annotation craie subsiste dans les cadres et le garde-manger.
