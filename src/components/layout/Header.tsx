import { useEffect,useState,useRef,memo } from 'react';
import { motion,useReducedMotion,useScroll } from 'framer-motion';
import { NAV } from '@/data/content';
import { extIf } from '@/lib/links';
import { cn } from '@/lib/utils';
import { CoutureLink } from '@/components/couture/CoutureButton';
import { WhatsAppLink } from '@/components/couture/WhatsAppLink';
import { usePageExperience } from '@/providers/PageExperience';
import { AnnouncementBar } from './AnnouncementBar';
import { MobileMenu } from './MobileMenu';
import logo from '@/assets/amrin-khan-logo.png';
export const Header=memo(function Header(){
 const {introDone}=usePageExperience();const reduced=useReducedMotion();
 const {scrollYProgress}=useScroll();
 const [scrolled,setScrolled]=useState(false),[hidden,setHidden]=useState(false),[open,setOpen]=useState(false),[active,setActive]=useState('');
 const flags=useRef({scrolled:false,hidden:false});
 useEffect(()=>{
  let previous=window.scrollY,frame=0;
  const update=()=>{frame=0;const y=window.scrollY,direction=y-previous;previous=y;const nextScrolled=y>80,nextHidden=y>160&&(direction===0?flags.current.hidden:direction>0);
   if(nextScrolled!==flags.current.scrolled){flags.current.scrolled=nextScrolled;setScrolled(nextScrolled);}
   if(nextHidden!==flags.current.hidden){flags.current.hidden=nextHidden;setHidden(nextHidden);}
  };
  const onScroll=()=>{if(!frame)frame=requestAnimationFrame(update);};
  update();window.addEventListener('scroll',onScroll,{passive:true});
  return()=>{window.removeEventListener('scroll',onScroll);cancelAnimationFrame(frame);};
 },[]);
 useEffect(()=>{const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)setActive(e.target.id);});},{rootMargin:'-20% 0px -60% 0px'});['top','collections','craft','appointment'].forEach(id=>{const el=document.getElementById(id);if(el)observer.observe(el);});return()=>observer.disconnect();},[]);
 const link=(n:typeof NAV[number])=><a key={n.label} href={n.href} {...extIf(n.href)} aria-current={((active==='collections'&&n.label==='Collections')||n.href===`#${active}`)?'location':undefined} className="header-nav-link">{n.label}</a>;
 return <><a href="#main-content" className="skip-link">Skip to content</a><motion.div className="scroll-progress" style={{scaleX:scrollYProgress}} aria-hidden/><motion.header className={cn('site-header',scrolled?'header-glass':'header-transparent')} initial={false} animate={{y:(!introDone||hidden)&&!open?'-100%':0}} transition={{duration:reduced?0:.55,ease:[.16,1,.3,1]}}><AnnouncementBar/><div className={cn('header-main',scrolled&&'header-compact')}><nav aria-label="Primary collections" className="header-left">{NAV.slice(0,3).map(link)}</nav><a href="#top" aria-label="Amrin Khan — home" className="header-logo"><img src={logo} alt="Amrin Khan" width={745} height={219}/></a><nav aria-label="Primary house" className="header-right">{NAV.slice(3).map(link)}<WhatsAppLink className="whatsapp-header" /><CoutureLink href="#appointment" variant={scrolled?'secondaryDark':'secondary'} className="header-appointment">Private Appointment</CoutureLink></nav><WhatsAppLink className="whatsapp-header-compact" /><div className="header-menu-trigger"><MobileMenu open={open} setOpen={setOpen}/></div></div></motion.header></>;
});
