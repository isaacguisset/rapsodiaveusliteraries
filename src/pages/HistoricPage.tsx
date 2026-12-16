import { useMemo } from 'react';
import { getPage } from '../lib/site';
import {
  EditorialReveal,
  InkRule,
  PageShell,
} from '../components/MotionPrimitives';

interface YearChapter {
  year: string;
  entries: string[];
}

export function HistoricPage() {
  const page = getPage('/arxiu-historic/');

  const chapters = useMemo<YearChapter[]>(() => {
    if (!page) return [];
    const rawParagraphs: string[] = [];
    for (const s of page.sections) {
      for (const it of s.items) {
        if (
          (it.type === 'p' ||
            it.type === 'h2' ||
            it.type === 'h3' ||
            it.type === 'h4') &&
          it.text.trim()
        ) {
          rawParagraphs.push(it.text.trim());
        }
      }
    }

    const grouped: YearChapter[] = [];
    let currentYear = '2004';

    const pushEntry = (year: string, text: string) => {
      let ch = grouped.find((g) => g.year === year);
      if (!ch) {
        ch = { year, entries: [] };
        grouped.push(ch);
      }
      ch.entries.push(text);
    };

    for (const p of rawParagraphs) {
      // Standalone year heading like "2010" or "2011" or "Any 2012"
      const pureYear = p.match(/^(?:ANY\s+)?(20[0-2][0-9])$/i);
      if (pureYear) {
        currentYear = pureYear[1];
        if (!grouped.find((g) => g.year === currentYear)) {
          grouped.push({ year: currentYear, entries: [] });
        }
        continue;
      }

      // Detect year transitions mentioned near the start of a paragraph
      const leadYear = p
        .slice(0, 85)
        .match(/\b(200[4-9]|201[0-9]|202[0-6])\b/);
      if (leadYear) {
        const y = leadYear[1];
        if (Number(y) >= Number(currentYear) && Number(y) <= Number(currentYear) + 3) {
          currentYear = y;
        }
      }

      pushEntry(currentYear, p);
    }

    return grouped.filter((g) => g.entries.length > 0);
  }, [page]);

  return (
    <PageShell className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-8 sm:pt-14">
      <div className="max-w-3xl">
        <div className="font-mono-archival text-[11px] tracking-[0.22em] text-[#8C2D1F] uppercase">
          Memòria Viva · 2004 — Present
        </div>
        <h1 className="mt-3 font-display text-5xl leading-[0.95] text-[#161412] sm:text-7xl">
          <EditorialReveal>Arxiu Històric</EditorialReveal>
        </h1>
        <p className="mt-5 font-serif-editorial text-lg leading-relaxed text-[#585249]">
          Recull cronològic dels orígens i la trajectòria de Rapsòdia Veus
          Literàries: des del primer recital a Sant Andreu de Socarrats el 17
          d&apos;abril de 2004 fins a les lectures mensuals, els muntatges de
          Nadal i les nits de poesia a la Garrotxa.
        </p>
      </div>

      <InkRule strong className="mt-10" />

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Sticky Year Index */}
        <aside className="lg:col-span-3">
          <div className="sticky top-28 border border-[#D4CBB9] bg-[#FAF7F1] p-5">
            <div className="border-b border-[#E4DCCD] pb-2.5 font-mono-archival text-[10px] tracking-[0.2em] text-[#847C70] uppercase">
              Índex Cronològic
            </div>
            <nav className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {chapters.map((ch) => (
                <a
                  key={ch.year}
                  href={`#any-${ch.year}`}
                  className="flex items-center justify-between border border-[#E4DCCD] px-3 py-1.5 font-mono-archival text-xs text-[#161412] transition-colors hover:border-[#8C2D1F] hover:bg-[#EAE2D3] hover:text-[#8C2D1F] lg:border-0 lg:px-2"
                >
                  <span>{ch.year}</span>
                  <span className="hidden text-[10px] text-[#847C70] lg:inline">
                    {ch.entries.length}
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Chronicle Chapters */}
        <div className="space-y-16 lg:col-span-9">
          {chapters.map((ch) => (
            <section
              key={ch.year}
              id={`any-${ch.year}`}
              className="scroll-mt-28"
            >
              <div className="flex items-baseline gap-4 border-b border-[#161412] pb-3">
                <h2 className="font-display text-5xl leading-none text-[#8C2D1F] sm:text-6xl">
                  {ch.year}
                </h2>
                <span className="font-mono-archival text-[11px] tracking-widest text-[#847C70] uppercase">
                  {ch.entries.length}{' '}
                  {ch.entries.length === 1 ? 'entrada' : 'entrades'}
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {ch.entries.map((entry, idx) => (
                  <article
                    key={idx}
                    className="border-l border-[#D4CBB9] pl-5 transition-colors hover:border-[#8C2D1F]"
                  >
                    <p className="font-serif-editorial text-[17px] leading-[1.82] text-[#2A2622]">
                      {entry}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
