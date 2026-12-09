export function articleLinkPaths(sitemap: string): string[];
export function resolveArticleHref(href: string, locale: string, publishedPaths: ReadonlySet<string>): string;
export function withinArticleRouter(href: string, locale: string): string | null;
