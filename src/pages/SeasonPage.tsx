import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Film, Image as ImageIcon } from 'lucide-react';
import type { PageData } from '../types/site';
import { getPage, getSeasonActs, getSiblingNavigation } from '../lib/site';
import {
  EditorialReveal,
  InkRule,
  PageShell,
} from '../components/MotionPrimitives';
import { RichContent } from '../components/RichContent';

export function SeasonPage({ page }: { page: PageData }) {
  const children = useMemo(() => getSeasonActs(page.path), [page.path]);

  const subCycles = useMemo(
    () =>
      page.childrenPaths
        .map((p) => getPage(p))
        .filter((x): x is PageData => x !== null && x.category === 'season'),
    [page.childrenPaths]
  );

  const skipLinkPaths = useMemo(
    () =>
      new Set([
        ...page.childrenPaths,
        ...children.map((c) => c.path),
      ]),
    [page.childrenPaths, children]
  );

  const { prev, next } = useMemo(() => getSiblingNavigation(page), [page]);

  return (
    <PageShell className="mx-auto max-w-7xl px-4 pt-8 pb-8 sm:px-8 sm:pt-12">
      {/* Breadcrumbs */}
      <nav
        aria-label="Fil d'Ariadna"
        className="flex flex-wrap items-center gap-2 font-mono-archival text-[11px] tracking-wider text-[#847C70] uppercase"
      >
        {page.breadcrumbs.map((bc, idx) => (
          <span key={bc.path} className="inline-flex items-center gap-2">
            {idx > 0 && <span>/</span>}
            {idx === page.breadcrumbs.length - 1 ? (
              <span className="text-[#8C2D1F]">{bc.label}</span>
            ) : (
              <Link
                to={bc.path}
                className="transition-colors hover:text-[#161412]"
              >
                {bc.label}
              </Link>
            )}
          </span>
        ))}
      </nav>

      {/* Header */}
      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-5xl leading-[0.95] text-[#161412] sm:text-7xl">
            <EditorialReveal>{page.title}</EditorialReveal>
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-3 font-mono-archival text-xs tracking-wider text-[#585249] uppercase">
            <span>
              {children.length > 0
                ? `${children.length} ${children.length === 1 ? 'acte documentat' : 'actes documentats'}`
                : 'Arxiu de temporada'}
            </span>
            {subCycles.map((sc) => (
              <Link
                key={sc.path}
                to={sc.path}
                className="border border-[#8C2D1F] px-2.5 py-0.5 text-[11px] text-[#8C2D1F] transition-colors hover:bg-[#8C2D1F] hover:text-[#F4EFE6]"
              >
                {sc.title} →
              </Link>
            ))}
          </div>
          {page.excerpt && (
            <p className="mt-4 max-w-2xl font-serif-editorial text-base leading-relaxed text-[#585249]">
              {page.excerpt}
            </p>
          )}
        </div>
        <Link
          to="/que-fem/"
          className="ink-link font-mono-archival text-[11px] tracking-widest text-[#161412] uppercase"
        >
          ← Totes les temporades
        </Link>
      </div>

      <InkRule strong className="mt-7" />

      {/* Children Recitals Grid */}
      {children.length > 0 && (
        <section className="mt-10">
          <div className="mb-5 font-mono-archival text-[11px] tracking-[0.2em] text-[#8C2D1F] uppercase">
            Recitals, Cicles i Actes
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {children.map((child) => (
              <Link
                key={child.path}
                to={child.path}
                className="group flex flex-col border border-[#D4CBB9] bg-[#FAF7F1] transition-colors hover:border-[#161412]"
              >
                {child.coverImage ? (
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E4DCCD] bg-[#EAE2D3]">
                    <img
                      src={child.coverImage}
                      alt={child.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] w-full items-center justify-center border-b border-[#E4DCCD] bg-[#EAE2D3] p-6 text-center">
                    <span className="font-display text-3xl italic text-[#585249]">
                      {child.title}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="font-display text-2xl leading-tight text-[#161412] group-hover:text-[#8C2D1F]">
                        {child.title}
                      </h2>
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#847C70] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8C2D1F]" />
                    </div>
                    {child.excerpt && (
                      <p className="mt-2 line-clamp-3 font-serif-editorial text-sm leading-relaxed text-[#585249]">
                        {child.excerpt}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex items-center gap-3 border-t border-[#E4DCCD] pt-3 font-mono-archival text-[10px] tracking-wider text-[#847C70] uppercase">
                    {child.childrenPaths.length > 0 && (
                      <span className="text-[#8C2D1F]">
                        {child.childrenPaths.length} subpàgines
                      </span>
                    )}
                    {child.imageCount > 0 && (
                      <span className="inline-flex items-center gap-1">
                        <ImageIcon className="h-3 w-3" />
                        {child.imageCount}
                      </span>
                    )}
                    {child.videoCount > 0 && (
                      <span className="inline-flex items-center gap-1 text-[#8C2D1F]">
                        <Film className="h-3 w-3" />
                        {child.videoCount}
                      </span>
                    )}
                    <span className="ml-auto">Obrir →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Additional Season Notes, Posters & Links from Original Page */}
      <section className="mt-14 max-w-4xl">
        <RichContent
          sections={page.sections}
          skipFirstH1
          skipLinkPaths={skipLinkPaths}
        />
      </section>

      {/* Sibling Season Prev / Next Navigation */}
      {(prev || next) && (
        <div className="mt-16 grid grid-cols-1 gap-4 border-t border-[#161412] pt-8 sm:grid-cols-2">
          {prev ? (
            <Link
              to={prev.path}
              className="group flex flex-col border border-[#D4CBB9] bg-[#FAF7F1] p-5 transition-colors hover:border-[#161412]"
            >
              <span className="inline-flex items-center gap-1.5 font-mono-archival text-[10px] tracking-widest text-[#847C70] uppercase">
                <ArrowLeft className="h-3 w-3" />
                Temporada anterior
              </span>
              <span className="mt-2 font-display text-2xl text-[#161412] group-hover:text-[#8C2D1F]">
                {prev.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {next && (
            <Link
              to={next.path}
              className="group flex flex-col items-end border border-[#D4CBB9] bg-[#FAF7F1] p-5 text-right transition-colors hover:border-[#161412]"
            >
              <span className="inline-flex items-center gap-1.5 font-mono-archival text-[10px] tracking-widest text-[#847C70] uppercase">
                Temporada següent
                <ArrowRight className="h-3 w-3" />
              </span>
              <span className="mt-2 font-display text-2xl text-[#161412] group-hover:text-[#8C2D1F]">
                {next.title}
              </span>
            </Link>
          )}
        </div>
      )}
    </PageShell>
  );
}
