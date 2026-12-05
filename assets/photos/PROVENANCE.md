# Provenance des photos

État au 5 décembre 2026 — **12 fichiers sur 17 emplacements**.

> **Statut : comps de présentation.** Ces visuels servent à montrer la maquette au client.
> Ils ne sont pas destinés à la mise en ligne — voir « Avant publication » plus bas.

## Photos en place

### Pexels — [Pexels License](https://www.pexels.com/fr-fr/licence/) (usage commercial autorisé, attribution non requise)

| Fichier | Sujet | Photo |
|---|---|---|
| `huile-nigelle.jpg` | Fleur de nigelle (*Nigella sativa*) | [pexels 1262615](https://www.pexels.com/photo/1262615/) |

### Unsplash — [Unsplash License](https://unsplash.com/fr/licence) (usage commercial autorisé, attribution non requise)

| Fichier | Sujet | Auteur | Photo |
|---|---|---|---|
| `hero.jpg` | Mains gantées soulevant un cadre de miel | Bianca Ackermann | [IGTlDjRN3kc](https://unsplash.com/photos/IGTlDjRN3kc) |
| `hero-mobile.jpg` | Même scène, cadrage portrait allégé | Bianca Ackermann | idem |
| `miel-immunite.jpg` | Bocal de miel ambre | Art Rachen | [Asj5DFw8UAw](https://unsplash.com/photos/Asj5DFw8UAw) |
| `miel-nigelle-moringa.jpg` | Rayon de miel, alvéoles dorées | Jonas Hensel | [3Cpws7ibtfo](https://unsplash.com/photos/3Cpws7ibtfo) |
| `miel-nigelle-sidr.jpg` | Miel coulant d'une cuillère en bois | Benyamin Bohlouli | [Rcj302Npzis](https://unsplash.com/photos/Rcj302Npzis) |
| `miel-thym.jpg` | Abeille sur fleur jaune | Ankith Choudhary | [AbBZKCPzLQQ](https://unsplash.com/photos/AbBZKCPzLQQ) |
| `miel-7-guerisons.jpg` | Gros plan de rayons de miel | — | photo-1642067958024 |
| `miel-nigelle-gingembre.jpg` | Miel versé dans un bol en bois | With Mahdy | [FiksIuf61h0](https://unsplash.com/photos/FiksIuf61h0) |
| `prep-colon.jpg` | Miel et tasse, infusion | Danika Perkinson | [ZhA9vZQPTeE](https://unsplash.com/photos/ZhA9vZQPTeE) |
| `miel-mangue.jpg` | Miel coulant sur rayon | — | photo-1718146921295 |
| `miel-sidr-1000.jpg` | Pot de miel et rayon | — | photo-1558642452 |

Ces deux licences autorisent l'usage commercial sans attribution. Cette liste est tenue par
correction, pas par obligation légale.

## L'image de fond du hero

Deux fichiers pour la même scène, adaptés au format d'affichage :

- **`hero.jpg`** (1920×1080, 356 Ko) — desktop.
- **`hero-mobile.jpg`** (900×1200, 208 Ko) — téléphone, cadrage portrait et fichier allégé.
  La bascule se fait à 760 px dans `styles.css`.

**Pourquoi cette photo.** Deux raisons. D'abord ses **tons ambrés**, qui prolongent la palette
miel au lieu de la concurrencer. Ensuite son **geste** : des mains qui soulèvent un cadre de
ruche — la métaphore même du site (« soulevez un cadre »), montrée plutôt qu'écrite. Le cadrage
laisse le centre dégagé, ce qui permet à la ruche dessinée de s'y poser sans lutte.

**Le voile sombre n'est pas décoratif, il est calculé.** Le dégradé va de 0,68 d'opacité côté
texte à 0,44 côté ruche. Le contraste a été **mesuré sur le rendu réel**, texte masqué, en
échantillonnant la luminance du fond sous chaque zone de texte :

| Zone | Contraste mesuré | Seuil |
|---|---|---|
| Titre | 6,53:1 | 4,5:1 |
| Chapeau | 7,20:1 | 4,5:1 |
| Boutons | 8,75:1 | 4,5:1 |
| Liste d'engagements | 7,10:1 | 4,5:1 |
| Étiquettes de la ruche | 8,14:1 | 4,5:1 |
| Puces produits | 9,77:1 | 4,5:1 |

**Pire cas : 6,53:1.** La lisibilité ne dépend donc pas du cliché — si l'image est remplacée
par une photo plus claire, le voile tient toujours.

## ⚠️ Avant publication — deux points à traiter

**1. Les vignettes produits ne sont pas vos produits.** Un client qui commande « Miel Immunité »
et reçoit un pot différent de la photo se sent trompé — et en France, une image qui ne correspond
pas au produit vendu peut relever de la **pratique commerciale trompeuse** (Code de la
consommation, art. L121-2). Pour une présentation client la question ne se pose pas ; pour la
mise en ligne, si : remplacez les vignettes par vos vrais visuels.

Le hero est moins exposé — c'est une **image d'ambiance** qui ne prétend rien sur un produit
précis — mais elle montre un rucher qui n'est pas le vôtre.

**2. L'image de bioaddict.fr n'est pas utilisable.** L'illustration de leur article sur l'huile
de nigelle est créditée « ©mescioglu / Adobe Stock » : licence commerciale. Pour l'employer, il
faut l'acheter sur Adobe Stock (chercher l'auteur *mescioglu*).

## Emplacements encore vides (5)

`miel-eucalyptus` · `miel-citron-gingembre` · `shilajit` · `huile-figue` · `miel-prairie`

Ces lignes affichent une goutte de miel dessinée, qui tient lieu de marque de la maison. Pour
le shilajit et l'huile de figue de Barbarie, aucune photo libre n'existe — sujets trop
spécifiques pour les banques d'images.

## Cas de l'huile de nigelle

Deux options dans `_alternatives/` :

- **`huile-nigelle-fleur.jpg`** — la fleur bleue. **C'est celle qui est en place.**
  Elle se lit nettement à 64 px et donne à la gamme nigelle son identité visuelle, qui
  manquait à une marque nommée « Miels *et* Nigelle ».
- **`huile-nigelle-graines.jpg`** — les graines noires. Plus proches du produit fini
  (c'est ce dont l'huile est pressée), mais à 64 px elles forment un bloc sombre illisible.

`comparatif-64px.png` montre les deux côte à côte à la taille réelle d'affichage.

## Photos écartées

**Premier lot (Unsplash)** — sept visuels retirés, soit parce qu'ils montraient autre chose que
le produit annoncé (flacons de cosmétique pour une huile de nigelle, morceaux orange pour du
shilajit, brin de romarin pour de l'eucalyptus), soit parce que leur lumière ou leur cadrage
cassait la cohérence de la grille.

**Unsplash+** — cinq photos écartées : abonnement payant, hors licence libre.

## Note sur les allégations santé

L'article de bioaddict.fr énumère des bienfaits (maladies cardiovasculaires, glycémie, asthme,
propriétés anticancéreuses) qui **ne peuvent pas être repris sur une boutique française**. Le
Règlement (CE) n° 1924/2006 n'autorise que les allégations inscrites au registre européen. Les
employer expose à une qualification de pratique commerciale trompeuse, voire de médicament par
présentation.

Le site s'en tient donc à des faits vérifiables : origine, mode de fabrication, composition,
goût, conservation. Voir les mentions prudentes déjà en place dans la FAQ.
