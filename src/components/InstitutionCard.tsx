import type { Institution } from '../types';

export const InstitutionCard = ({ institution }: { institution: Institution }) => (
  <article className="rounded-2xl border border-studia-gray bg-white p-5 shadow-card">
    <h3 className="text-lg font-semibold text-studia-navy">{institution.name}</h3>
    <p className="text-sm text-studia-blue">{institution.country} · {institution.programCount} programas</p>
    <p className="mt-2 text-sm text-slate-600">{institution.description}</p>
    <div className="mt-3 flex flex-wrap gap-2">
      {institution.categories.map((category) => <span key={category} className="rounded-full bg-slate-100 px-2 py-1 text-xs">{category}</span>)}
    </div>
  </article>
);
