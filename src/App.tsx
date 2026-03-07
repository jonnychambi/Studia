import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { About } from './pages/About';
import { Explore } from './pages/Explore';
import { Home } from './pages/Home';
import { Institutions } from './pages/Institutions';
import { LeadsAdmin } from './pages/LeadsAdmin';
import { ProgramDetail } from './pages/ProgramDetail';

export const App = () => (
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="explorar" element={<Explore />} />
      <Route path="programa/:id" element={<ProgramDetail />} />
      <Route path="nosotros" element={<About />} />
      <Route path="instituciones" element={<Institutions />} />
      <Route path="admin/leads" element={<LeadsAdmin />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
  </Routes>
);
