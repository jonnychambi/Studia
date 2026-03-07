import type { FiltersState } from '../lib/programs';

interface Props {
  filters: FiltersState;
  onChange: (filters: FiltersState) => void;
}

const types = ['Todos', 'Curso', 'Bootcamp', 'Diplomado', 'Maestría'];
const modalities = ['Todas', 'Síncrono', 'Asíncrono', 'Híbrido'];

export const FiltersBar = ({ filters, onChange }: Props) => (
  <section className="rounded-2xl border border-studia-gray bg-slate-50 p-4">
    <div className="grid gap-3 md:grid-cols-4">
      <select value={filters.type} onChange={(e) => onChange({ ...filters, type: e.target.value })} className="rounded-xl border border-studia-gray px-3 py-2 text-sm">
        {types.map((type) => <option key={type}>{type}</option>)}
      </select>
      <select value={filters.modality} onChange={(e) => onChange({ ...filters, modality: e.target.value })} className="rounded-xl border border-studia-gray px-3 py-2 text-sm">
        {modalities.map((modality) => <option key={modality}>{modality}</option>)}
      </select>
      <select value={filters.sortBy} onChange={(e) => onChange({ ...filters, sortBy: e.target.value as FiltersState['sortBy'] })} className="rounded-xl border border-studia-gray px-3 py-2 text-sm">
        <option value="relevance">Relevancia</option><option value="price">Precio</option><option value="hours">Horas</option>
      </select>
      <div className="grid grid-cols-2 gap-2">
        <input type="number" value={filters.minPrice} onChange={(e) => onChange({ ...filters, minPrice: Number(e.target.value) })} className="rounded-xl border border-studia-gray px-3 py-2 text-sm" placeholder="Precio mín" />
        <input type="number" value={filters.maxPrice} onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })} className="rounded-xl border border-studia-gray px-3 py-2 text-sm" placeholder="Precio máx" />
      </div>
      <div className="grid grid-cols-2 gap-2 md:col-span-2">
        <input type="number" value={filters.minHours} onChange={(e) => onChange({ ...filters, minHours: Number(e.target.value) })} className="rounded-xl border border-studia-gray px-3 py-2 text-sm" placeholder="Horas mín" />
        <input type="number" value={filters.maxHours} onChange={(e) => onChange({ ...filters, maxHours: Number(e.target.value) })} className="rounded-xl border border-studia-gray px-3 py-2 text-sm" placeholder="Horas máx" />
      </div>
    </div>
  </section>
);
