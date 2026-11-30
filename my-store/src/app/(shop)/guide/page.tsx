import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { PageFrame } from "@/components/site/StaticPage";
import { CtaBand, Glow } from "@/components/site/company";
import GuideBoard from "@/components/help/GuideBoard";
import { JsonLd } from "@/components/blog/ArticleCard";
import { GUIDE_STAGES, LIB_UI, getHelpArticle, loc } from "@/content/help";
import { getArticle } from "@/content/blog";
import { SITE_URL } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = loc(LIB_UI.guideTitle, locale);
  const description = loc(LIB_UI.guideIntro, locale);
  return { title, description, alternates: { canonical: "/guide" }, openGraph: { title, description, url: "/guide" } };
}

// ==================== 🧭 دليل الأفلييت: مسار تفاعلي من 6 مراحل ====================
export default async function GuidePage() {
  const locale = await getLocale();
  const u = (k: string) => loc(LIB_UI[k], locale);
  const stages = GUIDE_STAGES.map((s) => ({
    id: s.id,
    title: loc(s.title, locale),
    intro: loc(s.intro, locale),
    tasks: s.tasks.map((t) => loc(t, locale)),
    help: s.help.map(getHelpArticle).filter((x): x is NonNullable<typeof x> => !!x).map((h) => ({ slug: h.slug, title: loc(h.title, locale) })),
    blog: s.blog.map(getArticle).filter((x): x is NonNullable<typeof x> => !!x).map((b) => ({ slug: b.slug, title: b.title })),
  }));

  return (
    <PageFrame>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: u("guideTitle"),
          description: u("guideIntro"),
          url: `${SITE_URL}/guide`,
          provider: { "@type": "Organization", name: "Primeshelf", url: SITE_URL },
          hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: "PT2H" },
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD", category: "Free" },
        }}
      />

      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <Glow />
        <div className="relative mx-auto max-w-3xl px-4 pb-16 pt-16 text-center sm:pt-24">
          <h1 className="font-serif text-[40px] font-semibold leading-[1.05] tracking-tight sm:text-6xl">{u("guideTitle")}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/55">{u("guideIntro")}</p>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <GuideBoard
          stages={stages}
          labels={{ progress: u("progress"), stage: u("stage"), tasksDone: u("tasksDone"), howTo: u("howTo"), reading: u("reading"), reset: u("reset"), done: u("done") }}
        />
      </div>

      <CtaBand title={u("readyTitle")} text={u("readyText")} primary={u("start")} />
    </PageFrame>
  );
}
