# Charte graphique : studiopilote.com

Relevée le 18/12/2026 dans le HTML et le CSS de https://studiopilote.com (Framer), puis comparée à `reference/site-actuel-bureau.png` (capture à 1512 px de large).
Il n'y a pas de `reference/charte.txt` : toutes les valeurs viennent du CSS en ligne.

Seul changement de style : les polices. Inter devient **Geist** et DM Serif Display devient **Geist Serif**.

---

## 1. Variables CSS

```css
:root {
  /* ---------- Polices (le seul changement) ---------- */
  --font-sans:  "Geist", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-serif: "Geist Serif", Georgia, "Times New Roman", serif;

  /* ---------- Couleurs (jetons Framer) ---------- */
  --color-black:        #000000;  /* texte principal, fonds sombres, bouton principal */
  --color-white:        #ffffff;  /* fond principal, cartes, texte sur fond sombre */
  --color-zinc-50:      #f4f4f5;  /* fond de section gris (ancienne section tarifs) */
  --color-zinc-200:     #e7e7e9;  /* bordures, filets, séparateurs de la FAQ */
  --color-zinc-300:     #d4d4d8;  /* filet pointillé ; texte secondaire sur fond noir */
  --color-zinc-500:     #71717a;  /* texte discret (légendes) : sur fond blanc seulement */
  --color-zinc-600:     #52525b;  /* texte secondaire (sous-titres, descriptions) */
  --color-zinc-800:     #27272a;  /* survol des liens ; bordure sur fond noir */
  --color-zinc-900:     #18181b;  /* cartes sur fond noir */
  --color-white-75:     rgba(255, 255, 255, .75); /* liens du pied de page */
  --color-white-50:     rgba(255, 255, 255, .50); /* liens du pied de page, au survol */

  /* Dégradé pastel : bas du haut de page, contour de la carte mise en avant, filets des étapes */
  --peach:    #ffd7bf;
  --pink:     #fabac9;
  --sky:      #b9d7ff;
  --lavender: #d1b9f5;
  --gradient-pastel:      linear-gradient(90deg, #ffd7bf 0%, #fabac9 34.2%, #b9d7ff 66.7%, #d1b9f5 100%);
  --gradient-pastel-soft: linear-gradient(88deg, #ffd7bfbf 0%, #fabac9bf 34.9%, #b9d7ffbf 68.3%, #d1b9f5bf 100%);
  --gradient-pastel-diag: linear-gradient(217deg, #ffd7bfbf 0%, #fabac9bf 34.9%, #b9d7ffbf 68.3%, #d1b9f5bf 100%);
  /* Dégradé sombre : fond du pied de page */
  --gradient-dark:        linear-gradient(90deg, #30180a 0%, #3d1c23 32.7%, #122040 67.5%, #1a1c47 100%);

  /* ---------- Texte : tailles (bureau ≥ 1200 px) ---------- */
  --fs-h1: 56px;   --lh-h1: 1.10;  --ls-h1: -0.02em;   /* titre du haut de page */
  --fs-h2: 48px;   --lh-h2: 1.20;  --ls-h2: -0.02em;   /* titres de section */
  --fs-h3: 20px;   --lh-h3: 1.25;  --ls-h3: -0.02em;   /* titres de carte et d'étape */
  --fs-faq: 20px;  --lh-faq: 1.25; --ls-faq: -0.02em;  /* questions de la FAQ (Geist 500) */
  --fs-price: 32px; --lh-price: 1.25; --ls-price: -0.03em; /* prix (Geist 500) */
  --fs-numeral: 60px; --lh-numeral: 1.10; --ls-numeral: -0.02em; /* « 1. 2. 3. » et « 77 % » : Geist Serif */
  --fs-body: 16px; --lh-body: 1.50; --ls-body: -0.02em; /* paragraphes, sous-titres */
  --fs-small: 15px; --lh-small: 1.50; --ls-small: -0.02em; /* texte des cartes, liens du menu, petits boutons */
  --fs-caption: 13px; --lh-caption: 1.50; --ls-caption: -0.01em; /* légendes, mentions */

  /* ---------- Graisses ---------- */
  --fw-heading: 400;   /* Geist Serif n'existe qu'en 400, avec font-synthesis: none */
  --fw-regular: 400;
  --fw-medium: 500;    /* liens du menu, petits boutons, prix, questions de la FAQ */
  --fw-semibold: 600;  /* grand bouton */

  /* ---------- Mise en page ---------- */
  --container: 1160px;      /* largeur maximale du contenu */
  --gutter: 20px;           /* marge latérale, à toutes les largeurs */
  --section-y: 140px;       /* marge verticale des sections */
  --section-head-gap: 72px; /* entre le titre d'une section et son contenu */
  --grid-gap: 20px;         /* entre les cartes */
  --header-h: 66px;

  /* ---------- Formes ---------- */
  --radius-pill: 99px;  /* boutons, badges */
  --radius-card: 32px;  /* cartes (offre, cibles, avantages) */
  --radius-media: 28px; /* photo, bloc image */
  --radius-md: 24px;
  --radius-sm: 20px;

  /* ---------- Ombres ---------- */
  --shadow-button: 0 0.36px 0.94px -0.75px rgba(0, 0, 0, .03),
                   0 3px 7.8px -1.5px rgba(0, 0, 0, .07);

  /* ---------- Boutons ---------- */
  --btn-pad: 16px 26px;   /* hauteur obtenue : 56 px avec un texte de 16 px */
  --btn-sm-pad: 8px 16px; /* bouton du menu */
}

/* Tablette : 810 à 1199 px */
@media (max-width: 1199.98px) {
  :root {
    --fs-h1: 48px; --lh-h1: 1.20;
    --fs-h2: 36px;
    --fs-h3: 18px;
    --fs-price: 24px;
    --fs-numeral: 52px;
    --fs-small: 14px;
    --section-y: 104px;
    --section-head-gap: 56px;
  }
}

/* Mobile : moins de 810 px */
@media (max-width: 809.98px) {
  :root {
    --fs-h1: 40px; --lh-h1: 1.10;
    --fs-h2: 36px;
    --fs-faq: 18px; --lh-faq: 1.40;
    --fs-numeral: 44px;
    --section-y: 80px;
    --section-head-gap: 48px;
  }
}
```

## Décisions validées le 18/12/2026

- En-tête : seulement le logo et le bouton « Demander mon diagnostic ».
- Chiffres décoratifs en Geist Serif.
- Espacement des lettres des titres : −0,02 em à toutes les tailles.
- Liens sur le nom des sources (Havas Market, YouGov), ouverts dans un nouvel onglet avec `rel="noopener"`.
- Balise title gardée telle quelle.
- Page d'accueil v2 (18/12/2026) : titres des cartes « Comment ça marche ? » en Geist Serif 28 px (24 px sur tablette), menu masqué sous 810 px (logo et bouton « Score gratuit » seulement).

## 2. Polices

| Rôle | Ancien site | Nouveau site | Fichier |
|---|---|---|---|
| `h1`, `h2`, `h3` | Inter 700 (`wght` 700) et DM Serif Display pour les mots en italique | **Geist Serif 400**, `font-synthesis: none` | `assets/fonts/GeistSerif-Regular.woff2` (46 Ko) |
| Chiffres décoratifs (« 1. 2. 3. », « 77 % », « 54 % », « 1 voyageur français sur 3 ») | DM Serif Display | **Geist Serif 400** | même fichier |
| Tout le reste | Inter 400, 500 ou 600, options `cv01 cv05 cv09 cv10 cv11` | **Geist**, police variable 100 à 900 | `assets/fonts/Geist-Variable.woff2` (70 Ko) |

- Les deux fichiers viennent de `reference/fonts/` (déjà en woff2, aucune conversion). `GeistSerif-Regular.woff2` est identique octet pour octet à celui du paquet npm `geist@1.10.0`. Ta police Geist variable correspond au fichier `Geist-Variable` du paquet (même TTF source) ; je l'ai renommée sans crochets pour éviter les soucis d'URL.
- `reference/fonts/` ne contenait pas de licence : j'ai pris `LICENSE.txt` (SIL OFL 1.1) dans le paquet npm `geist@1.10.0`, téléchargé à part et non installé dans le projet.
- Les deux fichiers sont préchargés (`<link rel="preload" as="font" type="font/woff2" crossorigin>`), avec `font-display: swap`.
- Les options OpenType propres à Inter (`cv05`, `ss02`…) ne s'appliquent pas à Geist : je les retire.

## 3. Composants

**En-tête** : fond blanc, filet bas 1 px `--color-zinc-200`, hauteur 66 px. Logo à gauche (113 × 24), bouton noir compact à droite. Les liens de menu sont en Geist 15 px, poids 500, noirs, et passent en `#27272a` au survol.

**Bouton principal** : fond `#000`, texte blanc, Geist 16 px poids 600, `padding: 16px 26px`, rayon 99 px.
**Bouton secondaire** : fond blanc, texte noir, même forme, avec `--shadow-button`. Sur fond noir, il est blanc et sans ombre.
**Survol des boutons** : Framer le gère en JavaScript, donc la valeur n'est pas lisible dans le CSS. Je propose ceci, à valider : fond noir → `#27272a` (couleur de survol des liens du site), fond blanc → `#f4f4f5`. Plus un focus clavier visible : contour 2 px noir (blanc sur fond sombre), décalé de 3 px.

**Carte** : fond blanc, rayon 32 px, `padding: 48px 32px 32px`, sans bordure ni ombre. Cartes séparées de 20 px.
**Carte mise en avant** (ancienne « Démo ») : contour dégradé pastel de 2 px.
**Carte sur fond noir** : fond `#18181b`, texte `#d4d4d8`, rayon 32 px.
**Badge** (« Le studio qui vous aide à closer », « Populaire ») : rayon 99 px, `padding: 4px 12px`, contour dégradé pastel.

**Filet pointillé** (dans les cartes de prix) : 1 px en pointillés `#d4d4d8`.
**Filet des étapes** : 1 px en dégradé pastel, sous le chiffre.
**FAQ** : une question par ligne, filet bas 1 px `#e7e7e9`, « + » à droite. La question est un `h3`, donc en Geist Serif 20 px (règle des titres).

**Logo** : SVG extrait du site, 113 × 24, en `assets/img/logo.svg` (noir) et `assets/img/logo-blanc.svg` (pied de page).
**Favicon** : PNG 720 × 720 (« sp » blanc sur carré noir avec un dégradé sombre), récupéré du site. Je le déclinerai en 32 px, 180 px (Apple) et en image de partage.

## 4. Mise en page (d'après la capture)

| Bloc de l'ancien site | Fond | Mise en page | Repris pour |
|---|---|---|---|
| Haut de page | blanc, dégradé pastel en bas | centré : badge, titre, sous-titre, bouton, puis 3 cartes | **Haut de page** + **Le problème** (3 chiffres en cartes) |
| Tarifs | `#f4f4f5` | titre centré, cartes blanches | **L'offre** (une carte centrée, contour dégradé) |
| À qui s'adresse l'offre ? | noir | titre centré blanc, 3 cartes `#18181b` | **Pour qui** (4 cartes) |
| Comment ça marche ? | blanc | 3 colonnes : chiffre, filet dégradé, titre, texte | **Comment ça marche** |
| À propos | noir | photo à gauche (rayon 28 px), texte à droite | **Qui je suis** |
| Questions fréquentes | blanc | titre centré, liste à filets | **Questions fréquentes** (`details` / `summary`, sans JavaScript) |
| Réservez votre appel + pied de page | noir, puis dégradé sombre | titre à gauche, logo blanc, liens | **Bas de page** + pied de page |
| — | blanc | texte centré, largeur réduite | **Ce que je ne promets pas** |

- Points de rupture : mobile < 810 px, tablette 810–1199 px, bureau ≥ 1200 px.
- Sur mobile, les grilles passent à 1 colonne et la photo s'empile au-dessus du texte.
- Il n'y a pas de capture mobile dans `reference/` : je suivrai les valeurs mobiles du CSS ci-dessus.

## 5. Contrastes (AA)

| Texte | Fond | Rapport | AA |
|---|---|---|---|
| `#000` | `#fff` / `#f4f4f5` | 21 / 19 | ✅ |
| `#52525b` | `#fff` / `#f4f4f5` | 7,7 / 7,0 | ✅ |
| `#71717a` | `#fff` | 4,8 | ✅ |
| `#71717a` | `#f4f4f5` | **4,4** | ❌ → j'utilise `#52525b` sur fond gris |
| `#d4d4d8` | `#000` / `#18181b` | 14,2 / 12 | ✅ |
| `rgba(255,255,255,.5)` | `#000` | 5,3 | ✅ |
