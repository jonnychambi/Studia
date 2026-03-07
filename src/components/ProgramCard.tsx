import { Link } from 'react-router-dom';
import type { Program } from '../types';

export const ProgramCard = ({ program }: { program: Program }) => (
  <article className="rounded-2xl border border-studia-gray bg-white p-5 shadow-card transition hover:-translate-y-0.5">
    <p className="text-sm font-semibold text-studia-blue">{program.institution}</p>
    <h3 className="mt-1 text-lg font-bold text-studia-navy">{program.title}</h3>
    <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600 sm:grid-cols-3">
      <span>{program.type}</span><span>{program.modality}</span><span>{program.hours} horas</span><span>${program.price} {program.currency}</span>
    </div>
    <div className="mt-3 flex flex-wrap gap-2">
      {program.tags.map((tag) => <span key={tag} className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600">{tag}</span>)}
    </div>
    <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-slate-600">
      {program.highlights.slice(0, 2).map((highlight) => <li key={highlight}>{highlight}</li>)}
    </ul>
    <Link to={`/programa/${program.id}`} className="mt-4 inline-flex rounded-xl bg-studia-mint px-4 py-2 text-sm font-semibold text-studia-navy">Ver Programa</Link>
  </article>
);
