import { useEffect, useRef, type ElementType, type ReactNode } from 'react';
import { motion, useReducedMotion, useAnimationControls } from 'framer-motion';
import { cn } from '@/lib/utils';
export function Reveal({children,className,as:Tag='div',delay=0}:{children:ReactNode;className?:string;as?:ElementType;delay?:number}) {
  const reduced=useReducedMotion();
  const controls=useAnimationControls(), started=useRef(false);
  useEffect(()=>{const timer=setTimeout(()=>{controls.stop();controls.set({opacity:1,y:0});},1500);return()=>clearTimeout(timer);},[controls]);
  return <motion.div initial={false} animate={controls} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} onViewportEnter={()=>{if(started.current||reduced)return;started.current=true;controls.set({opacity:0,y:24});void controls.start({opacity:1,y:0,transition:{duration:.8,delay:delay/1000,ease:[.16,1,.3,1]}});}} className={cn(className)}><Tag>{children}</Tag></motion.div>;
}
