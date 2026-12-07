export const WHATSAPP_NUMBER = "2250141816002";
export const shop = { name: 'Maison Hilal', socials: [], delivery: 'Les modalités de livraison sont à confirmer avec notre équipe sur WhatsApp.' };
export const formatPrice = n => new Intl.NumberFormat('fr-FR').format(n);
export function whatsappUrl(message) { return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`; }
export const whatsappReady = () => /^\d{8,15}$/.test(WHATSAPP_NUMBER);
export const orderMessage = p => `Assalamou Alaikoum 🌙\n\nJe souhaite commander le Panier Ramadan ${p.name} à ${formatPrice(p.price)} FCFA.\n\nPouvez-vous me confirmer la disponibilité et les modalités de livraison ?\n\nMerci !`;
// Photographies de paniers alimentaires Ramadan, illustratives. Voir public/images/CREDITS.md.
export const products = [
 {id:'essentiel',name:'Essentiel',price:15000,description:"L’essentiel pour partager de beaux moments pendant le Ramadan.",items:['Riz','Sucre','Lait','Huile','Dattes','Thé'],image:'/images/ramadan-essentiel.jpg',alt:'Panier Ramadan avec lait, sucre, huile et sachets de denrées sèches'},
 {id:'generosite',name:'Générosité',price:20000,description:'Un panier généreux pour accompagner vos moments de partage.',items:['Riz','Sucre','Lait','Dattes','Huile','Thé'],image:'/images/ramadan-generosite.jpg',alt:'Riz, sucre, lait en poudre et bouteilles d’huile avec un panier Ramadan emballé',featured:true},
 {id:'prestige',name:'Prestige',price:30000,description:'Une attention généreuse et raffinée pour célébrer le Ramadan.',items:['Riz','Sucre','Lait','Dattes','Huile','Thé','Produits complémentaires','Présentation cadeau soignée'],image:'/images/ramadan-prestige.jpg',alt:'Grand panier Ramadan en osier avec riz, huile, lait en poudre et denrées alimentaires'}
];
