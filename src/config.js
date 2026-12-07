export const WHATSAPP_NUMBER = "2250141816002";
export const shop = { name: 'Maison Hilal', socials: [], delivery: 'Les modalités de livraison sont à confirmer avec notre équipe sur WhatsApp.' };
export const formatPrice = n => new Intl.NumberFormat('fr-FR').format(n);
export function whatsappUrl(message) { return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`; }
export const whatsappReady = () => /^\d{8,15}$/.test(WHATSAPP_NUMBER);
export const orderMessage = p => `Assalamou Alaikoum 🌙\n\nJe souhaite commander le Panier Ramadan ${p.name} à ${formatPrice(p.price)} FCFA.\n\nPouvez-vous me confirmer la disponibilité et les modalités de livraison ?\n\nMerci !`;
// Visuels originaux générés pour Maison Hilal ; compositions illustratives.
export const products = [
 {id:'essentiel',name:'Essentiel',price:15000,description:"L’essentiel pour partager de beaux moments pendant le Ramadan.",items:['Riz','Sucre','Lait','Huile','Dattes','Thé'],image:'/images/ramadan-essentiel.jpg',alt:'Visuel original du panier Essentiel : riz, sucre, lait en poudre, huile, dattes et thé'},
 {id:'generosite',name:'Générosité',price:20000,description:'Un panier généreux pour accompagner vos moments de partage.',items:['Riz','Sucre','Lait','Dattes','Huile','Thé'],image:'/images/ramadan-generosite.jpg',alt:'Visuel original du panier Générosité : riz, sucre, lait, huile, dattes et thé',featured:true},
 {id:'prestige',name:'Prestige',price:30000,description:'Une attention généreuse et raffinée pour célébrer le Ramadan.',items:['Riz','Sucre','Lait','Dattes','Huile','Thé','Produits complémentaires','Présentation cadeau soignée'],image:'/images/ramadan-prestige.jpg',alt:'Visuel original du panier Prestige : riz, sucre, lait en poudre, huile, dattes, thé et miel'}
];
