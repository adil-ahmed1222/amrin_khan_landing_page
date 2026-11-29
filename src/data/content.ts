import { IMAGES, SIGNATURE_IMAGES, type CampaignPhoto } from "./images";

export const WW = "https://amrinkhan.com/womens-wear";
export const hero=IMAGES.hero.src, heroMobile=IMAGES.hero_mobile.src, atelier=IMAGES.atelier.src, embroidery=IMAGES.embroidery.src;
type Feature = { label: string; title: string; text: string; img: string; photo: CampaignPhoto; alt: string; href: string; pos?: string };

export const FEATURES: Feature[] = [
  { label: "Bridal · Lehengas", title: "Lehengas", text: "Heirloom silhouettes for the bride, worked in rich colour and hand embellishment.", img: IMAGES.lehenga.src, photo:IMAGES.lehenga, alt: "Bride in a red zardozi lehenga seated on haveli steps", href: `${WW}/lehenga`, pos: "50% 30%" },
  { label: "Drape", title: "Sarees", text: "Timeless six yards, reimagined with a couture sensibility.", img: IMAGES.saree.src, photo:IMAGES.saree, alt: "Model in an ivory and gold silk saree with pearls", href: `${WW}/saree`, pos: "50% 25%" },
  { label: "Modern", title: "Contemporary Wear", text: "Feathered sleeves, sculpted blouses and soft pastel palettes.", img: IMAGES.contemporary.src, photo:IMAGES.contemporary, alt: "Model in a sculptural black and oxblood caped gown", href: `${WW}/contemporary`, pos: "40% 30%" },
  { label: "For him", title: "Men's Wear", text: "Considered sherwanis and sets designed to stand beside the bride.", img: IMAGES.mens.src, photo:IMAGES.mens, alt: "Man in an ivory embroidered sherwani in a palace corridor", href: "https://amrinkhan.com/mens-wear", pos: "40% 30%" },
];

export const NAMED = ["Nayab", "Kahaniyaan", "Tassavur", "Ibtida", "Ruksati", "Couture"];
export const NAMED_IMG = SIGNATURE_IMAGES.map(photo=>photo.src);

export const FAQ = [
  ["How do I book a private appointment?", "Use the form above or book directly on amrinkhan.com. Our team will contact you to confirm a time."],
  ["Do you design bridal and groom outfits?", "Yes — the collections include bridal lehengas, sarees, contemporary wear and men's wear."],
  ["How early should I begin for a wedding?", "We recommend reaching out as early as possible so we can plan around your event date."],
];


export const NAV = [
 {label:'Collections',href:WW},
 {label:'Bridal Couture',href:`${WW}/lehenga`},
 {label:'Sarees',href:`${WW}/saree`},
 {label:"Men's Wear",href:'https://amrinkhan.com/mens-wear'},
 {label:'Our Story',href:'#craft'},
];
// PLACEHOLDER: announcement offers and remaining contact details await confirmation.
export const ANNOUNCEMENTS = ['Private appointments now open for the wedding season','Complimentary design consultation with every booking','Visit the atelier by appointment'];
const WHATSAPP_NOTE = 'Welcome to Amrin Khan — where elegance meets exquisite craftsmanship. Let us help you find your perfect ensemble.';
export const WHATSAPP = {
  href: `https://wa.me/919824677719?text=${encodeURIComponent(WHATSAPP_NOTE)}`,
} as const;
export const MENU_CONTACT = ['Email · To be confirmed','Instagram · To be confirmed'];
export const ATELIER = {
  label: 'Visit Amrin Khan – 3rd Floor',
  lines: ['Sanghi One', 'CC8W+74C, Gaffar Khan Colony', 'Banjara Hills, Hyderabad', 'Telangana 500034'],
  latitude: 17.4158955,
  longitude: 78.4452122,
  embed: 'https://www.google.com/maps?q=Sanghi+One,+CC8W%2B74C,+Banjara+Hills,+Hyderabad&z=17&hl=en&output=embed',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=17.4158955,78.4452122',
} as const;
