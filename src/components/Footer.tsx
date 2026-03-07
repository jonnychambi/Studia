import { NavLink } from 'react-router-dom';

export const Footer = () => (
  <footer className="mt-20 border-t border-studia-gray bg-slate-50 py-10">
    <div className="container-page grid gap-6 md:grid-cols-3">
      <div>
        <p className="text-2xl font-extrabold text-studia-navy">Studia</p>
        <p className="mt-2 text-sm text-slate-600">Compara programas tech en LATAM con criterios reales, claros y accionables.</p>
      </div>
      <div className="text-sm text-slate-600">
        <p className="mb-2 font-semibold text-studia-navy">Navegación</p>
        <div className="flex flex-col gap-1">
          <NavLink to="/explorar">Explorar</NavLink>
          <NavLink to="/nosotros">Nosotros</NavLink>
          <NavLink to="/instituciones">Instituciones aliadas</NavLink>
        </div>
      </div>
      <p className="self-end text-sm text-slate-500">© {new Date().getFullYear()} Studia. Todos los derechos reservados.</p>
    </div>
  </footer>
);
