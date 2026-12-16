import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Expand,
  Film,
  Sparkles,
} from 'lucide-react';
import {
  getConcursEditions,
  getPage,
  getRecursiveChildren,
  getSeasons,
  siteData,
} from '../lib/site';
import {
  EDITORIAL_EASE,
  EditorialReveal,
  FadeRise,
  InkRule,
  PageShell,
} from '../components/MotionPrimitives';
import { Lightbox } from '../components/Lightbox';

export function HomePage() {
  const [posterLightbox, setPosterLightbox] = useState<number | null>(null);

  const calaixPoster =
    'https://fotos.rapsodiaveusliteraries.com/cartells/programaci%C3%B3%20calaix%20de%20poeta%202026-2027.jpg';

  const featuredRecitals = useMemo(() => {
    const t26 = getRecursiveChildren('/temporada-26-27/');
    const t25 = getRecursiveChildren('/temporada-25-26/').filter(
      (p) => p.path !== '/calaix-de-poetes-2025-2026/'
    );
    return [...t26, ...t25].slice(0, 10);
  }, []);

  const [hoveredPath, setHoveredPath] = useState<string>(
    featuredRecitals[0]?.path || '/poesia-a-laltre-extrem/'
  );

  const activePreview = useMemo(
    () =>
      featuredRecitals.find((r) => r.path === hoveredPath) ||
      featuredRecitals[0] ||
      null,
    [featuredRecitals, hoveredPath]
  );

  const seasons = getSeasons();
  const concursEditions = getConcursEditions();
  const xConcurs = getPage('/x-concurs-de-poesia-erotica/');

  return (
    <PageShell>
      {/* HERO BROADSHEET SECTION */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Masthead Copy */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <FadeRise>
                <div className="inline-flex items-center gap-3 font-mono-archival text-[11px] tracking-[0.22em] text-[#8C2D1F] uppercase">
                  <span>Núm. XXII · Temporada 2026—2027</span>
                  <span className="h-px w-10 bg-[#8C2D1F]" />
                  <span>Olot</span>
                </div>
              </FadeRise>

              <h1 className="mt-6 font-display text-[3.4rem] leading-[0.94] tracking-[-0.02em] text-[#161412] sm:text-[5rem] lg:text-[5.75rem]">
                <EditorialReveal delay={0.05}>
                  La paraula dita
                </EditorialReveal>
                <EditorialReveal delay={0.14}>
                  <span className="italic text-[#8C2D1F]">en veu alta.</span>
                </EditorialReveal>
              </h1>

              <FadeRise delay={0.22}>
                <p className="mt-8 max-w-xl font-serif-editorial text-lg leading-[1.72] text-[#35302B] sm:text-xl">
                  Rapsòdia Veus Literàries neix el 2005 amb la voluntat
                  d&apos;aglutinar els rapsodes de la nostra comarca per donar a
                  conèixer autors de totes les disciplines literàries — poesia,
                  narració, teatre i lectures dramatitzades.
                </p>
              </FadeRise>

              {/* Editorial CTA Row */}
              <FadeRise delay={0.3}>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <Link
                    to="/que-fem/"
                    className="group inline-flex items-center gap-2.5 border border-[#161412] bg-[#161412] px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F4EFE6] uppercase transition-colors hover:border-[#8C2D1F] hover:bg-[#8C2D1F]"
                  >
                    <span>Explorar temporades</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to="/x-concurs-de-poesia-erotica/"
                    className="group inline-flex items-center gap-2 border border-[#161412] bg-transparent px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#161412] uppercase transition-colors hover:bg-[#EAE2D3]"
                  >
                    <span>Xè Concurs Eròtica · 14/02/27</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </FadeRise>
            </div>

            {/* Upcoming event notice strip */}
            <FadeRise delay={0.38} className="mt-12 pt-8 border-t border-[#D4CBB9]">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="font-mono-archival text-[10px] tracking-[0.22em] text-[#8C2D1F] uppercase">
                    Propers Esdeveniments
                  </div>
                  <div className="mt-1 font-display text-2xl text-[#161412]">
                    Xè Concurs de Poesia Eròtica d&apos;Olot
                  </div>
                  <div className="font-serif-editorial text-sm text-[#585249]">
                    Diumenge 14 de febrer de 2027 · Centre «Els Catòlics» d&apos;Olot
                  </div>
                </div>
                <Link
                  to="/x-concurs-de-poesia-erotica/"
                  className="shrink-0 font-mono-archival text-xs tracking-wider text-[#8C2D1F] uppercase hover:underline"
                >
                  Bases en PDF →
                </Link>
              </div>
            </FadeRise>
          </div>

          {/* Right Poster Showcase: Calaix de Poeta 2026-2027 */}
          <div className="lg:col-span-5">
            <FadeRise delay={0.18}>
              <div className="border border-[#161412] bg-[#FAF7F1] p-3 sm:p-4">
                <div className="mb-3 flex items-center justify-between border-b border-[#E4DCCD] pb-2 font-mono-archival text-[10px] tracking-[0.18em] text-[#585249] uppercase">
                  <span>Cartell Oficial</span>
                  <span>Calaix de Poeta 2026–2027</span>
                </div>
                <button
                  type="button"
                  onClick={() => setPosterLightbox(0)}
                  className="group relative block w-full overflow-hidden border border-[#E4DCCD] bg-[#EAE2D3]"
                >
                  <img
                    src={calaixPoster}
                    alt="Programació Calaix de Poeta 2026-2027"
                    className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                  <span className="absolute right-3 bottom-3 flex items-center gap-1.5 border border-[#161412] bg-[#FAF7F1] px-2.5 py-1 font-mono-archival text-[10px] tracking-wider text-[#161412] uppercase opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Expand className="h-3 w-3" />
                    <span>Ampliar cartell</span>
                  </span>
                </button>
                <div className="mt-3 flex items-center justify-between text-xs text-[#585249]">
                  <span className="font-serif-editorial italic">
                    Centre «Els Catòlics» d&apos;Olot
                  </span>
                  <Link
                    to="/temporada-26-27/"
                    className="font-mono-archival text-[11px] tracking-wider text-[#161412] uppercase hover:text-[#8C2D1F]"
                  >
                    Temporada 26–27 →
                  </Link>
                </div>
              </div>
            </FadeRise>
          </div>
        </div>
      </section>

      {/* EDITORIAL INDEX NUMBERS STRIP */}
      <section className="border-y border-[#161412] bg-[#EAE2D3]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-[#D4CBB9] sm:grid-cols-4 sm:divide-y-0">
          {[
            { num: '2004', label: 'Primer recital a Sant Andreu de Socarrats' },
            { num: '10', label: "Edicions del Concurs de Poesia Eròtica d'Olot" },
            { num: `${seasons.length}`, label: 'Temporades documentades (2013—2027)' },
            { num: '65', label: "Pàgines d'arxiu, vídeos i fotogaleries" },
          ].map((stat, idx) => (
            <div key={idx} className="px-5 py-6 sm:px-7">
              <div className="font-display text-4xl leading-none text-[#161412] sm:text-5xl">
                {stat.num}
              </div>
              <div className="mt-2 font-serif-editorial text-xs leading-snug text-[#585249]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE RECITAL INDEX (WITH HOVER POSTER PREVIEW) */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col items-start justify-between gap-4 pb-8 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono-archival text-[11px] tracking-[0.22em] text-[#8C2D1F] uppercase">
              Cartellera · Temporades 26–27 i 25–26
            </div>
            <h2 className="mt-2 font-display text-4xl leading-none text-[#161412] sm:text-6xl">
              Últims recitals i poetes
            </h2>
          </div>
          <Link
            to="/que-fem/"
            className="ink-link font-mono-archival text-xs tracking-widest text-[#161412] uppercase"
          >
            Veure tot el repertori →
          </Link>
        </div>

        <InkRule strong />

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Interactive Index List */}
          <div className="divide-y divide-[#D4CBB9] lg:col-span-7">
            {featuredRecitals.map((recital, idx) => {
              const active = activePreview?.path === recital.path;
              return (
                <Link
                  key={recital.path}
                  to={recital.path}
                  onMouseEnter={() => setHoveredPath(recital.path)}
                  onFocus={() => setHoveredPath(recital.path)}
                  className={`group flex items-baseline justify-between gap-4 py-4 transition-colors ${
                    active ? 'text-[#8C2D1F]' : 'text-[#161412]'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono-archival text-xs text-[#847C70]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <div className="font-display text-2xl leading-tight transition-transform duration-300 group-hover:translate-x-1.5 sm:text-3xl">
                        {recital.title}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-3 font-mono-archival text-[10px] tracking-wider text-[#847C70] uppercase">
                        <span>{recital.seasonLabel || 'Temporada'}</span>
                        {recital.videoCount > 0 && (
                          <span className="inline-flex items-center gap-1 text-[#8C2D1F]">
                            <Film className="h-3 w-3" />
                            {recital.videoCount} vídeo
                            {recital.videoCount > 1 ? 's' : ''}
                          </span>
                        )}
                        {recital.imageCount > 0 && (
                          <span>{recital.imageCount} fotos</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#847C70] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8C2D1F]" />
                </Link>
              );
            })}
          </div>

          {/* Sticky Editorial Poster Preview Frame (desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 border border-[#161412] bg-[#FAF7F1] p-4">
              <AnimatePresence mode="wait">
                {activePreview && (
                  <motion.div
                    key={activePreview.path}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                  >
                    <div className="mb-3 flex items-center justify-between font-mono-archival text-[10px] tracking-widest text-[#847C70] uppercase">
                      <span>Fitxa del Recital</span>
                      <span>{activePreview.seasonLabel}</span>
                    </div>
                    {activePreview.coverImage ? (
                      <div className="aspect-[4/5] w-full overflow-hidden border border-[#E4DCCD] bg-[#EAE2D3]">
                        <img
                          src={activePreview.coverImage}
                          alt={activePreview.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-[4/5] w-full items-center justify-center border border-[#E4DCCD] bg-[#EAE2D3] p-8 text-center">
                        <span className="font-display text-4xl italic text-[#585249]">
                          {activePreview.title}
                        </span>
                      </div>
                    )}
                    <div className="mt-4">
                      <h3 className="font-display text-2xl text-[#161412]">
                        {activePreview.title}
                      </h3>
                      {activePreview.excerpt && (
                        <p className="mt-1.5 line-clamp-3 font-serif-editorial text-sm leading-relaxed text-[#585249]">
                          {activePreview.excerpt}
                        </p>
                      )}
                      <Link
                        to={activePreview.path}
                        className="mt-3 inline-flex items-center gap-1.5 font-mono-archival text-[11px] tracking-wider text-[#8C2D1F] uppercase hover:underline"
                      >
                        <span>Obrir pàgina completa</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* CONCURS DE POESIA ERÒTICA — FLAT CHARCOAL THEATRICAL BAND */}
      <section className="border-y border-[#161412] bg-[#171513] text-[#F4EFE6]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 font-mono-archival text-[11px] tracking-[0.22em] text-[#C46657] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Certamen Literari · Olot</span>
              </div>
              <h2 className="mt-4 font-display text-5xl leading-[0.96] text-[#F4EFE6] sm:text-6xl">
                Concurs de Poesia{' '}
                <span className="italic text-[#D4CBB9]">Eròtica d&apos;Olot</span>
              </h2>
              <p className="mt-6 max-w-lg font-serif-editorial text-lg leading-relaxed text-[#C9C0B1]">
                Deu edicions consecutives celebrant la paraula sensual i
                desacomplexada a la Garrotxa, amb la col·laboració de
                l&apos;Ajuntament d&apos;Olot, el CIT i la Secció Dramàtica del
                Centre Catòlic.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/x-concurs-de-poesia-erotica/"
                  className="inline-flex items-center gap-2 border border-[#F4EFE6] bg-[#F4EFE6] px-5 py-3 text-xs font-medium tracking-[0.16em] text-[#161412] uppercase transition-colors hover:border-[#C46657] hover:bg-[#C46657] hover:text-[#F4EFE6]"
                >
                  <span>Bases Xè Concurs (2027)</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/concurs-de-poesia-erotica/"
                  className="inline-flex items-center gap-2 border border-[#474139] px-5 py-3 text-xs font-medium tracking-[0.16em] text-[#F4EFE6] uppercase transition-colors hover:border-[#F4EFE6]"
                >
                  <span>Les 10 edicions (I—X)</span>
                </Link>
              </div>
            </div>

            {/* Editions matrix */}
            <div className="lg:col-span-6">
              <div className="border border-[#332E28] bg-[#1E1B18] p-6">
                <div className="mb-4 flex items-center justify-between border-b border-[#332E28] pb-3 font-mono-archival text-[10px] tracking-[0.2em] text-[#A29889] uppercase">
                  <span>Arxiu del Certamen</span>
                  <span>Edicions I — X</span>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {concursEditions.map((ed) => {
                    const isCurrent = ed.path === xConcurs?.path;
                    return (
                      <Link
                        key={ed.path}
                        to={ed.path}
                        className={`group flex items-center justify-between border px-3.5 py-3 transition-colors ${
                          isCurrent
                            ? 'border-[#C46657] bg-[#291C19] text-[#F4EFE6]'
                            : 'border-[#2E2A25] text-[#D4CBB9] hover:border-[#F4EFE6] hover:text-[#F4EFE6]'
                        }`}
                      >
                        <span className="font-serif-editorial text-sm">
                          {ed.title.replace(" d'Olot", '')}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THREE DOORS: HISTÒRIC, CALENDARI, QUI SOM */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-8 sm:pt-24">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Link
            to="/arxiu-historic/"
            className="group flex flex-col justify-between border border-[#161412] bg-[#FAF7F1] p-7 transition-colors hover:bg-[#EAE2D3]"
          >
            <div>
              <div className="flex items-center justify-between font-mono-archival text-[10px] tracking-[0.2em] text-[#8C2D1F] uppercase">
                <span>01 · Memòria</span>
                <BookOpen className="h-4 w-4" />
              </div>
              <h3 className="mt-5 font-display text-4xl text-[#161412]">
                Arxiu Històric
              </h3>
              <p className="mt-3 font-serif-editorial text-sm leading-relaxed text-[#585249]">
                Crònica completa des del primer recital a Sant Andreu de
                Socarrats el 17 d&apos;abril de 2004, les lectures del mes, els
                muntatges nadalencs i les col·laboracions garrotxines.
              </p>
            </div>
            <div className="mt-8 inline-flex items-center gap-1.5 font-mono-archival text-xs tracking-wider text-[#161412] uppercase group-hover:text-[#8C2D1F]">
              <span>Llegir la crònica</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>

          <Link
            to="/calendari/"
            className="group flex flex-col justify-between border border-[#161412] bg-[#FAF7F1] p-7 transition-colors hover:bg-[#EAE2D3]"
          >
            <div>
              <div className="flex items-center justify-between font-mono-archival text-[10px] tracking-[0.2em] text-[#8C2D1F] uppercase">
                <span>02 · Agenda</span>
                <Calendar className="h-4 w-4" />
              </div>
              <h3 className="mt-5 font-display text-4xl text-[#161412]">
                Calendari
              </h3>
              <p className="mt-3 font-serif-editorial text-sm leading-relaxed text-[#585249]">
                Dates, horaris i sessions del cicle Calaix de Poeta al Centre
                «Els Catòlics» d&apos;Olot, amb enllaç directe a cada recital i
                autor.
              </p>
            </div>
            <div className="mt-8 inline-flex items-center gap-1.5 font-mono-archival text-xs tracking-wider text-[#161412] uppercase group-hover:text-[#8C2D1F]">
              <span>Obrir calendari</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>

          <Link
            to="/sobre-mi/"
            className="group flex flex-col justify-between border border-[#161412] bg-[#FAF7F1] p-7 transition-colors hover:bg-[#EAE2D3]"
          >
            <div>
              <div className="flex items-center justify-between font-mono-archival text-[10px] tracking-[0.2em] text-[#8C2D1F] uppercase">
                <span>03 · Associació</span>
                <ArrowUpRight className="h-4 w-4" />
              </div>
              <h3 className="mt-5 font-display text-4xl text-[#161412]">
                Qui som
              </h3>
              <p className="mt-3 font-serif-editorial text-sm leading-relaxed text-[#585249]">
                Coneix les veus que donen vida a Rapsòdia Veus Literàries a
                Olot. Si vols col·laborar o unir-te a l&apos;associació,
                escriu-nos directament a {siteData.email}.
              </p>
            </div>
            <div className="mt-8 inline-flex items-center gap-1.5 font-mono-archival text-xs tracking-wider text-[#161412] uppercase group-hover:text-[#8C2D1F]">
              <span>Contactar</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </div>
      </section>

      <Lightbox
        images={[
          {
            src: calaixPoster,
            fullSrc: calaixPoster,
            alt: 'Programació Calaix de Poeta 2026-2027 · Rapsòdia Veus Literàries',
          },
        ]}
        index={posterLightbox}
        onClose={() => setPosterLightbox(null)}
        onNavigate={setPosterLightbox}
      />
    </PageShell>
  );
}
