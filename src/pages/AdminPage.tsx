import { useEffect, useMemo, useState } from 'react';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

interface EventDoc { session_id: string; event_name: string; timestamp: number; metadata?: Record<string, unknown>; }
interface LeadDoc { name: string; email: string; country: string; programId: string; }

export function AdminPage() {
  const [authorized, setAuthorized] = useState(false);
  const [events, setEvents] = useState<EventDoc[]>([]);
  const [leads, setLeads] = useState<LeadDoc[]>([]);

  useEffect(() => {
    const pwd = prompt('Password admin');
    if (pwd && pwd === import.meta.env.VITE_ADMIN_PASSWORD) setAuthorized(true);
  }, []);

  useEffect(() => {
    if (!authorized) return;
    Promise.all([
      getDocs(query(collection(db, 'events'), orderBy('timestamp', 'desc'), limit(50))),
      getDocs(query(collection(db, 'leads'), orderBy('createdAt', 'desc'), limit(50)))
    ]).then(([eventsSnap, leadsSnap]) => {
      setEvents(eventsSnap.docs.map((d) => d.data() as EventDoc));
      setLeads(leadsSnap.docs.map((d) => d.data() as LeadDoc));
    }).catch(() => {
      setEvents([]);
      setLeads([]);
    });
  }, [authorized]);

  const kpis = useMemo(() => {
    const sessions = new Set(events.map((e) => e.session_id)).size;
    const searches = events.filter((e) => e.event_name === 'search_performed');
    const views = events.filter((e) => e.event_name === 'view_program_clicked').length;
    const leadsCount = events.filter((e) => e.event_name === 'lead_submitted').length;
    const resultsShown = searches.reduce((acc, ev) => acc + Number((ev.metadata?.results_count as number) || 0), 0);

    return {
      kpi1: sessions ? searches.length / sessions : 0,
      kpi2: resultsShown ? views / resultsShown : 0,
      kpi3: views ? leadsCount / views : 0,
      sessions,
      searches: searches.length,
      views,
      leads: leadsCount,
      resultsShown
    };
  }, [events]);

  if (!authorized) return <p>Acceso denegado.</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard KPI MVP</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-soft p-4"><p>KPI1 Búsquedas / sesiones</p><p className="text-2xl font-bold text-primary">{(kpis.kpi1 * 100).toFixed(1)}%</p></div>
        <div className="rounded-xl border border-soft p-4"><p>KPI2 Click ver programa / resultados</p><p className="text-2xl font-bold text-primary">{(kpis.kpi2 * 100).toFixed(1)}%</p></div>
        <div className="rounded-xl border border-soft p-4"><p>KPI3 Leads / clicks ver programa</p><p className="text-2xl font-bold text-primary">{(kpis.kpi3 * 100).toFixed(1)}%</p></div>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <section>
          <h2 className="mb-2 text-xl font-semibold">Últimos 50 eventos</h2>
          <div className="overflow-x-auto rounded-xl border border-soft">
            <table className="min-w-full text-sm"><thead><tr className="bg-slate-50"><th className="p-2 text-left">Evento</th><th className="p-2 text-left">Sesión</th><th className="p-2 text-left">Timestamp</th></tr></thead>
            <tbody>{events.map((ev, idx) => <tr key={idx} className="border-t border-soft"><td className="p-2">{ev.event_name}</td><td className="p-2">{ev.session_id?.slice(0, 8)}</td><td className="p-2">{new Date(ev.timestamp).toLocaleString()}</td></tr>)}</tbody></table>
          </div>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-semibold">Últimos 50 leads</h2>
          <div className="overflow-x-auto rounded-xl border border-soft">
            <table className="min-w-full text-sm"><thead><tr className="bg-slate-50"><th className="p-2 text-left">Nombre</th><th className="p-2 text-left">Email</th><th className="p-2 text-left">País</th></tr></thead>
            <tbody>{leads.map((lead, idx) => <tr key={idx} className="border-t border-soft"><td className="p-2">{lead.name}</td><td className="p-2">{lead.email}</td><td className="p-2">{lead.country}</td></tr>)}</tbody></table>
          </div>
        </section>
      </div>
    </div>
  );
}
