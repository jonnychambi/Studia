import type { Lead, LeadTiming } from '../types';

const STORAGE_KEY = 'studia_leads';

const timingScoreMap: Record<LeadTiming, number> = {
  'En el próximo mes': 100,
  'En 1 a 3 meses': 70,
  'En más de 3 meses': 40,
  'Solo estoy explorando': 10
};

export const getLeadScore = (timing: LeadTiming) => timingScoreMap[timing];

export const getLeads = (): Lead[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data) as Lead[];
  } catch {
    return [];
  }
};

export const saveLead = (lead: Lead) => {
  const leads = getLeads();
  localStorage.setItem(STORAGE_KEY, JSON.stringify([lead, ...leads]));
};

export const exportLeadsToCsv = () => {
  const leads = getLeads();
  if (leads.length === 0) return null;

  const headers = ['id', 'name', 'email', 'country', 'phone', 'program', 'timing', 'score', 'createdAt'];
  const rows = leads.map((lead) =>
    [lead.id, lead.name, lead.email, lead.country, lead.phone ?? '', lead.program, lead.timing, lead.score, lead.createdAt]
      .map((value) => `"${String(value).replace(/"/g, '""')}"`)
      .join(',')
  );

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `studia-leads-${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return csvContent;
};

export const exposeLeadExportToWindow = () => {
  (window as Window & { exportStudiaLeads?: () => string | null }).exportStudiaLeads = exportLeadsToCsv;
};
