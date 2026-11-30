import { HELP_CATEGORIES } from "./categories";
import { HELP_A } from "./articles-a";
import { HELP_B } from "./articles-b";
import { GUIDE_STAGES, LIB_UI } from "./guide";
import type { HelpArticle } from "./types";

export * from "./types";
export { HELP_CATEGORIES, GUIDE_STAGES, LIB_UI };

// ==================== 📚 مكتبة المساعدة ====================
export const HELP_ARTICLES: HelpArticle[] = [...HELP_A, ...HELP_B];

const BY_SLUG = new Map(HELP_ARTICLES.map((a) => [a.slug, a]));
export const getHelpArticle = (slug: string) => BY_SLUG.get(slug) ?? null;
export const helpByCategory = (id: string) => HELP_ARTICLES.filter((a) => a.category === id);

// 🔗 فحص أثناء البناء: كل الروابط الداخلية والفئات موجودة
const CAT_IDS = new Set(HELP_CATEGORIES.map((c) => c.id));
for (const a of HELP_ARTICLES) {
  if (!CAT_IDS.has(a.category)) throw new Error(`[help] unknown category ${a.category} in ${a.slug}`);
  for (const r of a.related ?? []) if (!BY_SLUG.has(r)) throw new Error(`[help] broken related ${r} in ${a.slug}`);
}
for (const s of GUIDE_STAGES) for (const h of s.help) if (!BY_SLUG.has(h)) throw new Error(`[guide] broken help link ${h}`);
if (BY_SLUG.size !== HELP_ARTICLES.length) throw new Error("[help] duplicate slug");
