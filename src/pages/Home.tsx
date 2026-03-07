import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ProgramCard } from '../components/ProgramCard';
import { SearchBar } from '../components/SearchBar';
import programs from '../data/programs.json';
import { filterPrograms } from '../lib/programs';

export const Home = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const featured = useMemo(
    () => filterPrograms(programs, { query, type: 'Todos', modality: 'Todas', minPrice: 0, maxPrice: 10000, minHours: 0, maxHours: 600, sortBy: 'relevance' }).slice(0, 6),
    [query]
  );

  return (
    <div>
      <section className="container-page pt-14">
        <span className="rounded-full border border-studia-gray bg-slate-50 px-4 py-1 text-xs font-semibold tracking-wide text-studia-blue">COMPARA PROGRAMAS TECH EN LATAM</span>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight text-studia-navy md:text-5xl">Elige tu próximo programa con datos reales, no con promesas.</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">Analiza contenido, docentes, modalidad y precio en segundos.</p>
        <div className="mt-8 max-w-3xl">
          <SearchBar value={query} onChange={setQuery} />
          <p className="mt-3 text-sm text-slate-500">Más de 100 programas para explorar</p>
        </div>
      </section>

      <section className="container-page mt-14">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="section-title">Exploración destacada</h2>
          <Link to={`/explorar?q=${encodeURIComponent(query)}`} className="text-sm font-semibold text-studia-blue">Ver todos</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featured.length > 0 ? featured.map((program) => <ProgramCard key={program.id} program={program} />) : <p className="rounded-2xl border border-dashed border-studia-gray p-8 text-sm">No encontramos programas con esa búsqueda.</p>}
        </div>
      </section>

      <section className="container-page mt-16 rounded-3xl bg-slate-50 p-8">
        <h2 className="section-title">Cómo funciona</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {['Busca', 'Compara', 'Solicita información'].map((step, index) => (
            <article key={step} className="rounded-2xl border border-studia-gray bg-white p-5">
              <p className="text-sm font-semibold text-studia-blue">Paso {index + 1}</p>
              <h3 className="mt-1 text-lg font-semibold text-studia-navy">{step}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="container-page mt-16 text-center">
        <h2 className="text-2xl font-bold text-studia-navy">¿No sabes cuál elegir? Déjanos tus datos y te orientamos.</h2>
        <button onClick={() => navigate('/explorar')} className="mt-6 rounded-xl bg-studia-mint px-6 py-3 font-semibold text-studia-navy">Explorar programas</button>
      </section>
    </div>
  );
};
