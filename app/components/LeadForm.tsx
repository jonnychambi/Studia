'use client';

import { FormEvent, useState } from 'react';

interface Props {
  source: string;
}

export function LeadForm({ source }: Props) {
  const [submitted, setSubmitted] = useState<string | null>(null);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    const leadId = `lead_${Date.now()}`;
    const current = JSON.parse(localStorage.getItem('studia_leads') ?? '[]');
    localStorage.setItem('studia_leads', JSON.stringify([...current, { ...payload, leadId, source, createdAt: new Date().toISOString() }]));
    console.log('lead_submit', { source, leadId });
    setSubmitted(leadId);
    event.currentTarget.reset();
  };

  return (
    <div className="rounded-xl border border-soft bg-white p-4">
      <h3 className="font-display text-lg font-semibold">Solicitar información</h3>
      {submitted && <p className="my-2 rounded-md bg-mint/20 p-2 text-sm">¡Listo! Te contactaremos pronto. lead_id: {submitted}</p>}
      <form onSubmit={onSubmit} className="mt-3 space-y-3 text-sm">
        <label className="block">Nombre<input required name="nombre" className="mt-1 w-full rounded-md border border-soft p-2" /></label>
        <label className="block">Email<input required type="email" name="email" className="mt-1 w-full rounded-md border border-soft p-2" /></label>
        <label className="block">País<input required name="pais" className="mt-1 w-full rounded-md border border-soft p-2" /></label>
        <label className="block">Teléfono (opcional)<input name="telefono" className="mt-1 w-full rounded-md border border-soft p-2" /></label>
        <label className="block">Objetivo
          <select name="objetivo" className="mt-1 w-full rounded-md border border-soft p-2">
            <option value="upskill">Mejorar perfil actual</option>
            <option value="switch">Cambiar de carrera</option>
            <option value="liderazgo">Liderar equipos tech</option>
          </select>
        </label>
        <label className="block">Mensaje<textarea name="mensaje" rows={3} className="mt-1 w-full rounded-md border border-soft p-2" /></label>
        <button className="w-full rounded-md bg-mint px-3 py-2 font-semibold text-dark">Enviar solicitud</button>
      </form>
    </div>
  );
}
