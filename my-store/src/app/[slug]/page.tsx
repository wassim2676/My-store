import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { after } from "next/server";
import { prisma } from "@/lib/prisma";
import { getPublicLandingPage } from "@/lib/public-page";
import { pageAbsoluteUrl, pageLinks } from "@/lib/page-urls";
import { bumpDailyStat, bumpSourceStat, isCountableRequest } from "@/lib/marketer";
import { visitSource } from "@/lib/sources-server";
import { verificationMetadata } from "@/lib/integrations";
import { pageViewMilestone } from "@/lib/notifications";
import { parseDesign, parseSocials } from "@/lib/landing";
import LandingShell from "@/components/landing/LandingShell";
import Storefront from "@/components/landing/Storefront";
import { LatestArticles } from "@/components/landing/ArticleCard";
import { articleSummary, publishedArticles } from "@/lib/articles-server";

type Props = { params: Promise<{ slug: string }>; searchParams?: Promise<{ q?: string; c?: string; utm_source?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPublicLandingPage(slug);
  if (!data) return { title: "Not found" };
  const { page } = data;
  const description = page.seoDescription || page.tagline || page.bio?.slice(0, 160) || autoDescription(page);
  return {
    title: page.seoTitle || page.title,
    description,
    alternates: { canonical: pageAbsoluteUrl(page) },
    verification: verificationMetadata(page.integrations),
    robots: page.isPublished ? undefined : { index: false, follow: false },
    openGraph: { title: page.seoTitle || page.title, description, type: "website" }, // الصورة من opengraph-image.tsx
    twitter: { card: "summary_large_image", title: page.seoTitle || page.title, description },
  };
}

/** وصف تلقائي عند غياب الوصف والنبذة (Google يحتاج وصفاً لكل صفحة) — بلغة الصفحة */
function autoDescription(page: { title: string; language: string; offers: { status: string; storeName: string | null; brand: { name: string } | null }[] }) {
  const stores = [...new Set(page.offers.filter((o) => o.status === "PUBLISHED").map((o) => o.brand?.name || o.storeName?.trim()).filter((x): x is string => !!x))].slice(0, 3);
  const list = stores.join(", ");
  if (page.language === "ar") return `${page.title}: منتجات مختارة بعناية${list ? ` من ${list}` : ""} مع مراجعات صادقة وأفضل العروض.`;
  if (page.language === "fr") return `${page.title} : une sélection de produits${list ? ` ${list}` : ""} avec des avis honnêtes et les meilleures offres.`;
  return `${page.title}: hand-picked products${list ? ` from ${list}` : ""} with honest reviews and the best deals.`;
}

export default async function LandingPageView({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = (await searchParams) ?? {};
  const data = await getPublicLandingPage(slug);
  if (!data) notFound();

  const { page, offers, isOwner } = data;
  const qs = new URLSearchParams(Object.entries(sp).filter((e): e is [string, string] => typeof e[1] === "string")).toString();
  const { base } = await pageLinks(page, { sub: qs ? `/?${qs}` : "", isOwner });
  const articles = (await publishedArticles(page.id, 3)).map(articleSummary);

  // 📊 زيارة (لا تُحتسب زيارات المالك أو الروبوتات)
  const h = await headers();
  if (!isOwner && isCountableRequest(h)) {
    const source = await visitSource(sp.utm_source);
    after(async () => {
      try {
        const [updated] = await Promise.all([
          prisma.landingPage.update({ where: { id: page.id }, data: { views: { increment: 1 } }, select: { views: true } }),
          bumpDailyStat(page.id, "views"),
          bumpSourceStat(page.id, source, "views"),
        ]);
        await pageViewMilestone({ ownerId: page.userId, pageId: page.id, views: updated.views });
      } catch (err) {
        console.error("[LANDING_VIEW_TRACK_ERROR]", err);
      }
    });
  }

  return (
    <LandingShell page={page} isOwner={isOwner} hiddenNotice={!page.isPublished}>
      <Storefront
        page={{
          slug: page.slug,
          title: page.title,
          tagline: page.tagline,
          bio: page.bio,
          avatarUrl: page.avatarUrl,
          coverUrl: page.coverUrl,
          language: page.language,
          base,
        }}
        offers={offers}
        socials={parseSocials(page.socialLinks)}
        columns={parseDesign(page.design).columns}
        initialQuery={typeof sp.q === "string" ? sp.q.slice(0, 100) : ""}
        initialCategory={typeof sp.c === "string" ? sp.c.slice(0, 80) : null}
      />
      <LatestArticles articles={articles} base={base} lang={page.language} />
    </LandingShell>
  );
}
