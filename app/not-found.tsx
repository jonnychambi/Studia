import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="rounded-xl border border-soft p-8 text-center">
      <h1 className="font-display text-3xl font-bold">404</h1>
      <p className="mt-2 text-slate-600">No encontramos la página que buscas.</p>
      <Link href="/" className="mt-4 inline-block text-primary">Volver al inicio</Link>
    </div>
  );
}
