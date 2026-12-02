import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isBookingConfigured = Boolean(supabaseUrl && supabaseAnonKey);
const supabase = isBookingConfigured ? createClient(supabaseUrl!, supabaseAnonKey!) : null;

export type BookingRequest = {
  serviceId: string;
  professionalId: string;
  customerName: string;
  customerPhone: string;
  startsAt: string;
  endsAt: string;
};

export async function createBooking(input: BookingRequest) {
  if (!supabase) {
    return { ok: false as const, reason: 'not_configured' as const };
  }

  const { error } = await supabase.from('bookings').insert({
    service_id: input.serviceId,
    professional_id: input.professionalId,
    customer_name: input.customerName.trim(),
    customer_phone: input.customerPhone.replace(/\D/g, ''),
    starts_at: input.startsAt,
    ends_at: input.endsAt,
    status: 'pending',
  });

  if (error) {
    // PostgreSQL exclusion violation: outro agendamento já ocupa esse intervalo.
    if (error.code === '23P01' || error.code === '23505') {
      return { ok: false as const, reason: 'slot_taken' as const };
    }
    return { ok: false as const, reason: 'server_error' as const };
  }

  return { ok: true as const };
}
