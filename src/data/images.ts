// Replace these with the label's real campaign photography before launch.
// Existing photographs and generated signature portraits are optimized without replacing their source files.
import hero_480 from "@/assets/campaign/optimized/hero-480.webp";
import hero_960 from "@/assets/campaign/optimized/hero-960.webp";
import hero_1920 from "@/assets/campaign/optimized/hero-1920.webp";
import hero_mobile_480 from "@/assets/campaign/optimized/hero-mobile-480.webp";
import hero_mobile_864 from "@/assets/campaign/optimized/hero-mobile-864.webp";
import lehenga_480 from "@/assets/campaign/optimized/lehenga-480.webp";
import lehenga_960 from "@/assets/campaign/optimized/lehenga-960.webp";
import lehenga_1200 from "@/assets/campaign/optimized/lehenga-1200.webp";
import saree_480 from "@/assets/campaign/optimized/saree-480.webp";
import saree_960 from "@/assets/campaign/optimized/saree-960.webp";
import saree_1152 from "@/assets/campaign/optimized/saree-1152.webp";
import contemporary_480 from "@/assets/campaign/optimized/contemporary-480.webp";
import contemporary_960 from "@/assets/campaign/optimized/contemporary-960.webp";
import contemporary_1200 from "@/assets/campaign/optimized/contemporary-1200.webp";
import mens_480 from "@/assets/campaign/optimized/mens-480.webp";
import mens_960 from "@/assets/campaign/optimized/mens-960.webp";
import mens_1152 from "@/assets/campaign/optimized/mens-1152.webp";
import atelier_480 from "@/assets/campaign/optimized/atelier-480.webp";
import atelier_960 from "@/assets/campaign/optimized/atelier-960.webp";
import atelier_1152 from "@/assets/campaign/optimized/atelier-1152.webp";
import embroidery_480 from "@/assets/campaign/optimized/embroidery-480.webp";
import embroidery_960 from "@/assets/campaign/optimized/embroidery-960.webp";
import embroidery_1152 from "@/assets/campaign/optimized/embroidery-1152.webp";
import silk_480 from "@/assets/campaign/optimized/silk-480.webp";
import silk_960 from "@/assets/campaign/optimized/silk-960.webp";
import silk_1024 from "@/assets/campaign/optimized/silk-1024.webp";
import accessories_480 from "@/assets/campaign/optimized/accessories-480.webp";
import accessories_960 from "@/assets/campaign/optimized/accessories-960.webp";
import accessories_1152 from "@/assets/campaign/optimized/accessories-1152.webp";
import nayab_480 from "@/assets/campaign/optimized/nayab-480.webp";
import nayab_800 from "@/assets/campaign/optimized/nayab-800.webp";
import kahaniyaan_480 from "@/assets/campaign/optimized/kahaniyaan-480.webp";
import kahaniyaan_800 from "@/assets/campaign/optimized/kahaniyaan-800.webp";
import tassavur_480 from "@/assets/campaign/optimized/tassavur-480.webp";
import tassavur_800 from "@/assets/campaign/optimized/tassavur-800.webp";
import ibtida_480 from "@/assets/campaign/optimized/ibtida-480.webp";
import ibtida_800 from "@/assets/campaign/optimized/ibtida-800.webp";
import ruksati_480 from "@/assets/campaign/optimized/ruksati-480.webp";
import ruksati_800 from "@/assets/campaign/optimized/ruksati-800.webp";
import couture_480 from "@/assets/campaign/optimized/couture-480.webp";
import couture_800 from "@/assets/campaign/optimized/couture-800.webp";
import lehengaMobile from "@/assets/campaign/optimized/lehenga-mobile.webp";
import contemporaryMobile from "@/assets/campaign/optimized/contemporary-mobile.webp";
import fallback from "@/assets/campaign/optimized/fallback.webp";
export { fallback };
export type CampaignPhoto = { src:string; srcSet:string; width:number; height:number; alt:string; position:string; mobile?:string };
export const IMAGES = {
 hero: {mobile:`${hero_mobile_480} 480w, ${hero_mobile_864} 864w`,src:hero_1920,srcSet:`${hero_480} 480w, ${hero_960} 960w, ${hero_1920} 1920w`,width:1920,height:1088,alt:"Bride in a gold-embroidered burgundy lehenga inside palace arches",position:"50% 30%"},
 hero_mobile: {src:hero_mobile_864,srcSet:`${hero_mobile_480} 480w, ${hero_mobile_864} 864w`,width:864,height:1536,alt:"Bride wearing a burgundy embroidered lehenga and sheer dupatta in a sunlit palace",position:"50% 30%"},
 lehenga: {src:lehenga_1200,srcSet:`${lehenga_480} 480w, ${lehenga_960} 960w, ${lehenga_1200} 1200w`,width:1200,height:900,alt:"Bride in a red zardozi lehenga seated on haveli steps",position:"50% 30%", mobile:lehengaMobile},
 saree: {src:saree_1152,srcSet:`${saree_480} 480w, ${saree_960} 960w, ${saree_1152} 1152w`,width:1152,height:1440,alt:"Model in an ivory and gold silk saree with pearls",position:"50% 30%"},
 contemporary: {src:contemporary_1200,srcSet:`${contemporary_480} 480w, ${contemporary_960} 960w, ${contemporary_1200} 1200w`,width:1200,height:900,alt:"Model in a sculptural black and oxblood caped gown",position:"50% 30%", mobile:contemporaryMobile},
 mens: {src:mens_1152,srcSet:`${mens_480} 480w, ${mens_960} 960w, ${mens_1152} 1152w`,width:1152,height:1440,alt:"Man in an ivory embroidered sherwani in a palace corridor",position:"50% 30%"},
 atelier: {src:atelier_1152,srcSet:`${atelier_480} 480w, ${atelier_960} 960w, ${atelier_1152} 1152w`,width:1152,height:1440,alt:"Artisan hand-stitching gold embellishment onto burgundy velvet",position:"50% 30%"},
 embroidery: {src:embroidery_1152,srcSet:`${embroidery_480} 480w, ${embroidery_960} 960w, ${embroidery_1152} 1152w`,width:1152,height:1440,alt:"Close-up of gold zardozi embroidery on burgundy velvet",position:"50% 30%"},
 silk: {src:silk_1024,srcSet:`${silk_480} 480w, ${silk_960} 960w, ${silk_1024} 1024w`,width:1024,height:1024,alt:"Gold woven silk with detailed hand embroidery",position:"50% 30%"},
 accessories: {src:accessories_1152,srcSet:`${accessories_480} 480w, ${accessories_960} 960w, ${accessories_1152} 1152w`,width:1152,height:1440,alt:"Antique gold couture jewelry and accessories",position:"50% 30%"},
 nayab: {src:nayab_800,srcSet:`${nayab_480} 480w, ${nayab_800} 800w`,width:800,height:1040,alt:"Model in emerald and gold couture beside carved sandstone pillars",position:"50% 30%"},
 kahaniyaan: {src:kahaniyaan_800,srcSet:`${kahaniyaan_480} 480w, ${kahaniyaan_800} 800w`,width:800,height:1040,alt:"Model in blush and champagne couture in a marble courtyard",position:"50% 30%"},
 tassavur: {src:tassavur_800,srcSet:`${tassavur_480} 480w, ${tassavur_800} 800w`,width:800,height:1040,alt:"Model in midnight blue and silver couture beside a heritage arch",position:"50% 30%"},
 ibtida: {src:ibtida_800,srcSet:`${ibtida_480} 480w, ${ibtida_800} 800w`,width:800,height:1040,alt:"Model in ivory pearl-embellished couture in a sunlit atelier",position:"50% 30%"},
 ruksati: {src:ruksati_800,srcSet:`${ruksati_480} 480w, ${ruksati_800} 800w`,width:800,height:1040,alt:"Bride in crimson and antique gold couture in a haveli",position:"50% 30%"},
 couture: {src:couture_800,srcSet:`${couture_480} 480w, ${couture_800} 800w`,width:800,height:1040,alt:"Model in black and oxblood couture against a textured studio wall",position:"50% 30%"},
} satisfies Record<string,CampaignPhoto>;
export const SIGNATURE_IMAGES = [IMAGES.nayab,IMAGES.kahaniyaan,IMAGES.tassavur,IMAGES.ibtida,IMAGES.ruksati,IMAGES.couture];
