'use client';

import { FormEvent, useState } from 'react';

export const metadata = {
  title: 'Para Instituciones | Studia',
  description: 'Conecta tu oferta de formación con estudiantes calificados en LATAM.'
};

export default function ParaInstitucionesPage() {
  const [ok, setOk] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
    const current = JSON.parse(localStorage.getItem('studia_b2b') ?? '[]');
    localStorage.setItem('studia_b2b', JSON.stringify([...current, { ...payload, createdAt: new Date().toISOString() }]));
    setOk(true);
    event.currentTarget.reset();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="space-y-4">
        <h1 className="font-display text-3xl font-bold">Acelera la captación de estudiantes con Studia</h1>
        <p className="text-slate-600">Publica tus programas y llega a prospectos listos para decidir con un comparador orientado a conversión.</p>
        <div className="space-y-3">
          <div className="rounded-xl border border-soft p-4"><h2 className="font-semibold">Pago por leads</h2><p className="text-sm text-slate-600">Recibe contactos calificados por objetivo y nivel.</p></div>
          <div className="rounded-xl border border-soft p-4"><h2 className="font-semibold">Impresión destacada</h2><p className="text-sm text-slate-600">Destaca programas en búsquedas clave dentro de la plataforma.</p></div>
          <div className="rounded-xl border border-soft p-4"><h2 className="font-semibold">Fee por venta</h2><p className="text-sm text-slate-600">Modelo híbrido para instituciones que buscan escalar de forma eficiente.</p></div>
        </div>
        <a href="#" className="inline-block rounded-md bg-mint px-4 py-2 font-semibold text-dark">Agendar demo</a>
      </section>
      <section className="rounded-xl border border-soft p-5">
        <h2 className="font-display text-xl font-semibold">Contacto B2B</h2>
        {ok && <p className="my-2 rounded-md bg-mint/20 p-2 text-sm">Gracias, te contactaremos en menos de 24 horas.</p>}
        <form onSubmit={onSubmit} className="mt-3 space-y-3 text-sm">
          <label className="block">Institución<input required name="institucion" className="mt-1 w-full rounded-md border border-soft p-2" /></label>
          <label className="block">Nombre de contacto<input required name="nombre" className="mt-1 w-full rounded-md border border-soft p-2" /></label>
          <label className="block">Email corporativo<input required type="email" name="email" className="mt-1 w-full rounded-md border border-soft p-2" /></label>
          <label className="block">Mensaje<textarea name="mensaje" rows={4} className="mt-1 w-full rounded-md border border-soft p-2" /></label>
          <button className="w-full rounded-md bg-primary px-3 py-2 font-semibold text-white">Enviar solicitud</button>
        </form>
      </section>
    </div>
  );
}
