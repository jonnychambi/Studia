import { useEffect, useMemo, useState } from 'react';
import { Program, SearchFilters } from '@/types';
import { fetchPrograms } from '@/lib/firebase/programs';
import { SearchPanel } from '@/components/SearchPanel';
import { ProgramCard } from '@/components/ProgramCard';
import { SkeletonCards } from '@/components/SkeletonCards';
import { filterPrograms } from '@/lib/analytics/kpi';
import { trackEvent } from '@/lib/firebase/events';
import { getSessionId } from '@/lib/firebase/session';

const initialFilters: SearchFilters = { query: '', type: 'all', modality: 'all', minPrice: 0, maxPrice: 10000, maxHours: 9999 };

export function HomePage() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<SearchFilters>(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState<SearchFilters>(initialFilters);

  useEffect(() => {
    fetchPrograms().then((data) => setPrograms(data)).finally(() => setLoading(false));
  }, []);

  const results = useMemo(() => filterPrograms(programs, appliedFilters), [programs, appliedFilters]);

  const onSearch = async () => {
    setAppliedFilters(filters);
    const count = filterPrograms(programs, filters).length;
    await trackEvent({
      session_id: getSessionId(),
      event_name: 'search_performed',
      timestamp: Date.now(),
      metadata: { query: filters.query, filters, results_count: count }
    });
  };

  const onViewProgram = async (program: Program) => {
    await trackEvent({
      session_id: getSessionId(),
      event_name: 'view_program_clicked',
      timestamp: Date.now(),
      metadata: { program_id: program.id, institution: program.institution, type: program.type }
    });
  };

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-slate-50 p-8">
        <h1 className="text-4xl font-bold">Compara programas tech en LATAM y decide con datos</h1>
        <p className="mt-2 max-w-3xl text-slate-600">Encuentra cursos, bootcamps, diplomados y maestrías según precio, modalidad y duración.</p>
        <div className="mt-6"><SearchPanel filters={filters} onChange={setFilters} onSubmit={onSearch} /></div>
      </section>

      {loading ? <SkeletonCards /> : (
        <section>
          <h2 className="mb-4 text-2xl font-semibold">Resultados ({results.length})</h2>
          {results.length === 0 ? <div className="rounded-xl border border-dashed border-soft p-8 text-center"><p>No encontramos programas con esos filtros.</p><p className="text-sm text-slate-600">Prueba ampliar precio, horas o modalidad.</p></div> :
            <div className="grid gap-4 md:grid-cols-2">{results.map((p) => <ProgramCard key={p.id} program={p} onView={onViewProgram} />)}</div>}
        </section>
      )}
    </div>
  );
}
