import Link from 'next/link';
import { getFeaturedPrograms } from '@/lib/data';
import { ProgramCard } from './components/ProgramCard';

export default function HomePage() {
  const featured = getFeaturedPrograms();
  return (
    <div className="space-y-14">
      <section className="rounded-2xl bg-slate-50 p-8">
        <h1 className="font-display text-4xl font-bold text-dark">Decide tu próxima formación tech con datos</h1>
        <p className="mt-3 max-w-2xl text-slate-600">Compara programas reales de LATAM por precio, duración, modalidad y enfoque para elegir con confianza.</p>
        <form action="/programas" className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input name="q" placeholder="Busca por data, frontend, ciberseguridad..." className="w-full rounded-md border border-soft p-3" />
          <button className="rounded-md bg-mint px-4 py-3 font-semibold text-dark">Buscar programas</button>
        </form>
      </section>

      <section>
        <h2 className="mb-4 font-display text-2xl font-semibold">Programas destacados</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((program) => <ProgramCard key={program.id} program={program} />)}
        </div>
      </section>

      <section>
        <h2 className="mb-4 font-display text-2xl font-semibold">Cómo funciona</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {['Buscar', 'Comparar', 'Postular/Contactar'].map((step, idx) => (
            <div key={step} className="rounded-xl border border-soft p-4">
              <p className="text-sm font-semibold text-primary">Paso {idx + 1}</p>
              <h3 className="font-display text-xl">{step}</h3>
              <p className="text-sm text-slate-600">{step === 'Buscar' ? 'Filtra por objetivos y presupuesto.' : step === 'Comparar' ? 'Evalúa opciones lado a lado con métricas clave.' : 'Solicita información y avanza con la institución ideal.'}</p>
            </div>
          ))}
        </div>
        <Link href="/programas" className="mt-6 inline-block text-primary">Explorar todos los programas →</Link>
      </section>
    </div>
  );
}
