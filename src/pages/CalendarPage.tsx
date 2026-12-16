import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
} from 'lucide-react';
import { siteData } from '../lib/site';
import type { CalendarEvent } from '../types/site';
import {
  EDITORIAL_EASE,
  EditorialReveal,
  InkRule,
  PageShell,
} from '../components/MotionPrimitives';

const MONTHS = [
  'Gener',
  'Febrer',
  'Març',
  'Abril',
  'Maig',
  'Juny',
  'Juliol',
  'Agost',
  'Setembre',
  'Octubre',
  'Novembre',
  'Desembre',
];

const WEEKDAYS = ['Dl', 'Dt', 'Dc', 'Dj', 'Dv', 'Ds', 'Dg'];

export function CalendarPage() {
  const events = siteData.calendarEvents;

  // Start on December 2026 or the next upcoming event month
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11); // 0-indexed: 11 = December 2026
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(
    events[events.length - 1] || null
  );

  const eventsByKey = useMemo(() => {
    const map = new Map<string, CalendarEvent>();
    for (const ev of events) {
      map.set(`${ev.year}-${ev.month}-${ev.day}`, ev);
    }
    return map;
  }, [events]);

  const calendarCells = useMemo(() => {
    const rawFirst = new Date(viewYear, viewMonth, 1).getDay();
    const offset = rawFirst === 0 ? 6 : rawFirst - 1;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: (number | null)[] = [];
    for (let i = 0; i < offset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    return cells;
  }, [viewYear, viewMonth]);

  const moveMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const jumpToEvent = (ev: CalendarEvent) => {
    setViewYear(ev.year);
    setViewMonth(ev.month);
    setSelectedEvent(ev);
  };

  return (
    <PageShell className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-8 sm:pt-14">
      <div className="max-w-3xl">
        <div className="font-mono-archival text-[11px] tracking-[0.22em] text-[#8C2D1F] uppercase">
          Agenda · Centre «Els Catòlics» d&apos;Olot
        </div>
        <h1 className="mt-3 font-display text-5xl leading-[0.95] text-[#161412] sm:text-7xl">
          <EditorialReveal>Calendari d&apos;Esdeveniments</EditorialReveal>
        </h1>
        <p className="mt-5 font-serif-editorial text-lg leading-relaxed text-[#585249]">
          Programació de recitals poètics, musicals i certàmens literaris de
          Rapsòdia Veus Literàries. Selecciona una data marcada per consultar-ne
          els detalls i accedir directament a la pàgina de l&apos;esdeveniment.
        </p>
      </div>

      <InkRule strong className="mt-10" />

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Monthly Calendar Grid */}
        <div className="lg:col-span-6">
          <div className="border border-[#161412] bg-[#FAF7F1] p-5 sm:p-7">
            <div className="flex items-center justify-between border-b border-[#D4CBB9] pb-4">
              <button
                type="button"
                onClick={() => moveMonth(-1)}
                aria-label="Mes anterior"
                className="border border-[#D4CBB9] p-2 transition-colors hover:border-[#161412] hover:bg-[#161412] hover:text-[#F4EFE6]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="font-display text-3xl text-[#161412]">
                {MONTHS[viewMonth]} {viewYear}
              </div>
              <button
                type="button"
                onClick={() => moveMonth(1)}
                aria-label="Mes següent"
                className="border border-[#D4CBB9] p-2 transition-colors hover:border-[#161412] hover:bg-[#161412] hover:text-[#F4EFE6]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-7 gap-1 text-center">
              {WEEKDAYS.map((wd) => (
                <div
                  key={wd}
                  className="py-2 font-mono-archival text-[10px] tracking-widest text-[#847C70] uppercase"
                >
                  {wd}
                </div>
              ))}
              {calendarCells.map((day, idx) => {
                if (day === null) {
                  return <div key={`empty-${idx}`} className="aspect-square" />;
                }
                const ev = eventsByKey.get(`${viewYear}-${viewMonth}-${day}`);
                const isSelected =
                  selectedEvent &&
                  selectedEvent.year === viewYear &&
                  selectedEvent.month === viewMonth &&
                  selectedEvent.day === day;

                return (
                  <button
                    key={day}
                    type="button"
                    disabled={!ev}
                    onClick={() => ev && setSelectedEvent(ev)}
                    className={`relative flex aspect-square flex-col items-center justify-center border font-mono-archival text-xs transition-colors ${
                      isSelected
                        ? 'border-[#8C2D1F] bg-[#8C2D1F] font-semibold text-[#F4EFE6]'
                        : ev
                          ? 'border-[#161412] bg-[#EAE2D3] font-semibold text-[#161412] hover:bg-[#161412] hover:text-[#F4EFE6]'
                          : 'border-transparent text-[#847C70]'
                    }`}
                  >
                    <span>{day}</span>
                    {ev && !isSelected && (
                      <span className="mt-0.5 h-1 w-1 rounded-full bg-[#8C2D1F]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Selected Event Card inside calendar column */}
            <AnimatePresence mode="wait">
              {selectedEvent && (
                <motion.div
                  key={selectedEvent.date}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                  className="mt-6 border-t border-[#161412] pt-5"
                >
                  <div className="font-mono-archival text-[10px] tracking-[0.2em] text-[#8C2D1F] uppercase">
                    Sessió Seleccionada · {selectedEvent.dayLabel}
                  </div>
                  <h2 className="mt-1.5 font-display text-3xl text-[#161412]">
                    {selectedEvent.title}
                  </h2>
                  <p className="mt-1 font-serif-editorial text-base italic text-[#585249]">
                    {selectedEvent.subtitle}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-4 font-mono-archival text-[11px] text-[#585249]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#8C2D1F]" />
                      {selectedEvent.time}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#8C2D1F]" />
                      {selectedEvent.venue}
                    </span>
                  </div>
                  <Link
                    to={selectedEvent.pagePath}
                    className="mt-5 inline-flex items-center gap-2 border border-[#161412] bg-[#161412] px-4 py-2.5 font-mono-archival text-[11px] tracking-widest text-[#F4EFE6] uppercase transition-colors hover:border-[#8C2D1F] hover:bg-[#8C2D1F]"
                  >
                    <span>Veure fitxa del recital</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Full Chronological Agenda List */}
        <div className="lg:col-span-6">
          <div className="mb-4 font-mono-archival text-[11px] tracking-[0.2em] text-[#847C70] uppercase">
            Totes les dates programades ({events.length})
          </div>
          <div className="divide-y divide-[#D4CBB9] border-t border-b border-[#161412]">
            {[...events].reverse().map((ev) => {
              const isSelected = selectedEvent?.date === ev.date;
              return (
                <div
                  key={ev.date}
                  onClick={() => jumpToEvent(ev)}
                  className={`group flex cursor-pointer items-center justify-between gap-4 px-3 py-4 transition-colors ${
                    isSelected ? 'bg-[#EAE2D3]' : 'hover:bg-[#FAF7F1]'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-16 shrink-0 border border-[#D4CBB9] bg-[#FAF7F1] py-1.5 text-center">
                      <div className="font-mono-archival text-[9px] tracking-wider text-[#8C2D1F] uppercase">
                        {MONTHS[ev.month].slice(0, 3)} {ev.year}
                      </div>
                      <div className="font-display text-2xl leading-none text-[#161412]">
                        {String(ev.day).padStart(2, '0')}
                      </div>
                    </div>
                    <div>
                      <div className="font-display text-2xl leading-tight text-[#161412] group-hover:text-[#8C2D1F]">
                        {ev.title}
                      </div>
                      <div className="mt-0.5 font-serif-editorial text-sm text-[#585249]">
                        {ev.subtitle}
                      </div>
                      <div className="mt-1 font-mono-archival text-[10px] text-[#847C70]">
                        {ev.time} · {ev.venue}
                      </div>
                    </div>
                  </div>
                  <Link
                    to={ev.pagePath}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Obrir ${ev.title}`}
                    className="shrink-0 border border-[#D4CBB9] p-2 text-[#585249] transition-colors hover:border-[#161412] hover:bg-[#161412] hover:text-[#F4EFE6]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
