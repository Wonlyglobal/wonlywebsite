const LOCALE_PREFIX = /^\/(ar|es|fr|pt|ru)(?=\/|$)/;
const routeKey = (path) => path.replace(/\/+$/, '') || '/';

export function articleLinkPaths(sitemap) {
  return Array.from(sitemap.matchAll(/<loc>https:\/\/www\.wonlyglobal\.com([^<]+)<\/loc>/g), ([, path]) => routeKey(path));
}

export function resolveArticleHref(href, locale, publishedPaths) {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const suffixStart = href.search(/[?#]/);
  const path = routeKey(suffixStart === -1 ? href : href.slice(0, suffixStart));
  const suffix = suffixStart === -1 ? '' : href.slice(suffixStart);
  const explicitLocale = path.match(LOCALE_PREFIX)?.[1];
  const base = explicitLocale ? routeKey(path.replace(LOCALE_PREFIX, '')) : path;
  const targetLocale = explicitLocale ?? locale;
  const localizedPath = targetLocale === 'en' ? base : routeKey(`/${targetLocale}${base}`);
  const target = publishedPaths.has(localizedPath) ? localizedPath : publishedPaths.has(base) ? base : '';
  if (!target) return href;
  return (target === '/' ? '/' : `${target}/`) + suffix;
}

export function withinArticleRouter(href, locale) {
  if (!href.startsWith('/') || href.startsWith('//')) return null;
  const prefix = locale === 'en' ? null : `/${locale}`;
  if (prefix) {
    return href.startsWith(`${prefix}/`) ? href.slice(prefix.length) : null;
  }
  return LOCALE_PREFIX.test(href) ? null : href;
}
