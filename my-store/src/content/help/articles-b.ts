import type { HelpArticle } from "./types";

// ==================== ✍️ المقالات · 📈 الزيارات · 🌐 الدومين والفريق · 👤 الحساب ====================
export const HELP_B: HelpArticle[] = [
  // -------------------- المقالات --------------------
  {
    slug: "write-an-article", category: "articles", popular: true, dashboard: "/dashboard/articles",
    title: { en: "Write and publish an article", fr: "Rédiger et publier un article", ar: "كتابة مقال ونشره" },
    summary: { en: "Articles bring free visitors from Google and help people trust your recommendations. Embed your offers right inside the text.", fr: "Les articles attirent des visiteurs gratuits depuis Google et renforcent la confiance. Intégrez vos offres directement dans le texte.", ar: "المقالات تجلب زواراً مجانيين من Google وتعزّز الثقة في توصياتك. أدرج عروضك داخل النص مباشرة." },
    steps: [
      { en: "Open **Articles** and create a new article.", fr: "Ouvrez **Articles** et créez un nouvel article.", ar: "افتح **المقالات** وأنشئ مقالاً جديداً." },
      { en: "Write a title of 20 to 70 characters that matches what people search for, such as *Best air fryers for small kitchens*.", fr: "Rédigez un titre de 20 à 70 caractères qui correspond aux recherches, par exemple *Meilleures friteuses à air pour petites cuisines*.", ar: "اكتب عنواناً من 20 إلى 70 حرفاً يطابق ما يبحث عنه الناس، مثل *أفضل قلايات هوائية للمطابخ الصغيرة*." },
      { en: "Format your text: ## for headings, **bold**, *italic*, - for lists and > for quotes. Paste or drop images anywhere.", fr: "Mettez en forme : ## pour les titres, **gras**, *italique*, - pour les listes et > pour les citations. Collez ou déposez des images où vous voulez.", ar: "نسّق النص: ## للعناوين، **عريض**، *مائل*، - للقوائم و> للاقتباسات. الصق الصور أو أفلتها في أي مكان." },
      { en: "Embed your offers inside the article so readers can buy without leaving it.", fr: "Intégrez vos offres dans l'article pour que les lecteurs achètent sans le quitter.", ar: "أدرج عروضك داخل المقال ليتمكّن القارئ من الشراء دون مغادرته." },
      { en: "Add a search description of 120 to 160 characters, review the quality checklist, then publish.", fr: "Ajoutez une description de 120 à 160 caractères, vérifiez la liste qualité, puis publiez.", ar: "أضف وصفاً للبحث من 120 إلى 160 حرفاً، راجع قائمة الجودة، ثم انشر." },
    ],
    tips: [
      { en: "Articles that tick every box in the quality checklist rank better on Google and meet Google AdSense content guidelines.", fr: "Les articles qui cochent toute la liste qualité sont mieux classés sur Google et respectent les règles de contenu de Google AdSense.", ar: "المقالات التي تحقق كل بنود قائمة الجودة تتصدّر Google بشكل أفضل وتوافق إرشادات محتوى Google AdSense." },
    ],
    related: ["seo-basics", "write-great-reviews"],
  },
  {
    slug: "seo-basics", category: "articles",
    title: { en: "Get your page found on Google", fr: "Être trouvé sur Google", ar: "اجعل صفحتك تظهر في Google" },
    summary: { en: "Primeshelf handles the technical SEO for you. These habits help your page and articles rank higher.", fr: "Primeshelf gère le SEO technique pour vous. Ces habitudes aident votre page et vos articles à mieux se classer.", ar: "تتكفّل Primeshelf بالجانب التقني لتحسين البحث. هذه العادات تساعد صفحتك ومقالاتك على التقدّم في النتائج." },
    steps: [
      { en: "Your page, offers and articles are added to a sitemap automatically, with clean links and share previews.", fr: "Votre page, vos offres et vos articles sont ajoutés automatiquement à un sitemap, avec des liens propres et des aperçus de partage.", ar: "تُضاف صفحتك وعروضك ومقالاتك تلقائياً إلى خريطة الموقع، مع روابط نظيفة ومعاينات مشاركة." },
      { en: "Write a clear tagline and a page description in **Page design**: they become your search result snippet.", fr: "Rédigez une accroche et une description claires dans **Design de la page** : elles forment votre extrait dans les résultats.", ar: "اكتب شعاراً ووصفاً واضحين في **تصميم الصفحة**، فهما يظهران في نتيجة البحث." },
      { en: "Publish articles that answer real questions in your niche, and link them to your offers.", fr: "Publiez des articles qui répondent à de vraies questions de votre niche et reliez-les à vos offres.", ar: "انشر مقالات تجيب عن أسئلة حقيقية في مجالك واربطها بعروضك." },
      { en: "With a custom domain, verify it in Google Search Console from the **Custom domain** page.", fr: "Avec un domaine personnalisé, vérifiez-le dans Google Search Console depuis la page **Domaine personnalisé**.", ar: "إن كان لديك دومين خاص، وثّقه في Google Search Console من صفحة **الدومين الخاص**." },
    ],
    tips: [
      { en: "Search engines need time. New pages often take a few days to a few weeks to appear.", fr: "Les moteurs de recherche ont besoin de temps : une nouvelle page peut mettre de quelques jours à quelques semaines à apparaître.", ar: "محركات البحث تحتاج وقتاً، فالصفحات الجديدة قد تستغرق من أيام إلى أسابيع لتظهر." },
    ],
    related: ["write-an-article", "verify-domain-platforms"],
  },

  // -------------------- الزيارات --------------------
  {
    slug: "read-your-stats", category: "traffic", popular: true, dashboard: "/dashboard",
    title: { en: "Read your stats and traffic sources", fr: "Lire vos statistiques et sources de trafic", ar: "قراءة إحصاءاتك ومصادر زياراتك" },
    summary: { en: "Know which offers and which platforms actually bring clicks, so you can do more of what works.", fr: "Sachez quelles offres et quelles plateformes génèrent vraiment des clics pour miser sur ce qui fonctionne.", ar: "اعرف أي العروض وأي المنصات تجلب النقرات فعلاً لتركّز على ما ينجح." },
    steps: [
      { en: "Open the **Overview** to see views, clicks and click rate for the last 30 days.", fr: "Ouvrez l'**Aperçu** pour voir les vues, clics et taux de clic des 30 derniers jours.", ar: "افتح **النظرة العامة** لترى المشاهدات والنقرات ونسبة النقر لآخر 30 يوماً." },
      { en: "Check **traffic sources** to see where visitors came from: Instagram, TikTok, Facebook, YouTube, search and more.", fr: "Consultez les **sources de trafic** pour voir d'où viennent les visiteurs : Instagram, TikTok, Facebook, YouTube, recherche…", ar: "راجع **مصادر الزيارات** لترى من أين جاء الزوار: إنستغرام، تيك توك، فيسبوك، يوتيوب، البحث وغيرها." },
      { en: "Open **My offers** to compare clicks per offer and spot your best performers.", fr: "Ouvrez **Mes offres** pour comparer les clics par offre et repérer les plus performantes.", ar: "افتح **عروضي** لتقارن النقرات لكل عرض وتكتشف الأفضل أداءً." },
    ],
    tips: [
      { en: "Share the tagged links from **Share & pixels** so sources stay accurate even when apps hide where visitors came from.", fr: "Partagez les liens suivis de **Partage & pixels** pour garder des sources exactes même quand les applis masquent la provenance.", ar: "شارك الروابط الموسومة من **المشاركة والبكسل** لتبقى المصادر دقيقة حتى عندما تخفي التطبيقات مصدر الزوار." },
    ],
    related: ["share-links-qr", "dashboard-overview"],
  },
  {
    slug: "share-links-qr", category: "traffic", dashboard: "/dashboard/share",
    title: { en: "Share tagged links and a QR code", fr: "Partager des liens suivis et un QR code", ar: "مشاركة روابط موسومة ورمز QR" },
    summary: { en: "Ready-to-post links for every platform, a live preview of your link and a QR code for print and stories.", fr: "Des liens prêts à publier pour chaque plateforme, un aperçu en direct et un QR code pour l'impression et les stories.", ar: "روابط جاهزة لكل منصة، ومعاينة حيّة لرابطك، ورمز QR للمطبوعات والستوري." },
    steps: [
      { en: "Open **Share & pixels**.", fr: "Ouvrez **Partage & pixels**.", ar: "افتح **المشاركة والبكسل**." },
      { en: "Copy the link made for each platform (Instagram, TikTok, YouTube…). Each one is tagged with its source.", fr: "Copiez le lien prévu pour chaque plateforme (Instagram, TikTok, YouTube…). Chacun est marqué avec sa source.", ar: "انسخ الرابط المخصّص لكل منصة (إنستغرام، تيك توك، يوتيوب…)، فكل رابط موسوم بمصدره." },
      { en: "Check the live preview to see how your link looks when shared. The image is generated automatically from your page.", fr: "Vérifiez l'aperçu en direct de votre lien partagé. L'image est générée automatiquement à partir de votre page.", ar: "راجع المعاينة الحيّة لترى شكل رابطك عند المشاركة، فالصورة تُولَّد تلقائياً من صفحتك." },
      { en: "Download the QR code for flyers, packaging and stories. Scans are counted as *QR code*.", fr: "Téléchargez le QR code pour vos flyers, emballages et stories. Les scans sont comptés comme *QR code*.", ar: "نزّل رمز QR للمنشورات والتغليف والستوري، وتُحتسب عمليات المسح كـ *QR code*." },
    ],
    tips: [
      { en: "If Facebook shows an old preview, use the Sharing Debugger link on the page and click *Scrape Again*.", fr: "Si Facebook affiche un ancien aperçu, utilisez le lien vers l'outil de débogage et cliquez sur *Récupérer à nouveau*.", ar: "إن أظهر فيسبوك معاينة قديمة، استخدم رابط Sharing Debugger في الصفحة واضغط *Scrape Again*." },
    ],
    related: ["add-pixels", "read-your-stats"],
  },
  {
    slug: "add-pixels", category: "traffic", dashboard: "/dashboard/share",
    title: { en: "Add your Meta and TikTok pixels", fr: "Ajouter vos pixels Meta et TikTok", ar: "إضافة بكسل ميتا وتيك توك" },
    summary: { en: "Measure your ads and build retargeting audiences from the visitors of your page.", fr: "Mesurez vos publicités et créez des audiences de reciblage à partir des visiteurs de votre page.", ar: "قِس إعلاناتك وابنِ جماهير إعادة الاستهداف من زوار صفحتك." },
    steps: [
      { en: "Open **Share & pixels** and scroll to the pixels section.", fr: "Ouvrez **Partage & pixels** et descendez jusqu'aux pixels.", ar: "افتح **المشاركة والبكسل** وانزل إلى قسم البكسل." },
      { en: "Paste your Meta Pixel and/or TikTok Pixel. You can paste the full code: we extract the ID automatically.", fr: "Collez votre Meta Pixel et/ou TikTok Pixel. Vous pouvez coller le code complet : l'identifiant est extrait automatiquement.", ar: "الصق Meta Pixel و/أو TikTok Pixel. يمكنك لصق الكود كاملاً وسنستخرج المعرّف تلقائياً." },
      { en: "Save. Pixels load only for your visitors, never for you, so your own visits don't skew the data.", fr: "Enregistrez. Les pixels se chargent uniquement pour vos visiteurs, jamais pour vous, afin de ne pas fausser les données.", ar: "احفظ. البكسلات تعمل لزوارك فقط وليس لك، حتى لا تؤثّر زياراتك على البيانات." },
    ],
    tips: [
      { en: "Leave a field empty and save to remove that pixel.", fr: "Laissez un champ vide et enregistrez pour retirer ce pixel.", ar: "اترك الحقل فارغاً واحفظ لإزالة ذلك البكسل." },
    ],
    related: ["share-links-qr", "audience-protection"],
  },
  {
    slug: "audience-protection", category: "traffic", dashboard: "/dashboard/audience",
    title: { en: "Target countries and block bots", fr: "Cibler des pays et bloquer les robots", ar: "استهداف الدول وحجب الروبوتات" },
    summary: { en: "Decide who reaches your affiliate links and keep bots away from them to protect your affiliate accounts.", fr: "Décidez qui atteint vos liens affiliés et tenez les robots à l'écart pour protéger vos comptes.", ar: "قرّر من يصل إلى روابط الأفلييت الخاصة بك وأبعد الروبوتات عنها لحماية حساباتك." },
    steps: [
      { en: "Open **Audience** in your dashboard.", fr: "Ouvrez **Audience** dans votre tableau de bord.", ar: "افتح **الجمهور** في لوحة التحكم." },
      { en: "Choose the countries you target. The setting applies to every offer and every store on your page.", fr: "Choisissez les pays ciblés. Le réglage s'applique à toutes les offres et boutiques de votre page.", ar: "اختر الدول التي تستهدفها، ويسري الإعداد على كل العروض والمتاجر في صفحتك." },
      { en: "Choose where visitors from other countries go: a neutral page or a destination you set (use a link without an affiliate ID they can't use).", fr: "Choisissez où vont les visiteurs des autres pays : une page neutre ou une destination de votre choix (sans identifiant affilié inutilisable pour eux).", ar: "اختر وجهة زوار الدول الأخرى: صفحة محايدة أو رابط تحدده (بدون معرّف أفلييت لبرنامج لا يشملهم)." },
      { en: "Keep bot protection on: bots get the plain product page without your affiliate ID, so they never create fake clicks.", fr: "Laissez la protection anti-robots activée : les robots reçoivent la page produit simple sans votre identifiant, donc aucun faux clic.", ar: "أبقِ حماية الروبوتات مفعّلة: تحصل الروبوتات على صفحة المنتج العادية دون معرّفك، فلا نقرات وهمية." },
    ],
    related: ["add-pixels", "affiliate-rules"],
  },
  {
    slug: "affiliate-rules", category: "traffic",
    title: { en: "Stay compliant with affiliate programs", fr: "Respecter les règles des programmes d'affiliation", ar: "الالتزام بقواعد برامج الأفلييت" },
    summary: { en: "A few simple habits keep your affiliate accounts safe and your commissions locked.", fr: "Quelques habitudes simples protègent vos comptes et sécurisent vos commissions.", ar: "عادات بسيطة تحمي حساباتك وتضمن تثبيت عمولاتك." },
    steps: [
      { en: "Keep the affiliate disclosure visible on your page and add *#ad* to social posts with affiliate links.", fr: "Gardez la mention d'affiliation visible et ajoutez *#ad* à vos publications contenant des liens affiliés.", ar: "أبقِ الإفصاح ظاهراً في صفحتك وأضف *#ad* لمنشوراتك التي تحتوي روابط أفلييت." },
      { en: "Mention prices as *at the time of writing*. Prices change and visitors see the final price on the store.", fr: "Indiquez les prix *au moment de la rédaction* : ils changent et le visiteur voit le prix final sur la boutique.", ar: "اذكر الأسعار بعبارة *وقت الكتابة*، فالأسعار تتغيّر والزائر يرى السعر النهائي في المتجر." },
      { en: "Use only coupons issued to affiliates and traffic sources you declared in each program.", fr: "Utilisez uniquement des codes promo destinés aux affiliés et les sources de trafic déclarées dans chaque programme.", ar: "استخدم فقط الكوبونات المخصّصة للمسوّقين ومصادر الزيارات التي صرّحت بها في كل برنامج." },
      { en: "Never present yourself as the store, and don't use its logo as your own brand.", fr: "Ne vous présentez jamais comme la boutique et n'utilisez pas son logo comme votre marque.", ar: "لا تقدّم نفسك على أنك المتجر، ولا تستخدم شعاره كهوية لك." },
    ],
    related: ["language-and-disclosure", "audience-protection"],
  },

  // -------------------- الدومين والفريق --------------------
  {
    slug: "connect-custom-domain", category: "domains-team", popular: true, dashboard: "/dashboard/domain",
    title: { en: "Connect your own domain", fr: "Connecter votre propre domaine", ar: "ربط دومينك الخاص" },
    summary: { en: "Use a domain you own (like mydeals.com or shop.mydeals.com) for your page instead of the Primeshelf link.", fr: "Utilisez un domaine qui vous appartient (comme mydeals.com ou shop.mydeals.com) à la place du lien Primeshelf.", ar: "استخدم دوميناً تملكه (مثل mydeals.com أو shop.mydeals.com) لصفحتك بدلاً من رابط Primeshelf." },
    steps: [
      { en: "Open **Custom domain**, type the domain you bought (without https:// or any path) and click **Connect**.", fr: "Ouvrez **Domaine personnalisé**, saisissez votre domaine (sans https:// ni chemin) et cliquez sur **Connecter**.", ar: "افتح **الدومين الخاص**، اكتب الدومين الذي اشتريته (بدون https:// أو أي مسار) واضغط **ربط**." },
      { en: "Open the DNS settings at your domain provider (often called *DNS*, *Advanced DNS* or *Manage DNS*).", fr: "Ouvrez les réglages DNS chez votre fournisseur (souvent *DNS*, *DNS avancé* ou *Gérer les DNS*).", ar: "افتح إعدادات DNS لدى مزوّد الدومين (غالباً باسم *DNS* أو *Advanced DNS* أو *Manage DNS*)." },
      { en: "Add the records shown in your dashboard exactly as displayed. Click any value to copy it.", fr: "Ajoutez les enregistrements affichés dans votre tableau de bord, exactement tels quels. Cliquez sur une valeur pour la copier.", ar: "أضف السجلات المعروضة في لوحة التحكم كما هي تماماً. اضغط على أي قيمة لنسخها." },
      { en: "Wait while we check automatically. Once ready, your page opens on your domain with https, and your old Primeshelf link redirects to it.", fr: "Patientez pendant la vérification automatique. Ensuite, votre page s'ouvre sur votre domaine en https et l'ancien lien Primeshelf y redirige.", ar: "انتظر أثناء التحقق التلقائي. بعد الجاهزية تفتح صفحتك على دومينك بـ https، ويُحوَّل رابط Primeshelf القديم إليه." },
    ],
    tips: [
      { en: "DNS changes can take from a few minutes to a few hours to spread across the internet.", fr: "Les changements DNS peuvent prendre de quelques minutes à quelques heures pour se propager.", ar: "قد تستغرق تغييرات DNS من دقائق إلى ساعات لتنتشر عبر الإنترنت." },
      { en: "If the domain was used on another platform, add the TXT record too to prove it's yours.", fr: "Si le domaine a servi sur une autre plateforme, ajoutez aussi l'enregistrement TXT pour prouver qu'il vous appartient.", ar: "إن استُخدم الدومين على منصة أخرى، أضف سجل TXT أيضاً لإثبات ملكيتك له." },
    ],
    related: ["verify-domain-platforms", "change-page-link"],
  },
  {
    slug: "verify-domain-platforms", category: "domains-team", dashboard: "/dashboard/domain",
    title: { en: "Verify your domain with Meta, Google, Pinterest and Bing", fr: "Vérifier votre domaine auprès de Meta, Google, Pinterest et Bing", ar: "توثيق دومينك لدى ميتا وGoogle وبنترست وBing" },
    summary: { en: "Platforms trust verified domains more. Meta lets you edit link previews and run ads to your domain.", fr: "Les plateformes font davantage confiance aux domaines vérifiés. Meta vous permet de modifier les aperçus et de diffuser des publicités vers votre domaine.", ar: "المنصات تثق أكثر بالدومينات الموثّقة، وميتا تتيح لك تعديل معاينات الروابط وتشغيل الإعلانات نحو دومينك." },
    steps: [
      { en: "In the platform (for example Meta Business Suite or Google Search Console), choose the *meta tag* verification method.", fr: "Dans la plateforme (par exemple Meta Business Suite ou Google Search Console), choisissez la vérification par *balise meta*.", ar: "في المنصة (مثل Meta Business Suite أو Google Search Console) اختر طريقة التوثيق عبر *وسم meta*." },
      { en: "Copy the code or the full <meta> tag exactly as the platform gives it.", fr: "Copiez le code ou la balise <meta> complète, exactement comme la plateforme la fournit.", ar: "انسخ الكود أو وسم <meta> كاملاً كما تعطيه المنصة تماماً." },
      { en: "Paste it in the verification section of **Custom domain** and save. We add the tag to your page automatically.", fr: "Collez-le dans la section de vérification de **Domaine personnalisé** et enregistrez. La balise est ajoutée automatiquement à votre page.", ar: "الصقه في قسم التوثيق في **الدومين الخاص** واحفظ، وسنضيف الوسم إلى صفحتك تلقائياً." },
      { en: "Go back to the platform and click **Verify**.", fr: "Revenez sur la plateforme et cliquez sur **Vérifier**.", ar: "ارجع إلى المنصة واضغط **تحقّق**." },
    ],
    related: ["connect-custom-domain", "seo-basics"],
  },
  {
    slug: "invite-team", category: "domains-team", dashboard: "/dashboard/team",
    title: { en: "Invite team members and approve their changes", fr: "Inviter des membres et approuver leurs modifications", ar: "دعوة أعضاء الفريق والموافقة على تعديلاتهم" },
    summary: { en: "Get help managing your page while keeping full control over what goes live.", fr: "Faites-vous aider pour gérer votre page tout en gardant le contrôle sur ce qui est publié.", ar: "احصل على مساعدة في إدارة صفحتك مع الاحتفاظ بالتحكم الكامل فيما يُنشر." },
    steps: [
      { en: "Open **Team** and enter the email of the person you want to invite.", fr: "Ouvrez **Équipe** et saisissez l'e-mail de la personne à inviter.", ar: "افتح **الفريق** وأدخل بريد الشخص الذي تريد دعوته." },
      { en: "Keep **approval** on (recommended): every change they make is sent to you first.", fr: "Laissez l'**approbation** activée (recommandé) : chaque modification vous est d'abord envoyée.", ar: "أبقِ **الموافقة** مفعّلة (موصى به): كل تعديل يقوم به يُرسل إليك أولاً." },
      { en: "They receive an email with a link to create their password and join your page.", fr: "La personne reçoit un e-mail avec un lien pour créer son mot de passe et rejoindre votre page.", ar: "يصله بريد برابط لإنشاء كلمة المرور والانضمام إلى صفحتك." },
      { en: "Review pending changes in **Team** and approve or reject each one. Nothing goes live until you approve it.", fr: "Examinez les modifications en attente dans **Équipe** et approuvez ou refusez chacune. Rien n'est publié sans votre accord.", ar: "راجع التعديلات المعلّقة في **الفريق** ووافق أو ارفض كلاً منها. لا شيء يُنشر قبل موافقتك." },
    ],
    tips: [
      { en: "You can change the approval setting for each member at any time.", fr: "Vous pouvez modifier le réglage d'approbation de chaque membre à tout moment.", ar: "يمكنك تغيير إعداد الموافقة لكل عضو في أي وقت." },
    ],
    related: ["notifications", "change-email-password"],
  },

  // -------------------- الحساب --------------------
  {
    slug: "change-email-password", category: "account", dashboard: "/dashboard/account",
    title: { en: "Change your email or password", fr: "Modifier votre e-mail ou votre mot de passe", ar: "تغيير بريدك أو كلمة المرور" },
    summary: { en: "Keep your account secure and your login details up to date.", fr: "Gardez votre compte sécurisé et vos identifiants à jour.", ar: "حافظ على أمان حسابك وحدّث بيانات الدخول." },
    steps: [
      { en: "Open **Account** in your dashboard and click **Edit** to unlock your details.", fr: "Ouvrez **Compte** et cliquez sur **Modifier** pour déverrouiller vos informations.", ar: "افتح **الحساب** واضغط **تعديل** لفتح بياناتك." },
      { en: "To change your email, enter the new address and your current password to confirm.", fr: "Pour changer d'e-mail, saisissez la nouvelle adresse et votre mot de passe actuel pour confirmer.", ar: "لتغيير البريد، أدخل العنوان الجديد وكلمة المرور الحالية للتأكيد." },
      { en: "To change your password, use uppercase and lowercase letters, numbers and a symbol.", fr: "Pour changer de mot de passe, utilisez majuscules, minuscules, chiffres et un symbole.", ar: "لتغيير كلمة المرور، استخدم أحرفاً كبيرة وصغيرة وأرقاماً ورمزاً." },
      { en: "Save. We email you a security notice whenever your email or password changes.", fr: "Enregistrez. Un avis de sécurité vous est envoyé à chaque changement d'e-mail ou de mot de passe.", ar: "احفظ. نرسل إليك تنبيهاً أمنياً عند كل تغيير في البريد أو كلمة المرور." },
    ],
    related: ["reset-password", "confirm-your-email"],
  },
  {
    slug: "reset-password", category: "account",
    title: { en: "Reset a forgotten password", fr: "Réinitialiser un mot de passe oublié", ar: "استعادة كلمة مرور منسية" },
    summary: { en: "Locked out? Get a secure link by email to choose a new password.", fr: "Bloqué ? Recevez un lien sécurisé par e-mail pour choisir un nouveau mot de passe.", ar: "لا تستطيع الدخول؟ احصل على رابط آمن عبر البريد لاختيار كلمة مرور جديدة." },
    steps: [
      { en: "On the login page, click **Forgot password**.", fr: "Sur la page de connexion, cliquez sur **Mot de passe oublié**.", ar: "في صفحة تسجيل الدخول اضغط **نسيت كلمة المرور**." },
      { en: "Enter the email of your account. We send you a secure link.", fr: "Saisissez l'e-mail de votre compte : un lien sécurisé vous est envoyé.", ar: "أدخل بريد حسابك، وسنرسل لك رابطاً آمناً." },
      { en: "Open the link within the time shown in the email and choose a new password.", fr: "Ouvrez le lien dans le délai indiqué dans l'e-mail et choisissez un nouveau mot de passe.", ar: "افتح الرابط خلال المدة المذكورة في الرسالة واختر كلمة مرور جديدة." },
    ],
    tips: [
      { en: "Didn't get the email? Check your spam folder, then request a new link.", fr: "Pas d'e-mail ? Vérifiez vos spams, puis demandez un nouveau lien.", ar: "لم تصلك الرسالة؟ تحقّق من الرسائل غير المرغوبة ثم اطلب رابطاً جديداً." },
    ],
    related: ["change-email-password"],
  },
  {
    slug: "notifications", category: "account",
    title: { en: "Understand your notifications", fr: "Comprendre vos notifications", ar: "فهم إشعاراتك" },
    summary: { en: "The bell at the top of your dashboard keeps you up to date on your page and your team.", fr: "La cloche en haut du tableau de bord vous tient informé de votre page et de votre équipe.", ar: "الجرس أعلى لوحة التحكم يبقيك على اطلاع بصفحتك وفريقك." },
    steps: [
      { en: "Click the bell to see your latest notifications. A red badge shows how many are unread.", fr: "Cliquez sur la cloche pour voir vos dernières notifications. Un badge rouge indique le nombre de non lues.", ar: "اضغط الجرس لترى آخر الإشعارات، ويظهر رقم أحمر بعدد غير المقروءة." },
      { en: "You're notified of milestones (like your page reaching a number of visits), daily summaries and team requests.", fr: "Vous êtes averti des étapes clés (comme un nombre de visites atteint), des résumés quotidiens et des demandes d'équipe.", ar: "تصلك إشعارات بالإنجازات (مثل بلوغ صفحتك عدداً من الزيارات)، والملخّصات اليومية، وطلبات الفريق." },
      { en: "Click a notification to open the related page, or open the full notifications page to see them all.", fr: "Cliquez sur une notification pour ouvrir la page concernée, ou ouvrez la page des notifications pour toutes les voir.", ar: "اضغط على إشعار لفتح الصفحة المعنية، أو افتح صفحة الإشعارات لرؤيتها كلها." },
    ],
    related: ["invite-team", "read-your-stats"],
  },
];
