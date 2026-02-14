import programas from '@/data/programas.json';
import instituciones from '@/data/instituciones.json';
import { Institucion, Programa } from './types';

export const allPrograms = programas as Programa[];
export const allInstitutions = instituciones as Institucion[];

export function getProgramBySlug(slug: string) {
  return allPrograms.find((p) => p.slug === slug);
}

export function getFeaturedPrograms() {
  return allPrograms.filter((program) => program.destacado).slice(0, 6);
}
