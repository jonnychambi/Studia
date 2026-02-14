'use client';

import Link from 'next/link';
import { Programa } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';

interface Props {
  programs: Programa[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function CompareDrawer({ programs, onRemove, onClear }: Props) {
  if (!programs.length) return null;

  return (
    <section className="rounded-xl border border-primary/30 bg-slate-50 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold">Comparador ({programs.length}/3)</h2>
        <button onClick={onClear} className="text-sm text-primary">Limpiar</button>
      </div>
      <div className="overflow-x-auto">
        <div className="grid min-w-[780px] grid-cols-4 gap-3">
          <div className="space-y-3 text-sm font-semibold text-slate-700">
            <p>Contenido</p><p>Docentes</p><p>Horas</p><p>Modalidad</p><p>Institución</p><p>Precio</p><p>Certificación</p><p>Acción</p>
          </div>
          {programs.map((program) => (
            <div key={program.id} className="space-y-3 rounded-lg border border-soft bg-white p-3 text-sm">
              <p>{program.contenido.slice(0, 3).join(', ')}</p>
              <p>{program.docentes.map((d) => d.nombre).join(', ')}</p>
              <p>{program.duracion_horas} h</p>
              <p>{program.modalidad}</p>
              <p>{program.institucion_nombre}</p>
              <p>{formatCurrency(program.precio, program.moneda)}</p>
              <p>{program.certificacion}</p>
              <div className="flex gap-2">
                <Link href={`/programas/${program.slug}`} className="text-primary">Solicitar info</Link>
                <button onClick={() => onRemove(program.id)} className="text-slate-500">Quitar</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
