import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import { readAppointment, toAppointmentRow } from '@/lib/appointment';
import { createRateLimiter } from '@/lib/rate-limit';

const PUBLIC_ENV = ['SUPABASE_URL', 'VITE_SUPABASE_URL', 'SUPABASE_PUBLISHABLE_KEY', 'VITE_SUPABASE_PUBLISHABLE_KEY'] as const;
type PublicEnv = (typeof PUBLIC_ENV)[number];
const HOUR = 60 * 60 * 1000;
const emailLimit = createRateLimiter(3, HOUR);
const addressLimit = createRateLimiter(8, HOUR);
const WAIT = 'Please wait a little while before sending another request.';

async function serverEnv(name: PublicEnv) {
  if (!PUBLIC_ENV.includes(name) || name.includes('SECRET')) return undefined;
  const configured = process.env[name];
  if (configured) return configured;
  if (process.env['NODE_ENV'] === 'production') return undefined;
  try {
    const { readFileSync } = await import('node:fs');
    const { resolve } = await import('node:path');
    const line = readFileSync(resolve(process.cwd(), '.env'), 'utf8')
      .split('\n')
      .find((entry) => entry.startsWith(`${name}=`));
    const value = line?.slice(name.length + 1).trim().replace(/^['"]|['"]$/g, '');
    return value || undefined;
  } catch {
    return undefined;
  }
}

async function firstEnv(names: readonly PublicEnv[]) {
  for (const name of names) {
    const value = await serverEnv(name);
    if (value) return value;
  }
  return undefined;
}

async function clientAddress() {
  try {
    const { getRequestHeader } = await import('@tanstack/react-start/server');
    const cloudflare = getRequestHeader('cf-connecting-ip');
    if (cloudflare) return cloudflare;
    const forwarded = getRequestHeader('x-forwarded-for')?.split(',')[0]?.trim();
    return forwarded || undefined;
  } catch {
    return undefined;
  }
}

export const saveAppointment = createServerFn({ method: 'POST' })
  .validator((input: unknown) => readAppointment(input))
  .handler(async ({ data }) => {
    if (data.ignored) return { saved: true as const };
    const row = toAppointmentRow(data.values);
    if (!emailLimit.allow(row.email)) return { saved: false as const, message: WAIT };
    const address = await clientAddress();
    if (address && !addressLimit.allow(address)) return { saved: false as const, message: WAIT };

    const url = await firstEnv(['SUPABASE_URL', 'VITE_SUPABASE_URL']);
    const key = await firstEnv(['SUPABASE_PUBLISHABLE_KEY', 'VITE_SUPABASE_PUBLISHABLE_KEY']);
    if (!url || !key) {
      console.error('Supabase publishable credentials are missing');
      return { saved: false as const, message: 'Appointments are not available right now. Please try again shortly.' };
    }
    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => {
          const timeout = AbortSignal.timeout(8_000);
          const signal = init?.signal ? AbortSignal.any([init.signal, timeout]) : timeout;
          return fetch(input, { ...init, signal });
        },
      },
    });
    try {
      const { error } = await supabase.from('appointments').insert(row);
      if (error) {
        console.error('Appointment insert failed', error.code);
        if (error.code === 'P0001') return { saved: false as const, message: WAIT };
        return { saved: false as const, message: 'We could not save your request. Please try again.' };
      }
    } catch (error) {
      console.error('Appointment insert threw', error instanceof Error ? error.name : 'Error');
      return { saved: false as const, message: 'We could not save your request. Please try again.' };
    }
    return { saved: true as const };
  });
