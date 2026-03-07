import { FormEvent, useState } from 'react';
import { getLeadScore, saveLead } from '../lib/leads';
import type { LeadTiming } from '../types';

interface Props {
  programTitle: string;
  onClose: () => void;
}

const timingOptions: LeadTiming[] = ['En el próximo mes', 'En 1 a 3 meses', 'En más de 3 meses', 'Solo estoy explorando'];

export const LeadFormModal = ({ programTitle, onClose }: Props) => {
  const [message, setMessage] = useState('');

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const country = String(formData.get('country') ?? '').trim();
    const timing = String(formData.get('timing') ?? '') as LeadTiming;
    const consent = formData.get('consent');

    if (!name || !email || !country || !timing || !consent) {
      setMessage('Completa los campos obligatorios y acepta el consentimiento.');
      return;
    }

    saveLead({
      id: crypto.randomUUID(),
      name,
      email,
      country,
      phone: String(formData.get('phone') ?? '').trim(),
      program: programTitle,
      timing,
      score: getLeadScore(timing),
      createdAt: new Date().toISOString()
    });

    setMessage('¡Gracias! Tu solicitud fue registrada con éxito.');
    event.currentTarget.reset();
  };

  return (
    <div className="fixed inset-0 z-30 grid place-items-center bg-slate-900/40 p-4">
      <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xl font-bold text-studia-navy">Solicitar información</h3>
          <button onClick={onClose} className="text-sm text-slate-500">Cerrar</button>
        </div>
        <p className="mb-4 text-sm text-slate-600">Programa de interés: <strong>{programTitle}</strong></p>
        <form onSubmit={onSubmit} className="grid gap-3">
          <input name="name" placeholder="Nombre *" className="rounded-xl border border-studia-gray px-3 py-2 text-sm" />
          <input name="email" type="email" placeholder="Email *" className="rounded-xl border border-studia-gray px-3 py-2 text-sm" />
          <input name="country" placeholder="País *" className="rounded-xl border border-studia-gray px-3 py-2 text-sm" />
          <input name="phone" placeholder="Teléfono (opcional)" className="rounded-xl border border-studia-gray px-3 py-2 text-sm" />
          <select name="timing" className="rounded-xl border border-studia-gray px-3 py-2 text-sm" defaultValue="">
            <option value="" disabled>¿Cuándo planeas iniciar este programa? *</option>
            {timingOptions.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
          <label className="flex items-start gap-2 text-xs text-slate-600">
            <input name="consent" type="checkbox" className="mt-1" /> Acepto que Studia use mis datos para contactarme sobre programas educativos.
          </label>
          <button type="submit" className="rounded-xl bg-studia-mint px-4 py-2 font-semibold text-studia-navy">Enviar solicitud</button>
          {message && <p className="text-sm text-studia-blue">{message}</p>}
        </form>
      </div>
    </div>
  );
};
