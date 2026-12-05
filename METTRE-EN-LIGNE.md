# Mettre la maquette en ligne

Deux voies possibles. **GitHub Pages** est la plus directe puisque le dépôt existe déjà ;
**Netlify Drop** reste la plus rapide pour un lien jetable.

---

## Voie 1 — GitHub Pages (recommandé, dépôt déjà en place)

Le dépôt local est prêt : commit initial créé, `origin` configuré, branche `main`.
Il ne manque que l'authentification, que je ne peux pas faire à votre place.

### Étape 1 — Envoyer le code

Ouvrez un terminal **à vous** (Git Bash, PowerShell, ou le terminal de votre éditeur) dans
le dossier du projet, puis :

```bash
git push -u origin main
```

Git Credential Manager va ouvrir une fenêtre de connexion GitHub dans votre navigateur.
Autorisez, et l'envoi se fait.

> **Si la fenêtre ne s'ouvre pas**, créez un *Personal Access Token* sur
> https://github.com/settings/tokens (droits `repo`), puis utilisez-le comme mot de passe
> quand Git vous demande vos identifiants.

### Étape 2 — Activer Pages

1. Sur GitHub, ouvrez le dépôt → onglet **Settings**
2. Dans le menu de gauche : **Pages**
3. *Source* → **Deploy from a branch**
4. *Branch* → **main**, dossier **/ (root)** → **Save**
5. Patientez une à deux minutes

L'adresse sera :

```
https://djelloulb.github.io/miel-nigelle/
```

**Vérifié** : le projet n'utilise aucun chemin absolu. La page fonctionnera donc telle quelle
dans un sous-dossier, sans modification.

### Étape 3 — Mettre à jour plus tard

```bash
git add -A
git commit -m "Description du changement"
git push
```

GitHub Pages republie automatiquement, en une minute environ.

> **À savoir** : Pages sert tout le dépôt. Les fichiers `DESIGN.md`, `PRODUCT.md` et
> `METTRE-EN-LIGNE.md` seront donc accessibles publiquement par leur URL. Ce n'est pas
> gênant — ce sont des documents de projet, pas des secrets — mais si vous préférez les
> garder privés, déplacez le site dans un sous-dossier `docs/` et pointez Pages dessus.

---

## Voie 2 — Netlify Drop (lien jetable en 30 secondes)

Utile pour envoyer un lien à un client sans toucher au dépôt.

1. Ouvrez **https://app.netlify.com/drop**
2. Glissez le dossier **`_en-ligne/`** sur la page
3. L'URL s'affiche en quelques secondes, en HTTPS

Aucun compte nécessaire pour l'essai. Pour conserver le site et le modifier ensuite,
créez un compte gratuit — le site reste alors en ligne.

### Les autres hébergeurs

| Hébergeur | Comment | Remarque |
|---|---|---|
| **Cloudflare Pages** | Dépôt Git ou glisser-déposer | Bande passante illimitée, très rapide |
| **Vercel** | Dépôt Git ou `vercel` en ligne de commande | Bon si vous versionnez sur GitHub |
| **Surge.sh** | `npx surge _en-ligne` | En ligne de commande, très rapide |
| **Tiiny.host** | Glisser-déposer | Offre gratuite limitée en taille |

---

## Avant de diffuser le lien

**Le lien sera public.** Ni GitHub Pages ni les offres gratuites de Netlify n'offrent de
protection par mot de passe — c'est payant chez la plupart. Pour une présentation client,
ne diffusez l'adresse qu'aux personnes concernées.

**Les photos sont des comps.** Elles conviennent pour montrer la maquette, pas pour une
boutique ouverte au public — voir `assets/photos/PROVENANCE.md`. Si le lien doit circuler
largement, remplacez d'abord les vignettes produits par les vraies.

---

## Régénérer le dossier de déploiement

Le dossier `_en-ligne/` est généré, il n'est pas versionné. Pour le reconstruire après une
modification, depuis la racine du projet en PowerShell :

```powershell
$dist = "_en-ligne"
Remove-Item $dist -Recurse -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force -Path "$dist\assets\fonts","$dist\assets\photos" | Out-Null
Copy-Item "index.html","styles.css","app.js" $dist -Force
Copy-Item "assets\fonts\*.woff2" "$dist\assets\fonts\" -Force
Copy-Item "assets\photos\*.jpg"  "$dist\assets\photos\" -Force
Copy-Item "index.html" "$dist\404.html" -Force
```

---

## Ce que contient le dépôt

Versionné : la page (`index.html`, `styles.css`, `app.js`), les polices et photos
(`assets/`), les documents de projet (`DESIGN.md`, `PRODUCT.md`, `README.md`) et les
contrats de direction (`.impeccable/surfaces/`, `.impeccable/design.json`).

Non versionné : `_en-ligne/` (généré), les captures de vérification
(`.impeccable/review/`, 4 Mo, régénérables) et les brouillons de travail.
