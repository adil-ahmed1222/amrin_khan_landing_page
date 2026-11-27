import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { toast } from 'sonner';
import { CoutureButton, Arrow } from './CoutureButton';
import { Magnetic } from '@/components/motion/Experience';
import { appointmentSchema, localDate, type AppointmentValues } from '@/lib/appointment';
import { saveAppointment } from '@/lib/save-appointment';
const field='w-full border-0 border-b border-ivory/25 bg-transparent px-0 py-3 text-ivory placeholder:text-ivory/35 transition-colors focus:border-soft-gold focus:outline-none focus:ring-0';
export function AppointmentForm(){
 const [minimum,setMinimum]=useState(''),[done,setDone]=useState(false);
 useEffect(()=>setMinimum(localDate()),[]);
 const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm<AppointmentValues>({resolver:zodResolver(appointmentSchema()),defaultValues:{name:'',phone:'',email:'',date:'',message:'',consent:false,website:''}});
 const aria=(n:keyof AppointmentValues)=>({'aria-invalid':Boolean(errors[n]),'aria-describedby':errors[n]?`${n}-err`:undefined});
 const Err=({n}:{n:keyof AppointmentValues})=>errors[n]?<motion.p initial={{opacity:0}} animate={{opacity:1}} id={`${n}-err`} className="mt-2 text-xs text-soft-gold">{errors[n]?.message}</motion.p>:null;
 if(done)return <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} role="status" className="flex min-h-[420px] flex-col justify-center"><Check className="mb-8 h-12 w-12 text-soft-gold" strokeWidth={1}/><p className="eyebrow text-soft-gold">Request received</p><p className="mt-6 font-display text-4xl text-ivory">Thank you. Your appointment request is saved.</p><p className="mt-6 text-sm text-ivory/75">The atelier will contact you to confirm a time.</p></motion.div>;
 return <form noValidate onSubmit={handleSubmit(async values=>{try{const result=await saveAppointment({data:values});if(!result.saved){toast.error(result.message);return;}setDone(true);toast.success('Your appointment request has been received.');}catch{toast.error('We could not save your request. Please try again.');}})} className="appointment-form">
 <div className="appointment-field"><label htmlFor="name">Full name</label><input id="name" autoComplete="name" className={field} {...register('name')} {...aria('name')}/><Err n="name"/></div>
 <div className="appointment-field"><label htmlFor="phone">Phone</label><input id="phone" type="tel" autoComplete="tel" className={field} {...register('phone')} {...aria('phone')}/><Err n="phone"/></div>
 <div className="appointment-field appointment-span"><label htmlFor="email">Email</label><input id="email" type="email" autoComplete="email" className={field} {...register('email')} {...aria('email')}/><Err n="email"/></div>
 <div className="appointment-field"><label htmlFor="occasion">Occasion</label><select id="occasion" className={`${field} [&>option]:bg-wine`} {...register('occasion')} {...aria('occasion')} defaultValue=""><option value="" disabled>Select</option>{['Bridal','Wedding guest','Groom','Festive','Other'].map(o=><option key={o}>{o}</option>)}</select><Err n="occasion"/></div>
 <div className="appointment-field"><label htmlFor="date">Event date</label><input id="date" type="date" min={minimum||undefined} className={`${field} [color-scheme:dark]`} {...register('date')} {...aria('date')}/><Err n="date"/></div>
 <div className="appointment-field appointment-span"><label htmlFor="message">Your vision</label><textarea id="message" rows={3} className={`${field} resize-none`} {...register('message')} {...aria('message')}/><Err n="message"/></div>
 <div className="hidden" aria-hidden><label htmlFor="website">Website</label><input id="website" autoComplete="off" tabIndex={-1} {...register('website')}/></div>
 <div className="appointment-span"><label className="flex min-h-12 cursor-pointer items-start gap-3 text-xs leading-relaxed text-ivory/80"><input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-gold" {...register('consent')} {...aria('consent')}/>I agree to be contacted by the Amrin Khan atelier about my appointment.</label><Err n="consent"/></div>
 <div className="appointment-span"><Magnetic><CoutureButton type="submit" variant="metal" loading={isSubmitting}>Request appointment <Arrow/></CoutureButton></Magnetic><p className="mt-4 text-xs text-ivory/60">We will contact you to confirm your appointment.</p></div>
 </form>;
}
