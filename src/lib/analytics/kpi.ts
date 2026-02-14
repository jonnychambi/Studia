import { SearchFilters } from '@/types';

export function filterPrograms<T extends { name: string; institution: string; tags: string[]; type: string; modality: string; price: number; hours: number }>(items: T[], filters: SearchFilters) {
  const query = filters.query.toLowerCase();
  return items.filter((item) => {
    const text = `${item.name} ${item.institution} ${item.tags.join(' ')}`.toLowerCase();
    const queryOk = !query || text.includes(query);
    const typeOk = filters.type === 'all' || item.type === filters.type;
    const modalityOk = filters.modality === 'all' || item.modality === filters.modality;
    const priceOk = item.price >= filters.minPrice && item.price <= filters.maxPrice;
    const hoursOk = item.hours <= filters.maxHours;
    return queryOk && typeOk && modalityOk && priceOk && hoursOk;
  });
}
