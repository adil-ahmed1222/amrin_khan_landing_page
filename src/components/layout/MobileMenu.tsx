import { useEffect } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Menu,X } from 'lucide-react';
import { motion,useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CoutureLink } from '@/components/couture/CoutureButton';
import { lockBodyScroll } from '@/lib/body-lock';
import { NAV,MENU_CONTACT } from '@/data/content';
import { WhatsAppLink } from '@/components/couture/WhatsAppLink';
import { extIf } from '@/lib/links';
import logo from '@/assets/amrin-khan-logo.png';
export function MobileMenu({open,setOpen}: {open:boolean;setOpen:(value:boolean)=>void}){
 const reduced=useReducedMotion();
 useEffect(()=>{if(open)return lockBodyScroll();return undefined;},[open]);
 useEffect(()=>{const media=matchMedia('(min-width:1280px)');const change=()=>{if(media.matches)setOpen(false);};media.addEventListener('change',change);return()=>media.removeEventListener('change',change);},[setOpen]);
 return <Dialog.Root open={open} onOpenChange={setOpen}><Dialog.Trigger asChild><Button variant="ghost" size="icon" className="h-12 w-12 text-current hover:bg-gold/10" aria-label="Open menu"><Menu/></Button></Dialog.Trigger><Dialog.Portal><Dialog.Overlay className="mobile-menu-overlay fixed inset-0 z-[70]"/><Dialog.Content className="mobile-menu" aria-describedby={undefined}><span className="mobile-menu-glow" aria-hidden/><Dialog.Title className="sr-only">Amrin Khan navigation</Dialog.Title><div className="relative z-[1] flex items-center justify-between"><img src={logo} alt="Amrin Khan" width={745} height={219} className="h-9 w-auto"/><Dialog.Close asChild><Button variant="ghost" size="icon" className="h-12 w-12 text-ivory hover:bg-gold/10" aria-label="Close menu"><X/></Button></Dialog.Close></div><nav aria-label="Mobile" className="mobile-menu-links relative z-[1]">{NAV.map((n,i)=><div key={n.label} className="overflow-hidden border-b border-gold/25"><motion.a initial={{y:reduced?0:'110%'}} animate={{y:open?0:'110%'}} transition={{delay:reduced?0:.08+i*.07,duration:reduced?0:.75,ease:[.16,1,.3,1]}} href={n.href} {...extIf(n.href)} onClick={()=>{setOpen(false);}}><span className="mobile-menu-index">0{i+1}</span>{n.label}</motion.a></div>)}</nav><CoutureLink href="#appointment" variant="metal" className="relative z-[1]" onClick={()=>{setOpen(false);}}>Private Appointment</CoutureLink><div className="mobile-menu-footer relative z-[1]"><WhatsAppLink />{MENU_CONTACT.map(text=><span key={text}>{text}</span>)}</div></Dialog.Content></Dialog.Portal></Dialog.Root>;
}
