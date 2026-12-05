# Mettre la maquette en ligne

Le dossier à téléverser est **`_en-ligne/`** (28 fichiers, 1,2 Mo).
Il contient tout ce qu'il faut : les pages, les styles, les scripts, les polices
et les photos. Rien d'autre — pas de notes internes, pas de fichiers de travail.

Vérifié : aucun chemin absolu, aucune requête vers un service externe.
La page fonctionne identiquement depuis un dossier local ou un serveur.

---

## Netlify Drop — le plus rapide

1. Ouvrir **https://app.netlify.com/drop**
2. Glisser le dossier `_en-ligne` sur la zone de dépôt
3. L'URL s'affiche en quelques secondes, en HTTPS

Aucun compte n'est nécessaire pour l'essai. Pour conserver le site et pouvoir le
modifier ensuite, créez un compte gratuit (le site reste alors en ligne).

**Pour mettre à jour** : régénérez `_en-ligne/` puis reglissez-le sur la même page.

## Les autres options

| Hébergeur | Comment | Remarque |
|---|---|---|
| **Cloudflare Pages** | Glisser-déposer ou dépôt Git | Bande passante illimitée, très rapide |
| **Vercel** | Dépôt Git ou `vercel` en ligne de commande | Bon si vous versionnez sur GitHub |
| **GitHub Pages** | Pousser sur un dépôt, activer Pages dans les réglages | Gratuit, mais interface moins directe |
| **Surge.sh** | `npx surge _en-ligne` | En ligne de commande, très rapide |
| **Tiiny.host** | Glisser-déposer | Offre gratuite limitée en taille |

---

## Avant de partager le lien

**Le lien sera public.** Ces hébergeurs gratuits n'offrent pas de mot de passe
(c'est une option payante chez la plupart). Pour une présentation client, utilisez
l'URL non devinable fournie automatiquement et ne la diffusez qu'aux personnes
concernées.

**Les photos sont des comps.** Elles conviennent pour montrer la maquette, pas pour
une boutique ouverte au public — voir `assets/photos/PROVENANCE.md`. Si le lien doit
circuler largement, remplacez d'abord les vignettes produits par les vraies.

---

## Régénérer le dossier

Depuis la racine du projet, en PowerShell :

```powershell
$dist = "_en-ligne"
Remove-Item $dist -Recurse -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force -Path "$dist\assets\fonts","$dist\assets\photos" | Out-Null
Copy-Item "index.html","styles.css","app.js" $dist -Force
Copy-Item "assets\fonts\*.woff2" "$dist\assets\fonts\" -Force
Copy-Item "assets\photos\*.jpg"  "$dist\assets\photos\" -Force
Copy-Item "index.html" "$dist\404.html" -Force
```
