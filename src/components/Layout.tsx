import { Link, NavLink } from 'react-router-dom';
import { PropsWithChildren } from 'react';

export function Layout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-soft">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/" className="text-2xl font-bold"><span className="text-primary">Stud</span><span className="text-mint">ia</span></Link>
          <nav className="flex gap-4 text-sm text-slate-700">
            <NavLink to="/">Inicio</NavLink>
            <NavLink to="/admin">Admin</NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}
