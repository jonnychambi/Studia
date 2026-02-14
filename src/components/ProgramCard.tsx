import { Program } from '@/types';
import { Link } from 'react-router-dom';

export function ProgramCard({ program, onView }: { program: Program; onView: (p: Program) => void; }) {
  return (
    <article className="rounded-xl border border-soft p-4">
      <h3 className="text-lg font-semibold">{program.name}</h3>
      <p className="text-sm text-slate-600">{program.institution}</p>
      <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
        <span>{program.type}</span><span>{program.modality}</span>
        <span>{program.hours} horas</span><span>{program.currency} {program.price}</span>
      </div>
      <p className="mt-2 text-sm">Docente: {program.teacher.name}</p>
      <div className="mt-2 flex flex-wrap gap-2">{program.tags.map((tag) => <span key={tag} className="rounded-full bg-slate-100 px-2 py-1 text-xs">{tag}</span>)}</div>
      <Link to={`/programa/${program.id}`} onClick={() => onView(program)} className="mt-4 inline-block rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white">Ver Programa</Link>
    </article>
  );
}
