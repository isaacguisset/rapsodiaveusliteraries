import { useEffect } from 'react';
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Layout } from './components/Layout';
import { getPage, siteData } from './lib/site';
import { HomePage } from './pages/HomePage';
import { SeasonsHubPage } from './pages/SeasonsHubPage';
import { ConcursHubPage } from './pages/ConcursHubPage';
import { HistoricPage } from './pages/HistoricPage';
import { CalendarPage } from './pages/CalendarPage';
import { AboutPage } from './pages/AboutPage';
import { SeasonPage } from './pages/SeasonPage';
import { DetailPage } from './pages/DetailPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function DynamicSiteRoute() {
  const { pathname } = useLocation();
  const page = getPage(pathname);

  useEffect(() => {
    if (page) {
      document.title =
        page.path === '/'
          ? 'Rapsòdia · Veus Literàries — Olot'
          : `${page.title} · Rapsòdia Veus Literàries`;
    }
  }, [page]);

  if (!page) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-28 text-center sm:px-8">
        <div className="font-mono-archival text-xs tracking-[0.22em] text-[#8C2D1F] uppercase">
          Error 404 · Arxiu Rapsòdia
        </div>
        <h1 className="mt-4 font-display text-6xl text-[#161412]">
          Pàgina no trobada
        </h1>
        <p className="mt-4 font-serif-editorial text-lg text-[#585249]">
          No hem trobat aquesta entrada dins les {Object.keys(siteData.pages).length}{' '}
          pàgines de l&apos;arxiu de Rapsòdia Veus Literàries.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/"
            className="border border-[#161412] bg-[#161412] px-6 py-3 font-mono-archival text-xs tracking-widest text-[#F4EFE6] uppercase hover:border-[#8C2D1F] hover:bg-[#8C2D1F]"
          >
            Tornar a l&apos;Inici
          </Link>
          <Link
            to="/que-fem/"
            className="border border-[#161412] px-6 py-3 font-mono-archival text-xs tracking-widest text-[#161412] uppercase hover:bg-[#EAE2D3]"
          >
            Explorar Temporades
          </Link>
        </div>
      </div>
    );
  }

  switch (page.category) {
    case 'home':
      return <HomePage />;
    case 'seasons-hub':
      return <SeasonsHubPage />;
    case 'concurs-hub':
      return <ConcursHubPage />;
    case 'historic':
      return <HistoricPage />;
    case 'calendar':
      return <CalendarPage />;
    case 'about':
      return <AboutPage />;
    case 'season':
      return <SeasonPage page={page} />;
    case 'recital':
    case 'concurs-edition':
    default:
      return <DetailPage page={page} />;
  }
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/home/" element={<Navigate to="/" replace />} />
        <Route path="/contact" element={<Navigate to="/sobre-mi/" replace />} />
        <Route path="/contact/" element={<Navigate to="/sobre-mi/" replace />} />
        <Route
          path="/any-2017"
          element={<Navigate to="/temporada-13-14/" replace />}
        />
        <Route
          path="/any-2017/"
          element={<Navigate to="/temporada-13-14/" replace />}
        />
        <Route
          path="/any-2013"
          element={<Navigate to="/temporada-13-14/" replace />}
        />
        <Route
          path="/any-2013/"
          element={<Navigate to="/temporada-13-14/" replace />}
        />
        <Route
          path="/copia-de-any-2017"
          element={<Navigate to="/temporada-14-15/" replace />}
        />
        <Route
          path="/copia-de-any-2017/"
          element={<Navigate to="/temporada-14-15/" replace />}
        />
        <Route
          path="/philippe-jaccottet"
          element={<Navigate to="/philippe-jaccottet2/" replace />}
        />
        <Route
          path="/philippe-jaccottet/"
          element={<Navigate to="/philippe-jaccottet2/" replace />}
        />
        <Route path="*" element={<DynamicSiteRoute />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const rawBase = import.meta.env.BASE_URL || '/';
  const basename = rawBase === '/' ? '/' : rawBase.replace(/\/$/, '');

  return (
    <BrowserRouter basename={basename}>
      <ScrollToTop />
      <Layout>
        <AnimatedRoutes />
      </Layout>
    </BrowserRouter>
  );
}
