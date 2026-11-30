import type { Metadata } from "next";
import Link from "next/link";
import { getLocale } from "next-intl/server";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { PageFrame } from "@/components/site/StaticPage";
import { Glow } from "@/components/site/company";
import HelpIcon from "@/components/help/HelpIcon";
import HelpSearch from "@/components/help/HelpSearch";
import StillNeedHelp from "@/components/help/StillNeedHelp";
import { JsonLd } from "@/components/blog/ArticleCard";
import { HELP_ARTICLES, HELP_CATEGORIES, LIB_UI, helpByCategory, loc } from "@/content/help";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = `${loc(LIB_UI.help, locale)}`;
  const description = loc(LIB_UI.helpIntro, locale);
  return { title, description, alternates: { canonical: "/help" }, openGraph: { title, description, url: "/help" } };
}

// ==================== 🛟 مركز المساعدة: بحث + مواضيع + الأكثر قراءة ====================
export default async function HelpCenterPage() {
  const locale = await getLocale();
  const u = (k: string) => loc(LIB_UI[k], locale);
  const catName = Object.fromEntries(HELP_CATEGORIES.map((c) => [c.id, loc(c.title, locale)]));
  const searchItems = HELP_ARTICLES.map((a) => ({ slug: a.slug, title: loc(a.title, locale), summary: loc(a.summary, locale), category: catName[a.category] }));
  const popular = HELP_ARTICLES.filter((a) => a.popular);

  return (
    <PageFrame>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: `${SITE_NAME} ${u("help")}`, url: `${SITE_URL}/help`, hasPart: HELP_ARTICLES.map((a) => ({ "@type": "Article", headline: a.title.en, url: `${SITE_URL}/help/${a.slug}` })) }} />

      {/* ==================== 🎯 البحث ==================== */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <Glow />
        <div className="relative mx-auto max-w-3xl px-4 pb-16 pt-16 text-center sm:pt-24">
          <h1 className="font-serif text-[40px] font-semibold leading-[1.05] tracking-tight sm:text-6xl">{u("helpTitle")}</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/55">{u("helpIntro")}</p>
          <div className="mt-10">
            <HelpSearch items={searchItems} placeholder={u("search")} empty={u("noResults")} />
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {popular.slice(0, 4).map((a) => (
              <Link key={a.slug} href={`/help/${a.slug}`} className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[13px] text-white/65 transition hover:border-white/25 hover:text-white">
                {loc(a.title, locale)}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 🗂️ المواضيع ==================== */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">{u("browse")}</h2>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {HELP_CATEGORIES.map((c) => {
            const list = helpByCategory(c.id);
            return (
              <section key={c.id} id={c.id} className="flex scroll-mt-24 flex-col rounded-3xl border border-white/[0.08] bg-[#0C0F15] p-7 transition hover:border-white/[0.14]">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300/25 to-amber-500/5 text-amber-300 ring-1 ring-amber-300/20">
                    <HelpIcon name={c.icon} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold">{loc(c.title, locale)}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/50">{loc(c.desc, locale)}</p>
                  </div>
                </div>
                <ul className="mt-6 flex-1 divide-y divide-white/[0.06] border-t border-white/[0.06]">
                  {list.map((a) => (
                    <li key={a.slug}>
                      <Link href={`/help/${a.slug}`} className="group flex items-center gap-3 py-3 text-[14.5px] text-white/75 transition hover:text-white">
                        <FileText className="h-4 w-4 shrink-0 text-white/30 transition group-hover:text-amber-300" />
                        <span className="flex-1">{loc(a.title, locale)}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-white/20 transition group-hover:translate-x-0.5 group-hover:text-amber-300 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-white/35">{list.length} {u("articles")}</p>
              </section>
            );
          })}
        </div>
      </section>

      {/* ==================== ⭐ الأكثر قراءة ==================== */}
      <section className="border-y border-white/[0.06] bg-white/[0.012]">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold tracking-tight">{u("popular")}</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((a) => (
              <Link key={a.slug} href={`/help/${a.slug}`} className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[#0C0F15] p-6 transition hover:-translate-y-0.5 hover:border-amber-300/30">
                <h3 className="font-semibold leading-snug">{loc(a.title, locale)}</h3>
                <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-white/50">{loc(a.summary, locale)}</p>
                <ArrowUpRight className="mt-4 h-4 w-4 text-white/25 transition group-hover:text-amber-300" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <StillNeedHelp locale={locale} />
    </PageFrame>
  );
}
