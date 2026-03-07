import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiltersBar } from '../components/FiltersBar';
import { ProgramCard } from '../components/ProgramCard';
import { SearchBar } from '../components/SearchBar';
import programs from '../data/programs.json';
import { defaultFilters, filterPrograms, type FiltersState } from '../lib/programs';

const getFiltersFromSearchParams = (params: URLSearchParams): FiltersState => ({
  query: params.get('q') ?? defaultFilters.query,
  type: params.get('type') ?? defaultFilters.type,
  modality: params.get('modality') ?? defaultFilters.modality,
  minPrice: Number(params.get('minPrice') ?? defaultFilters.minPrice),
  maxPrice: Number(params.get('maxPrice') ?? defaultFilters.maxPrice),
  minHours: Number(params.get('minHours') ?? defaultFilters.minHours),
  maxHours: Number(params.get('maxHours') ?? defaultFilters.maxHours),
  sortBy: (params.get('sortBy') as FiltersState['sortBy']) ?? defaultFilters.sortBy
});

export const Explore = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = getFiltersFromSearchParams(searchParams);

  const results = useMemo(() => filterPrograms(programs, filters), [filters]);

  const updateFilters = (nextFilters: FiltersState) => {
    const next = new URLSearchParams();
    Object.entries(nextFilters).forEach(([key, value]) => next.set(key, String(value)));
    setSearchParams(next);
  };

  return (
    <section className="container-page pt-12">
      <h1 className="section-title">Explorar programas</h1>
      <p className="mt-2 text-sm text-slate-600">Filtra y compara cursos, bootcamps, diplomados y maestrías en segundos.</p>
      <div className="mt-6 space-y-4">
        <SearchBar value={filters.query} onChange={(query) => updateFilters({ ...filters, query })} />
        <FiltersBar filters={filters} onChange={updateFilters} />
      </div>

      <p className="mt-6 text-sm text-slate-500">{results.length} resultados</p>
      {results.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-studia-gray bg-slate-50 p-10 text-center text-sm text-slate-600">
          No encontramos programas con esos filtros. Prueba ampliando el rango de precio u horas.
        </div>
      ) : (
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {results.map((program) => <ProgramCard key={program.id} program={program} />)}
        </div>
      )}
    </section>
  );
};
