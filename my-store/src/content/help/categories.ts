import type { HelpCategory } from "./types";

export const HELP_CATEGORIES: HelpCategory[] = [
  {
    id: "getting-started", icon: "rocket",
    title: { en: "Getting started", fr: "Premiers pas", ar: "البداية" },
    desc: { en: "Create your page, confirm your email and find your way around the dashboard.", fr: "Créez votre page, confirmez votre e-mail et prenez en main le tableau de bord.", ar: "أنشئ صفحتك، أكّد بريدك، وتعرّف على لوحة التحكم." },
  },
  {
    id: "offers", icon: "package",
    title: { en: "Offers & products", fr: "Offres et produits", ar: "العروض والمنتجات" },
    desc: { en: "Add affiliate offers, write reviews, upload images and organize your page.", fr: "Ajoutez des offres, rédigez des avis, importez des images et organisez votre page.", ar: "أضف عروض الأفلييت، اكتب المراجعات، ارفع الصور ونظّم صفحتك." },
  },
  {
    id: "design", icon: "palette",
    title: { en: "Page design", fr: "Design de la page", ar: "تصميم الصفحة" },
    desc: { en: "Themes, colors, language, disclosure, your page link and visibility.", fr: "Thèmes, couleurs, langue, mention d'affiliation, lien et visibilité de la page.", ar: "الثيمات والألوان واللغة والإفصاح ورابط الصفحة وظهورها." },
  },
  {
    id: "articles", icon: "pen",
    title: { en: "Articles & SEO", fr: "Articles et SEO", ar: "المقالات وتحسين البحث" },
    desc: { en: "Write articles that rank on Google and bring free visitors to your picks.", fr: "Rédigez des articles bien classés sur Google qui attirent des visiteurs gratuits.", ar: "اكتب مقالات تتصدّر Google وتجلب زواراً مجانيين لاختياراتك." },
  },
  {
    id: "traffic", icon: "chart",
    title: { en: "Traffic & analytics", fr: "Trafic et statistiques", ar: "الزيارات والإحصاءات" },
    desc: { en: "Read your stats, share tagged links, add pixels and protect your affiliate links.", fr: "Lisez vos statistiques, partagez des liens suivis, ajoutez des pixels et protégez vos liens.", ar: "اقرأ إحصاءاتك، شارك روابط موسومة، أضف البكسلات واحمِ روابطك." },
  },
  {
    id: "domains-team", icon: "globe",
    title: { en: "Domains & team", fr: "Domaines et équipe", ar: "الدومين والفريق" },
    desc: { en: "Connect your own domain, verify it with platforms and work with a team.", fr: "Connectez votre domaine, vérifiez-le auprès des plateformes et travaillez en équipe.", ar: "اربط دومينك الخاص، وثّقه لدى المنصات واعمل مع فريق." },
  },
  {
    id: "account", icon: "user",
    title: { en: "Account & security", fr: "Compte et sécurité", ar: "الحساب والأمان" },
    desc: { en: "Manage your email, password and notifications.", fr: "Gérez votre e-mail, votre mot de passe et vos notifications.", ar: "أدِر بريدك وكلمة المرور والإشعارات." },
  },
];
