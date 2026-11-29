import { describe, expect, it } from 'vitest';
import { appointmentSchema, readAppointment, toAppointmentRow } from '@/lib/appointment';
import { createRateLimiter } from '@/lib/rate-limit';
import { applySecurityHeaders } from '@/lib/security-headers';
const values={name:'Amrin Khan',phone:'+91 98765 43210',email:'client@example.com',occasion:'Bridal',date:'2026-10-21',message:'',consent:true,website:''};
const schema=appointmentSchema('2026-10-20');
describe('Appointment rules',()=>{
 it('requires at least two name characters',()=>{expect(schema.safeParse({...values,name:'A'}).success).toBe(false);expect(schema.safeParse({...values,name:'Am'}).success).toBe(true);});
 it('requires a valid email',()=>{expect(schema.safeParse({...values,email:'invalid'}).success).toBe(false);});
 it('requires a valid phone',()=>{expect(schema.safeParse({...values,phone:'abc'}).success).toBe(false);});
 it('requires contact consent',()=>{expect(schema.safeParse({...values,consent:false}).success).toBe(false);});
 it('rejects event dates before the booking window',()=>{expect(schema.safeParse({...values,date:'2026-10-18'}).success).toBe(false);expect(schema.safeParse({...values,date:'2026-10-19'}).success).toBe(true);expect(schema.safeParse({...values,date:'2032-10-20'}).success).toBe(false);});
 it('allows exactly the five requested occasions',()=>{for(const occasion of ['Bridal','Wedding guest','Groom','Festive','Other'])expect(schema.safeParse({...values,occasion}).success).toBe(true);expect(schema.safeParse({...values,occasion:'Business'}).success).toBe(false);});
 it('rejects a filled honeypot',()=>{expect(schema.safeParse({...values,website:'spam'}).success).toBe(false);});
 it('maps a request onto the appointments columns',()=>{expect(toAppointmentRow(schema.parse({...values,email:'Client@Example.com'}))).toEqual({full_name:'Amrin Khan',phone:'+91 98765 43210',email:'client@example.com',occasion:'Bridal',event_date:'2026-10-21',vision:'',consent:true,status:'new'});});
 it('ignores a filled honeypot without saving',()=>{expect(readAppointment({...values,website:'https://spam.example'}).ignored).toBe(true);});
 it('limits repeated requests from the same email',()=>{const limit=createRateLimiter(3,60_000);expect(limit.allow('a',0)).toBe(true);expect(limit.allow('a',1)).toBe(true);expect(limit.allow('a',2)).toBe(true);expect(limit.allow('a',3)).toBe(false);expect(limit.allow('b',3)).toBe(true);});
 it('sends production security headers',()=>{const response=applySecurityHeaders(new Response('ok'),new Request('https://amrinkhan.com/'));expect(response.headers.get('X-Content-Type-Options')).toBe('nosniff');expect(response.headers.get('X-Frame-Options')).toBe('DENY');expect(response.headers.get('Content-Security-Policy')).toContain("frame-ancestors 'none'");expect(response.headers.get('Content-Security-Policy')).toContain('frame-src https://www.google.com');expect(response.headers.get('Strict-Transport-Security')).toContain('max-age=');});
});
