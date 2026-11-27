import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion, useSpring } from 'framer-motion';
import { usePageExperience } from '@/providers/PageExperience';
import { lockBodyScroll } from '@/lib/body-lock';
import { Reveal } from '@/components/couture/Reveal';
import { NativeNavigation } from './NativeNavigation';
import logo from '@/assets/amrin-khan-logo.png';
import { hero, heroMobile } from '@/data/content';


export function Magnetic({children}: {children: ReactNode}) {
  const reduced = useReducedMotion();
  const x = useSpring(0, {stiffness: 170, damping: 28});
  const y = useSpring(0, {stiffness: 170, damping: 28});
  return <motion.div className="magnetic inline-flex" style={{x,y}} onPointerMove={e => {
    if (reduced || e.pointerType !== 'mouse') return;
    const r=e.currentTarget.getBoundingClientRect(); x.set(Math.max(-12,Math.min(12,(e.clientX-r.left-r.width/2)*.12))); y.set(Math.max(-12,Math.min(12,(e.clientY-r.top-r.height/2)*.12)));
  }} onPointerLeave={() => {x.set(0);y.set(0);}}>{children}</motion.div>;
}
export function SplitText({children}: {children: string}) {
  const reduced=useReducedMotion();
  return <span aria-label={children}>{children.split(' ').map((word,i)=><span key={i} className="inline-block overflow-hidden align-bottom"><motion.span aria-hidden className="inline-block" initial={{y:reduced?0:'110%'}} animate={{y:0}} transition={{duration:reduced?.01:.95,delay:i*.08,ease:[.16,1,.3,1]}}>{word}&nbsp;</motion.span></span>)}</span>;
}
export function ImageReveal({children}: {children: ReactNode}) {
  return <Reveal className="image-reveal">{children}</Reveal>;
}

export function TiltSurface({children, className}: {children: ReactNode; className?: string}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const frame = useRef(0);
  const paint = (x: number, y: number) => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = `perspective(900px) rotateX(${y.toFixed(2)}deg) rotateY(${x.toFixed(2)}deg)`;
  };
  return <div ref={ref} className={`tilt-surface${className ? ` ${className}` : ''}`} onPointerMove={e => {
    if (reduced || e.pointerType !== 'mouse' || !document.documentElement.classList.contains('motion-rich')) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 6.4;
    const y = ((e.clientY - r.top) / r.height - 0.5) * -6.4;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => paint(x, y));
  }} onPointerLeave={() => { cancelAnimationFrame(frame.current); if (ref.current) ref.current.style.transform = ''; }}>{children}</div>;
}

function CursorField() {
  const reduced = useReducedMotion();
  const node = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced) return;
    const el = node.current;
    if (!el) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      frame = 0;
      if (!document.documentElement.classList.contains('motion-cursor')) return;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      x = event.clientX;
      y = event.clientY;
      el.classList.add('cursor-visible');
      const target = event.target instanceof Element ? event.target : null;
      el.classList.toggle('cursor-view', Boolean(target?.closest('[data-view], .collection-card-image')));
      el.classList.toggle('cursor-active', Boolean(target?.closest('a, button, input, select, textarea, summary')));
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const hide = (event: PointerEvent) => { if (!event.relatedTarget) el.classList.remove('cursor-visible'); };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerout', hide);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerout', hide);
    };
  }, [reduced]);
  if (reduced) return null;
  return <div ref={node} className="couture-cursor" aria-hidden />;
}
export function Experience() {
  const reduced=useReducedMotion();
  const {finishIntro}=usePageExperience();
  const [loading,setLoading]=useState(false);
  const [count,setCount]=useState(0);
  useEffect(()=>{
    if(sessionStorage.getItem('amrin-intro')) {finishIntro();return;}
    setLoading(true); const start=performance.now(); let ready=0; let done=false;
    if (reduced) { sessionStorage.setItem('amrin-intro','1'); const fade=window.setTimeout(()=>{setLoading(false);finishIntro();},180); return ()=>window.clearTimeout(fade); }
    const images=[matchMedia('(max-width:767px)').matches?heroMobile:hero].map(src=>new Promise<void>(resolve=>{const im=new Image(); im.onload=im.onerror=()=>{ready=2;resolve();};im.src=src;}));
    void Promise.all([...images,document.fonts.ready]).then(()=>{ready=3;});
    const unlock=lockBodyScroll();
    const timer=window.setInterval(()=>{
      const elapsed=performance.now()-start;setCount(Math.min(99,Math.floor((ready/3)*70+Math.min(1,elapsed/2200)*29)));
      if(!done && ((ready===3 && elapsed>(reduced?180:2200)) || elapsed>4000)) {done=true;setCount(100);sessionStorage.setItem('amrin-intro','1');setLoading(false);unlock();window.clearInterval(timer);}
    },60);
    return ()=>{clearInterval(timer);unlock();};
  },[reduced,finishIntro]);
  return <><AnimatePresence onExitComplete={()=>{finishIntro();}}>{loading&&<motion.div key="intro" className="preloader" initial={{opacity:1}} exit={{opacity:1}} transition={{duration:reduced?.15:1,ease:[.16,1,.3,1]}} aria-label="Loading Amrin Khan"><motion.div className="preloader-panel preloader-panel-top" exit={{y:reduced?0:'-100%'}} transition={{duration:reduced?.15:1,ease:[.16,1,.3,1]}}/><motion.div className="preloader-panel preloader-panel-bottom" exit={{y:reduced?0:'100%'}} transition={{duration:reduced?.15:1,ease:[.16,1,.3,1]}}/><motion.img src={logo} alt="Amrin Khan" width={745} height={219} exit={{opacity:0,scale:.9}}/><motion.div className="preloader-line" exit={{opacity:0}} animate={{scaleX:count/100}}/><span className="preloader-count">{String(count).padStart(3,'0')}</span><p>An expression of your extraordinary.</p></motion.div>}</AnimatePresence><NativeNavigation/><CursorField/></>;
}
