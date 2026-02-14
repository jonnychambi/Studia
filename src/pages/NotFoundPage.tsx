import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return <div className="rounded-xl border border-soft p-8 text-center"><h1 className="text-3xl font-bold">404</h1><p>Página no encontrada.</p><Link to="/" className="text-primary">Volver al inicio</Link></div>;
}
