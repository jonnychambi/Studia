import { allInstitutions, allPrograms } from '@/lib/data';

export const metadata = {
  title: 'Instituciones | Studia',
  description: 'Conoce instituciones de formación tech activas en LATAM.'
};

export default function InstitucionesPage() {
  return (
    <div>
      <h1 className="mb-6 font-display text-3xl font-bold">Instituciones</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {allInstitutions.map((institution) => {
          const count = allPrograms.filter((program) => program.institucion_id === institution.id).length;
          return (
            <article key={institution.id} className="rounded-xl border border-soft p-5">
              <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">{institution.logo_placeholder}</div>
              <h2 className="font-display text-xl font-semibold">{institution.nombre}</h2>
              <p className="mt-2 text-sm text-slate-600">{institution.descripcion}</p>
              <p className="mt-3 text-sm">{count} programas publicados · {institution.paises.join(', ')}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
