# Portfolio — Abdelkerim Hamid Barkai

Site portfolio bilingue **FR / EN** d'Abdelkerim Hamid Barkai : étudiant en informatique, développeur web et passionné de cybersécurité.

- 🌐 **En ligne** : <https://abdelkerimhamidbarkai-droid.github.io/portfolio/>
- 🇫🇷 Version française à la racine (`/portfolio/`)
- 🇬🇧 Version anglaise sous `/portfolio/en/`

Stack : [Astro 6](https://astro.build) + Tailwind CSS 4 + React (îlots Three.js) + MDX, avec des médias générés par [Remotion](https://www.remotion.dev) (boucle du hero), [HyperFrames](https://hyperframes.dev) (articles, 404) et des visuels fixes générés en HTML/Chrome headless pour les projets.

---

## Démarrage rapide

Prérequis : **Node.js 22** et npm (Astro 6 + Vite 7 épinglé pour rester compatible avec Node 22 / npm 9).

```bash
npm install          # installe les dépendances
cp .env.example .env # facultatif : clé Web3Forms (voir « Formulaire de contact »)
npm run dev          # serveur de développement → http://localhost:4321/portfolio/
npm run build        # build de production dans dist/
npm run preview      # prévisualise dist/ → http://localhost:4321/portfolio/
npm run check        # vérifie les types (astro check)
```

> Le site est servi sous le chemin `/portfolio/` (GitHub Pages). En développement, ouvrez donc `http://localhost:4321/portfolio/`.

---

## Structure du projet

```
portfolio/
├── astro.config.mjs          # config Astro : site/base, i18n fr/en, sitemap, Tailwind, alias @
├── src/
│   ├── pages/                # routes FR (racine) et EN (src/pages/en/**), 404, robots.txt
│   ├── views/                # vues de pages partagées FR/EN (Astro)
│   ├── components/           # Header, Footer, Hero, Hero3D (Three.js), TechIcon (icônes officielles), ContactForm, VideoLoop…
│   │   └── sections/         # sections de la page d'accueil
│   ├── layouts/BaseLayout.astro  # <head>, SEO, hreflang, Open Graph, JSON-LD, thème
│   ├── content/
│   │   ├── projects/{fr,en}/*.mdx  # 3 projets (contenu MDX bilingue)
│   │   └── blog/{fr,en}/*.mdx      # 4 articles (contenu MDX bilingue, dont analyse de trafic routier)
│   ├── data/
│   │   ├── site.ts           # identité, coordonnées, réseaux (source unique)
│   │   ├── content.ts        # services, compétences, parcours, valeurs FR/EN
│   │   └── media.ts          # résolution des clés médias
│   ├── i18n/
│   │   ├── ui.ts             # tous les textes d'interface FR/EN
│   │   └── routes.ts         # routage centralisé (BASE, href, asset, switchLangHref…)
│   ├── lib/                  # helpers de collections (projets, articles)
│   ├── scripts/main.ts       # thème, menu, reveals, Web3Forms, GSAP, vidéos
│   ├── styles/global.css     # design system (tokens clair/sombre, composants, prose, print)
│   └── assets/profile.png    # photo d'origine
├── public/
│   ├── media/                # vidéos (hero, articles, 404), images fixes des projets, photos optimisées
│   ├── cv/                   # CV PDF FR / EN
│   ├── og/og-default.jpg     # image Open Graph 1200×630
│   ├── favicon.svg, apple-touch-icon.png
├── media-src/
│   ├── remotion/             # composition Remotion du hero (HeroBg)
│   ├── hyperframes/          # compositions HyperFrames (blog, 404, archives skills/projects)
│   ├── projects/             # gabarits HTML des visuels fixes des projets (FR/EN)
│   ├── cv/                   # gabarits HTML des CV PDF
│   ├── og/og.html            # gabarit HTML de l'image Open Graph
│   └── favicon/apple.html    # gabarit de l'icône Apple
├── scripts/
│   ├── render-media.sh       # rend + encode les vidéos HyperFrames/Remotion (mp4, webm, posters)
│   ├── render-projects.sh    # génère les images fixes des projets (FR/EN) et les couvertures de l'article Snake
│   ├── sync-hf-assets.sh     # copie GSAP/polices/base.css dans chaque clip HyperFrames
│   ├── render-cv.sh          # génère les CV PDF FR/EN
│   └── render-og.sh          # génère l'image OG et l'icône Apple
├── wrangler.toml             # configuration Cloudflare Workers statique (miroir à la racine)
├── .nvmrc                    # version Node (22) pour les hébergeurs
└── .github/workflows/deploy.yml  # déploiement automatique sur GitHub Pages
```

---

## Où éditer les contenus

| Ce que vous voulez changer | Fichier |
| --- | --- |
| Nom, e-mail, réseaux, URL, chemins CV / OG | `src/data/site.ts` |
| Services, compétences (niveaux), parcours, valeurs, statistiques | `src/data/content.ts` |
| Textes d'interface (navigation, boutons, titres de sections…) | `src/i18n/ui.ts` (blocs `fr` et `en`) |
| Bio, « À propos », textes des pages | `src/i18n/ui.ts` (`about`, `pages`, `cv`, `meta`) |
| Projets | `src/content/projects/fr/*.mdx` et `src/content/projects/en/*.mdx` |
| Articles de blog | `src/content/blog/fr/*.mdx` et `src/content/blog/en/*.mdx` |
| Liens du menu / routes | `src/i18n/routes.ts` et `src/components/Header.astro` |
| Couleurs, thème sombre/clair | `src/styles/global.css` (variables en tête de fichier) |

### Ajouter un projet

1. Créez `src/content/projects/fr/mon-projet.mdx` **et** `src/content/projects/en/mon-projet.mdx` (mêmes slugs).
2. Frontmatter attendu :

   ```yaml
   ---
   title: "Mon projet"
   summary: "Une phrase de présentation."
   role: "Développeur"
   year: "2025"
   tools: ["C++", "Git"]
   cover: "projects/mon-projet"   # clé média (public/media/projects/mon-projet.*)
   repo: null                     # null → « disponible sur demande »
   live: null                     # URL de démo en ligne (facultatif)
   featured: true                 # affiché sur la page d'accueil
   order: 4                       # ordre d'affichage
   highlights:                    # points clés listés sur la page projet
     - "Point clé 1"
     - "Point clé 2"
   ---
   ```

3. Ajoutez éventuellement le clip correspondant dans `media-src/hyperframes/projects/mon-projet/index.html`, puis référencez la clé `projects/mon-projet`.
4. Les pages `/projets/mon-projet/` et `/en/projects/mon-projet/` sont générées automatiquement.

### Ajouter un article

Même principe dans `src/content/blog/{fr,en}/mon-article.mdx` :

```yaml
---
title: "Titre de l'article"
description: "Résumé affiché dans les listes et pour le SEO."
date: "2026-01-15"            # format ISO (AAAA-MM-JJ)
tags: ["C++", "POO"]
cover: "blog/mon-article"     # clé média (public/media/blog/mon-article.*)
---
```

> Les 3 projets, 4 articles, la bio, les services et les compétences sont des **contenus d'exemple** rédigés pour lancer le site : remplacez-les par vos contenus réels quand vous le souhaitez.

---

## Médias & animations

Chaque média est stocké dans `public/media/` sous une **clé** :

| Clé | Usage |
| --- | --- |
| `hero` | Boucle vidéo du hero (Remotion), fond du hero |
| `projects/<slug>.jpg`, `<slug>-1/-2/-3.jpg` | Visuel fixe + galerie des pages projet (version EN suffixée `-en`) |
| `blog/<slug>` | Couvertures des articles (`jeu-snake-c-sdl2` et `analyse-trafic-routier` reprennent les visuels projets animés, version EN `-en`) |
| `404` | Fond animé de la page 404 |

Pour les vidéos : `<clé>.mp4` (H.264), `<clé>.webm` (VP9), `<clé>-poster.jpg`. Les navigateurs choisissent WebM puis MP4 ; le poster s'affiche avant chargement et en secours. Avec `prefers-reduced-motion: reduce`, les vidéos sont remplacées par l'image poster (aucun mouvement). Les projets utilisent désormais des images fixes (pas de vidéo).

> Les compétences sont présentées sous forme d'orbite animée en CSS (langages / outils) : les anciens clips `skills/*` ne sont plus utilisés.

### Régénérer les vidéos

Les compositions sources sont dans `media-src/` :

- **Hero** : `media-src/remotion/` (Remotion, composition `HeroBg`, 1280×720, 30 fps, 8 s).
- **HyperFrames** : `media-src/hyperframes/<clé>/index.html` (1280×720, 30 fps, 6 s) ; le CSS et le design system communs sont dans `media-src/hyperframes/_shared/base.css`. Les compositions servent encore aux articles et à la 404.
- **Projets** : `media-src/projects/{snake,ascenseur,trafic}.html` + `projects.css` (gabarits 1280×720, variantes FR/EN).

```bash
# Re-générer les images fixes des projets et les couvertures de l'article Snake
./scripts/render-projects.sh

# Re-générer les vidéos (hero, articles, 404…) → public/media/
./scripts/render-media.sh

# Seulement certains clips (réutilise le cache /tmp/hfmedia s'il existe)
./scripts/render-media.sh 404

# Forcer un nouveau rendu (ignore le cache)
FORCE=1 ./scripts/render-media.sh hero
```

Prérequis pour les rendus :

- **Remotion** et **HyperFrames** installés dans le **projet parent** (ce dossier `portfolio/` ne les liste pas dans ses dépendances pour garder le build léger). Le script s'exécute depuis le dossier parent pour les résoudre (`npx remotion`, `npx hyperframes`).
- **Google Chrome** (ou Chromium) : par défaut `/usr/bin/google-chrome`. Surchargez avec `HYPERFRAMES_BROWSER_PATH=/chemin/vers/chrome` et `CHROME=/chemin/vers/chrome`.
- **FFmpeg** avec `libx264`, `libvpx-vp9`, `mjpeg`.
- Après modification d'une composition HyperFrames, lancez `./scripts/sync-hf-assets.sh` (fait automatiquement par `render-media.sh`) pour recopier GSAP, les polices et `base.css` dans `assets/` du clip, et vérifiez avec `npx hyperframes lint portfolio/media-src/hyperframes/<clé>` (depuis le dossier parent).

Le script `render-media.sh` :

1. rend chaque composition HyperFrames en MP4 brut dans `/tmp/hfmedia/` (cache), ou réutilise `hero.mp4` s'il existe ;
2. encode `public/media/<clé>.mp4` (H.264, `-crf 22`, `faststart`), `<clé>.webm` (VP9, `-crf 36`) et `<clé>-poster.jpg` (image à 2,5 s) ;
3. les images fixes des projets sont générées séparément par `render-projects.sh` (Chrome headless + FFmpeg).

> Les vidéos et posters déjà générés sont versionnés dans `public/media/` : le déploiement GitHub Pages n'a pas besoin de Remotion/HyperFrames.

### Images

- Photo de profil optimisée : `public/media/profile-640.webp`, `profile-960.webp`, `avatar.webp` (générées depuis `src/assets/profile.png`).
- Image Open Graph : `public/og/og-default.jpg` — regénérer avec `./scripts/render-og.sh` (Chrome headless + serveur local éphémère). Le gabarit est `media-src/og/og.html`.
- Icônes : `public/favicon.svg` (monogramme « AH ») et `public/apple-touch-icon.png` — regénérer l'icône Apple avec `./scripts/render-og.sh` (gabarit `media-src/favicon/apple.html`).

---

## Formulaire de contact (Web3Forms)

Le formulaire envoie les messages vers **abdelkerimhamidbarkai@gmail.com** via [Web3Forms](https://web3forms.com).

1. Sur <https://web3forms.com>, créez une clé d'accès pour `abdelkerimhamidbarkai@gmail.com`.
2. **En local** : copiez `.env.example` en `.env` et renseignez `PUBLIC_WEB3FORMS_KEY=...`.
3. **Sur GitHub** : *Settings → Secrets and variables → Actions → New repository secret*, nom **`PUBLIC_WEB3FORMS_KEY`**.

Tant que la clé est vide, le formulaire reste visible mais affiche un message indiquant qu'il n'est pas encore configuré (aucun envoi). La clé Web3Forms est une clé publique côté client (elle est de toute façon visible dans le HTML généré).

---

## CV

- PDF : `public/cv/cv-abdelkerim-hamid-barkai-fr.pdf` et `...-en.pdf` (1 page A4 chacun).
- Page web imprimable : `/cv/` et `/en/cv/` (bouton « Imprimer cette page » → `window.print()` avec styles `@media print`).
- Régénérer les PDF après modification des textes : éditez `media-src/cv/cv-fr.html` / `cv-en.html` puis :

  ```bash
  ./scripts/render-cv.sh
  ```

  (Chrome headless `--print-to-pdf`, serveur local éphémère pour charger polices et photo.)

> Les CV sont **provisoires** : complétez-les avec vos expériences, votre établissement et vos coordonnées exactes.

---

## SEO & accessibilité

- `<title>`, description, canonical, `hreflang` (`fr`, `en`, `x-default`), Open Graph et Twitter Cards sur chaque page (via `src/layouts/BaseLayout.astro`).
- **JSON-LD** : `Person` + `WebSite` sur les pages principales, `CreativeWork` sur les pages projet, `BlogPosting` sur les articles.
- `sitemap-index.xml` généré par `@astrojs/sitemap` (FR + EN avec `hreflang`).
- `robots.txt` généré au build (`src/pages/robots.txt.ts`) à partir de `SITE_URL` / `BASE_PATH`.
- Thème **sombre par défaut**, bascule clair/sombre mémorisée dans `localStorage` (script inline anti-flash dans `<head>`).
- Respect de `prefers-reduced-motion` : animations CSS désactivées, vidéos remplacées par leur poster, scène Three.js du hero statique.
- Transitions de pages via CSS `@view-transition` (navigateurs compatibles).
- Aucun outil d'analytics n'est installé pour l'instant.

---

## Déploiement sur GitHub Pages

Le workflow `.github/workflows/deploy.yml` construit et publie le site à chaque push sur `main` :

1. `actions/checkout@v4` → `actions/setup-node@v4` (Node 22) → `npm ci`
2. `npm run check` puis `npm run build` (avec `PUBLIC_WEB3FORMS_KEY`)
3. `actions/configure-pages@v5` → `upload-pages-artifact@v3` → `deploy-pages@v4`

**À faire une seule fois** dans le dépôt GitHub `abdelkerimhamidbarkai-droid/portfolio` (sans cela, l'étape « Configurer GitHub Pages » échoue avec `Get Pages site failed. Error: Not Found`) :

- *Settings → Pages → Build and deployment → Source* : **GitHub Actions**.
- Puis relancez le workflow (*Actions → Déployer sur GitHub Pages → Re-run all jobs*) ou poussez un nouveau commit.

> Le `GITHUB_TOKEN` fourni par Actions ne peut pas créer le site Pages lui-même (c'est une restriction GitHub : `enablement: true` ne fonctionne qu'avec un jeton personnel). L'activation manuelle dans *Settings → Pages* suffit ensuite pour tous les déploiements suivants.

### Secrets et variables à définir (optionnel)

| Nom | Type | Rôle |
| --- | --- | --- |
| `PUBLIC_WEB3FORMS_KEY` | Secret | Clé Web3Forms pour recevoir les messages du formulaire (sans elle, le formulaire indique qu'il n'est pas configuré). |
| `SITE_URL` | Variable | URL d'origine si vous utilisez un domaine personnalisé (défaut : `https://abdelkerimhamidbarkai-droid.github.io`). |
| `BASE_PATH` | Variable | Chemin de base si vous changez de dépôt ou utilisez un domaine racine (`/`). Défaut : `/portfolio`. |

### Domaine personnalisé

Par défaut : `SITE_URL=https://abdelkerimhamidbarkai-droid.github.io` et `BASE_PATH=/portfolio` (valeurs dans `astro.config.mjs`). Pour un domaine personnalisé (ex. `https://abdelkerim.dev`) :

1. Créez les variables de dépôt `SITE_URL=https://abdelkerim.dev` et `BASE_PATH=/` (*Settings → Secrets and variables → Actions → Variables*).
2. Ajoutez un fichier `public/CNAME` contenant le domaine, et configurez le DNS (CNAME vers `abdelkerimhamidbarkai-droid.github.io`).
3. Relancez le workflow (ou poussez un commit) pour régénérer le site, le sitemap et `robots.txt`.

---

## Miroir Cloudflare Workers (accès sans VPN)

Dans certaines régions ou chez certains opérateurs, les IP de GitHub Pages (`185.199.108.0/22`) sont bloquées : le site est pourtant en ligne, mais inaccessible sans VPN. Pour proposer une adresse de secours sur une autre infrastructure, le site est publié en **miroir sur Cloudflare Workers (site statique)**, à la racine.

Le build lit `SITE_URL` et `BASE_PATH` (`astro.config.mjs`, repris dans `src/data/site.ts` pour canonical, Open Graph, JSON-LD, sitemap et `robots.txt`). Détection automatique : si `WORKERS_CI` ou `CF_PAGES` est présent (build Cloudflare) et que `BASE_PATH` n'est pas défini, la base passe à `/`. `wrangler.toml` (assets statiques `./dist`, `404.html`) et `.nvmrc` (Node 22) sont prêts.

### Déploiement automatique depuis GitHub (Workers Builds)

1. **Cloudflare Dashboard** → *Workers & Pages* → *Create application* → *Connect GitHub* (ou *Import a repository*).
2. Choisir le dépôt `abdelkerimhamidbarkai-droid/portfolio`, branche `main`.
3. **Configure your application** :
   - **Nom du projet** : `portfolio` (doit correspondre au `name` de `wrangler.toml` → URL `https://portfolio.<sous-domaine>.workers.dev`)
   - **Build command** : `npm run build`
   - **Deploy command** : `npx wrangler deploy` (valeur par défaut)
   - **Root directory** : vide
4. Cliquer sur **Déployer**. Le build utilise `.nvmrc` (Node 22), produit `dist/`, puis `wrangler deploy` publie les assets statiques.
5. Noter l'adresse `https://portfolio.<sous-domaine>.workers.dev` affichée, puis dans le projet → **Settings → Build → Build variables and secrets**, ajouter :

   | Variable | Valeur |
   | --- | --- |
   | `SITE_URL` | `https://portfolio.<sous-domaine>.workers.dev` |
   | `PUBLIC_WEB3FORMS_KEY` | la clé Web3Forms (marquer comme secret) |

   (`BASE_PATH=/` est optionnel : la base est déjà détectée automatiquement sur Cloudflare.)
6. Relancer le déploiement (bouton **Retry** ou nouveau push sur `main`) pour que canonical, Open Graph, sitemap et `robots.txt` utilisent l'adresse `workers.dev`. Chaque push sur `main` met ensuite à jour le miroir ; le workflow GitHub Pages continue en parallèle (base `/portfolio`).

> Si `SITE_URL` n'est pas encore défini, le site fonctionne quand même à la racine ; seules les URL canoniques/Open Graph pointent temporairement vers une valeur de secours.

### Test local / déploiement manuel (optionnel)

```bash
WORKERS_CI=1 SITE_URL=https://portfolio.<sous-domaine>.workers.dev npm run build
npx wrangler deploy --dry-run   # vérifie la configuration sans publier
npx wrangler deploy             # publie (nécessite npx wrangler login)
```

> Ne pas définir `BASE_PATH=/` dans les variables GitHub Actions : le déploiement GitHub Pages a besoin de `BASE_PATH=/portfolio` (valeurs par défaut du workflow).

---

## Dépannage

| Problème | Solution |
| --- | --- |
| `Missing field tsconfigPaths…` ou conflit Vite au build | Vérifiez que `vite` reste épinglé à **`7.3.8`** dans `devDependencies` et que `@tailwindcss/vite` est en `4.x`. Ne mettez pas Vite 8 à la racine du projet. |
| `npm ci` échoue sur le lockfile | Relancez `npm install` à la racine de `portfolio/` et committez le `package-lock.json` mis à jour. |
| Le formulaire n'envoie rien | La clé `PUBLIC_WEB3FORMS_KEY` est vide : configurez `.env` en local et le secret GitHub pour la production. |
| Un clip HyperFrames ne se rend pas | Depuis le dossier parent : `HYPERFRAMES_BROWSER_PATH=/usr/bin/google-chrome npx hyperframes lint portfolio/media-src/hyperframes/<clé>` puis `npx hyperframes render portfolio/media-src/hyperframes/<clé> -o /tmp/test.mp4 -w 2`. |
| Vidéo sans WebM lisible | Re-encodez avec `./scripts/render-media.sh <clé>` (FFmpeg avec `libvpx-vp9`). |

---

## Crédits

- Polices : **Space Grotesk** et **Plus Jakarta Sans** (SIL Open Font License), auto-hébergées via `@fontsource-variable/*`.
- [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com), [Three.js](https://threejs.org), [GSAP](https://gsap.com), [Remotion](https://www.remotion.dev), [HyperFrames](https://hyperframes.dev), [Web3Forms](https://web3forms.com).
- Design inspiré de <https://sunil-kublalsingh.onrender.com/> (thème sombre, accents bleu glacier / cyan, animations démonstratives).
