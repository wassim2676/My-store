// ==================== 📚 أنواع مكتبة المساعدة والدليل (محتوى ثلاثي اللغة) ====================
export type Locale = "en" | "fr" | "ar";
/** نص مترجم */
export type L = Record<Locale, string>;

export const loc = (x: L, locale: string): string => x[(locale as Locale)] ?? x.en;

export type HelpCategory = {
  id: string;
  /** اسم أيقونة lucide (تُحوَّل في الواجهة) */
  icon: "rocket" | "package" | "palette" | "pen" | "chart" | "globe" | "user";
  title: L;
  desc: L;
};

export type HelpArticle = {
  slug: string;
  category: string;
  title: L;
  summary: L;
  /** خطوات مرقّمة */
  steps: L[];
  /** نصائح إضافية */
  tips?: L[];
  /** رابط القسم المعني في لوحة التحكم */
  dashboard?: string;
  related?: string[];
  popular?: boolean;
};

export type GuideStage = {
  id: string;
  title: L;
  intro: L;
  /** مهام قابلة للتأشير */
  tasks: L[];
  /** مقالات مساعدة مرتبطة */
  help: string[];
  /** مقالات المدونة المرتبطة (slug) */
  blog: string[];
};
