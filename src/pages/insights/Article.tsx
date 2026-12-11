import { useEffect, useState, type ReactNode } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { useSeo, SITE_URL } from "@/lib/seo";
import { SiteHeader, SiteFooter, CtaBand, Reveal, GOLD, GOLD_DEEP, DARK, MUTED, CHAMP_BG } from "@/lib/site-ui";
import { getArticle, relatedArticles, type Article } from "@/lib/articles";
import { cmsSupabase } from "@/cms/supabase";
import { useLocale, type Locale } from "@/lib/i18n";
import { ChevronRight, ArrowRight } from "lucide-react";
const UI:Partial<Record<Locale,Record<string,string>>>={ar:{home:"الرئيسية",insights:"الأخبار والرؤى",min:"دقائق قراءة",more:"المزيد من الأخبار والرؤى",read:"اقرأ"},fr:{home:"Accueil",insights:"Actualités et conseils",min:"min de lecture",more:"Plus d’actualités et de conseils",read:"Lire"},ru:{home:"Главная",insights:"Новости и аналитика",min:"мин чтения",more:"Другие материалы",read:"Читать"},es:{home:"Inicio",insights:"Noticias y análisis",min:"min de lectura",more:"Más noticias y análisis",read:"Leer"},pt:{home:"Início",insights:"Notícias e insights",min:"min de leitura",more:"Mais notícias e insights",read:"Ler"}};
const FAQ_SECTION_TITLES = new Set(["Frequently asked questions", "Preguntas frecuentes", "Questions fréquentes", "Perguntas frequentes", "Частые вопросы", "أسئلة شائعة"]);

const getArticleFaq = (article: Article) => {
  if (article.slug !== "security-door-ratings-and-certifications") return [];
  const faq: { name: string; text: string }[] = [];
  let inFaq = false;
  let question = "";
  for (const block of article.body) {
    if (block.type === "h2") {
      if (inFaq) break;
      inFaq = FAQ_SECTION_TITLES.has(block.text.trim());
      continue;
    }
    if (!inFaq) continue;
    if (block.type === "h3") {
      question = block.text.trim();
      continue;
    }
    if (block.type === "p" && question) {
      faq.push({ name: question, text: block.text.trim() });
      question = "";
    }
  }
  return faq;
};

const renderInline = (text: string): ReactNode[] => {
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
      nodes.push(href.startsWith("/")
        ? <Link key={`${index}-${href}`} to={href} className="underline underline-offset-2 hover:no-underline">{label}</Link>
        : <a key={`${index}-${href}`} href={href} className="underline underline-offset-2 hover:no-underline" rel="noopener noreferrer">{label}</a>);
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
              dateModified: article.date,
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
            ...(getArticleFaq(article).length ? [{
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: getArticleFaq(article).map((item) => ({
                "@type": "Question",
                name: item.name,
                acceptedAnswer: { "@type": "Answer", text: item.text },
              })),
            }] : []),
          ],
        }
      : { title: "News & Insights | WONLY", description: "WONLY News & Insights.", path: "/insights" }
  );

  if (!article) return <Navigate to="/insights" replace />;

  const related = relatedArticles(article.slug,3,locale);

  return (
    <div style={{ background: "#fff" }}>
      <SiteHeader />

      {/* Header */}
      <section className="px-[7vw] pt-36 pb-10" style={{ background: CHAMP_BG }}>
        <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1 text-[12px] mb-6" style={{ color: MUTED }}>
          <Link to="/" className="hover:underline">{tr("home","Home")}</Link>
          <ChevronRight size={13} />
          <Link to="/insights" className="hover:underline">{tr("insights","News & Insights")}</Link>
          <ChevronRight size={13} />
          <span style={{ color: DARK }}>{article.category}</span>
        </nav>
        <div className="max-w-3xl">
          <span className="text-[12px] font-semibold tracking-[0.14em] uppercase" style={{ color: GOLD_DEEP }}>{article.category}</span>
          <h1 className="mt-3 font-light leading-[1.1] tracking-[-0.5px] text-[30px] md:text-[48px]" style={{ color: DARK }}>{article.title}</h1>
          <div className="mt-4 text-[13px]" style={{ color: MUTED }}>{article.dateLabel} · {article.readMins} {tr("min","min read")} · WONLY</div>
        </div>
      </section>

      {/* Cover */}
      <div className="px-[7vw]" style={{ background: CHAMP_BG }}>
        <div className="max-w-4xl mx-auto -mb-16">
          <img src={article.cover} alt={article.title} className="w-full h-[240px] md:h-[420px] object-cover rounded-2xl" style={{ boxShadow: "0 40px 80px -50px rgba(34,31,32,0.5)" }} />
        </div>
      </div>

      {/* Body */}
      <section className="px-[7vw] pt-28 pb-20">
        <article className="max-w-[720px] mx-auto">
          {article.body.map((b, i) => {
            if (b.type === "h2")
              return <h2 key={i} className="mt-11 mb-3 text-[22px] md:text-[26px] font-semibold leading-snug" style={{ color: DARK }}>{b.text}</h2>;
            if (b.type === "h3")
              return <h3 key={i} className="mt-7 mb-2 text-[18px] md:text-[20px] font-semibold leading-snug" style={{ color: DARK }}>{b.text}</h3>;
            if (b.type === "ul")
              return (
                <ul key={i} className="my-4 space-y-2.5 pl-1">
                  {b.items.map((it, j) => (
                    <li key={j} className="flex gap-3 text-[16px] leading-relaxed" style={{ color: "#3a3632" }}>
                      <span className="mt-2.5 h-1.5 w-1.5 rounded-full flex-none" style={{ background: GOLD }} />
                      <span>{renderInline(it)}</span>
                    </li>
                  ))}
                </ul>
              );
            return <p key={i} className="my-4 text-[16px] leading-[1.8]" style={{ color: "#3a3632" }}>{renderInline(b.text)}</p>;
          })}

          {/* Keyword chips */}
          <div className="mt-10 flex flex-wrap gap-2">
            {article.keywords.map((k) => (
              <span key={k} className="px-3 py-1 rounded-full text-[12px]" style={{ background: CHAMP_BG, color: MUTED, border: "1px solid #e4ddcf" }}>{k}</span>
            ))}
          </div>
        </article>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="px-[7vw] py-16 md:py-20" style={{ background: CHAMP_BG }}>
          <h2 className="text-[13px] tracking-[0.2em] uppercase font-semibold mb-8" style={{ color: GOLD_DEEP }}>{tr("more","More From News & Insights")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((a, i) => (
              <Reveal key={a.slug} delay={i * 60}>
                <Link to={`/insights/${a.slug}`} className="group block h-full rounded-2xl overflow-hidden bg-white transition-shadow duration-300 hover:shadow-[0_30px_60px_-40px_rgba(34,31,32,0.4)]" style={{ border: "1px solid #e4ddcf" }}>
                  <div className="h-[160px] overflow-hidden">
                    <img src={a.cover} alt={a.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <div className="text-[11px] font-semibold tracking-[0.08em] uppercase" style={{ color: GOLD_DEEP }}>{a.category}</div>
                    <h3 className="mt-2 text-[16px] font-semibold leading-snug" style={{ color: DARK }}>{a.title}</h3>
                    <div className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold" style={{ color: GOLD_DEEP }}>
                      {tr("read","Read")} <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <CtaBand />
      <SiteFooter />
    </div>
  );
};

export default ArticlePage;
