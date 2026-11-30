import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getLocale } from "next-intl/server";
import { ArrowRight, ArrowUpRight, ChevronRight, LayoutDashboard, Lightbulb } from "lucide-react";
import { PageFrame } from "@/components/site/StaticPage";
import HelpIcon from "@/components/help/HelpIcon";
import HelpSearch from "@/components/help/HelpSearch";
import StillNeedHelp from "@/components/help/StillNeedHelp";
import { Inline } from "@/components/blog/Markdown";
import { JsonLd } from "@/components/blog/ArticleCard";
import { HELP_ARTICLES, HELP_CATEGORIES, LIB_UI, getHelpArticle, helpByCategory, loc } from "@/content/help";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => HELP_ARTICLES.map((a) => ({ slug: a.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getHelpArticle(slug);
  if (!a) return {};
  const locale = await getLocale();
  const title = loc(a.title, locale);
  const description = loc(a.summary, locale);
  return { title, description, alternates: { canonical: `/help/${a.slug}` }, openGraph: { type: "article", title, description, url: `/help/${a.slug}` } };
}

// ==================== 📄 مقال مساعدة: قائمة جانبية بكل المواضيع + خطوات + نصائح ====================
export default async function HelpArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getHelpArticle(slug);
  if (!a) notFound();
  const locale = await getLocale();
  const u = (k: string) => loc(LIB_UI[k], locale);
  const cat = HELP_CATEGORIES.find((c) => c.id === a.category)!;
  const catName = Object.fromEntries(HELP_CATEGORIES.map((c) => [c.id, loc(c.title, locale)]));
  const related = (a.related ?? []).map(getHelpArticle).filter((x): x is NonNullable<typeof x> => !!x);
  const searchItems = HELP_ARTICLES.map((x) => ({ slug: x.slug, title: loc(x.title, locale), summary: loc(x.summary, locale), category: catName[x.category] }));
  const url = `${SITE_URL}/help/${a.slug}`;

  return (
    <PageFrame>
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "Article", headline: loc(a.title, locale), description: loc(a.summary, locale), url, inLanguage: locale, publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL } },
          {
            "@context": "https://schema.org", "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: u("help"), item: `${SITE_URL}/help` },
              { "@type": "ListItem", position: 2, name: catName[a.category], item: `${SITE_URL}/help#${a.category}` },
              { "@type": "ListItem", position: 3, name: loc(a.title, locale), item: url },
            ],
          },
        ]}
      />

      {/* شريط البحث العلوي */}
      <div className="border-b border-white/[0.06] bg-white/[0.012]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-4 py-5 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <Link href="/help" className="text-lg font-semibold tracking-tight">{u("help")}</Link>
          <div className="w-full md:max-w-md">
            <HelpSearch items={searchItems} placeholder={u("search")} empty={u("noResults")} size="md" />
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-8 lg:py-16">
        {/* 🧭 المواضيع (مثل مكتبة Shopify) */}
        <aside className="hidden lg:block">
          <nav className="sticky top-24 space-y-6" aria-label={u("topics")}>
            {HELP_CATEGORIES.map((c) => {
              const on = c.id === a.category;
              return (
                <div key={c.id}>
                  <Link href={`/help#${c.id}`} className={`flex items-center gap-2.5 text-[13px] font-semibold ${on ? "text-white" : "text-white/55 hover:text-white"}`}>
                    <HelpIcon name={c.icon} className={`h-4 w-4 ${on ? "text-amber-300" : "text-white/35"}`} />
                    {loc(c.title, locale)}
                  </Link>
                  {on && (
                    <ul className="mt-2.5 space-y-0.5 border-s border-white/[0.08]">
                      {helpByCategory(c.id).map((x) => (
                        <li key={x.slug}>
                          <Link
                            href={`/help/${x.slug}`}
                            aria-current={x.slug === a.slug ? "page" : undefined}
                            className={`-ms-px block border-s-2 py-1.5 pe-2 ps-4 text-[13.5px] leading-snug transition ${x.slug === a.slug ? "border-amber-300 font-medium text-amber-200" : "border-transparent text-white/50 hover:text-white"}`}
                          >
                            {loc(x.title, locale)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>
        </aside>

        {/* 📄 المقال */}
        <article className="min-w-0 max-w-[760px]">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-white/45">
            <Link href="/help" className="hover:text-white">{u("help")}</Link>
            <ChevronRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
            <Link href={`/help#${cat.id}`} className="hover:text-white">{catName[cat.id]}</Link>
          </nav>

          <h1 className="mt-5 font-serif text-[34px] font-semibold leading-[1.12] tracking-tight sm:text-[44px]">{loc(a.title, locale)}</h1>
          <p className="mt-4 text-lg leading-relaxed text-white/60">{loc(a.summary, locale)}</p>

          {a.dashboard && (
            <Link href={a.dashboard} className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white/85 transition hover:border-amber-300/40 hover:text-white">
              <LayoutDashboard className="h-4 w-4 text-amber-300" /> {u("openDashboard")} <ArrowRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
            </Link>
          )}

          {/* الخطوات */}
          <h2 className="mt-12 text-xl font-semibold">{u("steps")}</h2>
          <ol className="mt-6">
            {a.steps.map((s, i) => (
              <li key={i} className="relative flex gap-5 pb-8 last:pb-0">
                {i < a.steps.length - 1 && <span aria-hidden className="absolute start-[17px] top-10 h-[calc(100%-2.5rem)] w-px bg-gradient-to-b from-amber-300/40 to-white/[0.06]" />}
                <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-400 text-sm font-bold text-black shadow-[0_8px_20px_-8px_rgba(245,184,0,0.6)]">{i + 1}</span>
                <p className="pt-1.5 text-[16.5px] leading-[1.75] text-white/75"><Inline text={loc(s, locale)} accent="#FCD34D" /></p>
              </li>
            ))}
          </ol>

          {/* نصائح */}
          {a.tips?.length ? (
            <aside className="mt-10 rounded-2xl border border-amber-300/20 bg-amber-300/[0.05] p-6">
              <p className="flex items-center gap-2 text-sm font-semibold text-amber-200"><Lightbulb className="h-4 w-4" /> {u("tips")}</p>
              <ul className="mt-3 space-y-2.5">
                {a.tips.map((t, i) => (
                  <li key={i} className="text-[15px] leading-relaxed text-white/70"><Inline text={loc(t, locale)} accent="#FCD34D" /></li>
                ))}
              </ul>
            </aside>
          ) : null}

          {/* مقالات ذات صلة */}
          {related.length > 0 && (
            <section className="mt-14 border-t border-white/[0.07] pt-10">
              <h2 className="text-xl font-semibold">{u("related")}</h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {related.map((r) => (
                  <Link key={r.slug} href={`/help/${r.slug}`} className="group flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-[#0C0F15] p-4 transition hover:border-amber-300/30">
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-medium leading-snug">{loc(r.title, locale)}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-white/25 transition group-hover:text-amber-300" />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>

      <StillNeedHelp locale={locale} />
    </PageFrame>
  );
}
