import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/explorar', label: 'Explorar' },
  { to: '/nosotros', label: 'Sobre nosotros' },
  { to: '/instituciones', label: 'Instituciones aliadas' }
];

export const Header = () => (
  <header className="sticky top-0 z-20 border-b border-studia-gray/70 bg-white/95 backdrop-blur">
    <div className="container-page flex h-16 items-center justify-between gap-4">
      <NavLink to="/" className="text-2xl font-extrabold text-studia-navy">Studia</NavLink>
      <nav className="hidden items-center gap-6 md:flex">
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} className="text-sm font-medium text-slate-600 transition hover:text-studia-blue">{item.label}</NavLink>
        ))}
      </nav>
      <NavLink to="/explorar" className="rounded-xl bg-studia-mint px-4 py-2 text-sm font-semibold text-studia-navy shadow-sm transition hover:-translate-y-0.5">
        Explorar programas
      </NavLink>
    </div>
  </header>
);
