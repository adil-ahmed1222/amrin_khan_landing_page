import { z } from 'zod';
export function localDate(today=new Date()) {
  return `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
}
export function shiftIsoDate(iso: string, days: number) {
  const parts = iso.split('-').map(Number);
  const year = parts[0] ?? 0;
  const month = parts[1] ?? 1;
  const day = parts[2] ?? 1;
  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}
/** One day of slack covers visitors whose local evening is already the next UTC day. */
export function bookableDateWindow(today = localDate()) {
  return { earliest: shiftIsoDate(today, -1), latest: shiftIsoDate(today, 1825) };
}
export function appointmentSchema(today=localDate()) {
 const window = bookableDateWindow(today);
 return z.object({
  name:z.string().trim().min(2,'Please share your full name').max(100),
  phone:z.string().trim().regex(/^[+\d][\d\s-]{7,16}$/,'Please enter a valid phone number'),
  email:z.string().trim().email('Please enter a valid email').max(255),
  occasion:z.enum(['Bridal','Wedding guest','Groom','Festive','Other'],{errorMap:()=>({message:'Please select an occasion'})}),
  date:z.string().refine(value=>!value || (/^\d{4}-\d{2}-\d{2}$/.test(value) && value >= window.earliest && value <= window.latest),'Please choose a date within the next five years'),
  message:z.string().trim().max(1000),
  consent:z.boolean().refine(v=>v,'Please accept to be contacted'),
  website:z.string().max(0,'Unable to submit this request'),
 });
}
export type AppointmentValues=z.infer<ReturnType<typeof appointmentSchema>>;

export function readAppointment(input: unknown) {
  if (input && typeof input === 'object' && 'website' in input && typeof input.website === 'string' && input.website.length > 0) {
    return { ignored: true as const };
  }
  return { ignored: false as const, values: appointmentSchema().parse(input) };
}

export function toAppointmentRow(values: AppointmentValues) {
  return {
    full_name: values.name.trim(),
    phone: values.phone.trim(),
    email: values.email.trim().toLowerCase(),
    occasion: values.occasion,
    event_date: values.date || null,
    vision: values.message.trim(),
    consent: true,
    status: 'new' as const,
  };
}
