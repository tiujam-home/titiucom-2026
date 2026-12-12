// Two languages: Finnish at /, English at /en/. The language comes from the URL, so shared
// components need no props: const { lang, tr } = useLang(Astro.url);
// Text lives next to its translation in the markup: tr('suomeksi', 'in English').
export type Lang = 'fi' | 'en';
export type Tr = <T>(fi: T, en: T) => T;

export const useLang = (url: URL) => {
  const lang: Lang = /^\/en(\/|$)/.test(url.pathname) ? 'en' : 'fi';
  const tr: Tr = (fi, en) => (lang === 'en' ? en : fi);
  return { lang, tr };
};

// Every page in both languages. Case pages are keyed by their slug in data/cases.ts.
const routes: Record<string, Record<Lang, string>> = {
  home: { fi: '/', en: '/en/' },
  diy: { fi: '/tee-se-itse', en: '/en/diy' },
  pelinappula: { fi: '/tyonaytteet/pelinappula', en: '/en/work/pelinappula' },
  'kansan-budjetti': { fi: '/tyonaytteet/kansan-budjetti', en: '/en/work/peoples-budget' },
  e21: { fi: '/tyonaytteet/e21', en: '/en/work/e21' },
  'ystavyyden-majatalo': { fi: '/tyonaytteet/ystavyyden-majatalo', en: '/en/work/friendship-inn' },
  logot: { fi: '/tyonaytteet/logot', en: '/en/work/logos' },
};

export const route = (key: string, lang: Lang) => routes[key][lang];

const trim = (path: string) => path.replace(/\/+$/, '');

/** The given page's address in both languages (falls back to the home pages). */
export const alternates = (url: URL) => {
  const here = trim(url.pathname);
  return Object.values(routes).find((r) => trim(r.fi) === here || trim(r.en) === here) ?? routes.home;
};
