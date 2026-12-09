import { Fragment, useEffect, useState, type ReactNode } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { useSeo, SITE_URL } from "@/lib/seo";
import { SiteHeader, SiteFooter, CtaBand, GOLD, GOLD_DEEP, DARK, MUTED, CHAMP_BG } from "@/lib/site-ui";
import { articleCategoryLabel, getArticle, relatedArticles, type Article } from "@/lib/articles";
import { resolveArticleHref, withinArticleRouter } from "@/lib/article-links.mjs";
import { cmsSupabase } from "@/cms/supabase";
import { useLocale, type Locale } from "@/lib/i18n";
import { ChevronRight, ArrowRight, Link2 } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
const UI:Partial<Record<Locale,Record<string,string>>>={ar:{home:"الرئيسية",insights:"الأخبار والرؤى",min:"دقائق قراءة"},fr:{home:"Accueil",insights:"Actualités et conseils",min:"min de lecture"},ru:{home:"Главная",insights:"Новости и аналитика",min:"мин чтения"},es:{home:"Inicio",insights:"Noticias y análisis",min:"min de lectura"},pt:{home:"Início",insights:"Notícias e insights",min:"min de leitura"}};

const ARTICLE_TOOLS = {
  en: { share: "Share article", related: "Related articles", copy: "Copy link", copied: "Link copied", link: "Article link" },
  ar: { share: "مشاركة المقال", related: "مقالات ذات صلة", copy: "نسخ الرابط", copied: "تم نسخ الرابط", link: "رابط المقال" },
  fr: { share: "Partager l’article", related: "Articles connexes", copy: "Copier le lien", copied: "Lien copié", link: "Lien de l’article" },
  ru: { share: "Поделиться статьёй", related: "Похожие статьи", copy: "Копировать ссылку", copied: "Ссылка скопирована", link: "Ссылка на статью" },
  es: { share: "Compartir artículo", related: "Artículos relacionados", copy: "Copiar enlace", copied: "Enlace copiado", link: "Enlace del artículo" },
  pt: { share: "Compartilhar artigo", related: "Artigos relacionados", copy: "Copiar link", copied: "Link copiado", link: "Link do artigo" },
} satisfies Record<Locale, Record<string, string>>;

function ArticleShare({ url, title, locale }: { url: string; title: string; locale: Locale }) {
  const labels = ARTICLE_TOOLS[locale];
  const [copyState, setCopyState] = useState<"idle" | "copied" | "manual">("idle");
  const encodedUrl = encodeURIComponent(url);
  const destinations = [
    { name: "LinkedIn", icon: FaLinkedinIn, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
    { name: "WhatsApp", icon: FaWhatsapp, href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
    { name: "Facebook", icon: FaFacebookF, href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
    { name: "X", icon: FaXTwitter, href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodeURIComponent(title)}` },
  ];
  const itemStyle = "inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-[#ded3bf] bg-white text-[#5e4827] hover:border-[#b69350] hover:bg-[#faf7f1] focus-visible:outline-[#755722] lg:size-9";

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopyState("copied");
    } catch {
      setCopyState("manual");
    }
  }

  return (
    <section aria-label={labels.share}>
      <h2 className="mb-3 text-sm font-semibold text-[#221f20]">{labels.share}</h2>
      <div className="flex flex-wrap gap-1.5 lg:gap-1">
        {destinations.map(({ name, href, icon: Icon }) => (
          <a key={name} className={itemStyle} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
            <Icon size={15} aria-hidden="true" />
          </a>
        ))}
        <button type="button" className={itemStyle} aria-label={labels.copy} title={labels.copy} onClick={copyLink}>
          <Link2 size={16} aria-hidden="true" />
        </button>
      </div>
      <div role="status" className={copyState === "copied" ? "mt-2 text-xs font-medium text-[#755722]" : "sr-only"}>
        {copyState === "copied" ? labels.copied : ""}
      </div>
      {copyState === "manual" && (
        <input className="mt-2 w-full rounded-md border border-[#ded3bf] px-2 py-1 text-sm" aria-label={labels.link} value={url} readOnly onFocus={(event) => event.currentTarget.select()} />
      )}
    </section>
  );
}

const publishedArticleTargets = new Set(__ARTICLE_LINK_PATHS__);

function ArticleLink({ href, locale, ...props }: Omit<React.ComponentPropsWithoutRef<"a">, "href"> & { href: string; locale: Locale }) {
  const destination = resolveArticleHref(href, locale, publishedArticleTargets);
  const to = withinArticleRouter(destination, locale);
  return to === null ? <a {...props} href={destination} /> : <Link {...props} to={to} />;
}

const renderInline = (text: string, locale: Locale): ReactNode[] => {
  const nodes: ReactNode[] = [];
  const token = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let cursor = 0;
  for (const match of text.matchAll(token)) {
    const index = match.index ?? 0;
    if (index > cursor) nodes.push(text.slice(cursor, index));
    const value = match[0];
    const link = value.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      nodes.push(<ArticleLink key={`${index}-${href}`} href={href} locale={locale} className="underline underline-offset-2 hover:no-underline" rel="noopener noreferrer">{label}</ArticleLink>);
    } else if (value.startsWith("**")) {
      nodes.push(<strong key={index} className="font-semibold">{value.slice(2, -2)}</strong>);
    } else {
      nodes.push(<em key={index}>{value.slice(1, -1)}</em>);
    }
    cursor = index + value.length;
  }
  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
};

const ArticlePage = () => {
  const {locale}=useLocale();const ui=UI[locale];const tr=(k:string,f:string)=>ui?.[k]??f;
  const { slug = "" } = useParams();
  const baseArticle = getArticle(slug,locale);
  const [article,setArticle]=useState<Article|undefined>(baseArticle);
  useEffect(()=>{setArticle(baseArticle);if(!baseArticle||!cmsSupabase||locale!=="en")return;let active=true;void cmsSupabase.from("cms_published_pages").select("published_content").eq("page_key",`article:${baseArticle.slug}`).maybeSingle().then(({data})=>{if(active&&data?.published_content)setArticle({...baseArticle,...(data.published_content as Partial<Article>),slug:baseArticle.slug})});return()=>{active=false}},[baseArticle,locale]);

  useSeo(
    article
      ? {
          title: article.seoTitle,
          description: article.description,
          path: `/insights/${article.slug}`,
          image: article.cover,
          type: "article",
          jsonLd: [
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: article.title,
              description: article.description,
              image: `${SITE_URL}${article.cover.replace(/^\.?\//, "/")}`,
              datePublished: article.date,
              dateModified: article.modifiedDate || article.date,
              keywords: article.keywords.join(", "),
              articleSection: article.category,
              inLanguage: locale,
              author: { "@type": "Organization", name: "WONLY" },
              publisher: {
                "@type": "Organization",
                name: "WONLY",
                logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon-256.png` },
              },
              mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${locale === "en" ? "" : `/${locale}`}/insights/${article.slug}/` },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: tr("home", "Home"), item: `${SITE_URL}${locale === "en" ? "/" : `/${locale}/`}` },
                { "@type": "ListItem", position: 2, name: tr("insights", "News & Insights"), item: `${SITE_URL}${locale === "en" ? "" : `/${locale}`}/insights/` },
                { "@type": "ListItem", position: 3, name: article.title, item: `${SITE_URL}${locale === "en" ? "" : `/${locale}`}/insights/${article.slug}/` },
              ],
            },
          ],
        }
      : { title: "News & Insights | WONLY", description: "WONLY News & Insights.", path: "/insights" }
  );

  if (!article) return <Navigate to="/insights" replace />;

  const related = relatedArticles(article.slug, 5, locale, true);
  const labels = ARTICLE_TOOLS[locale];
  const categoryLabel = articleCategoryLabel(article.category, locale);
  const articleUrl = `${SITE_URL}${locale === "en" ? "" : `/${locale}`}/insights/${article.slug}/`;

  return (
    <div style={{ background: "#fff" }}>
      <SiteHeader />

      <main>
        <section className="px-[7vw] pb-9 pt-28 md:pt-36" style={{ background: CHAMP_BG }}>
          <div className="mx-auto max-w-[1250px]">
          <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1 text-[12px] mb-6" style={{ color: MUTED }}>
            <Link to="/" className="hover:underline">{tr("home","Home")}</Link>
            <ChevronRight size={13} />
            <Link to="/insights" className="hover:underline">{tr("insights","News & Insights")}</Link>
            <ChevronRight size={13} />
            <span style={{ color: DARK }}>{categoryLabel}</span>
          </nav>
          <div className="max-w-3xl">
            <span className="text-[12px] font-semibold tracking-[0.14em] uppercase" style={{ color: GOLD_DEEP }}>{categoryLabel}</span>
            <h1 id="insight-title" className="mt-3 font-light leading-[1.1] tracking-[-0.5px] text-[30px] md:text-[48px]" style={{ color: DARK }}>{article.title}</h1>
            <div className="mt-4 text-[13px]" style={{ color: MUTED }}>{article.dateLabel} · {article.readMins} {tr("min","min read")} · WONLY</div>
          </div>
          <div className="mt-6 lg:hidden">
            <ArticleShare key={articleUrl} url={articleUrl} title={article.title} locale={locale} />
          </div>
          </div>
        </section>

        <div className="mx-auto grid max-w-[1440px] gap-10 px-[7vw] pb-14 pt-8 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-10 lg:pb-20 xl:grid-cols-[minmax(0,1fr)_17rem] xl:gap-14">
          <div className="min-w-0">
            <img src={article.cover} alt={article.title} className="h-[235px] w-full rounded-2xl object-cover md:h-[385px]" fetchPriority="high" />
            <article aria-labelledby="insight-title" className="mx-auto mt-8 max-w-[720px] lg:mt-10">
            {article.body.map((b, i) => {
              if (b.type === "gallery")
                return (
                  <div key={i} className="my-9 grid gap-6 md:my-10 md:grid-cols-2">
                    {b.images.map(({ src, caption }) => (
                      <figure key={src} className="min-w-0">
                        <img src={src} alt={caption} loading="lazy" decoding="async" className="aspect-video w-full rounded-[4px] object-cover" />
                        <figcaption className="mt-2.5 border-s-2 border-[#b69350] ps-3 text-sm leading-relaxed" style={{ color: MUTED }}>{caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                );
              if (b.type === "productLinks")
                return (
                  <ul key={i} className={`my-6 grid gap-2 ${b.links.length === 1 ? "sm:max-w-sm" : b.links.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
                    {b.links.map(({ href, label, image }) => (
                      <li key={href} className="min-w-0">
                        <ArticleLink
                          href={href}
                          locale={locale}
                          className={`${image ? "grid grid-cols-[7rem_minmax(0,1fr)] sm:grid-cols-[5.25rem_minmax(0,1fr)]" : "block"} h-full overflow-hidden rounded-xl border border-[#ded3bf] bg-[#faf7f1] text-sm font-semibold text-[#755722] hover:border-[#b69350] hover:underline focus-visible:outline-[#755722]`}
                        >
                          {image && (
                            <div className="relative aspect-[4/3] bg-white sm:aspect-square">
                              <img src={image} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-contain p-1.5 sm:p-3" />
                            </div>
                          )}
                          <span className="flex items-center justify-between gap-2 px-3 py-3 sm:px-2">
                            <span>{label}</span>
                            <ArrowRight size={15} className="shrink-0 rtl:rotate-180" aria-hidden="true" />
                          </span>
                        </ArticleLink>
                      </li>
                    ))}
                  </ul>
                );
              if (b.type === "h2")
                return <h2 key={i} className="mt-11 mb-3 text-[22px] md:text-[26px] font-semibold leading-snug" style={{ color: DARK }}>{b.text}</h2>;
              if (b.type === "ul")
                return (
                  <ul key={i} className="my-4 space-y-2.5 pl-1">
                    {b.items.map((it, j) => (
                      <li key={j} className="flex gap-3 text-[16px] leading-relaxed" style={{ color: "#3a3632" }}>
                        <span className="mt-2.5 h-1.5 w-1.5 rounded-full flex-none" style={{ background: GOLD }} />
                        <span>{renderInline(it, locale)}</span>
                      </li>
                    ))}
                  </ul>
                );
              return (
                <Fragment key={i}>
                  <p className="my-4 text-[16px] leading-[1.8]" style={{ color: "#3a3632" }}>{renderInline(b.text, locale)}</p>
                  {i === 0 && article.youtube && (
                    <figure className="my-7">
                      <iframe
                        src={`https://www.youtube.com/embed/${article.youtube.id}`}
                        title={article.youtube.title}
                        className="aspect-video w-full rounded-xl bg-black"
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                      <figcaption className="mt-2 text-sm">
                        <a
                          href={`https://www.youtube.com/watch?v=${article.youtube.id}`}
                          className="font-medium underline underline-offset-2"
                          style={{ color: GOLD_DEEP }}
                          aria-label={article.youtube.title + " · YouTube"}
                        >
                          YouTube <span aria-hidden="true">↗</span>
                        </a>
                      </figcaption>
                    </figure>
                  )}
                </Fragment>
              );
            })}

            {/* Keyword chips */}
            <div className="mt-10 flex flex-wrap gap-2">
              {article.keywords.map((k) => (
                <span key={k} className="px-3 py-1 rounded-full text-[12px]" style={{ background: CHAMP_BG, color: MUTED, border: "1px solid #e4ddcf" }}>{k}</span>
              ))}
            </div>
            </article>
          </div>

          <aside className="min-w-0 border-t border-[#e4ddcf] pt-6 lg:border-s lg:border-t-0 lg:ps-5 lg:pt-0">
            <div className="hidden rounded-2xl bg-[#f5f1e8] p-4 lg:block">
              <ArticleShare key={articleUrl} url={articleUrl} title={article.title} locale={locale} />
            </div>
            {related.length > 0 && (
              <section className="lg:mt-7" aria-label={labels.related}>
                <h2 className="text-lg font-semibold text-[#221f20]">{labels.related}</h2>
                <ul className="mt-2 divide-y divide-[#e4ddcf]">
                  {related.map((item) => (
                    <li key={item.slug} className="py-3">
                      <Link to={`/insights/${item.slug}/`} className="group flex items-start gap-3 rounded-md focus-visible:outline-[#755722]">
                        <img src={item.cover} alt="" className="aspect-[4/3] w-[76px] flex-none rounded-md object-cover" loading="lazy" decoding="async" />
                        <span className="min-w-0">
                          <span className="block text-[13px] font-semibold leading-snug text-[#221f20] group-hover:text-[#755722] group-hover:underline">{item.title}</span>
                          <span className="mt-1 block text-[11px] text-[#6b645a]">{item.dateLabel}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </aside>
        </div>
      </main>

      <CtaBand />
      <SiteFooter />
    </div>
  );
};

export default ArticlePage;
