import type { Metadata } from "next";
import Link from "next/link";
import { getLocale } from "next-intl/server";
import { ArrowRight, FileText, Mail } from "lucide-react";
import { PageFrame } from "@/components/site/StaticPage";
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

      {/* ==================== 🎯 الرأس: عنوان مختصر + بحث رفيع + روابط شائعة ==================== */}
      <section className="relative border-b border-white/[0.06]">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[260px] overflow-hidden">
          <div className="absolute -top-32 start-1/2 h-[300px] w-[760px] -translate-x-1/2 rounded-full bg-amber-500/[0.07] blur-[110px] rtl:translate-x-1/2" />
        </div>
        <div className="relative mx-auto max-w-[1120px] px-4 pb-10 pt-12 sm:px-6 sm:pt-14">
          <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-14">
            <div>
              <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">{u("helpTitle")}</h1>
              <p className="mt-3 max-w-md text-[15.5px] leading-relaxed text-white/55">{u("helpIntro")}</p>
            </div>
            <div>
              <HelpSearch items={searchItems} placeholder={u("search")} empty={u("noResults")} />
              <p className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] text-white/40">
                <span>{u("popularShort")}</span>
                {popular.slice(0, 4).map((a, i) => (
                  <span key={a.slug} className="inline-flex items-center gap-1.5">
                    {i > 0 && <span aria-hidden className="text-white/20">·</span>}
                    <Link href={`/help/${a.slug}`} className="text-white/65 underline-offset-4 transition hover:text-amber-200 hover:underline">{loc(a.title, locale)}</Link>
                  </span>
                ))}
              </p>
            </div>
          </div>

          {/* 🧭 المواضيع: مربعات تنقّل سريعة */}
          <nav aria-label={u("browse")} className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
            {HELP_CATEGORIES.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="group flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#0C0F15] px-3.5 py-3 transition hover:border-amber-300/30 hover:bg-[#0F1218]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-300/10 text-amber-300 ring-1 ring-amber-300/15 transition group-hover:bg-amber-300/15">
                  <HelpIcon name={c.icon} className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[14px] font-medium text-white/90">{loc(c.title, locale)}</span>
                  <span className="block text-[12px] text-white/40">{helpByCategory(c.id).length} {u("articles")}</span>
                </span>
              </a>
            ))}
            <Link href="/contact" className="group flex items-center gap-3 rounded-xl border border-dashed border-white/[0.12] px-3.5 py-3 transition hover:border-amber-300/40">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-white/60 transition group-hover:text-amber-300"><Mail className="h-4 w-4" /></span>
              <span className="min-w-0">
                <span className="block truncate text-[14px] font-medium text-white/90">{u("contact")}</span>
                <span className="block truncate text-[12px] text-white/40">{u("stillTitle")}</span>
              </span>
            </Link>
          </nav>
        </div>
      </section>

      {/* ==================== 📚 المقالات حسب الموضوع ==================== */}
      <div className="mx-auto max-w-[1120px] px-4 pb-6 sm:px-6">
        {HELP_CATEGORIES.map((c) => {
          const list = helpByCategory(c.id);
          return (
            <section key={c.id} id={c.id} className="grid scroll-mt-24 gap-6 border-b border-white/[0.06] py-10 last:border-b-0 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-12">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-300/10 text-amber-300 ring-1 ring-amber-300/15"><HelpIcon name={c.icon} className="h-4 w-4" /></span>
                  <h2 className="text-lg font-semibold tracking-tight">{loc(c.title, locale)}</h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/50">{loc(c.desc, locale)}</p>
              </div>
              <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
                {list.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/help/${a.slug}`} className="group flex items-start gap-3 rounded-lg px-3 py-2.5 transition hover:bg-white/[0.03]">
                      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-white/30 transition group-hover:text-amber-300" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[14.5px] font-medium text-white/85 group-hover:text-white">{loc(a.title, locale)}</span>
                        <span className="mt-0.5 line-clamp-1 text-[12.5px] text-white/40">{loc(a.summary, locale)}</span>
                      </span>
                      <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-white/15 transition group-hover:text-amber-300 rtl:-scale-x-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <StillNeedHelp locale={locale} />
    </PageFrame>
  );
}
