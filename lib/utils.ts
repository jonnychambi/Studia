export function formatCurrency(value: number, currency: string) {
  return new Intl.NumberFormat('es-419', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0
  }).format(value);
}

export function cls(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}
