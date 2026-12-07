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
- `WHATSAPP_NUMBER` : numéro international réel, uniquement des chiffres, sans + ni espaces. La valeur initiale `225XXXXXXXXXX` désactive volontairement la redirection et affiche une explication ; aucune commande ne peut être envoyée tant que ce numéro n’est pas renseigné.
- `shop.name`, `shop.delivery`, `shop.socials` (tableau `{ label, url }`). Le nom Maison Hilal est une proposition à remplacer ou valider.
- `products` : noms, prix, compositions, images et textes alternatifs. Le message WhatsApp reprend automatiquement le nom et le prix.
- Le logo typographique est dans le composant App (`src/main.jsx`).
- Mettre à jour aussi les métadonnées de `index.html` et les mentions de marque dans les textes.

Les photographies Unsplash sont des photographies d’ambiance, signalées comme telles : elles ne représentent pas des paniers réels. Remplacer leurs URL par les photographies définitives des trois paniers, de préférence des fichiers WebP locaux dans `public/images/`. Confirmer les produits et quantités avant publication. Les frais, zones, délais de livraison et moyens de paiement ne sont pas inventés.

Les polices Google Fonts et photographies Unsplash nécessitent un accès réseau. Pour une production entièrement autonome, héberger ces ressources localement.

## Fonctionnement

Commande produit, cadeau, commande groupée et contact général : liens `wa.me` avec message encodé via `encodeURIComponent`. FAQ animée, menu mobile, navigation par ancres, focus visible, boîte de configuration accessible et animations adaptées à `prefers-reduced-motion`. Les liens sociaux n’apparaissent que lorsqu’ils sont configurés.
