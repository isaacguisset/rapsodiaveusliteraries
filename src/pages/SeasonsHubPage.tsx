import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Film, Image as ImageIcon } from 'lucide-react';
import { getPage, getSeasonActs, getSeasons } from '../lib/site';
import {
  EDITORIAL_EASE,
  EditorialReveal,
  InkRule,
  PageShell,
} from '../components/MotionPrimitives';

export function SeasonsHubPage() {
  const seasons = useMemo(() => getSeasons(), []);
  const [selectedSeason, setSelectedSeason] = useState<string>('all');

  const visibleSeasons = useMemo(() => {
    if (selectedSeason === 'all') return seasons;
    return seasons.filter((s) => s.path === selectedSeason);
  }, [seasons, selectedSeason]);

  return (
    <PageShell className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-8 sm:pt-14">
      {/* Header */}
      <div className="max-w-3xl">
        <div className="font-mono-archival text-[11px] tracking-[0.22em] text-[#8C2D1F] uppercase">
          Repertori · Temporades 2013—2027
        </div>
        <h1 className="mt-3 font-display text-5xl leading-[0.95] text-[#161412] sm:text-7xl">
          <EditorialReveal>Què fem</EditorialReveal>
        </h1>
        <p className="mt-5 font-serif-editorial text-lg leading-relaxed text-[#585249]">
          Recitals poètics i musicals, lectures dramatitzades, festivals i
          monogràfics dedicats a autors d&apos;arreu del món. Navega per
          temporada o explora directament cada espectacle.
        </p>
      </div>

      {/* Filter Tabs with shared Framer Motion layoutId */}
      <div className="mt-10 flex flex-wrap gap-2 border-y border-[#D4CBB9] py-4">
        <button
          type="button"
          onClick={() => setSelectedSeason('all')}
          className={`relative px-3.5 py-2 font-mono-archival text-[11px] tracking-wider uppercase transition-colors ${
            selectedSeason === 'all'
              ? 'text-[#F4EFE6]'
              : 'text-[#585249] hover:text-[#161412]'
          }`}
        >
          {selectedSeason === 'all' && (
            <motion.span
              layoutId="season-pill"
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="absolute inset-0 bg-[#161412]"
            />
          )}
          <span className="relative z-10">Totes ({seasons.length})</span>
        </button>

        {seasons.map((s) => {
          const active = selectedSeason === s.path;
          return (
            <button
              key={s.path}
              type="button"
              onClick={() => setSelectedSeason(s.path)}
              className={`relative px-3.5 py-2 font-mono-archival text-[11px] tracking-wider uppercase transition-colors ${
                active
                  ? 'text-[#F4EFE6]'
                  : 'text-[#585249] hover:text-[#161412]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="season-pill"
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  className="absolute inset-0 bg-[#161412]"
                />
              )}
              <span className="relative z-10">
                {s.title.replace('Temporada ', '')}
              </span>
            </button>
          );
        })}
      </div>

      {/* Seasons Sections */}
      <div className="mt-12 space-y-16">
        {visibleSeasons.map((season) => {
          const children = getSeasonActs(season.path);
          const subCycles = season.childrenPaths
            .map((p) => getPage(p))
            .filter((p): p is NonNullable<typeof p> => p?.category === 'season');
          return (
            <section key={season.path}>
              <div className="flex flex-col items-start justify-between gap-3 pb-4 sm:flex-row sm:items-end">
                <div>
                  <Link
                    to={season.path}
                    className="group inline-flex items-baseline gap-3"
                  >
                    <h2 className="font-display text-4xl text-[#161412] transition-colors group-hover:text-[#8C2D1F] sm:text-5xl">
                      {season.title}
                    </h2>
                    <span className="font-mono-archival text-xs text-[#847C70]">
                      {children.length}{' '}
                      {children.length === 1 ? 'acte' : 'actes'}
                    </span>
                  </Link>
                  {subCycles.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono-archival text-[11px] tracking-wider text-[#585249] uppercase">
                      <span>Cicle:</span>
                      {subCycles.map((sc) => (
                        <Link
                          key={sc.path}
                          to={sc.path}
                          className="text-[#8C2D1F] underline underline-offset-4 hover:text-[#161412]"
                        >
                          {sc.title} →
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                <Link
                  to={season.path}
                  className="ink-link font-mono-archival text-[11px] tracking-widest text-[#8C2D1F] uppercase"
                >
                  Obrir temporada →
                </Link>
              </div>
              <InkRule strong />

              {children.length === 0 ? (
                <div className="mt-6 border border-[#D4CBB9] bg-[#FAF7F1] p-6">
                  <Link
                    to={season.path}
                    className="group flex items-center justify-between"
                  >
                    <div>
                      <div className="font-display text-2xl text-[#161412] group-hover:text-[#8C2D1F]">
                        {season.title}
                      </div>
                      <p className="mt-1 font-serif-editorial text-sm text-[#585249]">
                        {season.excerpt ||
                          'Consulta les activitats i imatges d’aquesta temporada.'}
                      </p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-[#847C70] group-hover:text-[#8C2D1F]" />
                  </Link>
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {children.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="group flex flex-col border border-[#D4CBB9] bg-[#FAF7F1] transition-colors hover:border-[#161412]"
                    >
                      {item.coverImage ? (
                        <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E4DCCD] bg-[#EAE2D3]">
                          <img
                            src={item.coverImage}
                            alt={item.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                        </div>
                      ) : (
                        <div className="flex aspect-[16/10] w-full items-center justify-center border-b border-[#E4DCCD] bg-[#EAE2D3] p-6 text-center">
                          <span className="font-display text-3xl italic text-[#585249]">
                            {item.title}
                          </span>
                        </div>
                      )}
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-2xl leading-tight text-[#161412] transition-colors group-hover:text-[#8C2D1F]">
                              {item.title}
                            </h3>
                            <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#847C70] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8C2D1F]" />
                          </div>
                          {item.excerpt && (
                            <p className="mt-2 line-clamp-2 font-serif-editorial text-sm leading-relaxed text-[#585249]">
                              {item.excerpt}
                            </p>
                          )}
                        </div>
                        <div className="mt-4 flex items-center gap-3 border-t border-[#E4DCCD] pt-3 font-mono-archival text-[10px] tracking-wider text-[#847C70] uppercase">
                          {item.imageCount > 0 && (
                            <span className="inline-flex items-center gap-1">
                              <ImageIcon className="h-3 w-3" />
                              {item.imageCount}
                            </span>
                          )}
                          {item.videoCount > 0 && (
                            <span className="inline-flex items-center gap-1 text-[#8C2D1F]">
                              <Film className="h-3 w-3" />
                              {item.videoCount} vídeo
                              {item.videoCount > 1 ? 's' : ''}
                            </span>
                          )}
                          <span className="ml-auto">Llegir →</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </PageShell>
  );
}
