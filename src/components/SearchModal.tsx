import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  searchPages,
  getSeasons,
  getConcursEditions,
  siteData,
} from '../lib/site';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => searchPages(query).slice(0, 18), [query]);
  const quickLinks = useMemo(() => {
    const seasons = getSeasons().slice(0, 3);
    const concurs = getConcursEditions().slice(0, 2);
    return [...concurs, ...seasons];
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#161412]/70 px-4 pt-16 sm:pt-24"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl border border-[#161412] bg-[#FAF7F1] text-[#161412]"
          >
            {/* Input row */}
            <div className="flex items-center gap-3 border-b border-[#D4CBB9] px-5 py-4">
              <Search className="h-4 w-4 shrink-0 text-[#8C2D1F]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cerca poetes, recitals, temporades, concursos..."
                className="w-full bg-transparent font-serif-editorial text-lg text-[#161412] placeholder-[#847C70] outline-none"
              />
              <button
                onClick={onClose}
                aria-label="Tancar cerca"
                className="p-1 text-[#585249] transition-colors hover:text-[#161412]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="max-h-[60vh] overflow-y-auto px-5 py-4">
              {query.trim() === '' ? (
                <div>
                  <p className="mb-3 font-mono-archival text-[11px] tracking-widest text-[#847C70] uppercase">
                    Accessos destacats · {Object.keys(siteData.pages).length} pàgines indexades
                  </p>
                  <div className="divide-y divide-[#E4DCCD]">
                    {quickLinks.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={onClose}
                        className="group flex items-center justify-between py-3 transition-colors hover:text-[#8C2D1F]"
                      >
                        <div>
                          <div className="font-display text-2xl leading-tight">
                            {item.title}
                          </div>
                          {item.seasonLabel && (
                            <div className="font-mono-archival text-[11px] text-[#847C70]">
                              {item.seasonLabel}
                            </div>
                          )}
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-[#847C70] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8C2D1F]" />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : results.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="font-display text-2xl text-[#161412]">
                    Cap coincidència per «{query}»
                  </p>
                  <p className="mt-1 text-sm text-[#585249]">
                    Prova amb noms com Ferrater, Pessoa, Anne Carson, Bashō,
                    Magmàtica o Eròtica.
                  </p>
                </div>
              ) : (
                <div>
                  <p className="mb-3 font-mono-archival text-[11px] tracking-widest text-[#847C70] uppercase">
                    {results.length}{' '}
                    {results.length === 1 ? 'resultat' : 'resultats'}
                  </p>
                  <div className="divide-y divide-[#E4DCCD]">
                    {results.map((page) => (
                      <Link
                        key={page.path}
                        to={page.path}
                        onClick={onClose}
                        className="group flex items-start justify-between gap-4 py-3.5 transition-colors hover:text-[#8C2D1F]"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span className="font-display text-2xl leading-tight">
                              {page.title}
                            </span>
                            {page.seasonLabel && (
                              <span className="font-mono-archival text-[10px] tracking-wider text-[#8C2D1F] uppercase">
                                {page.seasonLabel}
                              </span>
                            )}
                          </div>
                          {page.excerpt && (
                            <p className="mt-1 line-clamp-1 font-serif-editorial text-sm text-[#585249]">
                              {page.excerpt}
                            </p>
                          )}
                        </div>
                        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#847C70] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8C2D1F]" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#D4CBB9] bg-[#F4EFE6] px-5 py-2.5 font-mono-archival text-[10px] tracking-wider text-[#847C70] uppercase">
              <span>Arxiu Rapsòdia Veus Literàries · 2004—2027</span>
              <span>ESC per tancar</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
