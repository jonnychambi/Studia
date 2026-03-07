import type { Program } from '../types';

export interface FiltersState {
  query: string;
  type: string;
  modality: string;
  minPrice: number;
  maxPrice: number;
  minHours: number;
  maxHours: number;
  sortBy: 'relevance' | 'price' | 'hours';
}

export const defaultFilters: FiltersState = {
  query: '',
  type: 'Todos',
  modality: 'Todas',
  minPrice: 0,
  maxPrice: 10000,
  minHours: 0,
  maxHours: 600,
  sortBy: 'relevance'
};

export const filterPrograms = (programs: Program[], filters: FiltersState) => {
  const query = filters.query.trim().toLowerCase();
  const filtered = programs.filter((program) => {
    const matchQuery =
      query.length === 0 ||
      program.title.toLowerCase().includes(query) ||
      program.institution.toLowerCase().includes(query) ||
      program.tags.some((tag) => tag.toLowerCase().includes(query));

    const matchType = filters.type === 'Todos' || program.type === filters.type;
    const matchModality = filters.modality === 'Todas' || program.modality === filters.modality;
    const matchPrice = program.price >= filters.minPrice && program.price <= filters.maxPrice;
    const matchHours = program.hours >= filters.minHours && program.hours <= filters.maxHours;

    return matchQuery && matchType && matchModality && matchPrice && matchHours;
  });

  return filtered.sort((a, b) => {
    if (filters.sortBy === 'price') return a.price - b.price;
    if (filters.sortBy === 'hours') return a.hours - b.hours;

    const aScore = getRelevanceScore(a, query);
    const bScore = getRelevanceScore(b, query);
    return bScore - aScore;
  });
};

const getRelevanceScore = (program: Program, query: string) => {
  if (!query) return 1;
  let score = 0;
  if (program.title.toLowerCase().includes(query)) score += 3;
  if (program.institution.toLowerCase().includes(query)) score += 2;
  if (program.tags.some((tag) => tag.toLowerCase().includes(query))) score += 1;
  return score;
};
