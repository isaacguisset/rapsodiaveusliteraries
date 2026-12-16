import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Expand,
  FileText,
  Film,
  Image as ImageIcon,
} from 'lucide-react';
import type { PageData } from '../types/site';
import { getPage, getSiblingNavigation } from '../lib/site';
import {
  EditorialReveal,
  InkRule,
  PageShell,
} from '../components/MotionPrimitives';
import { RichContent } from '../components/RichContent';
import { Lightbox } from '../components/Lightbox';

export function DetailPage({ page }: { page: PageData }) {
  const [posterLb, setPosterLb] = useState<number | null>(null);
  const { prev, next } = useMemo(() => getSiblingNavigation(page), [page]);

  const children = useMemo(
    () =>
      page.childrenPaths
        .map((p) => getPage(p))
        .filter((x): x is PageData => Boolean(x)),
    [page.childrenPaths]
  );

  // Extract first content image as featured poster if present
  const featuredPoster = useMemo(() => {
    for (const s of page.sections) {
      for (const it of s.items) {
        if (it.type === 'image') {
          return it;
        }
      }
    }
    return null;
  }, [page.sections]);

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

      {/* Programme Masthead */}
      <header className="mt-6 max-w-4xl">
        {page.seasonLabel && (
          <div className="font-mono-archival text-[11px] tracking-[0.22em] text-[#8C2D1F] uppercase">
            {page.seasonLabel}
          </div>
        )}
        <h1 className="mt-2 font-display text-5xl leading-[0.95] text-[#161412] sm:text-6xl lg:text-7xl">
          <EditorialReveal>{page.title}</EditorialReveal>
        </h1>

        {/* Archival metadata pills */}
        <div className="mt-5 flex flex-wrap items-center gap-4 font-mono-archival text-[11px] tracking-wider text-[#585249] uppercase">
          {page.imageCount > 0 && (
            <span className="inline-flex items-center gap-1.5">
              <ImageIcon className="h-3.5 w-3.5 text-[#8C2D1F]" />
              {page.imageCount} {page.imageCount === 1 ? 'imatge' : 'imatges'}
            </span>
          )}
          {page.videoCount > 0 && (
            <span className="inline-flex items-center gap-1.5">
              <Film className="h-3.5 w-3.5 text-[#8C2D1F]" />
              {page.videoCount} {page.videoCount === 1 ? 'vídeo' : 'vídeos'}
            </span>
          )}
          {page.hasPdf && (
            <span className="inline-flex items-center gap-1.5 text-[#8C2D1F]">
              <FileText className="h-3.5 w-3.5" />
              Document PDF inclòs
            </span>
          )}
        </div>
      </header>

      <InkRule strong className="mt-7" />

      {/* Asymmetric Theatre Programme Layout */}
      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Sticky Poster Column (when page has a poster/lead image) */}
        {featuredPoster && (
          <aside className="lg:col-span-4">
            <div className="sticky top-28 border border-[#161412] bg-[#FAF7F1] p-3.5">
              <div className="mb-2.5 flex items-center justify-between font-mono-archival text-[10px] tracking-widest text-[#847C70] uppercase">
                <span>Cartell / Imatge</span>
                <span>Arxiu RVL</span>
              </div>
              <button
                type="button"
                onClick={() => setPosterLb(0)}
                className="group relative block w-full overflow-hidden border border-[#E4DCCD] bg-[#EAE2D3]"
              >
                <img
                  src={featuredPoster.src}
                  alt={featuredPoster.alt || page.title}
                  className="max-h-[560px] w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 bottom-3 flex items-center gap-1.5 border border-[#161412] bg-[#FAF7F1] px-2.5 py-1 font-mono-archival text-[10px] tracking-wider text-[#161412] uppercase opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand className="h-3 w-3" />
                  <span>Ampliar</span>
                </span>
              </button>
              {featuredPoster.alt && (
                <p className="mt-2.5 font-serif-editorial text-xs italic text-[#585249]">
                  {featuredPoster.alt}
                </p>
              )}
            </div>
          </aside>
        )}

        {/* Main Reading, Videos, PDFs & Gallery Column */}
        <article
          className={
            featuredPoster ? 'lg:col-span-8' : 'mx-auto w-full max-w-4xl lg:col-span-12'
          }
        >
          <RichContent
            sections={page.sections}
            skipFirstH1
            skipFirstImageSrc={featuredPoster?.src ?? null}
          />

          {/* Nested child pages if any (e.g., Una parella oberta -> Any 2014) */}
          {children.length > 0 && (
            <div className="mt-12 border-t border-[#D4CBB9] pt-8">
              <div className="mb-4 font-mono-archival text-[11px] tracking-[0.2em] text-[#8C2D1F] uppercase">
                Pàgines relacionades
              </div>
              <div className="flex flex-wrap gap-3">
                {children.map((ch) => (
                  <Link
                    key={ch.path}
                    to={ch.path}
                    className="border border-[#161412] bg-[#FAF7F1] px-4 py-2.5 font-serif-editorial text-base text-[#161412] transition-colors hover:bg-[#161412] hover:text-[#F4EFE6]"
                  >
                    {ch.title} →
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </div>

      {/* Sibling Prev / Next Programme Navigation */}
      {(prev || next) && (
        <div className="mt-16 grid grid-cols-1 gap-4 border-t border-[#161412] pt-8 sm:grid-cols-2">
          {prev ? (
            <Link
              to={prev.path}
              className="group flex flex-col border border-[#D4CBB9] bg-[#FAF7F1] p-5 transition-colors hover:border-[#161412]"
            >
              <span className="inline-flex items-center gap-1.5 font-mono-archival text-[10px] tracking-widest text-[#847C70] uppercase">
                <ArrowLeft className="h-3 w-3" />
                Anterior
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
                Següent
                <ArrowRight className="h-3 w-3" />
              </span>
              <span className="mt-2 font-display text-2xl text-[#161412] group-hover:text-[#8C2D1F]">
                {next.title}
              </span>
            </Link>
          )}
        </div>
      )}

      {featuredPoster && (
        <Lightbox
          images={[
            {
              src: featuredPoster.src,
              fullSrc: featuredPoster.fullSrc,
              alt: featuredPoster.alt || page.title,
            },
          ]}
          index={posterLb}
          onClose={() => setPosterLb(null)}
          onNavigate={setPosterLb}
        />
      )}
    </PageShell>
  );
}
