import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Expand, FileText, Play } from 'lucide-react';
import type { ContentItem, ImageBlock, SectionBlock } from '../types/site';
import { Lightbox } from './Lightbox';
import type { LightboxImage } from './Lightbox';

interface RichContentProps {
  sections: SectionBlock[];
  skipFirstH1?: boolean;
  skipFirstImageSrc?: string | null;
  skipLinkPaths?: Set<string>;
}

function renderTextWithLinks(
  text: string,
  links?: { text: string; href: string }[]
) {
  if (!links || links.length === 0) return text;
  // Simple clean rendering: if text equals the single link text, wrap it
  if (links.length === 1 && text.trim() === links[0].text.trim()) {
    const l = links[0];
    const isExt = l.href.startsWith('http') || l.href.startsWith('mailto:');
    return isExt ? (
      <a
        href={l.href}
        target={l.href.startsWith('http') ? '_blank' : undefined}
        rel={l.href.startsWith('http') ? 'noreferrer' : undefined}
        className="text-[#8C2D1F] underline decoration-[#8C2D1F]/40 underline-offset-4 transition-colors hover:decoration-[#8C2D1F]"
      >
        {l.text}
      </a>
    ) : (
      <Link
        to={l.href}
        className="text-[#8C2D1F] underline decoration-[#8C2D1F]/40 underline-offset-4 transition-colors hover:decoration-[#8C2D1F]"
      >
        {l.text}
      </Link>
    );
  }

  // Replace inline occurrences cleanly
  let parts: (string | { text: string; href: string })[] = [text];
  for (const l of links) {
    if (!l.text) continue;
    const nextParts: typeof parts = [];
    for (const part of parts) {
      if (typeof part !== 'string') {
        nextParts.push(part);
        continue;
      }
      const idx = part.indexOf(l.text);
      if (idx === -1) {
        nextParts.push(part);
      } else {
        if (idx > 0) nextParts.push(part.slice(0, idx));
        nextParts.push(l);
        if (idx + l.text.length < part.length) {
          nextParts.push(part.slice(idx + l.text.length));
        }
      }
    }
    parts = nextParts;
  }

  return (
    <>
      {parts.map((p, i) => {
        if (typeof p === 'string') return <span key={i}>{p}</span>;
        const isExt = p.href.startsWith('http') || p.href.startsWith('mailto:');
        return isExt ? (
          <a
            key={i}
            href={p.href}
            target={p.href.startsWith('http') ? '_blank' : undefined}
            rel={p.href.startsWith('http') ? 'noreferrer' : undefined}
            className="text-[#8C2D1F] underline decoration-[#8C2D1F]/40 underline-offset-4 transition-colors hover:decoration-[#8C2D1F]"
          >
            {p.text}
          </a>
        ) : (
          <Link
            key={i}
            to={p.href}
            className="text-[#8C2D1F] underline decoration-[#8C2D1F]/40 underline-offset-4 transition-colors hover:decoration-[#8C2D1F]"
          >
            {p.text}
          </Link>
        );
      })}
    </>
  );
}

export function RichContent({
  sections,
  skipFirstH1 = true,
  skipFirstImageSrc = null,
  skipLinkPaths,
}: RichContentProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Flatten items and group consecutive images into crisp photo galleries
  const { groupedBlocks, allLightboxImages } = useMemo(() => {
    let skippedH1 = !skipFirstH1;
    let skippedHeroImg = !skipFirstImageSrc;

    const flat: ContentItem[] = [];
    for (const sec of sections) {
      for (const item of sec.items) {
        if (item.type === 'h1' && !skippedH1) {
          skippedH1 = true;
          continue;
        }
        if (
          item.type === 'image' &&
          !skippedHeroImg &&
          item.src === skipFirstImageSrc
        ) {
          skippedHeroImg = true;
          continue;
        }
        if (
          item.type === 'link' &&
          skipLinkPaths &&
          skipLinkPaths.has(item.href)
        ) {
          continue;
        }
        flat.push(item);
      }
    }

    const lbImages: LightboxImage[] = [];
    const groups: (
      | { kind: 'single'; item: ContentItem }
      | { kind: 'gallery'; images: (ImageBlock & { lbIndex: number })[] }
      | { kind: 'links'; links: Extract<ContentItem, { type: 'link' }>[] }
    )[] = [];

    for (const item of flat) {
      if (item.type === 'image') {
        const lbIndex = lbImages.length;
        lbImages.push({
          src: item.src,
          fullSrc: item.fullSrc,
          alt: item.alt,
        });
        const prev = groups[groups.length - 1];
        if (prev && prev.kind === 'gallery') {
          prev.images.push({ ...item, lbIndex });
        } else {
          groups.push({ kind: 'gallery', images: [{ ...item, lbIndex }] });
        }
      } else if (item.type === 'link') {
        const prev = groups[groups.length - 1];
        if (prev && prev.kind === 'links') {
          prev.links.push(item);
        } else {
          groups.push({ kind: 'links', links: [item] });
        }
      } else {
        groups.push({ kind: 'single', item });
      }
    }

    return { groupedBlocks: groups, allLightboxImages: lbImages };
  }, [sections, skipFirstH1, skipFirstImageSrc, skipLinkPaths]);

  const isSectionKicker = (txt: string) => {
    const clean = txt.replace(/[:\s]+$/g, '').trim();
    return (
      clean.length > 2 &&
      clean.length < 44 &&
      clean === clean.toUpperCase() &&
      /[A-ZÀ-Ú]/.test(clean)
    );
  };

  return (
    <>
      <div className="space-y-6">
        {groupedBlocks.map((group, gi) => {
          if (group.kind === 'gallery') {
            const count = group.images.length;
            const gridCols =
              count === 1
                ? 'grid-cols-1 max-w-2xl'
                : count === 2
                  ? 'grid-cols-1 sm:grid-cols-2'
                  : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

            return (
              <div key={gi} className={`grid gap-4 pt-2 ${gridCols}`}>
                {group.images.map((img, ii) => (
                  <figure
                    key={ii}
                    className="group relative overflow-hidden border border-[#D4CBB9] bg-[#FAF7F1]"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(img.lbIndex)}
                      className="relative block w-full overflow-hidden text-left"
                    >
                      <img
                        src={img.src}
                        alt={img.alt || 'Imatge de Rapsòdia Veus Literàries'}
                        loading="lazy"
                        className={`w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                          count === 1 ? 'max-h-[620px] object-contain bg-[#EAE2D3]/40' : 'aspect-[4/3]'
                        }`}
                      />
                      <span className="absolute right-3 bottom-3 flex items-center gap-1.5 border border-[#161412] bg-[#FAF7F1]/95 px-2.5 py-1 font-mono-archival text-[10px] tracking-wider text-[#161412] uppercase opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <Expand className="h-3 w-3" />
                        <span>Ampliar</span>
                      </span>
                    </button>
                    {img.alt && (
                      <figcaption className="border-t border-[#E4DCCD] px-3.5 py-2 font-serif-editorial text-xs italic text-[#585249]">
                        {img.alt}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            );
          }

          if (group.kind === 'links') {
            return (
              <div key={gi} className="flex flex-wrap gap-3 pt-2">
                {group.links.map((lnk, li) => {
                  const className = lnk.isButton
                    ? 'group inline-flex items-center gap-2 border border-[#161412] bg-[#FAF7F1] px-4 py-2.5 text-sm font-medium text-[#161412] transition-colors hover:bg-[#161412] hover:text-[#F4EFE6]'
                    : 'group inline-flex items-center gap-1.5 text-sm text-[#8C2D1F] underline underline-offset-4 hover:text-[#161412]';
                  return lnk.external ? (
                    <a
                      key={li}
                      href={lnk.href}
                      target={lnk.href.startsWith('http') ? '_blank' : undefined}
                      rel={lnk.href.startsWith('http') ? 'noreferrer' : undefined}
                      className={className}
                    >
                      <span>{lnk.text}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <Link key={li} to={lnk.href} className={className}>
                      <span>{lnk.text}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  );
                })}
              </div>
            );
          }

          const item = group.item;
          switch (item.type) {
            case 'h1':
              return (
                <h2
                  key={gi}
                  className="pt-4 font-display text-3xl leading-tight text-[#161412] sm:text-4xl"
                >
                  {renderTextWithLinks(item.text, item.links)}
                </h2>
              );
            case 'h2':
              return (
                <h2
                  key={gi}
                  className="border-b border-[#D4CBB9] pb-2 pt-5 font-display text-3xl leading-tight text-[#161412]"
                >
                  {renderTextWithLinks(item.text, item.links)}
                </h2>
              );
            case 'h3':
              return (
                <h3
                  key={gi}
                  className="pt-2 font-serif-editorial text-xl leading-relaxed text-[#161412]"
                >
                  {renderTextWithLinks(item.text, item.links)}
                </h3>
              );
            case 'h4':
              return (
                <h4
                  key={gi}
                  className="font-mono-archival text-xs tracking-[0.18em] text-[#8C2D1F] uppercase"
                >
                  {renderTextWithLinks(item.text, item.links)}
                </h4>
              );
            case 'blockquote':
              return (
                <blockquote
                  key={gi}
                  className="border-l-2 border-[#8C2D1F] pl-5 font-serif-editorial text-lg italic leading-relaxed text-[#3D3831]"
                >
                  {renderTextWithLinks(item.text, item.links)}
                </blockquote>
              );
            case 'p':
              if (isSectionKicker(item.text)) {
                return (
                  <div
                    key={gi}
                    className="flex items-center gap-3 pt-4 font-mono-archival text-[11px] font-medium tracking-[0.2em] text-[#8C2D1F] uppercase"
                  >
                    <span>{item.text.replace(/:$/, '')}</span>
                    <span className="h-px flex-1 bg-[#D4CBB9]" />
                  </div>
                );
              }
              return (
                <p
                  key={gi}
                  className="font-serif-editorial text-[17px] leading-[1.78] text-[#2A2622]"
                >
                  {renderTextWithLinks(item.text, item.links)}
                </p>
              );
            case 'list': {
              const ListTag = item.ordered ? 'ol' : 'ul';
              return (
                <ListTag
                  key={gi}
                  className={`space-y-2 pl-5 font-serif-editorial text-[17px] leading-relaxed text-[#2A2622] ${
                    item.ordered ? 'list-decimal' : 'list-disc'
                  }`}
                >
                  {item.items.map((li, idx) => (
                    <li key={idx}>{li}</li>
                  ))}
                </ListTag>
              );
            }
            case 'video':
              return (
                <div
                  key={gi}
                  className="overflow-hidden border border-[#161412] bg-[#171513]"
                >
                  <div className="flex items-center justify-between border-b border-[#2F2B26] px-4 py-2 font-mono-archival text-[10px] tracking-widest text-[#B5AC9C] uppercase">
                    <span className="inline-flex items-center gap-1.5">
                      <Play className="h-3 w-3 text-[#C46657]" />
                      Registre Audiovisual
                    </span>
                    <span>MP4</span>
                  </div>
                  <video
                    controls
                    preload="metadata"
                    className="max-h-[540px] w-full bg-black"
                  >
                    {item.sources.map((src, si) => (
                      <source key={si} src={src} type="video/mp4" />
                    ))}
                  </video>
                </div>
              );
            case 'audio':
              return (
                <div
                  key={gi}
                  className="border border-[#D4CBB9] bg-[#FAF7F1] p-4"
                >
                  <audio controls className="w-full">
                    {item.sources.map((src, si) => (
                      <source key={si} src={src} />
                    ))}
                  </audio>
                </div>
              );
            case 'iframe':
              if (item.kind === 'pdf') {
                const cleanPdf = item.src.split('#')[0];
                return (
                  <div
                    key={gi}
                    className="border border-[#161412] bg-[#FAF7F1]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4CBB9] px-4 py-3">
                      <span className="inline-flex items-center gap-2 font-mono-archival text-xs tracking-wider text-[#161412] uppercase">
                        <FileText className="h-4 w-4 text-[#8C2D1F]" />
                        Document PDF · Bases Oficials
                      </span>
                      <a
                        href={cleanPdf}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 border border-[#161412] bg-[#161412] px-3 py-1 font-mono-archival text-[11px] tracking-wider text-[#F4EFE6] uppercase transition-colors hover:bg-[#8C2D1F] hover:border-[#8C2D1F]"
                      >
                        <span>Obrir / Descarregar PDF</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                    <iframe
                      src={item.src}
                      title={item.title || 'Document PDF'}
                      className="h-[680px] w-full bg-white"
                    />
                  </div>
                );
              }
              return (
                <div
                  key={gi}
                  className="overflow-hidden border border-[#161412] bg-[#171513]"
                >
                  <div className="flex items-center justify-between border-b border-[#2F2B26] px-4 py-2 font-mono-archival text-[10px] tracking-widest text-[#B5AC9C] uppercase">
                    <span className="inline-flex items-center gap-1.5">
                      <Play className="h-3 w-3 text-[#C46657]" />
                      Arxiu de Vídeo ·{' '}
                      {item.kind === 'vimeo' ? 'Vimeo' : 'YouTube'}
                    </span>
                  </div>
                  <div className="aspect-video w-full">
                    <iframe
                      src={item.src}
                      title={item.title || 'Vídeo del recital'}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                      className="h-full w-full border-0"
                    />
                  </div>
                </div>
              );
            default:
              return null;
          }
        })}
      </div>

      <Lightbox
        images={allLightboxImages}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </>
  );
}
