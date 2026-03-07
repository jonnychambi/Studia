import { InstitutionCard } from '../components/InstitutionCard';
import institutions from '../data/institutions.json';

export const Institutions = () => (
  <section className="container-page py-12">
    <h1 className="section-title">Instituciones aliadas</h1>
    <p className="mt-3 max-w-3xl text-slate-600">Trabajamos con instituciones que ofrecen programas de formación en tecnología y buscan conectar con profesionales que comparan antes de decidir.</p>

    <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {institutions.map((institution) => <InstitutionCard key={institution.id} institution={institution} />)}
    </div>

    <div className="mt-10 rounded-2xl border border-studia-gray bg-slate-50 p-8 text-center">
      <h2 className="text-2xl font-bold text-studia-navy">¿Quieres sumar tu institución a Studia?</h2>
      <button className="mt-5 rounded-xl bg-studia-mint px-6 py-3 font-semibold text-studia-navy">Quiero publicar programas</button>
    </div>
  </section>
);
