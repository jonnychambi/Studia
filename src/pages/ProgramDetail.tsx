import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { LeadFormModal } from '../components/LeadFormModal';
import programs from '../data/programs.json';

export const ProgramDetail = () => {
  const { id } = useParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const program = useMemo(() => programs.find((item) => item.id === id), [id]);

  if (!program) return <section className="container-page py-16"><p>Programa no encontrado.</p></section>;

  return (
    <section className="container-page py-12">
      <p className="text-sm font-semibold text-studia-blue">{program.institution}</p>
      <h1 className="mt-2 text-4xl font-extrabold text-studia-navy">{program.title}</h1>
      <p className="mt-4 max-w-3xl text-slate-600">{program.summary}</p>

      <div className="mt-6 grid gap-3 rounded-2xl border border-studia-gray bg-slate-50 p-5 text-sm sm:grid-cols-3">
        <p><strong>Tipo:</strong> {program.type}</p>
        <p><strong>Modalidad:</strong> {program.modality}</p>
        <p><strong>Duración:</strong> {program.hours} horas</p>
        <p><strong>Precio:</strong> ${program.price} {program.currency}</p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <article className="rounded-2xl border border-studia-gray p-5 lg:col-span-2">
          <h2 className="text-2xl font-bold text-studia-navy">Contenido</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
            {program.contentBullets.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <h3 className="mt-6 text-lg font-semibold text-studia-navy">Docente</h3>
          <p className="text-sm font-semibold text-studia-blue">{program.instructorName}</p>
          <p className="mt-2 text-sm text-slate-600">{program.instructorBio}</p>
          <h3 className="mt-6 text-lg font-semibold text-studia-navy">¿Por qué considerar este programa?</h3>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
            {program.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        </article>

        <aside className="rounded-2xl border border-studia-gray bg-white p-5 shadow-card">
          <p className="text-sm text-slate-600">Tags</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {program.tags.map((tag) => <span key={tag} className="rounded-full bg-slate-100 px-2 py-1 text-xs">{tag}</span>)}
          </div>
          <button onClick={() => setIsModalOpen(true)} className="mt-6 w-full rounded-xl bg-studia-mint px-4 py-3 font-semibold text-studia-navy">Solicitar información</button>
        </aside>
      </div>

      {isModalOpen && <LeadFormModal programTitle={program.title} onClose={() => setIsModalOpen(false)} />}
    </section>
  );
};
