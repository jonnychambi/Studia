import { FormEvent } from 'react';
import { SearchFilters } from '@/types';

export function SearchPanel({ filters, onChange, onSubmit }: { filters: SearchFilters; onChange: (n: SearchFilters) => void; onSubmit: () => void; }) {
  const update = <K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) => onChange({ ...filters, [key]: value });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={submit} className="rounded-xl border border-soft p-4">
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        <input placeholder="Busca por skill, institución o programa" className="rounded-md border border-soft p-2" value={filters.query} onChange={(e) => update('query', e.target.value)} />
        <select className="rounded-md border border-soft p-2" value={filters.type} onChange={(e) => update('type', e.target.value)}><option value="all">Todos los tipos</option><option>Curso</option><option>Bootcamp</option><option>Diplomado</option><option>Maestría</option></select>
        <select className="rounded-md border border-soft p-2" value={filters.modality} onChange={(e) => update('modality', e.target.value)}><option value="all">Todas las modalidades</option><option>Síncrono</option><option>Asíncrono</option><option>Híbrido</option></select>
        <input type="number" min={0} className="rounded-md border border-soft p-2" value={filters.minPrice} onChange={(e) => update('minPrice', Number(e.target.value))} placeholder="Precio mínimo" />
        <input type="number" min={0} className="rounded-md border border-soft p-2" value={filters.maxPrice} onChange={(e) => update('maxPrice', Number(e.target.value))} placeholder="Precio máximo" />
        <input type="number" min={1} className="rounded-md border border-soft p-2" value={filters.maxHours} onChange={(e) => update('maxHours', Number(e.target.value))} placeholder="Horas máx" />
      </div>
      <button className="mt-3 rounded-md bg-mint px-4 py-2 font-semibold text-dark">Buscar programas</button>
    </form>
  );
}
