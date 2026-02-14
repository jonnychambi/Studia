import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProgramBySlug } from '@/lib/data';
import { formatCurrency } from '@/lib/utils';
import { LeadForm } from '@/app/components/LeadForm';
import { ProgramViewTracker } from './view-tracker';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const program = getProgramBySlug(params.slug);
  if (!program) {
    return { title: 'Programa no encontrado | Studia' };
  }
  return {
    title: `${program.nombre} | Studia`,
    description: `${program.institucion_nombre} · ${program.modalidad} · ${program.duracion_horas}h · ${program.nivel}`
  };
}

export default function ProgramDetailPage({ params }: { params: { slug: string } }) {
  const program = getProgramBySlug(params.slug);
  if (!program) notFound();

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <ProgramViewTracker slug={program.slug} />
      <article className="space-y-6">
        <section className="rounded-xl border border-soft bg-white p-6">
          <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full bg-primary/10 px-2 py-1 text-primary">{program.tipo}</span>
            <span className="rounded-full bg-slate-100 px-2 py-1">{program.modalidad}</span>
            {program.destacado && <span className="rounded-full bg-mint/20 px-2 py-1">Destacado</span>}
          </div>
          <h1 className="font-display text-3xl font-bold">{program.nombre}</h1>
          <p className="text-slate-600">{program.institucion_nombre}</p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            <div className="rounded-md bg-slate-50 p-3"><p className="text-slate-500">Duración</p><p className="font-semibold">{program.duracion_horas} h</p></div>
            <div className="rounded-md bg-slate-50 p-3"><p className="text-slate-500">Precio</p><p className="font-semibold">{formatCurrency(program.precio, program.moneda)}</p></div>
            <div className="rounded-md bg-slate-50 p-3"><p className="text-slate-500">Modalidad</p><p className="font-semibold">{program.modalidad}</p></div>
            <div className="rounded-md bg-slate-50 p-3"><p className="text-slate-500">Nivel</p><p className="font-semibold">{program.nivel}</p></div>
          </div>
        </section>

        <section><h2 className="font-display text-xl font-semibold">Descripción</h2><p className="mt-2 text-slate-700">{program.descripcion}</p></section>
        <section><h2 className="font-display text-xl font-semibold">Contenido</h2><ul className="mt-2 list-disc space-y-1 pl-6">{program.contenido.map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section>
          <h2 className="font-display text-xl font-semibold">Docentes</h2>
          <div className="mt-3 space-y-3">{program.docentes.map((docente) => <div key={docente.nombre} className="rounded-lg border border-soft p-3"><p className="font-semibold">{docente.nombre}</p><p className="text-sm text-slate-600">{docente.cargo}</p><p className="text-sm">{docente.bio}</p></div>)}</div>
        </section>
        <section><h2 className="font-display text-xl font-semibold">Requisitos</h2><ul className="mt-2 list-disc pl-6">{program.requisitos.map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section><h2 className="font-display text-xl font-semibold">Certificación</h2><p>{program.certificacion}</p></section>
        <section><h2 className="font-display text-xl font-semibold">Opiniones</h2><p className="text-slate-600">Pronto verás reseñas verificadas de estudiantes para mejorar tu decisión.</p></section>
      </article>

      <aside className="h-fit space-y-4 lg:sticky lg:top-6">
        <LeadForm source={`programa:${program.slug}`} />
      </aside>
    </div>
  );
}
