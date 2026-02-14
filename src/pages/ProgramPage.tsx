import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProgramById } from '@/lib/firebase/programs';
import { Program } from '@/types';
import { LeadForm } from '@/components/LeadForm';

export function ProgramPage() {
  const { id } = useParams();
  const [program, setProgram] = useState<Program | null>(null);

  useEffect(() => {
    if (!id) return;
    fetchProgramById(id).then(setProgram);
    document.title = 'Studia | Detalle de programa';
  }, [id]);

  if (!program) return <p>Cargando programa...</p>;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <article className="space-y-5">
        <section className="rounded-xl border border-soft p-5">
          <h1 className="text-3xl font-bold">{program.name}</h1>
          <p className="text-slate-600">{program.institution} · {program.country}</p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm"><span>{program.type}</span><span>{program.modality}</span><span>{program.hours} horas</span><span>{program.currency} {program.price}</span></div>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Descripción</h2>
          <p className="text-slate-700">{program.description}</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Contenido</h2>
          <ul className="list-disc pl-5">{program.content.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Docente</h2>
          <p className="font-medium">{program.teacher.name} · {program.teacher.role}</p>
          <p className="text-sm text-slate-700">{program.teacher.bio}</p>
        </section>
      </article>
      <aside className="h-fit lg:sticky lg:top-4"><LeadForm program={program} /></aside>
    </div>
  );
}
