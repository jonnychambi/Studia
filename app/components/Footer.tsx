import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-soft bg-slate-50">
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-8 text-sm text-slate-600">
        <div className="flex flex-wrap gap-4">
          <Link href="/programas">Programas</Link>
          <Link href="/instituciones">Instituciones</Link>
          <Link href="/para-instituciones">Para instituciones</Link>
        </div>
        <p>Comparación informativa, sujeto a cambios.</p>
      </div>
    </footer>
  );
}
