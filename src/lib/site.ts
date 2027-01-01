import rawData from '../data/siteData.json';
import type { PageData, SiteBundle } from '../types/site';

export function resolveAsset(url: string | null | undefined): string {
  if (!url) return '';
  if (
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('data:')
  ) {
    return url;
  }
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanUrl = url.startsWith('/') ? url.slice(1) : url;
  return `${cleanBase}${cleanUrl}`;
}

function hydrateSiteBundle(bundle: SiteBundle): SiteBundle {
  const hydratedPages: Record<string, PageData> = {};
  for (const [key, page] of Object.entries(bundle.pages)) {
    hydratedPages[key] = {
      ...page,
      coverImage: page.coverImage ? resolveAsset(page.coverImage) : null,
      sections: page.sections.map((sec) => ({
        bgImages: sec.bgImages.map((bg) => resolveAsset(bg)),
        items: sec.items.map((item) =>
          item.type === 'image'
            ? {
                ...item,
                src: resolveAsset(item.src),
                fullSrc: resolveAsset(item.fullSrc),
              }
            : item
        ),
      })),
    };
  }
  return {
    ...bundle,
    logoUrl: resolveAsset(bundle.logoUrl),
    pages: hydratedPages,
  };
}

export const siteData = hydrateSiteBundle(rawData as unknown as SiteBundle);

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return cleaned.endsWith('/') ? cleaned : `${cleaned}/`;
}

export function getPage(pathname: string): PageData | null {
  const key = normalizePath(pathname);
  return siteData.pages[key] ?? null;
}

export function getAllPages(): PageData[] {
  return Object.values(siteData.pages);
}

export function getSeasons(): PageData[] {
  const queFem = siteData.navTree.find((n) => n.href === '/que-fem/');
  if (!queFem) return [];
  return queFem.children
    .map((c) => siteData.pages[c.href])
    .filter((p): p is PageData => Boolean(p));
}

export function getConcursEditions(): PageData[] {
  const concurs = siteData.navTree.find(
    (n) => n.href === '/concurs-de-poesia-erotica/'
  );
  if (!concurs) return [];
  return concurs.children
    .map((c) => siteData.pages[c.href])
    .filter((p): p is PageData => Boolean(p));
}

export function getRecursiveChildren(path: string): PageData[] {
  const page = getPage(path);
  if (!page) return [];
  const results: PageData[] = [];
  const seen = new Set<string>();
  const visit = (paths: string[]) => {
    for (const p of paths) {
      const child = siteData.pages[p];
      if (child && !seen.has(child.path)) {
        seen.add(child.path);
        results.push(child);
        if (child.childrenPaths.length > 0) {
          visit(child.childrenPaths);
        }
      }
    }
  };
  visit(page.childrenPaths);
  return results;
}

export function getSeasonActs(seasonPath: string): PageData[] {
  return getRecursiveChildren(seasonPath).filter(
    (p) => p.category !== 'season'
  );
}

export function getSiblingNavigation(page: PageData): {
  prev: PageData | null;
  next: PageData | null;
} {
  if (!page.parentPath) return { prev: null, next: null };
  const parent = siteData.pages[page.parentPath];
  if (!parent) return { prev: null, next: null };
  const siblings = parent.childrenPaths
    .map((p) => siteData.pages[p])
    .filter((p): p is PageData => Boolean(p));
  const idx = siblings.findIndex((s) => s.path === page.path);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? siblings[idx - 1] : null,
    next: idx < siblings.length - 1 ? siblings[idx + 1] : null,
  };
}

export function searchPages(query: string): PageData[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return getAllPages()
    .filter((page) => {
      if (page.path === '/philippe-jaccottet/') return false;
      if (page.title.toLowerCase().includes(q)) return true;
      if (page.seasonLabel.toLowerCase().includes(q)) return true;
      if (page.excerpt.toLowerCase().includes(q)) return true;
      for (const sec of page.sections) {
        for (const item of sec.items) {
          if ('text' in item && item.text.toLowerCase().includes(q)) {
            return true;
          }
        }
      }
      return false;
    })
    .sort((a, b) => {
      const aTitle = a.title.toLowerCase().includes(q) ? 0 : 1;
      const bTitle = b.title.toLowerCase().includes(q) ? 0 : 1;
      return aTitle - bTitle;
    });
}
