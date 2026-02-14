import { FormEvent, useState } from 'react';
import { LeadInput, Program } from '@/types';
import { createLead } from '@/lib/firebase/leads';
import { getSessionId } from '@/lib/firebase/session';
import { trackEvent } from '@/lib/firebase/events';

export function LeadForm({ program }: { program: Program }) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload: LeadInput = {
      name: String(formData.get('name')),
      email: String(formData.get('email')),
      phone: String(formData.get('phone') || ''),
      country: String(formData.get('country')),
      interest: program.name,
      consent: Boolean(formData.get('consent')),
      programId: program.id
    };

    if (!payload.consent) return setStatus('error');

    setLoading(true);
    setStatus('idle');
    try {
      await createLead(payload);
      await trackEvent({
        session_id: getSessionId(),
        event_name: 'lead_submitted',
        timestamp: Date.now(),
        metadata: { program_id: program.id, country: payload.country }
      });
      setStatus('success');
      e.currentTarget.reset();
    } catch {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-xl border border-soft p-4">
      <h3 className="text-xl font-semibold">Solicitar información</h3>
      <form onSubmit={onSubmit} className="mt-3 space-y-3 text-sm">
        <input required name="name" placeholder="Nombre" className="w-full rounded-md border border-soft p-2" />
        <input required type="email" name="email" placeholder="Email" className="w-full rounded-md border border-soft p-2" />
        <input name="phone" placeholder="Teléfono (opcional)" className="w-full rounded-md border border-soft p-2" />
        <input required name="country" placeholder="País" className="w-full rounded-md border border-soft p-2" />
        <input readOnly value={program.name} name="interest" className="w-full rounded-md border border-soft bg-slate-50 p-2" />
        <label className="flex items-center gap-2"><input type="checkbox" name="consent" /> Acepto ser contactado por Studia e institución.</label>
        <button disabled={loading} className="w-full rounded-md bg-mint p-2 font-semibold text-dark disabled:opacity-60">{loading ? 'Enviando...' : 'Enviar lead'}</button>
      </form>
      {status === 'success' && <p className="mt-2 text-sm text-emerald-700">Lead enviado correctamente.</p>}
      {status === 'error' && <p className="mt-2 text-sm text-red-700">No se pudo enviar. Revisa consentimiento y conexión.</p>}
    </section>
  );
}
