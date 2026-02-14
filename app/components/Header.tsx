import Link from 'next/link';
import { Logo } from './Logo';

const links = [
  { href: '/programas', label: 'Programas' },
  { href: '/instituciones', label: 'Instituciones' },
  { href: '/rankings', label: 'Rankings' },
  { href: '/para-instituciones', label: 'Para Instituciones' },
  { href: '/blog', label: 'Blog' }
];

export function Header() {
  return (
    <header className="border-b border-soft bg-white/95">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Logo />
        <nav aria-label="Navegación principal" className="flex flex-wrap gap-4 text-sm font-medium text-slate-700">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-primary transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
