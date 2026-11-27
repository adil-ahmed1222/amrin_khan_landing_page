import { useEffect, useRef, memo } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Reveal } from '@/components/couture/Reveal';
import { CoutureLink, Arrow } from '@/components/couture/CoutureButton';
import { Magnetic } from '@/components/motion/Experience';
import { IMAGES } from '@/data/images';
import { CampaignImage } from '@/components/media/CampaignImage';
import TrustSection from './Trust';
export const Marquee=memo(function Marquee(){
 const ref=useRef<HTMLDivElement>(null);const inView=useInView(ref);
 const text="Bridal Couture · Sarees · Contemporary · Men's Wear · Gowns · Anarkali Sets · ";
 return <div ref={ref} className={`marquee${inView?'':' motion-paused'}`} aria-label="Bridal couture, sarees, contemporary and men's wear"><div aria-hidden className="marquee-track"><span>{text}{text}</span><span>{text}{text}</span></div></div>;
});
const statement='Designed in-house. Brought to life for the moments that matter most — from the runway to your celebration.';

function CountedStat({ value, suffix = '', label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduced = useReducedMotion();
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const paint = (next: number) => { node.textContent = `${next}${suffix}`; };
    if (!inView) return;
    if (reduced) { paint(value); return; }
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 1100);
      const eased = 1 - (1 - progress) ** 3;
      paint(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, suffix, value]);
  return <div><strong ref={ref} aria-label={`${value}${suffix}`}>{value}{suffix}</strong><span>{label}</span></div>;
}

function IntroSection(){
 return <section aria-label="The couture house" className="section-space section-ivory bg-ivory"><div className="editorial-container"><Reveal><p className="intro-statement">{statement}</p></Reveal><Reveal delay={120}><div className="intro-stats">{/* PLACEHOLDER: brand figures require confirmation. */}<CountedStat value={100} suffix="%" label="Designed in-house"/><CountedStat value={6} label="Signature collections"/><div><strong>∞</strong><span>Hand-embellished details</span></div></div></Reveal></div></section>;
}
function CraftSection(){
 // PLACEHOLDER: editorial process captions, pending atelier approval.
 const captions=['Drawn by hand','Embroidered in gold','Finished to perfection'];
 return <section id="craft" aria-labelledby="craft-title" className="section-space section-ivory bg-ivory"><div className="editorial-container craft-sequence"><div className="craft-sticky"><Reveal><p className="eyebrow text-burgundy">Craftsmanship</p><h2 id="craft-title" className="headline-lg mt-6">The art of<br/>exceptional<br/><em>couture.</em></h2><p className="mt-8 max-w-sm text-sm font-light text-muted-foreground">Every Amrin Khan piece is designed in-house and brought to life for the moments that matter most — from the runway to your celebration.</p><Magnetic><CoutureLink href="#appointment" variant="metal" className="mt-10">Visit the atelier <Arrow/></CoutureLink></Magnetic></Reveal><p className="craft-caption mt-16 border-t border-border pt-6 font-display text-2xl text-burgundy">01 — {captions[0]}</p></div><div className="craft-visuals"><Reveal className="craft-frame"><CampaignImage photo={IMAGES.atelier}/></Reveal><p className="craft-caption font-display text-2xl text-burgundy">02 — {captions[1]}</p><Reveal className="craft-frame"><CampaignImage photo={IMAGES.embroidery}/></Reveal><p className="craft-caption font-display text-2xl text-burgundy">03 — {captions[2]}</p></div></div></section>;
}

export const Intro=memo(IntroSection),Craft=memo(CraftSection);
export const Trust=memo(TrustSection);
