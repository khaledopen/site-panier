export const WHATSAPP_NUMBER = "225XXXXXXXXXX";
export const shop = { name: 'Maison Hilal', socials: [], delivery: 'Les modalités de livraison sont à confirmer avec notre équipe sur WhatsApp.' };
export const formatPrice = n => new Intl.NumberFormat('fr-FR').format(n);
export function whatsappUrl(message) { return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`; }
export const whatsappReady = () => /^\d{8,15}$/.test(WHATSAPP_NUMBER);
export const orderMessage = p => `Assalamou Alaikoum 🌙\n\nJe souhaite commander le Panier Ramadan ${p.name} à ${formatPrice(p.price)} FCFA.\n\nPouvez-vous me confirmer la disponibilité et les modalités de livraison ?\n\nMerci !`;
// Photographies d'ambiance remplaçables par les photographies réelles des paniers.
export const products = [
 {id:'essentiel',name:'Essentiel',price:15000,description:"L’essentiel pour partager de beaux moments pendant le Ramadan.",items:['Riz','Sucre','Lait','Dattes','Thé'],image:'https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=900&q=85',alt:'Dattes présentées dans un bol, photographie d’ambiance'},
 {id:'generosite',name:'Générosité',price:20000,description:'Un panier généreux pour accompagner vos moments de partage.',items:['Riz','Sucre','Lait','Dattes','Huile','Thé'],image:'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=85',alt:'Épices et produits du marché, photographie d’ambiance',featured:true},
 {id:'prestige',name:'Prestige',price:30000,description:'Une attention généreuse et raffinée pour célébrer le Ramadan.',items:['Riz','Sucre','Lait','Dattes','Huile','Thé','Produits complémentaires','Présentation cadeau soignée'],image:'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85',alt:'Table garnie de produits alimentaires, photographie d’ambiance'}
];
