# Miels et Nigelle — maquette de refonte

Maquette de la page d'accueil d'une boutique de produits naturels à base de miels et de
nigelle. Site statique, sans dépendance ni build.

**Direction retenue : « La Ruche Ouverte ».** La boutique *est* la ruche : chaque gamme est un
cadre numéroté que le visiteur soulève (Immunité, Respiration, Digestion, Énergie & soins).
Le catalogue est rangé par besoin, pas par rayon — ce qui distingue la marque de son
concurrent direct, organisé en catalogue de miels du monde.

---

## Voir la maquette

Ouvrez `index.html` dans un navigateur. Rien à installer, rien à compiler.

**Mode statique** — ajoutez `?static` à l'adresse pour figer les animations. Utile pour une
capture d'écran ou une revue côte à côte :

```
index.html?static
```

## Mettre en ligne

Le dossier à téléverser se génère en une commande — voir [`METTRE-EN-LIGNE.md`](METTRE-EN-LIGNE.md),
qui détaille aussi les hébergeurs gratuits et leurs limites.

---

## Structure

```
index.html              page d'accueil complète
styles.css              système visuel (jetons, composants, responsive)
app.js                  panier, ruche interactive, diagnostic, formulaire
assets/fonts/           12 fichiers woff2 — Zilla Slab, Cabin, Kalam
assets/photos/          vignettes produits + image de fond du hero
_alternatives/          comparatif de la vignette « huile de nigelle »

DESIGN.md               système de design : palette, typographie, composants, règles
PRODUCT.md              vérité produit : public, positionnement, contraintes
METTRE-EN-LIGNE.md      guide de déploiement
```

### Documents de référence

- **[DESIGN.md](DESIGN.md)** — le système complet. À lire avant toute modification visuelle :
  il documente la règle du miel (le jaune n'est jamais du texte sur fond clair), la règle du
  voile mesuré du hero, et trois pièges de composants qui ont réellement coûté une passe de
  correction.
- **[assets/photos/PROVENANCE.md](assets/photos/PROVENANCE.md)** — origine et licence de chaque
  photo, avec le statut exact de chacune.

---

## Choix techniques

**Aucune dépendance, aucun build.** Pas de framework, pas de bundler, pas de CDN. La page
s'ouvre en double-cliquant le fichier et se déploie en glissant le dossier.

**Polices auto-hébergées.** Zilla Slab (affichage), Cabin (corps), Kalam (annotations
manuscrites) — toutes sous licence SIL OFL, servies depuis `assets/fonts/` en woff2. Aucune
requête vers Google Fonts ou un autre tiers : ni fuite de données visiteur, ni dépendance
à un service extérieur.

**La ruche est dessinée, pas photographiée.** SVG écrit à la main, opérable au clavier, avec
des `aria-label` par cadre. Elle ne dépend donc d'aucun visuel fourni.

**Le contraste est mesuré, pas supposé.** Le voile du hero garantit ≥ 4,5:1 quel que soit le
cliché — les valeurs relevées sur le rendu réel sont dans DESIGN.md. Le projet n'utilise que
des couleurs dont le ratio a été vérifié (WCAG AA).

**Le mouvement est optionnel.** `prefers-reduced-motion` et le mode `?static` coupent
l'ensemble des animations, y compris le filet de miel, en laissant les éléments à l'état
visible.

---

## État et limites

La maquette est **fonctionnelle** : panier avec quantités et jauge de livraison offerte,
ruche interactive, diagnostic en deux questions, formulaire d'inscription validé. Le tout
côté client — il n'y a pas de serveur, donc pas de commande réelle.

**Les photos sont des comps de présentation**, pas les produits réels de la boutique. Elles
servent à valider la mise en page ; avant toute ouverture au public, les vignettes produits
doivent être remplacées par les vrais visuels. Le détail est dans `PROVENANCE.md`.

**Les prix, lots et numéros de récolte sont fictifs**, et signalés comme tels dans le pied
de page.

**Les mentions de santé sont volontairement prudentes.** Le site s'en tient à des faits
vérifiables — origine, mode de fabrication, composition, goût, conservation. Les allégations
thérapeutiques sont encadrées par le Règlement (CE) n° 1924/2006 et ne peuvent pas être
employées librement sur une boutique française.

---

*Maquette réalisée en décembre 2025.*
