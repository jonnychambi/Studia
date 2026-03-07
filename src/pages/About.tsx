export const About = () => (
  <section className="container-page py-12">
    <div className="max-w-4xl">
      <p className="text-sm font-semibold text-studia-blue">Sobre Studia</p>
      <h1 className="mt-3 text-4xl font-extrabold text-studia-navy">Tomar mejores decisiones educativas, con datos comparables.</h1>
      <p className="mt-4 text-slate-600">Studia nace para ayudar a profesionales de Latinoamérica a tomar mejores decisiones educativas. Reunimos información clave de programas de formación tecnológica para que comparar sea más fácil, más claro y más estratégico.</p>
    </div>

    <div className="mt-10 grid gap-4 md:grid-cols-3">
      <article className="rounded-2xl border border-studia-gray bg-slate-50 p-6"><h2 className="font-semibold text-studia-navy">Misión</h2><p className="mt-2 text-sm text-slate-600">Facilitar decisiones de formación más inteligentes para profesionales tech en LATAM.</p></article>
      <article className="rounded-2xl border border-studia-gray bg-slate-50 p-6"><h2 className="font-semibold text-studia-navy">Visión</h2><p className="mt-2 text-sm text-slate-600">Ser el comparador de referencia para elegir cursos, bootcamps, diplomados y maestrías.</p></article>
      <article className="rounded-2xl border border-studia-gray bg-slate-50 p-6"><h2 className="font-semibold text-studia-navy">Propuesta de valor</h2><p className="mt-2 text-sm text-slate-600">Menos marketing, más datos reales: contenido, docentes, modalidad, precio y enfoque práctico.</p></article>
    </div>
  </section>
);
