import { createFileRoute } from "@tanstack/react-router";
import { ext } from "@/lib/links";
import { useEffect, useRef, useState, memo } from "react";
import { SiteHeader } from "@/components/couture/SiteHeader";
import { CoutureLink, Arrow } from "@/components/couture/CoutureButton";
import { Reveal } from "@/components/couture/Reveal";
import { AppointmentForm } from "@/components/couture/AppointmentForm";
import { cn } from "@/lib/utils";
import logo from "@/assets/amrin-khan-logo.png";

import { hero, heroMobile, FEATURES, NAMED, FAQ, WW, ATELIER } from '@/data/content';
import { motion, useReducedMotion, useInView } from 'framer-motion';
import { Experience, Magnetic, ImageReveal, TiltSurface } from '@/components/motion/Experience';
import { Marquee, Intro, Craft, Trust } from '@/components/sections/Editorial';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { usePageExperience } from '@/providers/PageExperience';
import { IMAGES, SIGNATURE_IMAGES } from '@/data/images';
import { CampaignImage, CollectionPhoto } from '@/components/media/CampaignImage';
import { WhatsAppButton, WhatsAppLink } from '@/components/couture/WhatsAppLink';

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://amrinkhan.com/" }, {rel:"preload",as:"image",href:hero,media:"(min-width:768px)"}, {rel:"preload",as:"image",href:heroMobile,media:"(max-width:767px)"}],
    meta: [
      {name:"theme-color",content:"#5A1420"},
      { title: "Amrin Khan — Designer Couture for Unforgettable Moments" },
      { name: "description", content: "Bridal lehengas, sarees, contemporary and men's couture by Amrin Khan. Book a private appointment." },
      { property: "og:title", content: "Amrin Khan — An Expression of Your Extraordinary" },
      { property: "og:description", content: "Designer couture created for life's most unforgettable moments." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function HeroSection() {
 const {introDone}=usePageExperience(); const ref=useRef<HTMLElement>(null);const reduced=useReducedMotion();const inView=useInView(ref);
 return <section id="top" ref={ref} aria-labelledby="hero-title" className={cn("hero-section relative overflow-hidden bg-ink",!inView&&"motion-paused")}>
 <div className="absolute inset-0"><CampaignImage photo={IMAGES.hero} fetchPriority="high" loading="eager" sizes="100vw" className="hero-image absolute inset-0 h-full w-full object-cover object-[70%_30%] md:object-[75%_30%]"/></div><div className="absolute inset-0 bg-hero-veil"/><div className="hero-atmosphere" aria-hidden><span className="hero-glow hero-glow-gold"/><span className="hero-glow hero-glow-wine"/><span className="hero-grain"/></div>
 <motion.div className="hero-content editorial-container relative z-10 flex h-full flex-col justify-center"><p className="hero-eyebrow eyebrow text-soft-gold">Amrin Khan Couture</p><h1 id="hero-title" className="hero-title text-ivory">{["An expression","of your","extraordinary."].map((line,i)=><span className="hero-line" key={line}><motion.span initial={{y:reduced?0:"110%"}} animate={{y:introDone?0:"110%"}} transition={{duration:reduced?0:1.1,delay:reduced?0:i*.08,ease:[.16,1,.3,1]}}>{i===2?<em>{line}</em>:line}</motion.span></span>)}</h1><p className="hero-subtext font-light text-ivory/85">Discover designer couture created for life's most unforgettable moments.</p><div className="hero-buttons"><Magnetic><CoutureLink href="#collections" variant="metal">Discover the collection <Arrow/></CoutureLink></Magnetic><Magnetic><CoutureLink href="#appointment" variant="metal">Book a private appointment</CoutureLink></Magnetic></div></motion.div>
 <div className="editorial-container absolute inset-x-0 bottom-6 z-10 flex items-center justify-between text-ivory/70"><a href="#collections" aria-label="Scroll to collections" className="flex items-center gap-4"><span className="h-8 w-px bg-gold animate-scroll-line"/><span className="eyebrow">Scroll</span></a><span className="eyebrow">01 / 06</span></div></section>;
}
function CollectionsSection(){
 const ref=useRef<HTMLDivElement>(null);const [active,setActive]=useState(0);const step=useRef(1),activeRef=useRef(0);
 useEffect(()=>{const el=ref.current;if(!el)return;const measure=()=>{const child=el.firstElementChild;if(child)step.current=child.getBoundingClientRect().width+20;};const observer=new ResizeObserver(measure);observer.observe(el);measure();return()=>observer.disconnect();},[]);
 return <section id="collections" aria-labelledby="collections-title" className="section-space section-ivory bg-ivory"><div className="editorial-container"><div className="mb-16"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><p className="eyebrow text-burgundy">The Collections</p><h2 id="collections-title" className="headline-lg">Couture, composed<br/>for every <em>chapter</em>.</h2></div></div><div ref={ref} className="collections-grid" onScroll={()=>{const el=ref.current;if(el){const next=Math.round(el.scrollLeft/step.current);if(next!==activeRef.current){activeRef.current=next;setActive(next);}}}}>{FEATURES.map((f,i)=><Reveal key={f.title} delay={i*90} className="collection-card"><article><TiltSurface><ImageReveal><a href={f.href} {...ext} data-view className="collection-card-image block" aria-label={`Explore ${f.title}`}><CollectionPhoto photo={f.photo}/></a></ImageReveal></TiltSurface><p className="eyebrow mt-6 text-muted-foreground">0{i+1} — {f.label}</p><h3 className="collection-title">{f.title}</h3><p className="collection-description">{f.text}</p><a href={f.href} {...ext} className="collection-explore group">Explore {f.title}<Arrow/></a></article></Reveal>)}</div><div className="mt-6 flex justify-center gap-2 md:hidden">{FEATURES.map((f,i)=><Button key={f.title} variant="ghost" size="icon" aria-label={`View ${f.title}`} aria-pressed={active===i} className="h-12 w-12" onClick={()=>{const el=ref.current;const child=el?.children[i];if(el&&child)el.scrollTo({left:(child as HTMLElement).offsetLeft-24,behavior:'smooth'});}}><span className={cn('h-1.5 w-1.5 rounded-full',active===i?'bg-burgundy':'bg-stone/40')}/></Button>)}</div></div></section>;
}

function NamedCollectionsSection() {
  const [active, setActive] = useState(0);
  return (
    <section aria-label="Signature Collections" className="section-space section-ink bg-ink text-ivory">
      <div className="editorial-container grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="eyebrow text-gold">Signature Collections</p>
          <ul className="signature-list mt-12 border-t border-ivory/15">
            {NAMED.map((n, i) => (
              <li key={n} className="signature-row border-b border-ivory/15">
                <a href={WW} {...ext} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
                  className={cn("group flex items-baseline justify-between py-5 transition-colors duration-500 focus-visible:outline-none", active === i ? "text-gold" : "text-ivory/60 hover:text-ivory")}>
                  <span className="signature-title">{n}</span>
                  <span className="eyebrow flex items-center gap-2">0{i + 1} <Arrow /></span>
                </a>
                <Accordion type="single" collapsible className="lg:hidden"><AccordionItem value={n} className="border-0"><AccordionTrigger className="text-soft-gold">View collection</AccordionTrigger><AccordionContent><CampaignImage photo={SIGNATURE_IMAGES[i]??IMAGES.lehenga} className="aspect-[4/5] w-full object-cover"/><a href={WW} {...ext} className="mt-4 inline-flex min-h-12 items-center gap-3 text-soft-gold">Explore <Arrow/></a></AccordionContent></AccordionItem></Accordion>
              </li>
            ))}
          </ul>
        </div>
        <div className="signature-preview signature-stage hidden lg:col-span-5 lg:col-start-8 lg:block">
          {SIGNATURE_IMAGES.map((photo, i) => (
            <CampaignImage key={i} photo={photo} decorative aria-hidden
              className={cn("absolute inset-0 h-full w-full object-cover transition-[transform,opacity] duration-1000", active === i ? "scale-100 opacity-100" : "scale-105 opacity-0")} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AppointmentSection() {
  return (
    <section aria-labelledby="appointment-title" id="appointment" className="section-space section-wine relative isolate overflow-hidden bg-wine text-ivory">
      <div className="appointment-glow" aria-hidden />
      <div className="absolute inset-x-6 top-0 h-px bg-gold/40 md:inset-x-12" />
      <div className="editorial-container grid gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow text-gold">Private Appointment</p>
          <h2 id="appointment-title" className="headline-lg mt-6">Your occasion.<br />Your vision.<br /><em className="text-gold">Your couture.</em></h2>
          <p className="mt-8 max-w-sm font-light text-ivory/75">
            Begin a personal consultation to explore the collections suited to your occasion and individual style.
          </p>
          <div className="appointment-contact"><a href="https://amrinkhan.com/booknow" {...ext} className="eyebrow inline-flex items-center gap-3 border-b border-gold/50 pb-2 text-gold group">Or book on amrinkhan.com <Arrow /></a><WhatsAppLink className="whatsapp-inline" /></div>
        </Reveal>
        <Reveal delay={150} className="appointment-panel appointment-glass lg:col-span-6 lg:col-start-7"><AppointmentForm /></Reveal>
      </div>
    </section>
  );
}

function FaqSection(){return <section aria-labelledby="faq-title" className="section-space section-ivory bg-ivory"><div className="editorial-container grid gap-12 lg:grid-cols-12"><Reveal className="lg:col-span-4"><h2 id="faq-title" className="headline-lg">Questions</h2></Reveal><Reveal delay={100} className="lg:col-span-7 lg:col-start-6"><Accordion type="single" collapsible className="border-t border-border">{FAQ.map(([q,a],i)=><AccordionItem key={q} value={String(i)}><AccordionTrigger className="faq-trigger py-7 font-display text-2xl font-normal hover:no-underline md:text-3xl">{q}</AccordionTrigger><AccordionContent className="max-w-xl pb-8 text-sm font-light leading-relaxed text-muted-foreground">{a}</AccordionContent></AccordionItem>)}</Accordion></Reveal></div></section>;}

function VisitSection() {
  return (
    <section id="visit" aria-labelledby="visit-title" className="section-space section-ink bg-ink text-ivory">
      <div className="editorial-container grid items-center gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow text-gold">The Atelier</p>
          <h2 id="visit-title" className="headline-lg mt-6">{ATELIER.label}</h2>
          <p className="visit-address mt-8">{ATELIER.lines.map((line) => <span key={line}>{line}</span>)}</p>
          <Magnetic><CoutureLink href={ATELIER.directions} {...ext} variant="metal" className="mt-10">Get directions <Arrow /></CoutureLink></Magnetic>
        </Reveal>
        <Reveal delay={120} className="visit-map lg:col-span-7">
          <iframe
            title={ATELIER.label}
            src={ATELIER.embed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </Reveal>
      </div>
    </section>
  );
}

function FooterSection() {
  return (
    <footer className="footer-stage relative isolate overflow-hidden bg-ink px-6 pb-10 pt-24 text-ivory md:px-12">
      <div className="footer-glow" aria-hidden />
      <div className="relative z-[1] mx-auto max-w-[1600px]">
        <img src={logo} alt="Amrin Khan" width={745} height={219} loading="lazy" className="h-auto w-48 md:w-72" />
        <div className="mt-16 grid gap-12 border-t border-ivory/15 pt-12 lg:grid-cols-4">
          <div>
            <p className="eyebrow text-gold">Collections</p>
            <ul className="mt-6 space-y-3 font-light text-ivory/70">
              {[["Lehengas", "lehenga"], ["Sarees", "saree"], ["Contemporary", "contemporary"], ["Gowns", "gown"], ["Anarkali Sets", "anarkali-set"]].map(([l, s]) => (
                <li key={s}><a href={`${WW}/${s}`} {...ext} className="hover:text-gold">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-gold">House</p>
            <ul className="mt-6 space-y-3 font-light text-ivory/70">
              <li><a href="#craft" className="hover:text-gold">Our Story</a></li>
              <li><a href="#visit" className="hover:text-gold">Visit the atelier</a></li>
              <li><a href="https://amrinkhan.com/" {...ext} className="hover:text-gold">amrinkhan.com</a></li>
              <li><a href="https://amrinkhan.com/" {...ext} className="hover:text-gold">Privacy & Terms</a></li>
            </ul>
          </div>
          <div className="private-client lg:col-span-2">
            <p className="eyebrow text-gold">Private Client</p>
            <p className="private-client-title">Begin your couture journey.</p>
            <div className="private-client-actions">
              <Magnetic><CoutureLink href="#appointment" variant="metal">Book an appointment <Arrow /></CoutureLink></Magnetic>
              <WhatsAppLink className="whatsapp-footer" />
            </div>
          </div>
        </div>
        <FooterWordmark/><div className="mt-8 flex items-center justify-between gap-4"><p className="eyebrow text-ivory/60">© {new Date().getFullYear()} Amrin Khan. All rights reserved.</p><Button asChild variant="ghost" size="icon" className="footer-top h-12 w-12 text-gold hover:bg-gold/10"><a href="#top" aria-label="Back to top"><ArrowUp/></a></Button></div>
      </div>
    </footer>
  );
}

function FooterWordmark(){const [filled,setFilled]=useState(false);return <motion.p aria-hidden onViewportEnter={()=>setFilled(true)} className={cn('footer-wordmark',filled&&'filled')}>Amrin Khan</motion.p>;}
const MobileAction=memo(function MobileAction(){
 const [visible,setVisible]=useState(false);
 useEffect(()=>{const media=matchMedia('(max-width:767px)');let observer:IntersectionObserver|null=null;
 const setup=()=>{observer?.disconnect();if(!media.matches){setVisible(false);return;}let pastHero=false,formVisible=false;
 observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.target.id==='top')pastHero=!e.isIntersecting&&e.boundingClientRect.bottom<=0;if(e.target.id==='appointment')formVisible=e.isIntersecting;}setVisible(pastHero&&!formVisible);});for(const id of ['top','appointment']){const el=document.getElementById(id);if(el)observer.observe(el);}};
 setup();media.addEventListener('change',setup);return()=>{observer?.disconnect();media.removeEventListener('change',setup);};},[]);
 return visible?<div className="mobile-action"><CoutureLink href="#appointment" variant="metal" className="grow">Book Appointment <Arrow/></CoutureLink><Button asChild variant="outline" size="icon" className="h-12 w-12 rounded-full"><a href="https://amrinkhan.com/booknow" {...ext} aria-label="Book on amrinkhan.com"><ExternalLink/></a></Button></div>:null;
});
function Index(){
 const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'Organization',name:'Amrin Khan',url:'https://amrinkhan.com/',telephone:'+919824677719',address:{'@type':'PostalAddress',streetAddress:'3rd Floor, Sanghi One, CC8W+74C, Gaffar Khan Colony',addressLocality:'Hyderabad',addressRegion:'Telangana',postalCode:'500034',addressCountry:'IN'},geo:{'@type':'GeoCoordinates',latitude:ATELIER.latitude,longitude:ATELIER.longitude},contactPoint:{'@type':'ContactPoint',telephone:'+919824677719','contactType':'customer service',availableLanguage:'English'}},{'@type':'FAQPage',mainEntity:FAQ.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}]};
 return <><Experience/><SiteHeader/><main id="main-content"><Hero/><Marquee/><Intro/><Collections/><NamedCollections/><Craft/><Trust/><Appointment/><Faq/><Visit/></main><Footer/><WhatsAppButton /><MobileAction/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/></>;
}

const Hero=memo(HeroSection),Collections=memo(CollectionsSection),NamedCollections=memo(NamedCollectionsSection),Appointment=memo(AppointmentSection),Faq=memo(FaqSection),Visit=memo(VisitSection),Footer=memo(FooterSection);
