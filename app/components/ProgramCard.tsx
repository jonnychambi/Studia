'use client';

import Link from 'next/link';
import { Programa } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';

interface ProgramCardProps {
  program: Programa;
  compareSelected?: boolean;
  onCompareToggle?: (id: string) => void;
}

export function ProgramCard({ program, compareSelected, onCompareToggle }: ProgramCardProps) {
  return (
    <article className="rounded-xl border border-soft bg-white p-5 shadow-sm">
      <div className="mb-3 flex flex-wrap gap-2">
        {program.destacado && <span className="rounded-full bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">Destacado</span>}
        {program.patrocinado && <span className="rounded-full bg-mint/20 px-2 py-1 text-xs font-semibold text-slate-800">Patrocinado</span>}
      </div>
      <h3 className="font-display text-lg font-semibold text-dark">{program.nombre}</h3>
      <p className="text-sm text-slate-600">{program.institucion_nombre}</p>
      <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-700">
        <span>Modalidad: {program.modalidad}</span>
        <span>Duración: {program.duracion_horas} h</span>
        <span>Nivel: {program.nivel}</span>
        <span>{formatCurrency(program.precio, program.moneda)} · {program.pais}</span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href={`/programas/${program.slug}`} className="rounded-md border border-soft px-3 py-2 text-sm font-medium hover:bg-slate-50">Ver detalle</Link>
        {onCompareToggle && (
          <button
            type="button"
            onClick={() => onCompareToggle(program.id)}
            className={`rounded-md px-3 py-2 text-sm font-semibold ${compareSelected ? 'bg-primary text-white' : 'bg-mint text-dark'}`}
          >
            {compareSelected ? 'Quitar de comparar' : 'Comparar'}
          </button>
        )}
      </div>
    </article>
  );
}
