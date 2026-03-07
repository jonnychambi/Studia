import { exportLeadsToCsv, getLeads } from '../lib/leads';

export const LeadsAdmin = () => {
  const leads = getLeads();

  return (
    <section className="container-page py-12">
      <h1 className="section-title">Leads captados (local)</h1>
      <p className="mt-2 text-sm text-slate-600">Vista interna para exportar leads guardados en localStorage.</p>
      <button onClick={exportLeadsToCsv} className="mt-4 rounded-xl bg-studia-mint px-4 py-2 font-semibold text-studia-navy">Exportar CSV</button>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-studia-gray">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-studia-navy"><tr><th className="p-3">Nombre</th><th className="p-3">Email</th><th className="p-3">País</th><th className="p-3">Programa</th><th className="p-3">Score</th></tr></thead>
          <tbody>
            {leads.map((lead) => <tr key={lead.id} className="border-t border-studia-gray"><td className="p-3">{lead.name}</td><td className="p-3">{lead.email}</td><td className="p-3">{lead.country}</td><td className="p-3">{lead.program}</td><td className="p-3">{lead.score}</td></tr>)}
            {leads.length === 0 && <tr><td colSpan={5} className="p-4 text-center text-slate-500">Sin leads por ahora.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
};
