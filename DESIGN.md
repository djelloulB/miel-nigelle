---
name: Miels et Nigelle — La Ruche Ouverte
description: Papier cire, encre brun ruche, bois en structure seule et miel en accent unique — la boutique est une ruche ouverte dont chaque cadre numéroté porte un besoin.
colors:
  paper: "#F7F2E7"
  paper-2: "#FDFBF4"
  ink: "#221A10"
  ink-2: "#2E2414"
  ink-soft: "#4A3D2A"
  chalk: "#6E5F42"
  chalk-dark: "#F2EBDD"
  line: "#E8DFD0"
  wood: "#8A5F34"
  wood-2: "#A67D4E"
  wood-line: "#6B4A2E"
  honey: "#D9992B"
  honey-deep: "#985C0E"
  honey-glow: "#E8B440"
  wax: "#F0E2A8"
  white: "#FFFDF6"
  # — VOILES DU HERO — deux opacités d'un même brun, jamais employées seules
  veil-strong: "rgba(20, 14, 6, .68)"
  veil-soft: "rgba(20, 14, 6, .44)"
typography:
  # ① AFFICHAGE — la seule voix qui ouvre un écran
  display:
    fontFamily: "Zilla Slab, Rockwell, Georgia, serif"
    fontSize: "clamp(38px, 4.2vw, 64px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.015em"
  display-sm:
    fontFamily: "Zilla Slab, Rockwell, Georgia, serif"
    fontSize: "clamp(40px, 11vw, 54px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.015em"
  display-slate:
    fontFamily: "Kalam, 'Segoe Print', cursive"
    fontSize: "clamp(19px, 2vw, 25px)"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.04em"
  # ② TITRES DE SECTION — les h2, et leurs deux exceptions manuscrites
  headline:
    fontFamily: "Zilla Slab, Rockwell, Georgia, serif"
    fontSize: "clamp(34px, 3.6vw, 54px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  headline-diagnostic:
    fontFamily: "Kalam, 'Segoe Print', cursive"
    fontSize: "clamp(36px, 4.4vw, 58px)"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.02em"
  headline-bulletin:
    fontFamily: "Kalam, 'Segoe Print', cursive"
    fontSize: "clamp(34px, 4vw, 50px)"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.02em"
  # ③ TITRES DE CARTE — noms, numéros, chapeaux, montants
  title:
    fontFamily: "Zilla Slab, Rockwell, Georgia, serif"
    fontSize: "21px"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "0.02em"
  title-result:
    fontFamily: "Zilla Slab, Rockwell, Georgia, serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.08
  title-lg:
    fontFamily: "Zilla Slab, Rockwell, Georgia, serif"
    fontSize: "23px"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "0.02em"
  title-glyph:
    fontFamily: "Cabin, 'Trebuchet MS', Verdana, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1
  title-xl:
    fontFamily: "Zilla Slab, Rockwell, Georgia, serif"
    fontSize: "25px"
    fontWeight: 700
    lineHeight: 1.08
  title-numeral:
    fontFamily: "Zilla Slab, Rockwell, Georgia, serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1.08
  # ④ CORPS — texte courant, et ses resserrements
  body:
    fontFamily: "Cabin, 'Trebuchet MS', Verdana, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  body-diagnostic:
    fontFamily: "Cabin, 'Trebuchet MS', Verdana, sans-serif"
    fontSize: "18.5px"
    fontWeight: 400
    lineHeight: 1.7
  body-sm:
    fontFamily: "Cabin, 'Trebuchet MS', Verdana, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  body-xs:
    fontFamily: "Cabin, 'Trebuchet MS', Verdana, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  body-2xs:
    fontFamily: "Cabin, 'Trebuchet MS', Verdana, sans-serif"
    fontSize: "15.5px"
    fontWeight: 500
    lineHeight: 1.5
  # ⑤ TEXTE SECONDAIRE — le pas en dessous du corps, sur papier
  lede:
    fontFamily: "Cabin, 'Trebuchet MS', Verdana, sans-serif"
    fontSize: "clamp(19px, 1.5vw, 22px)"
    fontWeight: 400
    lineHeight: 1.6
  secondary:
    fontFamily: "Cabin, 'Trebuchet MS', Verdana, sans-serif"
    fontSize: "17.5px"
    fontWeight: 400
    lineHeight: 1.6
  # ⑥ LIBELLÉS — la grammaire d'étiquette, en petites capitales
  label:
    fontFamily: "Cabin, 'Trebuchet MS', Verdana, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.6
    letterSpacing: "0.12em"
  label-nav:
    fontFamily: "Cabin, 'Trebuchet MS', Verdana, sans-serif"
    fontSize: "16.5px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.04em"
  label-announce:
    fontFamily: "Cabin, 'Trebuchet MS', Verdana, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.04em"
  # ⑦ MICRO-TEXTE — mentions, étiquettes de paiement, actions discrètes
  micro:
    fontFamily: "Cabin, 'Trebuchet MS', Verdana, sans-serif"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.5
  micro-xs:
    fontFamily: "Cabin, 'Trebuchet MS', Verdana, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
  # — VOIX MANUSCRITE — rôle transverse : elle annote, elle ne titille pas
  hand:
    fontFamily: "Kalam, 'Segoe Print', cursive"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.02em"
  hand-lg:
    fontFamily: "Kalam, 'Segoe Print', cursive"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.02em"
rounded:
  xs: "4px"
  sm: "6px"
  skip: "8px"
  thumb: "9px"
  md: "10px"
  lg: "12px"
  xl: "18px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 4vw, 56px)"
  band: "clamp(72px, 10vh, 128px)"
  grid: "clamp(18px, 2vw, 30px)"
  steps: "clamp(24px, 2.6vw, 44px)"
  hero: "clamp(32px, 4vw, 64px)"
  card-pad: "15px 20px"
components:
  button-primary:
    backgroundColor: "{colors.honey}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "15px 28px"
    height: "59px"
  button-primary-hover:
    backgroundColor: "{colors.honey-glow}"
    textColor: "{colors.ink}"
  button-ghost:
    textColor: "{colors.ink-soft}"
    typography: "{typography.body}"
  add-pill:
    backgroundColor: "{colors.honey}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "38px"
  frame-card:
    backgroundColor: "{colors.paper-2}"
    rounded: "{rounded.lg}"
    width: "100%"
  frame-head:
    backgroundColor: "{colors.wood}"
    textColor: "{colors.paper}"
    padding: "15px 20px"
  product-thumb:
    backgroundColor: "{colors.wax}"
    textColor: "{colors.honey-deep}"
    rounded: "{rounded.md}"
    size: "64px"
  product-thumb-compact:
    backgroundColor: "{colors.wax}"
    textColor: "{colors.honey-deep}"
    rounded: "{rounded.thumb}"
    size: "52px"
  choice-pill:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "11px 22px"
  step-badge:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.wood-line}"
    typography: "{typography.title}"
    rounded: "{rounded.pill}"
    padding: "9px 18px"
  diag-panel:
    backgroundColor: "{colors.ink-2}"
    textColor: "{colors.paper}"
    rounded: "{rounded.lg}"
    padding: "clamp(32px, 4vw, 48px)"
  cart-drawer:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    width: "min(430px, 94vw)"
  newsletter-field:
    backgroundColor: "{colors.wood-line}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "14px 18px"
    width: "min(340px, 100%)"
---

# Design System: Miels et Nigelle — La Ruche Ouverte

## Overview

**Creative North Star : « La Ruche Ouverte »**

La boutique n'est pas une grille de produits : c'est une ruche en coupe, vue de face, dont chaque cadre numéroté porte un besoin. Le sol de la page est du papier cire ; les temps forts de la lecture sont des bandes architecturales profondes — encre brun ruche, toiture bois — posées sur ce sol comme des pièces rapportées. Le visiteur soulève un cadre, la ruche répond, le pot tombe dans le panier sans quitter la page. Refus confirmé : la grille crème + serif + photo de pot que livrent par défaut toutes les boutiques de miel, concurrent compris. Exécution épurée — aplats nets, blanc généreux, une idée par écran, aucune dentelle rustique.

Le monde tient sur trois matières et rien d'autre. Le **papier cire** est le sol, jamais une décoration. Le **bois** est exclusivement structurel : en-tête, pied, chants de cadre, filets de transition — il ne porte jamais un aplat large ni un accent. Le **miel** est le seul saturé de la page et il vit en aplats : bouton, pastille, opercule, filet qui coule, jauge de livraison. La **craie** n'est pas une couleur de texte : c'est une voix de marge, manuscrite, posée de biais, qui commente sans jamais prendre le rôle d'un titre.

La profondeur ne vient pas de l'ombre mais de l'alternance : bande papier / bande encre / bande papier. Les rares ombres portées sont réservées aux objets réellement posés — la ruche du premier écran, la carte soulevée au survol, le tiroir panier. Un seul moment signé : le filet de miel du cadre soulevé, 4,8 s, qui croît puis lâche sa goutte.

**Key Characteristics:**
- Sol papier cire continu, interrompu par des bandes encre et deux bandes bois, chaque transition marquée d'une bordure bois de 3 px.
- Un accent unique — le miel — employé en aplats, avec deux déclinaisons textuelles strictement réparties clair / sombre.
- Trois voix typographiques : Zilla Slab affirme, Cabin explique, Kalam annote de biais (`rotate(-1.2deg)` à `-4deg`).
- Aucun eyebrow, aucune pastille de section, aucun filet décoratif : un titre de section va directement au `h2`, suivi de son chapeau.
- Composants pris dans le vocabulaire de la ruche : cadres numérotés au pochoir, opercule de cire, tiroir panier, diagnostic qui imprime ligne à ligne.
- Mouvement parcimonieux et honnête : une révélation, un filet, aucune animation d'ambiance.

## Colors

Une palette de trois matières — papier, bois, miel — plus une encre et une craie ; la saturation n'apparaît qu'une fois et c'est délibéré. S'y ajoutent, depuis que le premier écran porte une photographie, **deux voiles** : ce ne sont pas des couleurs de peinture mais des **opacités d'un même brun**, et elles n'existent que pour rendre une image inoffensive pour le texte.

### Primary
- **Miel opercule** (#D9992B) : l'accent unique. Aplats seulement — fond de bouton principal, pastille « + », opercule de cire des cadres SVG, filet de miel qui coule, jauge de livraison offerte, surlignage de sélection, marqueur de quantité du panier. Sa rareté fait sa force : jamais en texte courant sur papier.
- **Miel pressé** (#985C0E) : la déclinaison texte-sur-clair du même accent. Porte le mot accentué du titre (« a son **cadre** »), les prix des puces du hero, le lien « Tout le cadre … » au survol, le `+`/`×` de la FAQ au repos, la mention de livraison offerte dans le tiroir.
- **Miel éclairé** (#E8B440) : la déclinaison texte-sur-sombre. Réservée au survol des boutons pleins, au titre manuscrit du diagnostic et du bulletin, au lien de navigation souligné, au contenu du toast, à l'opercule et au numéro du cadre soulevé.

### Secondary
- **Bois de toiture** (#8A5F34) : structure seule. En-tête collant, pied de page, bandeau d'en-tête de chaque cadre, chapeau du tiroir panier, plinthe et toit de la ruche SVG. Ne porte que du texte clair (`--chalk-dark`, 4.70:1).
- **Bois clair** (#A67D4E) : les chants — arêtes de toit de la ruche, bordure de la pastille de choix, survol du bouton de fermeture du tiroir, filet supérieur de la mention légale.
- **Bois foncé** (#6B4A2E) : les traits. Bordure de transition sous la toiture et au-dessus du socle, cerne du corps de ruche et des cadres SVG, bordure des pastilles d'étape, contour du champ email, souligné des liens secondaires, anneau de focus (`2px dashed`, `offset 3px`).

### Tertiary
- **Craie de marge** (#6E5F42) : annotations manuscrites uniquement — notes de cadre, note du garde-manger, mention vide du panier, libellé « Dans le cadre … : » du hero. 5.57:1 sur papier : lisible, mais sa place est la marge.
- **Craie sur bois** (#F2EBDD) : tout le texte posé sur bois ou sur encre — liens de navigation, chapeaux du diagnostic, texte du bulletin, colonnes du socle, « et » du wordmark.

### Neutral
- **Papier cire** (#F7F2E7) : le sol de la page, **surface imposée par le brief** — à consigner comme telle et non comme un choix de palette. Aucune bande, aucun composant ne le remplace ; c'est le fond du `body`, des sections, des pastilles d'étape, du tiroir panier et du soulignement des boutons secondaires.
- **Papier surélevé** (#FDFBF4) : les surfaces qui se détachent du sol — face des cadres, fond du pied du tiroir panier, survol d'une ligne du garde-manger, fond de la pastille de choix moins/un du panier.
- **Encre brun ruche** (#221A10) : bandeaux profonds (annonce, ardoise, diagnostic), ombre du toast, texte sur aplat miel, ombre du tiroir.
- **Encre +1** (#2E2414) : panneaux posés sur la bande encre — le panneau du diagnostic se distingue du fond par ce seul cran de valeur.
- **Encre adoucie** (#4A3D2A) : texte secondaire sur papier — chapeaux de section, descriptions produits, prix secondaires, liens fantômes.
- **Filet** (#E8DFD0) : tous les filets internes **sur papier ou sur encre posée** — séparateurs de produits dans un cadre, lignes du garde-manger, filets de FAQ, bordure des cadres et des puces. Il ne franchit pas la photographie : le séparateur de la liste d'engagements du hero est passé à `--rule-on-media` le jour où le premier écran a reçu une image.
- **Opercule de cire** (#F0E2A8) : l'opercule clair — fond du cadre SVG non soulevé, numéro pochoir sur l'en-tête bois, survol des boutons de quantité du panier, goutte du wordmark.
- **Réhaut** (#FFFDF6) : le blanc le plus haut — texte du bandeau d'annonce, survol des liens sur encre et sur bois, face intérieure de la ruche, fond des puces du hero.

### Voiles

Ces deux jetons ne sont **pas des couleurs de surface** : ils n'ont aucune existence indépendante, ne se posent jamais à plat, et ne servent qu'à composer le voile du hero. Leur valeur est une **opacité**, pas une teinte — c'est précisément ce qui rend le texte du premier écran lisible quelle que soit la photographie dessous.

- **Voile fort** (`rgba(20, 14, 6, .68)`) : le côté **texte** du hero — sous le titre, le chapeau, les boutons et la liste d'engagements. C'est un brun encre, jamais un noir pur : le voile assombrit sans refroidir les tons ambrés de la photo.
- **Voile doux** (`rgba(20, 14, 6, .44)`) : le côté **ruche** — sous le dessin SVG et ses étiquettes. Plus léger, parce que la ruche est un objet clair (`--white`) qui a besoin de rester détaché du fond.

**La règle de la mesure, pas du réglage.** Ces deux valeurs sont le résultat d'un contraste **mesuré sur le rendu réel**, texte masqué, en échantillonnant la luminance du fond sous chaque zone de texte — pas d'un ajustement à l'œil :

| Zone | Contraste mesuré | Seuil WCAG AA |
|---|---|---|
| Titre | 6,53:1 | 4,5:1 |
| Chapeau | 7,20:1 | 4,5:1 |
| Boutons | 8,75:1 | 4,5:1 |
| Liste d'engagements | 7,10:1 | 4,5:1 |
| Étiquettes de la ruche | 8,14:1 | 4,5:1 |
| Puces produits | 9,77:1 | 4,5:1 |

**Le pire cas mesuré est 6,53:1** — le titre, la plus grande surface de texte et celle qui laisse passer le plus d'image. C'est ce chiffre qui tient tout le reste : le voile doit garantir **≥ 4,5:1 même si la photo est remplacée par un cliché entièrement blanc**. C'est cette garantie, et non la photo choisie, qui rend l'accessibilité du hero **indépendante de l'image**. Changer la photographie sans re-mesurer le voile est la seule manière de casser le premier écran.

**Jeton dormant.** `--honey-on-dark` (#F7F2E7) est déclaré dans `:root` et référencé nulle part : le texte sur aplat miel passe par `--ink` (6.98:1), qui est le choix tenu. À supprimer ou à employer, mais ne pas le réintroduire comme deuxième source de vérité pour « texte sur miel ».

### Named Rules

**La Règle du Miel.** Le miel est un aplat, jamais un corps de texte sur clair. Un seul jeton saturé (#D9992B) pour toutes les surfaces ; dès qu'il faut écrire en miel, on change de jeton selon le fond, jamais la valeur du jeton lui-même. Tableau des paires autorisées — c'est ce tableau, et non l'intuition, qui arbitre :

| Ce qu'on peint | Jeton | Valeur | Fond | Contraste | Verdict |
|---|---|---|---|---|---|
| Aplat : bouton, pastille, opercule, filet, jauge, sélection | `--honey` | #D9992B | — | — | **Oui**, c'est son seul emploi large |
| Texte miel | `--honey` | #D9992B | `--paper` #F7F2E7 | 2.20:1 | **Jamais** |
| Texte miel | `--honey-deep` | #985C0E | `--paper` #F7F2E7 | 4.86:1 | **Oui** |
| Texte miel | `--honey-deep` | #985C0E | `--paper-2` #FDFBF4 | 5.24:1 | **Oui** |
| Texte miel | `--honey-glow` | #E8B440 | `--ink` #221A10 | 9.02:1 | **Oui** |
| Texte miel | `--honey-glow` | #E8B440 | `--ink-2` #2E2414 | 8.00:1 | **Oui** |
| Texte miel | `--honey` | #D9992B | `--ink` #221A10 / `--ink-2` | 6.98:1 / 6.20:1 | Toléré, ponctuel seulement — séparateur du bandeau, chapeau d'ardoise, curseur du diagnostic. Ne jamais l'étendre au corps de texte. |
| Texte sur aplat miel | `--ink` | #221A10 | `--honey` #D9992B | 6.98:1 | **Oui**, c'est la forme par défaut du bouton plein |

**La Règle du Voile Mesuré.** Le hero porte une photographie, et la lisibilité ne doit pas en dépendre. Le voile est donc traité comme une **contrainte d'accessibilité chiffrée**, pas comme un réglage esthétique : il doit garantir **≥ 4,5:1 sur une photo entièrement blanche**, et c'est cette garantie — mesurée, pas supposée — qui autorise à changer le cliché. Corollaire opérationnel : **toute substitution de la photo du hero se paie d'une re-mesure**, jamais d'un « ça a l'air de passer ». Le filet qui sépare la liste d'engagements suit la même logique : c'est `--rule-on-media` (`rgba(242, 235, 221, .26)`, un `--chalk-dark` à 26 %), jamais `--line`, qui disparaîtrait sur clair comme sur sombre.

**La Règle de la Bande Photographique.** `.hero` porte le fond, `.hero-inner` porte la grille. Les deux responsabilités ne se mélangent pas : le fond, le `min-height` et le **padding horizontal** appartiennent à la bande ; la grille, le `max-width` de 1360 px et le **padding vertical** appartiennent au conteneur interne. `.diag` et `.bulletin` suivent déjà exactement ce partage — la bande porte le fond, les marges et la respiration, le conteneur interne (`.diag-inner`, `.bulletin-inner`) porte la largeur utile et la colonne de contenu. C'est donc la convention des bandes pleine largeur du monde, et la respecter évite un faux positif du détecteur, qui voit sinon un padding horizontal sur un conteneur qui n'est pas la bande.

**La Règle de la Craie.** La craie est une voix de marge : notes de cadre, note de stock, libellé « Dans le cadre », panier vide. Elle n'est jamais un eyebrow, jamais un titre de section, jamais un chapeau de section. Ce monde n'a d'ailleurs **aucun eyebrow** : un `h2` est suivi directement de son paragraphe. Ne pas en introduire, et surtout pas en craie.

**La Règle du Bois Structurel.** Le bois ne porte jamais un aplat large ni un accent ; il tient les bords — en-tête, pied, chapeaux de cadre, chants, traits de transition. Le seul texte qu'il accepte est `--chalk-dark` (4.70:1) ou `--wax` pour les numéros pochoir (4.29:1, corps 21px/700, donc au-dessus du seuil grand texte).

## Typography

**Display Font :** Zilla Slab (avec Rockwell, Georgia, serif)
**Body Font :** Cabin, police variable 400–700 (avec Trebuchet MS, Verdana, sans-serif)
**Label/Annotation Font :** Kalam 400/700 (avec Segoe Print, cursive)

**Character :** un slab affirmé pour les titres — il a la massivité d'une enseigne de rucher sans le folklore ; un humaniste sobre et légèrement condensé pour tout ce qui se lit ; une manuscrite pour tout ce qui se dit à voix basse en marge. Le contraste entre les trois est franc et ne se mélange jamais : chaque voix a un rôle exclusif.

### Hierarchy — l'échelle réelle, par rôle

Le monde n'a pas sept pas typographiques : il en a **vingt-sept**, relevés dans `styles.css`. Ils se lisent **par rôle**, jamais en liste plate. Un même pas peut servir deux rôles voisins ; c'est signalé quand c'est le cas.

| Rôle | Pas | Valeur | Usage |
|---|---|---|---|
| **① Affichage** | `display` | `clamp(38px, 4.2vw, 64px)` | le `h1` du premier écran, seul à cette taille. Le mot accentué est en `--honey-glow` — le hero étant passé sur photo, l'accent clair a remplacé `--honey-deep`, qui n'y tenait plus. |
| | `display-sm` | `clamp(36px, 10vw, 50px)` | le même `h1` sous 760 px : il ne rétrécit pas, il se resserre — la borne basse descend à 36 px parce que la colonne, elle, est devenue étroite. |
| | `display-slate` | `clamp(19px, 2vw, 25px)` | la phrase manuscrite de la bande ardoise, pleine largeur, en Kalam. |
| **② Titres de section** | `headline` | `clamp(34px, 3.6vw, 54px)` | les `h2` de section — « Soulevez un cadre. », « Le garde-manger. », « Ce qu'on demande à la ruche. ». |
| | `headline-diagnostic` | `clamp(36px, 4.4vw, 58px)` | `Répondez, la ruche imprime.`, en Kalam `--honey-glow`. |
| | `headline-bulletin` | `clamp(34px, 4vw, 50px)` | le titre manuscrit du bulletin, même voix, autre bande. |
| **③ Titres de carte** | `title` | `21px` | nom de cadre dans l'en-tête bois, nom de produit du garde-manger, question de FAQ, prix du résultat de diagnostic. |
| | `title-result` | `22px` | nom du produit trouvé par le diagnostic ; glyphe `+` de la pastille de FAQ. |
| | `title-lg` | `23px` | titre d'étape de la fabrique, wordmark de la toiture, annotation craie du SVG. |
| | `title-glyph` | `24px` | le `+` de la pastille compacte — un glyphe, pas une lettre. |
| | `title-xl` | `25px` | chapeau du tiroir panier, wordmark du socle, note « le cadre est vide ». |
| | `title-numeral` | `26px` | numéro pochoir de la ruche SVG, sous-total du panier, confirmation du bulletin. |
| **④ Corps** | `body` | `18px` | tout le texte courant, **max 68 ch**. |
| | `body-diagnostic` | `18.5px` | le journal du diagnostic, à `line-height: 1.7` — il se lit ligne à ligne. |
| | `body-sm` | `17px` | corps sous 760 px, champ email et champ de quantité, prix des listes, libellé SVG des cadres. |
| | `body-xs` | `16px` | libellé du bouton panier, « Dans le cadre … », « Recommencer le diagnostic », ligne d'accroche du socle. |
| | `body-2xs` | `15.5px` | puce produit du hero, lien « Tout le cadre … », format de conditionnement, nom de produit sous 520 px. |
| **⑤ Texte secondaire** | `lede` | `clamp(19px, 1.5vw, 22px)` | le paragraphe d'ouverture du hero uniquement, **max 36 ch**, en `--chalk-dark` (et non `--ink-soft`, qui disparaîtrait sur photo). La mesure courte est la décision ; ne pas l'élargir pour « remplir » la colonne. |
| | `secondary` | `17.5px` | les réponses de la FAQ, en retrait de 56 px. |
| **⑥ Libellés** | `label` | `15px` · `.12em` | intitulés de colonnes du socle, en petites capitales. |
| | `label-nav` | `16.5px` · `.04em` | liens de navigation de la toiture et du socle. Le même pas 16,5 px sert de corps aux preuves du hero et au texte des étapes : c'est le seul pas franchement partagé. |
| | `label-announce` | `14px` · `.04em` | bandeau d'annonce, mention légale du socle, compteur du panier, libellé du résultat de diagnostic. |
| **⑦ Micro-texte** | `micro` | `13.5px` | mention sous le nom de produit (`250 g · lot n° 12`), étiquettes de paiement, ligne du tiroir panier. |
| | `micro-xs` | `13px` | l'action « retirer » du tiroir — le plus petit texte du monde. |
| **— Voix manuscrite** | `hand` | `19px` | note de cadre (inclinée `-1.2deg`), origine dans le garde-manger, libellé « Dans le cadre … ». |
| | `hand-lg` | `20px` | note de stock du garde-manger (`-0.8deg`), wordmark de la toiture sous 760 px. |

Les **petites capitales** (`font-variant: small-caps`) restent le mécanisme des rôles ⑥ : bandeau d'annonce, liens de navigation, « Dans le cadre … », intitulés de colonnes du socle, libellé du résultat de diagnostic. Elles ont en revanche été **retirées du format de conditionnement** `.stock-fmt` — voir la Règle des Unités.

**Note d'honnêteté — trois paires de quasi-doublons.** `16` / `16,5`, `17` / `17,5` et `13` / `13,5` ne sont pas des pas intentionnels : ce sont des **arrondis d'auteur** accumulés section par section, qu'aucune règle ne distingue. Le système les assume parce qu'ils ne se rencontrent jamais côte à côte dans la même colonne — `16,5` vit dans la navigation, les preuves et les étapes, `16` dans les boutons et les noms de produit ; `17,5` n'existe que dans la FAQ, `17` partout ailleurs ; `13,5` vit sous le nom de produit, `13` sur la seule action « retirer ». Si l'échelle doit un jour être resserrée, c'est **ces trois paires** qu'il faut fusionner, et rien d'autre. En attendant : ne pas en ajouter une quatrième — réutiliser un pas existant coûte toujours moins cher que d'en inventer un à 0,5 px près.

Corollaire de méthode : **l'échelle fait 27 pas et c'est un fait, pas un projet de refonte.** Un détecteur qui la compare au document doit la trouver entière ; un rédacteur qui la juge courte doit d'abord regarder combien de rôles ces pas servent. Le nombre n'est pas le problème — l'absence de rôle l'aurait été.

### Named Rules

**La Règle des Trois Voix.** Zilla Slab affirme (titres, noms, numéros), Cabin explique (corps, étiquettes, boutons), Kalam annote (marges, états vides, confirmations). Aucune ne prend le rôle d'une autre. Un paragraphe de corps en Zilla ou une note de marge en Cabin casse le monde plus sûrement qu'un changement de couleur.

**La Règle du Fichier Redistribuable.** Les trois familles sont sous **SIL OFL 1.1** et auto-hébergées en woff2 — **12 fichiers** sous `assets/fonts/`, sous-ensembles `latin` et `latin-ext`, `font-display: swap`, **aucune requête vers un CDN de polices**. C'est une contrainte de redistribution, pas un détail de performance : la maquette a d'abord embarqué des remplaçants propriétaires copiés du système — Rockwell (Monotype), Corbel et Inkfree (Microsoft) — qui ont été **retirés** ; Rockwell n'était de surcroît pas la police du contrat (Zilla Slab l'était). Les piles ne conservent que des **noms de repli** locaux (Rockwell, Trebuchet MS, Verdana, Segoe Print) : aucun fichier propriétaire n'est distribué. Ne jamais réintroduire un fichier de fonte non-OFL, ni un `<link>` vers un CDN. Corollaire mineur : aucun italique n'étant livré, le « et » du wordmark est une oblique **synthétisée** par le navigateur — c'est un choix assumé, pas un oubli de fichier.

**La Règle des Unités — insécables, et jamais capitalisées.**

Un nombre et son unité sont **un seul mot** : ils ne se séparent pas en fin de ligne. Toutes les mentions du monde sont écrites avec une **espace insécable** (`U+00A0`) entre le nombre et son symbole — `40 j`, `n° 12`, `1re pression`, `250 g`, `100 ml`, `60 gélules`, `2025`, `26,90 €`. Le relevé de `index.html` en compte **28 occurrences** : ce n'est pas une coquetterie de typographe, c'est ce qui empêche un « j » orphelin de se retrouver seul en début de ligne sous un prix, et un « € » de tomber à la ligne loin de son montant. **Toute nouvelle mention chiffrée s'écrit avec une insécable** — y compris dans les libellés `aria-label` et les chaînes produites par `app.js`.

Corollaire de la même famille : **`font-variant: small-caps` ne s'applique jamais à un symbole d'unité.** Elle a été **retirée de `.stock-fmt`** (le format de conditionnement du garde-manger) précisément pour cela : `small-caps` transformait le « g » de `250 g` en « G » majuscule, et un « 250 G » se lit comme un gigaoctet, pas comme un poids. Les petites capitales restent légitimes sur des **mots** — navigation, intitulés, bandeau — jamais sur une **unité de mesure**. C'est la raison d'être du découpage : le rôle ⑥ *Libellés* porte les capitales, `.stock-fmt` ne les porte plus et n'est plus qu'un texte secondaire en `--ink-soft` avec `letter-spacing: .04em` et `white-space: nowrap` (qui, lui, empêche bien `250` et `g` de se séparer — les deux protections se cumulent).

## Layout

Le monde est un sol papier continu de **1360 px** de large utile, gouttière `clamp(20px, 4vw, 56px)`, sur lequel sont posées des **bandes architecturales profondes**. Le rythme des bandes est la structure porteuse de la page ; chaque transition est marquée par une **bordure bois de 3 px**. **Une seule bande fait exception à la règle du sol papier : la première.** Le hero est une **bande photographique pleine largeur** sous un voile sombre — la photographie a remplacé l'aplat papier sans rien changer au principe, puisque le voile ramène l'image à une profondeur d'encre comparable à celle des autres bandes.

Séquence des bandes, **révisée** par la refonte du hero — c'est la nomenclature officielle du monde, dans l'ordre du document, chrome compris : **annonce encre → toiture bois → hero photographique → ardoise encre → papier (cadres, garde-manger, fabrique, questions) → diagnostic encre → papier (fabrique, questions, bulletin) → socle bois.**

Relevé au pixel sur `desktop.png` (1440×900 de fenêtre), qui précise la séquence :

| Bande | Fond | Transition | Hauteur mesurée |
|---|---|---|---|
| Bandeau d'annonce | `--ink` | coupe nette | 40 px |
| Toiture (collante, `top: 0`, `z-index: 40`) | `--wood` | 3 px `--wood-line` + ombre portée de 6 px sous la barre | 76 px |
| Corps ouvert (hero) — **bande photographique** | photo + voile `--veil-strong` → `--veil-soft` (repli : `--ink`) | coupe nette | `min-height: clamp(520px, 70vh, 720px)`, annulé sous 760 px |
| Ardoise | `--ink` | coupe nette | 84 px |
| Cadres · Garde-manger · Fabrique · Questions | `--paper` | — | sol continu — sa hauteur dépend de la grille des cadres et s'est **allongée** au passage en 2-up |
| Diagnostic | `--ink` + halo miel radial en haut | 3 px `--wood` en haut **et** en bas | 647 px |
| Fabrique · Questions · Bulletin | `--paper` | — | — |
| Socle | `--wood` | 3 px `--wood-line` | pied de page |

Deux précisions qui évitent les faux débats : le bandeau d'annonce et l'ardoise **n'ont pas** de bordure bois (leur contraste avec le papier suffit) ; le **bulletin** n'est pas une bande pleine largeur mais une bande papier portant un **massif encre de 880 px** centré (rayon 18 px, ombre douce) — c'est ce massif qui se lit comme la huitième bande dans l'alternance. Le hero, lui, **n'a pas non plus de bordure bois** : une bande photographique se détache par son propre cadrage, et une lisière bois y ferait un cadre autour d'une fenêtre.

### La bande photographique du hero — deux porteurs, deux responsabilités

C'est la seule mise en page pleine largeur à deux niveaux du monde, et sa lecture doit être sans ambiguïté :

- **`.hero.hero--media`** porte le **fond** : la photographie (`background-size: cover`, `background-position: center 52%`), le voile `::before`, le repli `background-color: var(--ink)`, le `min-height: clamp(520px, 70vh, 720px)` et le **padding horizontal** `clamp(20px, 4vw, 56px)`. C'est la bande.
- **`.hero-inner`** porte la **grille de contenu** : deux colonnes `minmax(0, 5fr) / minmax(0, 6fr)`, `gap: clamp(32px, 4vw, 64px)`, `align-items: center`, `max-width: 1360px`, centré, et le **padding vertical** `clamp(40px, 6vh, 76px)` en haut / `clamp(48px, 7vh, 92px)` en bas.

**Deux images pour un seul fond**, avec bascule à **760 px** :

| Fichier | Dimensions | Poids | Cadrage | Emploi |
|---|---|---|---|---|
| `assets/photos/hero.jpg` | 1920 × 1080 | 356 Ko | `center 52%` | fenêtres larges |
| `assets/photos/hero-mobile.jpg` | 900 × 1200 | 208 Ko | `center 45%` — cadrage portrait plus serré | sous 760 px |

Le cadrage vertical n'est pas le même dans les deux cas, et c'est voulu : la photo de bureau est paysage et son sujet est haut ; la photo de téléphone est portrait, et 45 % ramène le geste dans la fenêtre utile. **Changer ces pourcentages est un changement de cadrage, pas un réglage d'humeur** — le vérifier sur la capture, jamais à l'aveugle.

Le voile ne peut pas être décrit sans sa composition exacte : `.hero--media::before` superpose **deux dégradés**, et c'est leur croisement qui produit les contrastes mesurés.

- **Horizontal, `100deg`** — l'axe de lecture : `--veil-strong` (rgba(20,14,6,.68)) côté texte → `rgba(20,14,6,.58)` à 38 % → `rgba(20,14,6,.48)` à 70 % → `--veil-soft` (rgba(20,14,6,.44)) côté ruche. La densité suit la densité de texte, pas la composition de la photo.
- **Vertical, `180deg`** — le rattrapage des bords : `rgba(20,14,6,.12)` en haut → `rgba(20,14,6,.34)` en bas. Il assure qu'une photo au ciel clair ne vienne pas lécher le bandeau d'annonce, et que le bas de bande se raccorde au sol papier sans coupure brutale.


### Grilles

- **Hero** : la grille est portée par **`.hero-inner`** — deux colonnes `5fr / 6fr`, `gap: clamp(32px, 4vw, 64px)`, `align-items: center`, 1360 px ; sous 980 px, une seule colonne. Le padding horizontal, lui, est sur `.hero` : c'est la bande qui le porte, pas le conteneur (voir *La bande photographique du hero*).
- **Cadres** : **2 colonnes**, `gap: clamp(20px, 2.4vw, 34px)` ; **1 colonne sous 820 px**. Jamais 4-up — la raison est en *Règle de Grille des Cadres*.
- **Garde-manger** : liste de 1100 px de large, lignes à filets — jamais des cartes.
- **Diagnostic** : colonne unique de 880 px centrée ; le panneau fait 260 px de haut minimum quoi qu'il arrive.
- **Fabrique** : 4 colonnes `gap: clamp(24px, 2.6vw, 44px)` ; 2 colonnes (`row-gap: 56px`) sous 1120 px ; 1 colonne sous 760 px.
- **Questions et Bulletin** : 880 px.
- **Socle** : `2fr 1fr 1fr 1fr` ; `1fr 1fr` sous 760 px ; `1fr` sous 460 px.
- **Vignettes produit** : 64 px (52 px en variante compacte) ; réduites à 54 / 46 px sous 520 px, palier qui resserre aussi la gouttière des cadres et de la liste, et masque `.stock-fmt`.
- **Rythme vertical** : chaque section ouvre sur `clamp(72px, 10vh, 128px)` ; le diagnostic respire un peu moins en haut (`clamp(72px, 9vh, 116px)`) et davantage en bas (`clamp(80px, 10vh, 124px)`). Ce sont les seules valeurs de respiration du monde — ne pas en inventer d'autres.

**Les six paliers de rupture, dans l'ordre où ils tombent** : `1120 px` (fabrique 4-up → 2-up) · `980 px` (**`.hero-inner` en colonne unique**, ruche et puces plafonnées à 520 px) · `820 px` (**cadres 2-up → 1 colonne**, le décalage des cartes paires disparaît) · `760 px` (corps 18 → 17 px, toiture sur deux rangées, navigation défilante, fabrique en colonne unique, annotations craie du SVG masquées, socle 2 colonnes, **hero : photo portrait, `min-height` annulé, `h1` à `clamp(36px, 10vw, 50px)`, padding du `.hero-inner` à `36px … 44px`**) · `520 px` (**vignettes réduites**, gouttières resserrées, `.stock-fmt` masqué) · `460 px` (socle en colonne unique, boutons pleine largeur).

**Deux pièges de la mise en page pleine largeur — payés une fois, à consigner.**

**Piège — la grille a changé de porteur.** Lors de la refonte du hero en pleine largeur, la grille est passée de `.hero` à `.hero-inner`. Les règles responsives qui visaient encore `.hero { grid-template-columns: 1fr }` ont **silencieusement cessé de s'appliquer** : le contenu mobile est resté écrasé sur une colonne étroite, et rien dans le CSS ne le signalait — la règle était simplement devenue morte. **Toute future mise en page pleine largeur doit commencer par relire les media queries de l'ancien porteur** : une grille qui déménage emporte ses paliers avec elle, et un sélecteur qui ne matche plus ne produit ni erreur ni avertissement.

**Piège — le padding horizontal appartient à la bande.** Le padding horizontal vit sur `.hero`, pas sur `.hero-inner`. C'est le partage que suivent déjà les autres bandes pleine largeur du projet — `.diag` porte son fond et ses marges, `.diag-inner` et `.bulletin-inner` portent la largeur utile — et il a une conséquence pratique : un padding horizontal posé sur le conteneur interne est vu par le détecteur comme un faux positif. La règle est simple : **la bande porte le fond, les marges latérales et la hauteur minimale ; le conteneur interne porte la grille, la largeur utile et la respiration verticale.**

### La Règle de Grille des Cadres — décision tranchée, révisée en 2-up

`.frames` porte `grid-template-columns: repeat(2, minmax(0, 1fr))`, `gap: clamp(20px, 2.4vw, 34px)` et `align-items: stretch`. Les cartes **paires** (`nth-child(2)`, `nth-child(4)`) reçoivent `margin-top: 30px`. Conséquence voulue : l'alternance se lit sur les **en-têtes**, tandis que les **deux pieds de chaque rangée restent rigoureusement alignés**, parce que l'étirement absorbe le décalage dans la hauteur de chaque carte. Sous **820 px**, la grille passe en colonne unique et `nth-child(even)` retombe à `margin-top: 0` : l'alternance disparaît d'elle-même quand il n'y a plus de colonne à alterner.

**Pourquoi 2 et non 4 — la raison est la vignette.** La grille a d'abord été ouverte en 4-up ; l'arrivée des vignettes produit l'a tuée. Calculé sur la boîte (et non mesuré), à 1440 px de fenêtre : 1360 px de large utile, moins deux gouttières de 56 px, moins trois `gap` de 28,8 px, il reste **≈290 px par carte** en 4-up — dont 2 px de bord, 40 px de rembourrage de face, 64 px de vignette et 12 px de gouttière interne : la colonne de texte tombe à **≈90 px**, soit huit à dix caractères par ligne. « Miel Nigelle Moringa » y prend trois à cinq lignes, la ligne produit devient plus haute que la vignette qu'elle porte, et le rythme de lecture casse. En 2-up la même carte fait **≈607 px** et le nom tient sur une ou deux lignes. Le seuil de bascule suit la même logique : **820 px** est la largeur sous laquelle une carte n'a plus de quoi loger vignette + nom + prix + pastille sans tronquer — **et non plus 760 px**, qui était le seuil de la colonne unique de *texte*, pas celui d'une carte à vignette. **La règle 4-up ne doit pas être réintroduite « pour densifier » : la densité se paie en noms coupés.**

**Ce qui reste vrai de la décision d'origine.** L'invariant n'a jamais été une valeur en pixels : c'est **l'égalité des pieds à l'intérieur d'une rangée**, qui donne à la rangée son assise. Les relevés chiffrés de la passe 4-up — en-têtes 1335 / 1365 / 1335 / 1365 px, pieds 1791 ×4 (écart 0), bas de carte 1845 ×4 — décrivent une géométrie qui n'existe plus ; ils restent consignés **comme histoire de la décision, pas comme cote à tenir**. L'invariant à revérifier en 2-up est : *deux pieds alignés par rangée, écart 0*, la valeur absolue dépendant de la hauteur de la capture et de la largeur de fenêtre.

### Les notes craie ne sont pas alignées — décision, également tranchée

Conséquence assumée de la règle ci-dessus : `.frame-face` s'étire (`flex: 1 1 auto`) alors que la note craie reste dans le flux du contenu. L'écart entre la note craie et le haut du pied de carte **varie donc d'une carte à l'autre** — c'est le fait à retenir ; les valeurs chiffrées (**91 / 39 / 48 / 17 px** pour le relevé de la passe 4-up, hauteurs de carte 510 / 480 / 510 / 480) appartiennent à la géométrie précédente et ne sont plus des cotes. L'écart de 30 px entre les deux paires était exactement le `margin-top` du décalage, que l'étirement n'annule pas en hauteur — il n'annule que la **position du bas**, d'où l'égalité stricte des pieds dans une rangée.

L'effet reste **le plus visible en fenêtre étroite** : c'est là que la carte la plus courte de la rangée creuse un vide entre sa dernière ligne produit et sa note craie, avant que l'étirement ne rattrape le pied. En 2-up, ce régime commence dès 820 px — plus tôt qu'avant, puisque la bascule a elle-même été remontée.

**Ancrer la note craie au pied est une décision séparée — ne pas revenir sur l'alignement des pieds pour corriger ce creux.** Si le creux doit un jour disparaître, la solution est un ancrage de la note (`margin-top: auto` sur la note, ou une rangée de poussée dans `.frame-face`), jamais un abandon de l'étirement.

### Vérification (relevé de la revue de finition)

- **CTA** : bouton du hero et bouton du diagnostic — **59 px** tous les deux, `line-height: 28.8px`, `padding: 15px 28px`, rayon 10 px, corps 18 px / 700, **aucun style inline**. La cohérence des deux est structurelle, pas cosmétique.
- **Pastille compacte** : 38 × 38 px, **17 occurrences** dans `index.html` (12 dans les cadres, 5 dans le garde-manger).
- **Vignettes produit** : **17 occurrences** — 12 en `.pthumb` (64 px) dans les cadres, 5 en `.pthumb--sm` (52 px) dans le garde-manger. **17 pour 17 pastilles** : chaque ligne produit porte les deux, jamais l'une sans l'autre.
- **État des photos** : **le hero porte une photographie** — `assets/photos/hero.jpg` (1920×1080, 356 Ko) et `hero-mobile.jpg` (900×1200, 208 Ko), bascule à 760 px. Les **12 vignettes produit** sont, elles, désormais livrées (12 fichiers sur 17 emplacements) ; les **5 emplacements restants** (`miel-eucalyptus`, `miel-citron-gingembre`, `shilajit`, `huile-figue`, `miel-prairie`) s'affichent en repli `--vide` — la goutte de miel. La distinction compte : **une vignette peut manquer sans que le monde paraisse cassé, mais un hero sans photo n'est plus le hero.** Provenance et licences des visuels : `assets/photos/PROVENANCE.md` ; convention de nommage et emplacements libres : `assets/photos/LISEZ-MOI.md`.
- **Non-régression** : balayage à 1440 / 1000 / 760 / 500 / 390 px — `overflow-x = 0` partout.
- **Captures de référence** (régénérées à la passe 2-up) : `hero.png` 1440×900 · `desktop.png` **1440×6000** · `mobile.png` **390×10400**. Les hauteurs ont augmenté par rapport à la passe 4-up (5 400 et 9 200) : la grille des cadres plus large mais plus haute est la cause unique. Toute capture qui ne fait pas ces dimensions est antérieure au passage en 2-up. **Ces trois captures sont antérieures à la refonte du hero** : elles montrent encore le premier écran en aplat papier et ne peuvent pas servir de référence au voile ni au cadrage de la photo. Les reprendre à la prochaine passe.

## Elevation & Depth

Le système est **plat par défaut** et **tonal par construction** : la profondeur vient d'abord de l'alternance papier / encre / bois, pas de l'ombre. Les ombres n'existent que là où un objet est réellement *posé sur* la page — la ruche du premier écran, la carte de cadre que le survol soulève, le tiroir panier qui glisse, le toast qui flotte. Aucune bande ne porte d'ombre ; aucune ombre n'est utilisée comme séparateur (c'est le rôle des bordures bois de 3 px).

### Shadow Vocabulary
- **Ombre douce** (`0 18px 40px rgba(0, 0, 0, .18)`) : le massif du bulletin, posé sur le sol papier.
- **Ombre d'élévation** (`0 28px 56px rgba(0, 0, 0, .24)`) : la carte de cadre au survol / focus, et le toast.
- **Ombre d'objet** (`0 16px 28px rgba(60, 45, 20, .18)`, en `drop-shadow` SVG) : le corps de la ruche **sur le sol papier** — seule ombre teintée bois du monde, avec son ellipse de sol (`rgba(60, 45, 20, .16)`).
- **Ombre de panneau** (`0 24px 56px rgba(0, 0, 0, .45)`) : le panneau du diagnostic, détaché du fond encre.
- **Ombre de tiroir** (`-24px 0 56px rgba(34, 26, 16, .28)`) : le tiroir panier, projeté vers la gauche.
- **Ombres de bouton** (`0 10px 24px rgba(0, 0, 0, .18)` au repos, `0 16px 32px rgba(0, 0, 0, .24)` au survol ; `0 6px 14px rgba(0, 0, 0, .18)` pour la pastille compacte).
- **Ombre de barre** (`linear-gradient(180deg, rgba(46,33,19,.28), transparent)`, 6 px) : sous la toiture collante, pour décoller la barre du contenu qui défile dessous.

**Le second vocabulaire — les ombres du hero sur photo.** Depuis que le premier écran porte une image, quatre jetons existent pour une seule fonction : **détacher un texte de la photographie qu'il recouvre**. Ce ne sont pas des ombres d'objet au sens de la règle du plat par défaut — elles ne marquent ni un état, ni une élévation, ni une matérialité. Elles remplacent une **luminance qu'on ne contrôle pas** par un fond local que l'œil peut lire. Leur noirceur est nettement plus haute que celle des ombres de page, et c'est normal : elles luttent contre une image, pas contre du papier.

| Jeton | Valeur | Posé sous |
|---|---|---|
| `--shadow-title` | `0 2px 24px rgba(0, 0, 0, .45)` | le `h1` du hero |
| `--shadow-ink` | `0 1px 14px rgba(0, 0, 0, .50)` | le chapeau `lede` |
| `--shadow-action` | `0 12px 30px rgba(0, 0, 0, .42)` | le bouton plein du hero |
| `--shadow-object` | `0 22px 44px rgba(0, 0, 0, .50)` | la ruche SVG, passée sur photo |

Deux jetons d'ombre vont de pair avec ce jeu sans être des ombres portées : **`--shade-void`** (`rgba(0, 0, 0, .38)`) est l'**ellipse de sol** de la ruche quand elle est posée sur la photo — un contact plus sombre que l'ombre teintée bois du sol papier, parce qu'un contact sur image doit être franc pour être vu ; **`--rule-on-media`** (`rgba(242, 235, 221, .26)`) est le filet clair qui sépare la liste d'engagements — un `--chalk-dark` à 26 %, et non `--line`, qui disparaîtrait aussi bien sur clair que sur sombre.

**Ce que ces jetons ont remplacé.** `--shadow-title`, `--shadow-ink`, `--shadow-action`, `--shadow-object`, `--shade-void` et `--rule-on-media` ont été créés en **extrayant des valeurs écrites en dur**. C'est cette extraction — et non un changement d'apparence — qui a fait passer le détecteur de **3 constats `design-system-color` à 0**. Le monde n'a pas changé de couleur : il a cessé d'avoir des valeurs non nommées.

### Named Rules

**La Règle du Plat par Défaut.** Une surface est plate au repos. L'ombre est une **réponse à l'état** (survol, focus, ouverture) ou la marque d'un objet physiquement posé — jamais une décoration de mise en page. Un encadré qui reçoit une ombre sans changer d'état a été mal compris.

**La Règle de la Bande Sans Ombre.** Aucune bande encre ou bois ne porte d'ombre interne ni externe : leur profondeur est tonale. La seule exception est le halo radial miel (`radial-gradient(1200px 520px at 50% -90px, rgba(217,153,43,.16), transparent 62%)`) qui éclaire le haut de la bande diagnostic — c'est de la lumière, pas de l'ombre.

**La Règle de l'Ombre de Lisibilité.** Une ombre posée sous un texte n'est légitime que dans **un seul cas** : le texte recouvre une image dont on ne maîtrise pas la luminance. Les quatre jetons `--shadow-title`, `--shadow-ink`, `--shadow-action` et `--shadow-object` n'existent que pour le hero, et ils n'ont **aucun droit de sortie** : poser `--shadow-title` sous un titre de section sur papier ajouterait une ombre décorative là où la règle du plat par défaut l'interdit. Corollaire : ces ombres **ne dispensent pas du voile**. Elles rattrapent un contraste marginal, elles ne remplacent pas la garantie ≥ 4,5:1 — une ombre portée ne se mesure pas, un voile si.

## Shapes

Le monde est **franchement arrondi sur les objets, franchement droit sur les bandes**. Aucune bande n'a de rayon ; tout ce qui est posé dessus en a un. Le rayon de référence est **12 px** (`--radius`) : cadres, puces, panneau de diagnostic, résultat de diagnostic, toast. Les boutons et les champs descendent à **10 px** ; le massif du bulletin monte à **18 px** (`calc(var(--radius) + 6px)`) parce que sa taille réclame un coin plus généreux ; les petites pièces — étiquettes de paiement — se contentent de **6 px** ; l'anneau de focus porte **4 px**.

**L'échelle compte neuf rayons, et deux d'entre eux sortent de la progression.** Relevé de `styles.css` : `4`, `6`, **`8`**, **`9`**, `10`, `12`, `999px`, plus `var(--radius)` (12 px) et `calc(var(--radius) + 6px)` (18 px). Les deux pas intermédiaires ne suivent aucune progression (4 → 6 → 10 → 12 → 18) et n'ont pas été inventés par principe : chacun vient d'un objet précis.

- **8 px — la pastille du lien d'évitement** (`.skip`). Un rayon de 10 px y aurait paru mou à côté des 4 px du contour de focus qui l'entoure à l'apparition.
- **9 px — la vignette produit compacte** (`.pthumb--sm`, 52 px). Un cran sous les 10 px de la vignette pleine, pour que la réduction se lise aussi dans le coin : à 52 px, un coin de 10 px paraît plus rond qu'à 64.

Ni l'un ni l'autre n'est un pas d'échelle : ce sont **deux rayons d'objet**, nommés `skip` et `thumb` dans le frontmatter pour qu'on ne les confonde pas avec les pas `sm` et `md`. Ne pas les promouvoir en pas génériques, ne pas les « corriger » vers 10 px.

La **pastille** (`border-radius: 999px`) est la deuxième forme du vocabulaire et elle est réservée aux pièces courtes et tactiles : bouton panier, compteur du panier, puce de produit, pastille d'ajout, pastille de choix du diagnostic, pastille d'étape, pastille `+`/`×` de la FAQ, jauge de livraison. Jamais sur un bloc de texte.

**Le jeton `--drop` — une forme, pas une image.** `:root` déclare `--drop`, une **goutte de miel en data-URI SVG** (`viewBox="0 0 24 30"`, chemin rempli en noir uni). Elle ne s'emploie jamais comme `background-image` : elle sert de **masque CSS** — `mask: var(--drop) center / 23px 29px no-repeat` — posé sur un `::after` rempli en `--honey-deep` à `opacity: .34`. Le noir du data-URI est donc indifférent : seul son **alpha** compte, et la goutte prend la couleur de ce qui la porte. En variante compacte, le masque descend à `19px 24px`.

C'est la **marque de repli de la maison** : elle remplace le carré vide quand une photo manque. Elle n'est pas décorative et ne doit pas devenir un ornement — pas de goutte en filigrane, pas de goutte en puce de liste, pas de goutte ailleurs que dans une vignette en repli ou dans le wordmark (qui, lui, la dessine en `<svg>` et non par masque).

**Bordures.** Trois épaisseurs, trois rôles, pas une de plus : **3 px** de bois pour les transitions de bandes (toiture, diagnostic, socle, chapeau du tiroir) ; **2 px** pour les bords d'objet (cadre de carte en `--line`, pastille d'étape en `--wood-line`, bordure haute du pied du tiroir) ; **1 à 1,5 px** pour tout le reste — filets internes en `--line`, contours de pastilles et de champs en `--chalk-dark`, `--wood-2` ou `--wood-line`. Le contour de focus est un `2px dashed --wood-line` à `offset 3px` : un trait de craie, pas un halo. **Sur photo, une seule couleur de filet est autorisée** — `--rule-on-media`, le `--chalk-dark` à 26 % du séparateur d'engagements du hero : ni `--line` ni `--wood-line` ne survivent à une image claire.

**Géométrie SVG.** La ruche est dessinée, pas photographiée : toit en trapèze `--wood` avec arbalétriers `--wood-2`, corps blanc cerclé de 3 px `--wood-line` (`rx: 10`), deux planches en `--line`, plinthe bois `rx: 6`, ellipse de sol. Les cadres sont des rectangles `rx: 8` (bois) portant un opercule `rx: 4` (cire) et un numéro pochoir. Les rayons SVG suivent l'échelle CSS : 4, 6, 8, 10. **Sa géométrie ne change pas quand elle passe sur photo** : seuls ses remplissages basculent (voir *Components — La bande photographique du hero*). La ruche reste dessinée au-dessus d'une image — c'est le contraste qui fait le monde, pas la cohérence des médiums.

**Inclinaison manuscrite.** Toute note craie est posée de biais, avec une valeur propre à son rôle : note de cadre `rotate(-1.2deg)`, note de stock `rotate(-.8deg)`, note du toit `rotate(-4deg)`, panier vide / toast / confirmation du bulletin `rotate(-1.5deg)`. Aucune inclinaison sur autre chose que de la craie.

## Components

### La bande photographique du hero — composant signature

La première section n'est plus un aplat papier mais une **bande photographique pleine largeur** posée sous un voile sombre, dont le contenu est tenu par un conteneur interne. Sa description complète est en *Layout* ; ce qui suit est le **jeu de règles d'inversion** qui l'accompagne, et c'est lui qu'il faut retrouver ici.

**Deux porteurs.** `<section class="hero hero--media">` porte le fond, le voile, le `min-height` et le padding horizontal ; `<div class="hero-inner">` porte la grille `5fr / 6fr`, le `max-width` de 1360 px, la gouttière et le padding vertical. Le fond du hero est une photo (`hero.jpg`, puis `hero-mobile.jpg` sous 760 px) ; `background-color: var(--ink)` reste le repli si l'image ne charge pas — **le hero doit rester un hero même sans sa photo**, et le voile garantit que le texte y reste lisible.

**Tout ce qui est passé sur fond sombre a été inversé** — par un jeu de règles `.hero--media …`, jamais par des exceptions locales dispersées :

| Élément | Jeton sur photo | Ce qu'il remplace |
|---|---|---|
| Titre (`h1`) et puces produit | `--paper` | `--ink` |
| Mot accentué du titre | `--honey-glow` | `--honey-deep` |
| Chapeau (`lede`) | `--chalk-dark` | `--ink-soft` |
| Liste d'engagements | `--chalk-dark` | `--ink-soft` |
| Icônes d'engagement (`svg`) | `--honey-glow` | `--honey-deep` |
| Filet de la liste d'engagements | `--rule-on-media` | `--line` |
| Étiquettes de la ruche (`Immunité` / `Respiration` / `Digestion`) | `--paper` | `--ink` |
| Annotation craie du SVG | `--chalk-dark` | `--chalk` |
| Ombre au sol de la ruche | `--shade-void` | `rgba(60, 45, 20, .16)` |
| Ombre portée de la ruche | `--shadow-object` | `--shadow-hive` (`drop-shadow(0 16px 28px …)`) |

Deux points qu'il ne faut pas « simplifier » : les **puces produit** gardent leur fond `--white` et leur bordure `--line` — elles ne sont pas inversées, elles sont **posées** sur la photo comme des étiquettes, et c'est ce qui les rend lisibles sans dépendre du voile ; les **planches et arêtes de la ruche** restent en `--line` et `--wood-line` (`.hero--media .plank`, `.hero--media .roof-line`), parce que le dessin garde sa propre logique de bois et que seuls ses **remplissages** basculent.

**Typographie du hero.** Le titre affiche `clamp(38px, 4.2vw, 64px)` — **inchangé** par la refonte — et descend sous 760 px à `clamp(36px, 10vw, 50px)` : la borne basse perd 2 px et le plafond 4, parce que la colonne de texte s'est resserrée. Le chapeau reste plafonné à **36 ch** et le corps à 68 ch. `--shadow-title` et `--shadow-ink` sont posés respectivement sous le titre et le chapeau (voir *Elevation & Depth* — Règle de l'Ombre de Lisibilité).

**Vérification du composant, à refaire à chaque changement de photo** : le contraste mesuré zone par zone (tableau en *Colors — Voiles*) doit rester ≥ 4,5:1, le pire cas mesuré étant le titre à **6,53:1**. Le détail du protocole et les licences des deux clichés sont dans `assets/photos/PROVENANCE.md`.

### Buttons

- **Shape :** coins doucement arrondis (10 px), aucun bord, ombre portée au repos. **Dans le hero, l'ombre de repos est `--shadow-action`** et non `--shadow-btn` : c'est la seule substitution d'ombre du bouton, et elle n'existe que parce qu'il est posé sur une photographie.
- **Primary :** aplat miel (#D9992B) sur encre (#221A10), Cabin 18 px / 700, `padding: 15px 28px`, `line-height: 1.6` — **59 px de haut**, en hero comme dans le diagnostic. Le bouton pleine largeur existe dans le tiroir panier (`width: 100%`, texte centré) et sous 460 px il devient la règle pour tous les boutons du hero.
- **Hover / Focus :** le fond passe à `--honey-glow` et le bouton se soulève de `translateY(-2px)` en 0,35 s `cubic-bezier(.16,1,.3,1)`, l'ombre s'élargit ; `:active` ramène à `translateY(0)`. Le focus reste le contour craie global.
- **Ghost :** pas d'aplat — texte `--ink-soft` souligné d'un trait `--wood-line` épais de 1,5 px à 6 px sous la ligne de base ; au survol, le texte passe à `--ink` et le soulignement à `--honey-deep`. C'est l'action secondaire du hero et le lien de cadre en pied de carte (flèche `→` qui avance de 5 px au survol). **Dans le hero, il est inversé** : texte `--paper`, soulignement `--honey-glow`, survol en `--honey-glow` — c'est la seule variante d'inversion du bouton fantôme, et elle ne sort pas de la bande photographique.
- **Pastille compacte (`+`) :** 38 × 38 px, cercle miel, glyphe encre 24 px ; au survol, `translateY(-2px) scale(1.06)` ; à l'appui, `scale(.96)`.

> **Piège n°1 — `.add` est un ÉTAT, pas un composant.**
> `.add` porte l'apparence (miel sur encre, ombre, curseur) et s'applique à deux choses : la **pastille compacte** des listes, et le **CTA large** `.btn.add` produit par le diagnostic. Le gabarit compact vit dans `.add:not(.btn)` — c'est cette seule règle qui détient la géométrie (38 × 38, cercle, `line-height: 1`, `padding: 0`).
> **Toute propriété de géométrie ajoutée à `.add`** (`line-height`, `transform`, `border-radius`, `padding`, `width`…) **rentre silencieusement dans le CTA large `.btn.add` et casse la boîte partagée.** Toute nouvelle géométrie de pastille va dans `.add:not(.btn)`, jamais dans `.add`.

> **Piège n°2 — `line-height` explicite dans `.btn`.**
> `.btn` s'applique à des `<a>` **et** à des `<button>`. Les `<a>` héritent `line-height: 1.6` du `body` ; les `<button>` reçoivent `line-height: normal` de la feuille du navigateur, et cette règle d'agent utilisateur **gagne sur l'héritage**. Sans le `line-height: 1.6` explicite dans `.btn`, le CTA « Trouver mon cadre » (un `<a>`) et le CTA « S'abonner » (un `<button>`) n'auraient pas la même hauteur — d'où les 59 px obtenus par calcul et non par chance. **Même piège pour tout futur style de bouton** : si `.btn` change de `line-height`, vérifier les deux éléments, pas seulement le lien.

### Chips (puces)
- **Style :** fond réhaut (#FFFDF6), bordure 1,5 px `--line`, cercle complet, `padding: 8px 16px`, texte Cabin 15,5 px / 500 avec le prix en `--honey-deep` 700 et chiffres tabulaires.
- **État :** les puces du hero apparaissent avec `chip-in` (0,45 s, décalage de 70 ms par puce) à chaque fois que la ruche change de cadre ; elles sont annoncées par une région `aria-live` et un libellé craie « Dans le cadre *X* : ».

### Cards / Containers
- **Corner Style :** 12 px, `overflow: hidden` pour que l'en-tête bois épouse le coin.
- **Background :** face en papier surélevé (#FDFBF4) ; au survol, un voile miel dégradé (`rgba(239, 197, 95, .22)` → transparent à 52 %) monte du haut de la face. C'est la seule couleur littérale du monde qui ne soit pas un jeton — un voile de survol, jamais un aplat.
- **Shadow Strategy :** plate au repos, `--shadow-lift` au survol / focus (`translateY(-14px)`) — voir *Elevation & Depth*.
- **Border :** 2 px `--line`, virant à `--wood-line` au survol.
- **Internal Padding :** en-tête `15px 20px`, face `8px 20px 6px`, pied `0 20px`.
- **Anatomie d'un cadre :** en-tête bois (numéro pochoir `--wax` + nom de besoin en Zilla 21 px) · face tendue (`flex: 1 1 auto`) contenant trois lignes produits séparées par des filets `--line` — chacune **vignette `.pthumb`**, nom, mention d'origine/lot/infusion, prix tabulaire, pastille `+` — puis la **note craie** inclinée · pied à filet supérieur, poussé au bas de la carte (`margin-top: auto`) et contenant le lien « Tout le cadre … ».
- **Le creux des notes craie :** voir *Layout* — les notes ne sont pas alignées, par décision ; ne pas corriger en touchant aux pieds.

### Vignettes produit (`.pthumb`) — composant ajouté

Chaque ligne produit — les 12 des cadres comme les 5 du garde-manger — ouvre sur sa vignette. C'est la seule image du monde, et elle est **carrée par construction**.

- **Géométrie :** `64 × 64 px`, `border-radius: 10px` (`rounded.md`), `overflow: hidden`, `flex: none` — la vignette ne se comprime jamais pour laisser de la place au texte, c'est le texte qui se replie. Fond `--wax`, bordure 1 px `--line`, contenu centré (`display: flex`, `align-items/justify-content: center`). L'`<img>` interne est en `object-fit: cover`, `z-index: 1`, `display: block`.
- **Variante compacte `.pthumb--sm` :** `52 × 52 px`, `border-radius: 9px`. C'est la vignette du **garde-manger**, dont les lignes sont des lignes de liste et non des cartes — elles supportent une vignette plus discrète.
- **État `.pthumb--vide` :** posée par `app.js`, jamais en dur dans le HTML. Le script parcourt chaque `.pthumb img` et ajoute la classe **soit** immédiatement si l'image est déjà résolue avec `naturalWidth === 0`, **soit** à l'événement `error` (`{ once: true }`) si elle est encore en vol. La règle CSS correspondante masque l'`<img>` (`display: none`) et fait apparaître le repli en `::after` : un aplat `--honey-deep` à `opacity: .34`, masqué par le jeton `--drop` — la **goutte de miel** — centré à `23px 29px` (`19px 24px` en compact). Forme et couleur sont donc dissociées : la goutte vient de `--drop`, sa teinte du fond qui la porte.
- **Pourquoi un repli dessiné plutôt qu'un carré vide :** **12 des 17 emplacements photo sont désormais livrés** ; les 5 restants (`miel-eucalyptus`, `miel-citron-gingembre`, `shilajit`, `huile-figue`, `miel-prairie`) s'affichent en repli. Une grille à moitié photographiée doit rester **présentable et honnête** — une goutte de la maison dit « la photo viendra », un rectangle gris dit « le site est cassé ». Ce repli n'est donc pas une étape provisoire à retirer : **il est le comportement permanent du composant**, et il doit survivre à la livraison complète des visuels. Le dossier d'accueil et la convention de nommage (`<identifiant-produit>.jpg`, la clé déjà utilisée par `data-pid`) sont documentés dans `assets/photos/LISEZ-MOI.md` ; la provenance et les licences des photos en place, dans `assets/photos/PROVENANCE.md`.
- **`alt=""` est volontaire, et le restera.** Le nom du produit est écrit **en clair juste à côté de la vignette**, dans le `<b>` de `.prod-info` / `.stock-name` ; le libellé d'action du bouton voisin (`aria-label="Ajouter Miel Immunité au panier"`) redit déjà le produit. Renseigner un `alt` ferait donc **dire deux fois la même chose** au lecteur d'écran — une vignette décorative correctement neutralisée vaut mieux qu'une redondance. **Ne pas « corriger » ce `alt=""` en `alt="Miel Immunité"` : c'est une décision d'accessibilité, pas un oubli.** Le corollaire est une obligation : si un jour une vignette porte une information que le texte n'a pas, c'est le texte qu'il faut compléter, jamais l'`alt`.
- **Les attributs `width`/`height` (56 × 56) ne sont pas la taille d'affichage** — le CSS impose 64 / 52 px. Ils servent de rapport d'aspect pour réserver la place avant chargement. `loading="lazy"` et `decoding="async"` sont posés sur les 17.
- **La règle de la vignette qui ne casse jamais la grille :** une vignette manquante, lente ou cassée **ne change ni la hauteur de la ligne, ni la largeur de la colonne, ni le nombre de colonnes**. Elle est tenue par trois choses, dans cet ordre : `flex: none` sur `.pthumb` (la boîte ne bouge pas), le repli `--vide` qui remplit exactement la même boîte, et `min-width: 0` sur le conteneur de texte (c'est lui qui cède). **Toute future vignette hérite de cette règle** : on ne dimensionne pas une vignette d'après son image, on dimensionne la boîte, et l'image s'y range.
- **Sous 520 px**, la paire se réduit encore (`.pthumb` 54 px, `.pthumb--sm` 46 px) avec la même gouttière interne de 12 px ; le masque de repli ne suit pas cette réduction (`23px 29px` / `19px 24px` restent), la goutte occupant donc une part légèrement plus grande de la vignette à cette largeur. Si cela devient gênant, le corriger **dans la media query**, pas en changeant le jeton `--drop`.

### Inputs / Fields
- **Style :** champ email du bulletin — fond `--wood-line` (#6B4A2E), texte `--paper`, bordure 1,5 px `--chalk-dark`, rayon 10 px, `padding: 14px 18px`, largeur `min(340px, 100%)`, commencement de texte en `--honey-deep` (`caret-color`). Il est posé au centre du massif encre.
- **Focus :** le contour global, mais recoloré en `--honey-glow` sur fond encre.
- **Error / Disabled :** pas d'état désactivé. L'erreur est parlée, pas peinte : `aria-invalid="true"` sur le champ et toast manuscrit « adresse incomplète — vérifiez votre email ». La mise en forme native est neutralisée (`novalidate`) pour que la réponse reste dans la voix du monde.

### Navigation
- **Barre (toiture) :** collante en haut, 76 px, fond bois, texte `--chalk-dark`, liens en petites capitales 16,5 px espacées de .04em avec un soulignement de 2 px transparent qui passe à `--honey-glow` au survol et fait blanchir le texte. Wordmark Zilla 23 px avec goutte SVG en `--wax` et « et » en italique. Bouton panier : pastille contour `--chalk-dark` avec compteur miel sur encre.
- **La toiture au-dessus de la photo :** la barre est la seule bande bois qui surplombe le hero, et elle n'a pas été touchée par la refonte. C'est volontaire : le bois structurel garde sa valeur, et c'est le hero qui s'est assombri pour s'y raccorder — non l'inverse. Ne pas « adapter » la toiture à la photo en la transparentisant.
- **Sous 760 px :** la toiture passe en deux rangées (`flex-wrap`), le libellé « Panier » disparaît pour ne laisser que l'icône et le compteur, et la navigation devient une rangée défilante horizontale.
- **Pied (socle) :** quatre colonnes bois, intitulés en Cabin 15 px petites capitales espacées .12em ; liens `--chalk-dark` blanchissant au survol, soulignés à 4 px ; étiquettes de paiement en 13,5 px cerclées de 1 px. La mention légale est séparée par un filet `--wood-2`.

### Cadres de la ruche — composant signature
Trois cadres SVG `role="button"`, `tabindex="0"`, chacun avec son `aria-label` (« Soulever le cadre Immunité », etc.). Au repos, tous reposent ; le cadre n°02 s'ouvre au chargement. Survol, focus, clic ou `Entrée`/`Espace` : le cadre visé reçoit `translateY(-46px)` sur le bois, l'opercule et le numéro, l'opercule et le numéro passent à `--honey-glow`, le bois s'assombrit en `--wood-line`, et le **filet de miel** apparaît avec sa goutte. Le clic fait en plus défiler la page jusqu'aux cadres (ou saute directement si le mouvement est réduit). Les puces produits du cadre actif se réécrivent en dessous dans une région `aria-live`.

**La ruche sur photo — mêmes règles, autres jetons.** Le dessin ne change pas de géométrie, seulement de remplissages, par le jeu `.hero--media …` : le corps blanc conserve sa teinte, ses **planches** passent en `--line` et ses **arêtes de toit** en `--wood-line` — le bois du dessin s'aligne sur les jetons de trait, pas sur les aplats ; l'**annotation craie** quitte `--chalk` pour `--chalk-dark` ; les **étiquettes** (`Immunité` / `Respiration` / `Digestion`) passent de `--ink` à `--paper` ; l'**ombre au sol** quitte le brun teinté `rgba(60, 45, 20, .16)` pour `--shade-void` (`rgba(0, 0, 0, .38)`), et l'**ombre portée** quitte la teinte bois pour `--shadow-object` (`0 22px 44px rgba(0, 0, 0, .50)`). La raison est la même dans les deux cas : **sur une photo, une ombre teintée bois se confond avec l'image** — il faut un noir franc pour que le dessin paraisse posé dessus plutôt que collé dedans. Isolé, dans une marge ou sur le sol papier, le dessin garde ses jetons d'origine.

### Diagnostic (une question à la fois)
`Répondez, la ruche imprime.` — le panneau (`.diag-panel`, fond encré +1, 260 px de haut minimum, `role="log"`, `aria-live="polite"`) ne montre jamais qu'**une question et ses réponses**. Le flux : `.diag-lines` reçoit la ligne de question tapée caractère par caractère avec un curseur `▌` clignotant (`› ` en `--honey-glow`), les `.diag-choices` proposent les réponses en pastilles, la réponse choisie s'inscrit en ligne (`→ `, `--chalk-dark`) et la question suivante s'enchaîne. Après la seconde réponse, la ruche écrit « cadre trouvé — je sors le pot. » et fait apparaître la carte `.diag-result` : bandeau papier sur encre, nom du produit en Zilla 22 px, note craie, prix, et **bouton large `.btn.add`** avec son `data-pid`. Un bouton discret « Recommencer le diagnostic » remet le journal à zéro.

### Pastille de choix (`.choice`)
Bouton transparent sur encre, cercle complet, `padding: 11px 22px`, texte papier 17 px / 700, bordure 1,5 px `--wood-2`. La bordure est dimensionnée pour le fond qui la reçoit — **4,11:1 sur `--ink-2`** (le panneau, qui est le fond réel) et 4,63:1 sur `--ink` — et non pour le contraste du texte, qui est déjà maximal. Au survol : bordure `--honey-glow`, fond miel à 18 %, `translateY(-2px)`.

### Pastilles d'étape
Quatre repères `J` · `J+2` · `J+2 → J+42` · `J+45`, en Zilla 700 19 px, cercle complet cerclé de 2 px `--wood-line`, posés en absolu à 64 px au-dessus du titre de chaque étape. La séquence est la seule expression de durée du monde et elle doit rester strictement croissante et honnête : pas de « rapide », pas de « express ».

### FAQ (`+` → `×`)
Chaque question est un `summary` Zilla 21 px avec, à gauche, une pastille ronde de 34 px portant un `+` en `--honey-deep`. À l'ouverture, la pastille **pivote de 45°** — le `+` devient un `×` — et s'emplit de miel avec le glyphe en encre. Au survol de la ligne, la question passe à `--honey-deep`. Les réponses sont en retrait de 56 px, alignées sur le texte de la question et non sur la pastille.

### Tiroir panier
`role="dialog"`, `aria-modal="true"`, 430 px de large (`min(430px, 94vw)`), glissé depuis la droite en 0,45 s, fond papier, chapeau bois à bordure 3 px, fermeture par bouton, clic sur le voile ou `Échap`, avec piège à focus et retour du focus à l'ouvreur. Trois états : **vide** (note craie inclinée « le cadre est vide / soulevez-en un ! »), **rempli** (lignes de produit, quantités en pastilles rondes de 28 px, « retirer » souligné), **pied** contenant la **jauge de livraison offerte**. La jauge est un rail de 8 px en `--line` rempli en miel, dont la largeur vaut `min(100, total/79 × 100)` %, avec un libellé qui bascule de « Plus que X € pour la livraison offerte » à « Livraison offerte — le cadre est assez rempli » ; sous-total en Zilla 26 px tabulaire, puis bouton pleine largeur.

### Toast et confirmations
Toast manuscrit flottant en bas de page, encre sur fond miel éclairé, `rotate(-1.5deg)`, `role="status"`, disparaissant après 2,6 s. Il est la seule réponse aux actions non visibles (ajout au panier, commande de maquette, adresse incomplète) — jamais une modale, jamais une alerte native.

## Do's and Don'ts

### Do:
- **Do** poser chaque bande profonde sur le sol papier avec une bordure bois de 3 px (`--wood-line` sous la toiture et au-dessus du socle, `--wood` autour du diagnostic) : c'est la charnière du rythme.
- **Do** vérifier toute intention de couleur contre le tableau de **la Règle du Miel** : aplats en `--honey`, texte clair en `--honey-deep`, texte sombre en `--honey-glow`.
- **Do** garder les **deux pieds de chaque rangée** de cadre alignés (`align-items: stretch` + 30 px sur les cartes paires) — l'alternance se lit sur les en-têtes, l'assise sur les pieds.
- **Do** laisser les cadres en **2 colonnes** et basculer à 1 colonne seulement sous 820 px : c'est la largeur minimale pour loger vignette + nom + prix + pastille sans couper les noms.
- **Do** donner à chaque ligne produit **sa vignette** (64 px, `52 px` au garde-manger) — les 17 lignes en portent une, aucune n'est optionnelle.
- **Do** garder `flex: none` sur `.pthumb` et `min-width: 0` sur le conteneur de texte : c'est ce couple qui garantit qu'une vignette ne casse jamais la grille.
- **Do** laisser le repli `--vide` remplir exactement la boîte de la vignette — une photo manquante ne doit ni vider la ligne, ni la rétrécir.
- **Do** écrire les nombres et leur unité avec une **espace insécable** (`40 j`, `n° 12`, `1re pression`, `250 g`) dans le HTML **comme** dans les chaînes produites par `app.js`.
- **Do** laisser le `line-height: 1.6` explicite dans `.btn` : il égalise les `<a>` et les `<button>` à 59 px.
- **Do** placer toute nouvelle géométrie de pastille dans `.add:not(.btn)`, jamais dans `.add`.
- **Do** écrire les notes en Kalam, inclinées (`-0.8deg` à `-4deg`), en `--chalk` sur papier et `--chalk-dark` sur encre ou bois.
- **Do** limiter le corps à 68 ch et le chapeau du hero à 36 ch, même dans une colonne large.
- **Do** servir les trois familles depuis `assets/fonts/` en woff2 OFL, avec `font-display: swap`.
- **Do** respecter `prefers-reduced-motion` **et** l'argument `?static` : les deux doivent aboutir au même monde immobile et complet.
- **Do** donner un `aria-label` explicite à chaque cadre, chaque pastille d'ajout et chaque contrôle de quantité — les libellés visibles sont des glyphes.
- **Do** lire cette échelle typographique **par rôle**, et non comme une liste de 27 nombres : un pas sans rôle est un pas à supprimer, pas à documenter.
- **Do** lire le contraste du hero **sur le rendu réel, texte masqué**, en échantillonnant la luminance sous chaque zone de texte — et garantir **≥ 4,5:1 sur une photo entièrement blanche** avant de valider un cliché.
- **Do** laisser le padding horizontal sur **`.hero`** et le padding vertical sur **`.hero-inner`** : c'est la convention des bandes pleine largeur (`.diag`, `.bulletin-inner`), et la déplacer produit un faux positif du détecteur.
- **Do** relire les media queries de l'**ancien porteur** chaque fois qu'une grille change de conteneur : une règle qui ne matche plus ne produit ni erreur ni avertissement, elle cesse simplement d'agir.
- **Do** inverser les couleurs du hero **par le jeu de règles `.hero--media …`**, jamais par des exceptions locales : c'est ce qui permet de retrouver en un seul endroit tout ce qui est posé sur la photo.
- **Do** re-mesurer le voile et le cadrage **à chaque substitution de photographie** : la lisibilité du premier écran ne doit pas dépendre du cliché.

### Don't:
- **Don't** mettre du miel en texte sur papier : `--honey` sur `--paper` tombe à 2,20:1, c'est la seule interdiction absolue de la palette.
- **Don't** ajouter une ombre à une bande, ni utiliser une ombre comme séparateur — la séparation se fait par la bordure bois de 3 px ou par un filet `--line`.
- **Don't** employer la craie comme eyebrow ou comme titre de section : ce monde n'a pas d'eyebrow, un `h2` va directement à son chapeau.
- **Don't** étendre l'usage toléré de `--honey` en texte sur encre (séparateur du bandeau, chapeau d'ardoise, curseur du diagnostic) au corps de texte ou aux liens.
- **Don't** réintroduire la grille des cadres en **4-up** : les vignettes y ramènent les noms de produit à trois à cinq lignes. La densité se paie en noms coupés.
- **Don't** « corriger » le `alt=""` des vignettes en `alt="Nom du produit"` : le nom est déjà écrit juste à côté et le `aria-label` du bouton le redit — un `alt` de plus ferait lire la même chose trois fois.
- **Don't** poser `font-variant: small-caps` sur un symbole d'unité : `250 g` deviendrait `250 G`. C'est la raison pour laquelle `.stock-fmt` ne la porte plus.
- **Don't** promouvoir les rayons `8px` et `9px` en pas génériques, ni les aligner sur 10 px : ce sont deux rayons d'objet (lien d'évitement, vignette compacte), nommés pour ça.
- **Don't** transformer le garde-manger en cartes : c'est une **liste à filets**, avec un simple glissement de 12 px au survol — la vignette y est simplement plus discrète (`52 px`), pas plus encadrée.
- **Don't** réintroduire un fichier de fonte propriétaire (Rockwell/Monotype, Corbel, Inkfree/Microsoft) ni un appel à un CDN de polices.
- **Don't** corriger le creux des notes craie en revenant sur l'alignement des pieds de cadre — c'est une décision distincte, à traiter dans `.frame-face` si elle est un jour traitée.
- **Don't** ajouter un second accent saturé, un dégradé décoratif ou un motif hexagonal : la ruche est un objet dessiné, pas un papier peint.
- **Don't** précipiter les durées : la fabrique affiche `J`, `J+2`, `J+2 → J+42`, `J+45`, et aucune formulation ne doit promettre plus vite.
- **Don't** alléger, retoucher ou déplacer le voile du hero « pour voir la photo » : le voile est une garantie de contraste mesurée (≥ 4,5:1 sur photo blanche), pas un réglage d'ambiance. Une photo qui « mériterait » moins de voile est une photo à remplacer.
- **Don't** poser `--line`, `--wood-line` ou `--chalk` sur une photographie : sur une image claire comme sur une image sombre, ces jetons disparaissent. Sur media, le seul filet est `--rule-on-media`, et le seul texte secondaire `--chalk-dark`.
- **Don't** faire sortir les ombres du hero de leur bande : `--shadow-title`, `--shadow-ink`, `--shadow-action` et `--shadow-object` n'existent que pour un texte ou un objet **posé sur une image**. Ailleurs, la règle du plat par défaut reprend tous ses droits.
- **Don't** déplacer `overflow: hidden` ni le `min-height` de `.hero` vers `.hero-inner` : le rognage et la hauteur minimale appartiennent à la bande, qui seule porte le fond. Les transférer au conteneur reviendrait à faire déborder la photo de sa section.

---

## Déviations consignées (contrat de direction)

Ces écarts au contrat de `.impeccable/surfaces/index-html.md` ont été appliqués pour satisfaire le plancher de qualité, puis validés en revue de finition. Ils restent **vivants** : ce sont des décisions, pas des dettes.

- **Papier cire conservé** à #F7F2E7 — surface imposée par le brief, jamais rouverte.
- **Bois recadré.** Le contrat prévoyait la craie #8A7A5C sur bois : 1,5:1, illisible. Le bois #8A5F34 reste structurel, mais tout texte posé dessus passe à `--chalk-dark` #F2EBDD (**4,70:1**). Le bois ne porte plus que du texte clair.
- **`--ink-2` #2E2414 ajouté.** Les panneaux du diagnostic ont besoin de se détacher de la bande encre #221A10 sans introduire une seconde famille de couleur : un seul cran de valeur suffit.
- **Scission du miel.** #D9992B reste l'aplat (boutons, pastilles, filet de miel), mais le texte sur clair utilise `--honey-deep` #985C0E (**4,86:1**) et le texte miel sur fond sombre `--honey-glow` #E8B440 (**9,02:1**). Le miel n'est jamais du texte sur papier.
- **Craie recadrée** de #8A7A5C à **#6E5F42** (5,57:1 sur papier). Les annotations restent en marge, jamais en eyebrow.
- **Polices.** Zilla Slab (affichage) livrée comme prévu au contrat, auto-hébergée en woff2 (SIL OFL 1.1) ; corps en **Cabin** (OFL, variable) et annotations en **Kalam** (OFL). Les remplaçants propriétaires initialement copiés du système — Rockwell/Monotype, Corbel et Inkfree/Microsoft — ont été **retirés** : non redistribuables, et Rockwell n'était pas la police du contrat. Aucune requête vers un CDN de polices ; **12 fichiers woff2** servis depuis `assets/fonts/`.
- **Annotation craie SVG supprimée.** La note « cadre n°02 soulevé » côté ruche débordait du viewBox et redoublait les puces produits : elle a été retirée. L'annotation craie subsiste, à sa place, dans les cadres et le garde-manger.

### Révision 2 — la mise en phase avec l'implémentation

Cette révision ne touche **aucune ligne de CSS, de HTML ni de JS** : c'est la documentation qui revient décrire le système réel. Quatre changements d'implémentation l'ont motivée, et trois d'entre eux sont des écarts au document qu'il faut consigner comme tels.

- **Vignettes produit ajoutées.** Les 12 lignes des cadres et les 5 lignes du garde-manger portent désormais une vignette `.pthumb` (64 px) ou `.pthumb--sm` (52 px). Le composant, son repli `--vide`, le jeton `--drop` et la règle « une vignette ne casse jamais la grille » sont documentés en *Components*. **Écart assumé : `alt=""` sur les 17 vignettes** — le nom du produit est écrit en clair juste à côté et l'`aria-label` du bouton voisin le redit ; un `alt` renseigné ferait dire deux fois la même chose au lecteur d'écran. À cette date, **les 17 vignettes s'affichaient en repli** ; l'état des livraisons a changé depuis — voir *Révision 3*.
- **Grille des cadres ramenée de 4 à 2 colonnes.** Le seuil de bascule passe de 760/1120 px à **820 px**, et l'ancienne règle 4-up est **abrogée** — elle ne doit pas rester dans le document, ni revenir dans le CSS. La raison est arithmétique : à ≈290 px de carte, une vignette de 64 px ne laisse plus qu'≈90 px au nom du produit, qui tombe sur trois à cinq lignes. Le décalage de 30 px des cartes paires et `align-items: stretch` sont conservés ; ce qui change est l'invariant — **l'égalité porte sur les deux pieds d'une rangée, plus sur quatre pieds d'une ligne unique**, puisque quatre cartes font désormais deux rangées. Les relevés en pixels de la passe 4-up sont conservés comme histoire de la décision, pas comme cotes.
- **Unité insécable généralisée.** Toutes les mentions chiffrées du HTML (`40 j`, `n° 12`, `1re pression`, `250 g`, `26,90 €`) sont liées par une espace insécable — 28 occurrences relevées. C'est une correction typographique, pas un changement de système ; la règle est écrite en *La Règle des Unités*.
- **`font-variant: small-caps` retiré de `.stock-fmt`.** Les petites capitales transformaient le « g » de `250 g` en « G ». Le format de conditionnement est désormais un texte secondaire en `--ink-soft`, `letter-spacing: .04em`, `white-space: nowrap`. Les cinq autres emplois de `small-caps` du monde (bandeau, navigation, « Dans le cadre », libellé du résultat, intitulés du socle) sont, eux, **conservés** — ils portent des mots, pas des unités.
- **Deux pas de rayon consignés.** `8px` (lien d'évitement) et `9px` (vignette compacte) rejoignent l'échelle documentée sous les noms `skip` et `thumb`. L'échelle `rounded` passe de 6 à 8 entrées.
- **Échelle typographique complétée de 7 pas documentés à 27 pas réels.** Les rôles passent de 7 à 9 (les sept demandés, plus la voix manuscrite transverse et le texte secondaire). Trois paires de quasi-doublons (`16`/`16,5`, `17`/`17,5`, `13`/`13,5`) sont **reconnues comme arrondis d'auteur et non comme pas intentionnels** — voir la note d'honnêteté en *Typography*. Le CSS n'a pas été touché : l'échelle est ce qu'elle est.

### Révision 3 — le hero devient une bande photographique

Cette révision ne touche **aucune ligne de CSS, de HTML ni de JS** : le document revient décrire ce que le premier écran est devenu. La première section n'est plus un aplat papier mais une **bande photographique pleine largeur sous un voile sombre**, avec un conteneur interne qui porte la grille. Sept points sont consignés, et les deux derniers sont des pièges qui ont réellement coûté une passe de correction.

- **Le hero est une bande, le contenu est un conteneur.** `<section class="hero hero--media">` porte le fond, le voile, le `min-height` et le padding horizontal ; le nouveau `<div class="hero-inner">` porte la grille `5fr / 6fr`, le `max-width` de 1360 px, la gouttière et le padding vertical. C'est la convention des bandes pleine largeur du projet (`.diag`, `.bulletin-inner`) — voir *Layout — La bande photographique du hero* et *Components — La bande photographique du hero*.
- **Le voile est une décision mesurée, pas un réglage esthétique.** `.hero--media::before` superpose un dégradé horizontal `100deg` (`--veil-strong` rgba(20,14,6,.68) côté texte → `--veil-soft` rgba(20,14,6,.44) côté ruche) et un dégradé vertical `180deg` (rgba(20,14,6,.12) → rgba(20,14,6,.34)). Le contraste a été mesuré **sur le rendu réel, texte masqué**, en échantillonnant la luminance du fond sous chaque zone de texte (6,53:1 au titre jusqu'à 9,77:1 aux puces produit — tableau complet en *Colors — Voiles*). **La règle tenue est : ≥ 4,5:1 même si la photo est remplacée par un cliché entièrement blanc.** C'est cette garantie qui rend l'accessibilité du hero indépendante de l'image — voir *La Règle du Voile Mesuré*.
- **Inversion des couleurs dans le hero.** Tout ce qui est passé sur fond sombre a été inversé par un jeu de règles `.hero--media …` : titre et puces en `--paper`, mot accentué en `--honey-glow`, chapeau et liste d'engagements en `--chalk-dark`, icônes d'engagement en `--honey-glow`, filet de liste en `--rule-on-media`, étiquettes de la ruche (`Immunité` / `Respiration` / `Digestion`) en `--paper`, annotation craie en `--chalk-dark`, ombre au sol de la ruche en `--shade-void`, ombre portée en `--shadow-object`. Le tableau complet des substitutions est en *Components*.
- **Huit jetons ajoutés à `:root`, commentés à la déclaration** : `--shadow-title` (0 2px 24px rgba(0,0,0,.45), le titre posé sur photo), `--shadow-ink` (0 1px 14px rgba(0,0,0,.50), le chapeau), `--shadow-action` (0 12px 30px rgba(0,0,0,.42), le bouton), `--shadow-object` (0 22px 44px rgba(0,0,0,.50), la ruche), `--shade-void` (rgba(0,0,0,.38), son ombre au sol), `--rule-on-media` (rgba(242,235,221,.26), le filet clair), `--veil-strong` (rgba(20,14,6,.68)) et `--veil-soft` (rgba(20,14,6,.44)). Ces jetons **remplacent des valeurs écrites en dur** : c'est cette extraction — et non un changement d'apparence — qui a fait passer le détecteur de **3 constats `design-system-color` à 0**. Les six jetons non chromatiques sont consignés dans le sidecar (`extensions.shadows`) ; les deux voiles, étant des couleurs, entrent aussi au frontmatter sous `veil-strong` / `veil-soft`.
- **Deux images pour un seul fond, bascule à 760 px.** `assets/photos/hero.jpg` (1920×1080, 356 Ko, `background-position: center 52%`) pour les fenêtres larges ; `assets/photos/hero-mobile.jpg` (900×1200, 208 Ko, `center 45%`) sous 760 px. La bascule est une media query de **cadrage autant que de poids** : les deux clichés n'ont ni le même format ni le même sujet utile.
- **Typographie et hauteur de bande.** Le titre garde `clamp(38px, 4.2vw, 64px)` — **inchangé** par la refonte — et descend sous 760 px à `clamp(36px, 10vw, 50px)`. La bande porte `min-height: clamp(520px, 70vh, 720px)`, **annulé sous 760 px** (`min-height: 0`) : sur téléphone, la hauteur est celle du contenu, pas celle d'une fenêtre.
- **Piège — la grille du hero a changé de porteur.** Passée de `.hero` à `.hero-inner` lors de la refonte en pleine largeur, elle a laissé derrière elle des règles responsives qui visaient `.hero { grid-template-columns: 1fr }`. Ces règles ont **silencieusement cessé de s'appliquer** et le contenu mobile s'est retrouvé écrasé sur une colonne étroite. Le CSS n'a produit ni erreur ni avertissement. **Toute future mise en page pleine largeur doit vérifier les media queries de l'ancien porteur.**
- **Piège — le padding horizontal appartient à `.hero`, pas à `.hero-inner`.** C'est la convention des bandes pleine largeur du projet (`.diag`, `.bulletin-inner`) ; la respecter évite un faux positif du détecteur. La règle est écrite en *Layout*.
- **Conséquence sur les captures de référence.** `hero.png`, `desktop.png` et `mobile.png` (`.impeccable/review/`) sont **antérieures à cette refonte** : elles montrent le premier écran en aplat papier et ne documentent ni le voile ni le cadrage de la photo. Elles restent valides pour tout ce qui suit le hero ; elles ne le sont plus pour lui.
- **Ce qui n'a pas bougé.** Les valeurs de `colors` du frontmatter restent **strictement identiques** à `:root` de `styles.css` — les deux voiles ajoutés sont des jetons supplémentaires, aucune valeur existante n'a été modifiée. Le sol papier reste le sol du monde : **une seule bande fait exception, et c'est la première.**

---

*Documenté le 5 décembre 2026 — monde « La Ruche Ouverte », **version 2** (surface `index-html` v1, contrat de direction seed:b32ad6a6704f0276 ; artefact `index.html` / `styles.css` / `app.js` figé au 5 décembre 2026, 13h54).*

*Révision 2 — mise en phase du document avec l'implémentation, sans une ligne de CSS, de HTML ni de JS modifiée : vignettes produit `.pthumb` et jeton `--drop`, grille des cadres ramenée à 2 colonnes (seuil 820 px), échelle typographique portée à ses 27 pas réels et organisée par rôle, rayons `8px` et `9px` consignés, unités insécables et `small-caps` retiré de `.stock-fmt`. Les valeurs de `colors` n'ont pas bougé d'un caractère : elles restent strictement celles de `:root`.*

*Révision 3 — le hero devient une **bande photographique** pleine largeur sous un voile sombre, à conteneur interne : voile à deux dégradés dont le contraste est **mesuré sur le rendu réel** (6,53:1 au pire, ≥ 4,5:1 garanti même sur une photo entièrement blanche), inversion des couleurs du hero par le jeu `.hero--media …`, huit jetons extraits des valeurs en dur (détecteur `design-system-color` : 3 constats → 0), deux images pour un seul fond avec bascule à 760 px, et deux pièges consignés — la grille qui a changé de porteur sans emporter ses media queries, et le padding horizontal qui appartient à la bande. Documentation seule : **aucune ligne de CSS, de HTML ni de JS n'a été modifiée**.*

*5 décembre 2026, 14h28 — **révision 3**, version 2 du monde.*
