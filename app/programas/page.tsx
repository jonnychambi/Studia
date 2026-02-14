'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { allPrograms } from '@/lib/data';
import { FiltersPanel, FiltersState } from '../components/FiltersPanel';
import { ProgramCard } from '../components/ProgramCard';
import { CompareDrawer } from '../components/CompareDrawer';

const initialFilters: FiltersState = {
  query: '',
  tipo: 'all',
  modalidad: 'all',
  precio: 'all',
  duracion: 'all',
  institucion: 'all',
  nivel: 'all',
  sort: 'relevancia'
};

function inRange(value: number, range: string) {
  if (range === 'all') return true;
  const [min, max] = range.split('-').map(Number);
  return value >= min && value <= max;
}

export default function ProgramasPage() {
  const params = useSearchParams();
  const [filters, setFilters] = useState<FiltersState>({ ...initialFilters, query: params.get('q') ?? '' });
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const institutionNames = useMemo(() => Array.from(new Set(allPrograms.map((program) => program.institucion_nombre))), []);

  const results = useMemo(() => {
    const filtered = allPrograms.filter((p) => {
      const matchesQuery = !filters.query || `${p.nombre} ${p.descripcion} ${p.contenido.join(' ')}`.toLowerCase().includes(filters.query.toLowerCase());
      return (
        matchesQuery &&
        (filters.tipo === 'all' || p.tipo === filters.tipo) &&
        (filters.modalidad === 'all' || p.modalidad === filters.modalidad) &&
        (filters.institucion === 'all' || p.institucion_nombre === filters.institucion) &&
        (filters.nivel === 'all' || p.nivel === filters.nivel) &&
        inRange(p.precio, filters.precio) &&
        inRange(p.duracion_horas, filters.duracion)
      );
    });

    if (filters.sort === 'precio') filtered.sort((a, b) => a.precio - b.precio);
    if (filters.sort === 'duracion') filtered.sort((a, b) => a.duracion_horas - b.duracion_horas);
    if (filters.sort === 'rating') filtered.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    if (filters.sort === 'relevancia') filtered.sort((a, b) => Number(b.destacado) - Number(a.destacado) || (b.rating ?? 0) - (a.rating ?? 0));

    return filtered;
  }, [filters]);

  const comparePrograms = results.concat(allPrograms).filter((p, idx, self) => compareIds.includes(p.id) && self.findIndex((s) => s.id === p.id) === idx);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return prev;
      const next = [...prev, id];
      console.log('compare_add', { id });
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">Programas tech para comparar y decidir</h1>
      <FiltersPanel filters={filters} institutions={institutionNames} onChange={setFilters} />
      <CompareDrawer programs={comparePrograms} onRemove={toggleCompare} onClear={() => setCompareIds([])} />

      {results.length === 0 ? (
        <div className="rounded-xl border border-dashed border-soft p-8 text-center">
          <p className="font-semibold">No encontramos resultados con esos filtros.</p>
          <p className="text-sm text-slate-600">Prueba ajustar modalidad, precio o nivel.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {results.map((program) => (
            <ProgramCard key={program.id} program={program} compareSelected={compareIds.includes(program.id)} onCompareToggle={toggleCompare} />
          ))}
        </div>
      )}
    </div>
  );
}
