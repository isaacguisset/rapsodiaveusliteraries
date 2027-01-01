import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  Calendar,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Search,
  X,
} from 'lucide-react';
import {
  getConcursEditions,
  getPage,
  getSeasonActs,
  getSeasons,
  siteData,
} from '../lib/site';
import { SearchModal } from './SearchModal';
import { EDITORIAL_EASE } from './MotionPrimitives';

export function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'seasons' | 'concurs' | null>(
    null
  );

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const seasons = getSeasons();
  const concursEditions = getConcursEditions();
  const currentPage = getPage(location.pathname);
  const totalPages = Object.keys(siteData.pages).length;

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path.replace(/\/$/, ''));
  };

  return (
    <div className="paper-grain flex min-h-screen flex-col bg-[#F4EFE6] text-[#161412]">
      {/* Reading progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-[#8C2D1F]"
      />

      {/* Editorial Top Dateline Bar */}
      <div className="border-b border-[#D4CBB9] bg-[#EAE2D3] text-[11px] text-[#585249]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-8">
          <span className="font-mono-archival tracking-wider uppercase">
            Olot · La Garrotxa · Associació Cultural des de 2005
          </span>
          <div className="hidden items-center gap-5 sm:flex">
            <Link
              to="/calendari/"
              className="inline-flex items-center gap-1.5 font-mono-archival tracking-wider uppercase transition-colors hover:text-[#8C2D1F]"
            >
              <Calendar className="h-3 w-3" />
              <span>Calendari</span>
            </Link>
            <Link
              to="/x-concurs-de-poesia-erotica/"
              className="font-mono-archival tracking-wider text-[#8C2D1F] uppercase hover:underline"
            >
              Pròxim: Xè Concurs Eròtica · 14/02/2027
            </Link>
          </div>
        </div>
      </div>

      {/* Main Masthead Header */}
      <header
        className="sticky top-0 z-40 border-b border-[#161412] bg-[#F4EFE6]/95 backdrop-blur-sm"
        onMouseLeave={() => setOpenDropdown(null)}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8">
          {/* Brand Wordmark */}
          <Link to="/" className="group flex items-center gap-3.5">
            <img
              src={siteData.logoUrl}
              alt="Logo Rapsòdia Veus Literàries"
              className="h-10 w-10 border border-[#161412] object-cover grayscale-[20%] transition-all duration-300 group-hover:grayscale-0"
            />
            <div>
              <div className="font-display text-2xl leading-none tracking-tight text-[#161412] sm:text-3xl">
                Rapsòdia
              </div>
              <div className="mt-0.5 font-mono-archival text-[10px] tracking-[0.22em] text-[#585249] uppercase">
                Veus Literàries
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex">
            <Link
              to="/"
              className={`ink-link text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                isActive('/')
                  ? 'text-[#8C2D1F]'
                  : 'text-[#161412] hover:text-[#8C2D1F]'
              }`}
            >
              Inici
            </Link>

            {/* Què fem dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('seasons')}
            >
              <Link
                to="/que-fem/"
                className={`inline-flex items-center gap-1 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                  isActive('/que-fem') ||
                  currentPage?.category === 'season' ||
                  currentPage?.category === 'recital'
                    ? 'text-[#8C2D1F]'
                    : 'text-[#161412] hover:text-[#8C2D1F]'
                }`}
              >
                <span>Què fem</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </Link>

              <AnimatePresence>
                {openDropdown === 'seasons' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                    className="absolute top-full left-0 z-50 pt-3"
                  >
                    <div className="w-64 border border-[#161412] bg-[#FAF7F1] p-2">
                      <div className="border-b border-[#E4DCCD] px-3 py-1.5 font-mono-archival text-[10px] tracking-widest text-[#847C70] uppercase">
                        Temporades · 2013—2027
                      </div>
                      <div className="max-h-80 overflow-y-auto py-1">
                        {seasons.map((s) => {
                          const actCount = getSeasonActs(s.path).length;
                          return (
                            <Link
                              key={s.path}
                              to={s.path}
                              className="flex items-center justify-between px-3 py-2 text-sm text-[#161412] transition-colors hover:bg-[#EAE2D3] hover:text-[#8C2D1F]"
                            >
                              <span className="font-serif-editorial">
                                {s.title}
                              </span>
                              <span className="font-mono-archival text-[10px] text-[#847C70]">
                                {actCount > 0 ? `${actCount}` : '—'}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                      <div className="border-t border-[#E4DCCD] pt-1">
                        <Link
                          to="/que-fem/"
                          className="block px-3 py-2 font-mono-archival text-[11px] tracking-wider text-[#8C2D1F] uppercase hover:bg-[#EAE2D3]"
                        >
                          Veure totes les temporades →
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Concurs dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('concurs')}
            >
              <Link
                to="/concurs-de-poesia-erotica/"
                className={`inline-flex items-center gap-1 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                  location.pathname.includes('concurs')
                    ? 'text-[#8C2D1F]'
                    : 'text-[#161412] hover:text-[#8C2D1F]'
                }`}
              >
                <span>Concurs Eròtica</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </Link>

              <AnimatePresence>
                {openDropdown === 'concurs' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                    className="absolute top-full left-0 z-50 pt-3"
                  >
                    <div className="w-72 border border-[#161412] bg-[#FAF7F1] p-2">
                      <div className="border-b border-[#E4DCCD] px-3 py-1.5 font-mono-archival text-[10px] tracking-widest text-[#847C70] uppercase">
                        10 Edicions · I — X
                      </div>
                      <div className="max-h-72 overflow-y-auto py-1">
                        {concursEditions.map((ed) => (
                          <Link
                            key={ed.path}
                            to={ed.path}
                            className="block px-3 py-1.5 font-serif-editorial text-sm text-[#161412] transition-colors hover:bg-[#EAE2D3] hover:text-[#8C2D1F]"
                          >
                            {ed.title}
                          </Link>
                        ))}
                      </div>
                      <div className="border-t border-[#E4DCCD] pt-1">
                        <Link
                          to="/concurs-de-poesia-erotica/"
                          className="block px-3 py-2 font-mono-archival text-[11px] tracking-wider text-[#8C2D1F] uppercase hover:bg-[#EAE2D3]"
                        >
                          Arxiu complet del Concurs →
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/arxiu-historic/"
              className={`ink-link text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                isActive('/arxiu-historic')
                  ? 'text-[#8C2D1F]'
                  : 'text-[#161412] hover:text-[#8C2D1F]'
              }`}
            >
              Històric
            </Link>

            <Link
              to="/calendari/"
              className={`ink-link text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                isActive('/calendari')
                  ? 'text-[#8C2D1F]'
                  : 'text-[#161412] hover:text-[#8C2D1F]'
              }`}
            >
              Calendari
            </Link>

            <Link
              to="/sobre-mi/"
              className={`ink-link text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                isActive('/sobre-mi')
                  ? 'text-[#8C2D1F]'
                  : 'text-[#161412] hover:text-[#8C2D1F]'
              }`}
            >
              Qui som
            </Link>
          </nav>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Cercar a l'arxiu"
              className="flex items-center gap-2 border border-[#161412] bg-[#FAF7F1] px-3 py-1.5 text-xs transition-colors hover:bg-[#161412] hover:text-[#F4EFE6]"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Cercar</span>
              <kbd className="hidden border border-current/30 px-1 font-mono-archival text-[10px] opacity-75 md:inline">
                ⌘K
              </kbd>
            </button>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Obrir menú"
              className="border border-[#161412] p-2 text-[#161412] transition-colors hover:bg-[#161412] hover:text-[#F4EFE6] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="overflow-hidden border-t border-[#D4CBB9] bg-[#FAF7F1] lg:hidden"
            >
              <div className="flex flex-col divide-y divide-[#E4DCCD] px-5 py-3">
                {[
                  { label: 'Inici', to: '/' },
                  { label: 'Què fem · Temporades', to: '/que-fem/' },
                  {
                    label: 'Concurs de Poesia Eròtica',
                    to: '/concurs-de-poesia-erotica/',
                  },
                  { label: 'Arxiu Històric (2004—)', to: '/arxiu-historic/' },
                  { label: "Calendari d'Esdeveniments", to: '/calendari/' },
                  { label: 'Qui som i Contacte', to: '/sobre-mi/' },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="py-3.5 font-display text-2xl text-[#161412] transition-colors hover:text-[#8C2D1F]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Page Content */}
      <main className="flex-1">{children}</main>

      {/* Dark Letterpress Footer (flat charcoal #171513, zero gradients) */}
      <footer className="mt-24 border-t border-[#161412] bg-[#171513] text-[#F4EFE6]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8">
          <div className="grid grid-cols-1 gap-12 border-b border-[#2F2B26] pb-14 md:grid-cols-12">
            {/* Brand column */}
            <div className="md:col-span-5">
              <div className="font-mono-archival text-[11px] tracking-[0.25em] text-[#B5AC9C] uppercase">
                Olot · La Garrotxa · Des de 2005
              </div>
              <h2 className="mt-3 font-display text-5xl leading-none text-[#F4EFE6]">
                Rapsòdia
                <span className="block italic text-[#D4CBB9]">
                  Veus Literàries
                </span>
              </h2>
              <p className="mt-5 max-w-sm font-serif-editorial text-sm leading-relaxed text-[#B5AC9C]">
                Associació cultural dedicada a aglutinar els rapsodes de la
                comarca per donar veu a autors de totes les disciplines
                literàries: poesia, narració i lectures dramatitzades.
              </p>
            </div>

            {/* Navigation column */}
            <div className="md:col-span-3">
              <h3 className="font-mono-archival text-[11px] tracking-[0.2em] text-[#847C70] uppercase">
                Seccions
              </h3>
              <ul className="mt-4 space-y-2.5 font-serif-editorial text-sm text-[#D4CBB9]">
                <li>
                  <Link to="/que-fem/" className="hover:text-[#F4EFE6]">
                    Què fem · Temporades
                  </Link>
                </li>
                <li>
                  <Link
                    to="/concurs-de-poesia-erotica/"
                    className="hover:text-[#F4EFE6]"
                  >
                    Concurs de Poesia Eròtica
                  </Link>
                </li>
                <li>
                  <Link to="/arxiu-historic/" className="hover:text-[#F4EFE6]">
                    Arxiu Històric (2004—)
                  </Link>
                </li>
                <li>
                  <Link to="/calendari/" className="hover:text-[#F4EFE6]">
                    Calendari Els Catòlics
                  </Link>
                </li>
                <li>
                  <Link to="/sobre-mi/" className="hover:text-[#F4EFE6]">
                    Qui som i Contacte
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact column */}
            <div className="md:col-span-4">
              <h3 className="font-mono-archival text-[11px] tracking-[0.2em] text-[#847C70] uppercase">
                Contacte i Seu
              </h3>
              <div className="mt-4 space-y-3 text-sm text-[#D4CBB9]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C46657]" />
                  <span>{siteData.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#C46657]" />
                  <a
                    href={`mailto:${siteData.email}`}
                    className="hover:text-[#F4EFE6] hover:underline"
                  >
                    {siteData.email}
                  </a>
                </div>
              </div>
              <div className="mt-6">
                <Link
                  to="/sobre-mi/"
                  className="inline-block border border-[#F4EFE6] px-4 py-2 font-mono-archival text-[11px] tracking-widest text-[#F4EFE6] uppercase transition-colors hover:bg-[#F4EFE6] hover:text-[#161412]"
                >
                  Escriu-nos o uneix-t&apos;hi →
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-3 pt-7 font-mono-archival text-[11px] text-[#847C70] sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} Rapsòdia Veus Literàries · Olot</span>
            <span>Arxiu digital íntegre · {totalPages} pàgines preservades</span>
          </div>
        </div>
      </footer>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
