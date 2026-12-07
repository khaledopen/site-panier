# Maison Hilal — Paniers Ramadan

Site React + Vite, Tailwind CSS 4, Motion, GSAP ScrollTrigger et Lucide. Aucun paiement en ligne.

## Installation et lancement

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

Sur Vercel : importer le dépôt, sélectionner Vite, commande `npm run build`, dossier de sortie `dist`. Aucun secret requis.

## Configuration avant ouverture commerciale

Modifier `src/config.js` :
- `WHATSAPP_NUMBER` : numéro international réel, uniquement des chiffres, sans + ni espaces. Numéro configuré : `2250141816002` (Côte d’Ivoire).
- `shop.name`, `shop.delivery`, `shop.socials` (tableau `{ label, url }`). Le nom Maison Hilal est une proposition à remplacer ou valider.
- `products` : noms, prix, compositions, images et textes alternatifs. Le message WhatsApp reprend automatiquement le nom et le prix.
- Le logo typographique est dans le composant App (`src/main.jsx`).
- Mettre à jour aussi les métadonnées de `index.html` et les mentions de marque dans les textes.

Les trois visuels des paniers sont des créations originales réalisées avec image_gen pour ce site, sans image de référence externe. Ils sont hébergés dans `public/images/`, sans prix ni texte publicitaire. Ils illustrent les offres ; ils ne constituent pas des photographies contractuelles des paniers vendus. Prompts et provenance : `public/images/PROMPTS.md` et `public/images/CREDITS.md`.

Les polices Google Fonts nécessitent un accès réseau. Les images sont toutes locales. Pour une production entièrement autonome, héberger aussi les polices localement.

## Fonctionnement

Commande produit, cadeau, commande groupée et contact général : liens `wa.me` avec message encodé via `encodeURIComponent`. FAQ animée, menu mobile, navigation par ancres, focus visible, boîte de configuration accessible et animations adaptées à `prefers-reduced-motion`. Les liens sociaux n’apparaissent que lorsqu’ils sont configurés.
