import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, Film, Image as ImageIcon } from 'lucide-react';
import { getConcursEditions, getPage } from '../lib/site';
import {
  EditorialReveal,
  FadeRise,
  InkRule,
  PageShell,
} from '../components/MotionPrimitives';

const ROMAN_MAP: Record<string, string> = {
  '/x-concurs-de-poesia-erotica/': 'X',
  '/copia-de-viii-concurs-de-poesia-erotica/': 'IX',
  '/viii-concurs-de-poesia-erotica/': 'VIII',
  '/vii-concurs-de-poesia-erotica/': 'VII',
  '/copia-de-v-concurs-de-poesia-erotica-dolot/': 'VI',
  '/copia-de-iv-concurs-de-poesia-erotica-dolot/': 'V',
  '/copia-de-iii-concurs-de-poesia-erotica-dolot/': 'IV',
  '/copia-de-ii-concurs-de-poesia-erotica-dolot/': 'III',
  '/copia-de-i-concurs-de-poesia-erotica-dolot/': 'II',
  '/i-concurs-de-poesia-erotica-dolot/': 'I',
};

export function ConcursHubPage() {
  const hub = getPage('/concurs-de-poesia-erotica/');
  const editions = getConcursEditions();
  const currentEdition = editions[0];

  const heroPhoto =
    hub?.coverImage ||
    'https://fotos.rapsodiaveusliteraries.com/imatges/2%20-%20FOTO%20POESIA%20ER%C3%92TICA%20-%20FEBRER.jpeg';

  return (
    <PageShell className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-8 sm:pt-14">
      {/* Header split */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <div className="font-mono-archival text-[11px] tracking-[0.22em] text-[#8C2D1F] uppercase">
            Certamen Literari · Olot · Edicions I — X
          </div>
          <h1 className="mt-3 font-display text-5xl leading-[0.94] text-[#161412] sm:text-7xl">
            <EditorialReveal>Concurs de Poesia</EditorialReveal>
            <EditorialReveal delay={0.1}>
              <span className="italic text-[#8C2D1F]">Eròtica d&apos;Olot</span>
            </EditorialReveal>
          </h1>
          <p className="mt-6 max-w-xl font-serif-editorial text-lg leading-relaxed text-[#35302B]">
            Deu edicions impulsant la creació poètica eròtica en llengua
            catalana. Consulta les bases del pròxim Xè Concurs i recorre
            l&apos;arxiu íntegre d&apos;edicions anteriors, recitals enregistrats
            i fotografies dels lliuraments de premis.
          </p>

          {currentEdition && (
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={currentEdition.path}
                className="inline-flex items-center gap-2 border border-[#161412] bg-[#161412] px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F4EFE6] uppercase transition-colors hover:border-[#8C2D1F] hover:bg-[#8C2D1F]"
              >
                <FileText className="h-4 w-4" />
                <span>Bases del Xè Concurs (14/02/2027)</span>
              </Link>
              <a
                href="https://fotos.rapsodiaveusliteraries.com/pdf/Bases_10e_concurs-poesia-erotica.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#161412] bg-[#FAF7F1] px-5 py-3.5 text-xs font-medium tracking-[0.16em] text-[#161412] uppercase transition-colors hover:bg-[#EAE2D3]"
              >
                <span>Descarregar PDF</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>

        <FadeRise delay={0.15} className="lg:col-span-5">
          <div className="border border-[#161412] bg-[#FAF7F1] p-3">
            <div className="aspect-[4/3] overflow-hidden border border-[#E4DCCD] bg-[#EAE2D3]">
              <img
                src={heroPhoto}
                alt="Concurs de Poesia Eròtica d'Olot"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between font-mono-archival text-[10px] tracking-wider text-[#585249] uppercase">
              <span>Lliurament de premis · Els Catòlics</span>
              <span>Febrer · Olot</span>
            </div>
          </div>
        </FadeRise>
      </div>

      <InkRule strong className="mt-14" />

      {/* All 10 editions archival index */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        {editions.map((ed, idx) => {
          const roman = ROMAN_MAP[ed.path] || String(editions.length - idx);
          const isLatest = idx === 0;
          return (
            <Link
              key={ed.path}
              to={ed.path}
              className={`group flex flex-col justify-between border p-6 transition-colors sm:p-7 ${
                isLatest
                  ? 'border-[#8C2D1F] bg-[#FAF7F1] hover:bg-[#EAE2D3]'
                  : 'border-[#D4CBB9] bg-[#FAF7F1] hover:border-[#161412]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-5xl leading-none text-[#8C2D1F]">
                      {roman}
                    </span>
                    <div>
                      {isLatest && (
                        <span className="mb-1 inline-block border border-[#8C2D1F] px-2 py-0.5 font-mono-archival text-[9px] tracking-widest text-[#8C2D1F] uppercase">
                          Pròxima Edició · 14/02/2027
                        </span>
                      )}
                      <h2 className="font-display text-2xl leading-tight text-[#161412] group-hover:text-[#8C2D1F] sm:text-3xl">
                        {ed.title}
                      </h2>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#847C70] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8C2D1F]" />
                </div>

                {ed.excerpt && (
                  <p className="mt-4 line-clamp-3 font-serif-editorial text-sm leading-relaxed text-[#585249]">
                    {ed.excerpt}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#E4DCCD] pt-3.5 font-mono-archival text-[10px] tracking-wider text-[#847C70] uppercase">
                {ed.hasPdf && (
                  <span className="inline-flex items-center gap-1 text-[#8C2D1F]">
                    <FileText className="h-3 w-3" />
                    Bases PDF
                  </span>
                )}
                {ed.videoCount > 0 && (
                  <span className="inline-flex items-center gap-1 text-[#8C2D1F]">
                    <Film className="h-3 w-3" />
                    {ed.videoCount} vídeo{ed.videoCount > 1 ? 's' : ''}
                  </span>
                )}
                {ed.imageCount > 0 && (
                  <span className="inline-flex items-center gap-1">
                    <ImageIcon className="h-3 w-3" />
                    {ed.imageCount} imatges
                  </span>
                )}
                <span className="ml-auto text-[#161412] group-hover:text-[#8C2D1F]">
                  Obrir edició →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </PageShell>
  );
}
