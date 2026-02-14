'use client';

import { ChangeEvent } from 'react';

export interface FiltersState {
  query: string;
  tipo: string;
  modalidad: string;
  precio: string;
  duracion: string;
  institucion: string;
  nivel: string;
  sort: string;
}

interface Props {
  filters: FiltersState;
  institutions: string[];
  onChange: (next: FiltersState) => void;
}

function handleInput<K extends keyof FiltersState>(key: K, value: FiltersState[K], filters: FiltersState, onChange: (next: FiltersState) => void) {
  onChange({ ...filters, [key]: value });
}

export function FiltersPanel({ filters, institutions, onChange }: Props) {
  return (
    <section className="rounded-xl border border-soft bg-white p-4">
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        <label className="text-sm">Buscar
          <input value={filters.query} onChange={(e: ChangeEvent<HTMLInputElement>) => handleInput('query', e.target.value, filters, onChange)} className="mt-1 w-full rounded-md border border-soft p-2" placeholder="Ej: data science" />
        </label>
        <label className="text-sm">Tipo
          <select value={filters.tipo} onChange={(e) => handleInput('tipo', e.target.value, filters, onChange)} className="mt-1 w-full rounded-md border border-soft p-2">
            <option value="all">Todos</option><option value="curso">Curso</option><option value="bootcamp">Bootcamp</option><option value="diplomado">Diplomado</option><option value="maestria">Maestría</option>
          </select>
        </label>
        <label className="text-sm">Modalidad
          <select value={filters.modalidad} onChange={(e) => handleInput('modalidad', e.target.value, filters, onChange)} className="mt-1 w-full rounded-md border border-soft p-2">
            <option value="all">Todas</option><option value="sincronico">Sincrónico</option><option value="asincronico">Asincrónico</option><option value="hibrido">Híbrido</option>
          </select>
        </label>
        <label className="text-sm">Precio
          <select value={filters.precio} onChange={(e) => handleInput('precio', e.target.value, filters, onChange)} className="mt-1 w-full rounded-md border border-soft p-2">
            <option value="all">Todos</option><option value="0-500">Hasta 500 USD</option><option value="500-1500">500 a 1500 USD</option><option value="1500-5000">1500 a 5000 USD</option><option value="5000-999999">Más de 5000 USD</option>
          </select>
        </label>
        <label className="text-sm">Duración
          <select value={filters.duracion} onChange={(e) => handleInput('duracion', e.target.value, filters, onChange)} className="mt-1 w-full rounded-md border border-soft p-2">
            <option value="all">Todas</option><option value="0-60">Hasta 60 horas</option><option value="61-140">61 a 140 horas</option><option value="141-300">141 a 300 horas</option><option value="301-9999">Más de 300 horas</option>
          </select>
        </label>
        <label className="text-sm">Institución
          <select value={filters.institucion} onChange={(e) => handleInput('institucion', e.target.value, filters, onChange)} className="mt-1 w-full rounded-md border border-soft p-2">
            <option value="all">Todas</option>{institutions.map((ins) => <option key={ins} value={ins}>{ins}</option>)}
          </select>
        </label>
        <label className="text-sm">Nivel
          <select value={filters.nivel} onChange={(e) => handleInput('nivel', e.target.value, filters, onChange)} className="mt-1 w-full rounded-md border border-soft p-2">
            <option value="all">Todos</option><option value="inicial">Inicial</option><option value="intermedio">Intermedio</option><option value="avanzado">Avanzado</option>
          </select>
        </label>
        <label className="text-sm">Ordenar
          <select value={filters.sort} onChange={(e) => handleInput('sort', e.target.value, filters, onChange)} className="mt-1 w-full rounded-md border border-soft p-2">
            <option value="relevancia">Relevancia</option><option value="precio">Precio menor a mayor</option><option value="duracion">Duración menor a mayor</option><option value="rating">Rating</option>
          </select>
        </label>
      </div>
    </section>
  );
}
