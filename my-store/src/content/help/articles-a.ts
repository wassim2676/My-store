import type { HelpArticle } from "./types";

// ==================== 🚀 البداية · 📦 العروض · 🎨 التصميم ====================
export const HELP_A: HelpArticle[] = [
  // -------------------- البداية --------------------
  {
    slug: "create-your-page", category: "getting-started", popular: true, dashboard: "/dashboard",
    title: { en: "Create your page in two minutes", fr: "Créer votre page en deux minutes", ar: "أنشئ صفحتك في دقيقتين" },
    summary: { en: "Sign up, choose your page name and link, and get a live storefront you can share right away.", fr: "Inscrivez-vous, choisissez le nom et le lien de votre page et obtenez une vitrine en ligne à partager immédiatement.", ar: "سجّل، اختر اسم صفحتك ورابطها، واحصل على واجهة جاهزة للمشاركة فوراً." },
    steps: [
      { en: "Click **Get started** at the top of the site and create your account with your name, email and a strong password.", fr: "Cliquez sur **Commencer** en haut du site et créez votre compte avec votre nom, votre e-mail et un mot de passe solide.", ar: "اضغط **ابدأ الآن** أعلى الموقع وأنشئ حسابك باسمك وبريدك وكلمة مرور قوية." },
      { en: "Choose your page name, for example *Sarah's Home Finds*. You can change it later.", fr: "Choisissez le nom de votre page, par exemple *Les trouvailles de Sarah*. Vous pourrez le modifier.", ar: "اختر اسم صفحتك، مثل *اختيارات سارة للمنزل*. يمكنك تغييره لاحقاً." },
      { en: "Pick your page link, such as primeshelf.store/sarah. Short, memorable links work best on social media.", fr: "Choisissez le lien de votre page, comme primeshelf.store/sarah. Les liens courts et faciles à retenir fonctionnent mieux sur les réseaux.", ar: "اختر رابط صفحتك مثل primeshelf.store/sarah. الروابط القصيرة السهلة أفضل على الشبكات الاجتماعية." },
      { en: "Open your dashboard and follow the quick checklist on the overview: add your first offer, customize your design and share your link.", fr: "Ouvrez votre tableau de bord et suivez la liste rapide de l'aperçu : ajoutez une offre, personnalisez le design et partagez votre lien.", ar: "افتح لوحة التحكم واتبع قائمة الخطوات السريعة في النظرة العامة: أضف أول عرض، خصّص التصميم وشارك رابطك." },
    ],
    tips: [
      { en: "Use the same name as your social profiles so followers recognize you instantly.", fr: "Utilisez le même nom que sur vos réseaux pour que vos abonnés vous reconnaissent.", ar: "استخدم نفس اسم حساباتك على الشبكات ليتعرّف عليك متابعوك فوراً." },
    ],
    related: ["confirm-your-email", "dashboard-overview", "add-an-offer"],
  },
  {
    slug: "confirm-your-email", category: "getting-started", dashboard: "/dashboard",
    title: { en: "Confirm your email address", fr: "Confirmer votre adresse e-mail", ar: "تأكيد بريدك الإلكتروني" },
    summary: { en: "Confirming your email activates your account, secures password recovery and keeps important notices reaching you.", fr: "Confirmer votre e-mail active votre compte, sécurise la récupération du mot de passe et vous garantit de recevoir les avis importants.", ar: "تأكيد البريد يفعّل حسابك ويؤمّن استعادة كلمة المرور ويضمن وصول التنبيهات المهمة إليك." },
    steps: [
      { en: "After signing up, open the email we sent you and click **Confirm my email**.", fr: "Après l'inscription, ouvrez l'e-mail reçu et cliquez sur **Confirmer mon e-mail**.", ar: "بعد التسجيل افتح الرسالة التي أرسلناها واضغط **تأكيد بريدي**." },
      { en: "Can't find it? Check your spam or promotions folder.", fr: "Introuvable ? Vérifiez vos dossiers spam ou promotions.", ar: "لم تجدها؟ تحقّق من مجلد الرسائل غير المرغوبة أو العروض." },
      { en: "Still nothing? Click **Resend link** in the banner at the top of your dashboard to get a new link.", fr: "Toujours rien ? Cliquez sur **Renvoyer le lien** dans le bandeau en haut du tableau de bord.", ar: "ما زال لا شيء؟ اضغط **إعادة إرسال الرابط** في الشريط أعلى لوحة التحكم للحصول على رابط جديد." },
    ],
    tips: [
      { en: "Confirmation links expire after a while for your security. Request a new one if yours no longer works.", fr: "Par sécurité, les liens expirent au bout d'un moment. Demandez-en un nouveau si le vôtre ne fonctionne plus.", ar: "روابط التأكيد تنتهي صلاحيتها بعد مدة حفاظاً على أمانك. اطلب رابطاً جديداً إن لم يعمل رابطك." },
    ],
    related: ["create-your-page", "change-email-password"],
  },
  {
    slug: "dashboard-overview", category: "getting-started", dashboard: "/dashboard",
    title: { en: "Understand your dashboard overview", fr: "Comprendre l'aperçu du tableau de bord", ar: "فهم النظرة العامة في لوحة التحكم" },
    summary: { en: "The overview shows how your page performed over the last 30 days and what to do next.", fr: "L'aperçu montre les performances de votre page sur les 30 derniers jours et la suite à donner.", ar: "تعرض النظرة العامة أداء صفحتك خلال آخر 30 يوماً وما عليك فعله بعد ذلك." },
    steps: [
      { en: "**Views** count the visits to your page and offers.", fr: "Les **vues** comptent les visites de votre page et de vos offres.", ar: "**المشاهدات** تحسب زيارات صفحتك وعروضك." },
      { en: "**Clicks** count visitors who pressed a buy button and were sent to the store.", fr: "Les **clics** comptent les visiteurs qui ont appuyé sur un bouton d'achat et ont été envoyés vers la boutique.", ar: "**النقرات** تحسب الزوار الذين ضغطوا زر الشراء وانتقلوا إلى المتجر." },
      { en: "**Click rate** is clicks divided by views. It tells you how convincing your page is.", fr: "Le **taux de clic** correspond aux clics divisés par les vues : il mesure le pouvoir de conviction de votre page.", ar: "**نسبة النقر** هي النقرات مقسومة على المشاهدات، وتقيس مدى إقناع صفحتك." },
      { en: "The daily charts and the **traffic sources** card show which days and which platforms bring your visitors.", fr: "Les graphiques quotidiens et la carte **sources de trafic** montrent quels jours et quelles plateformes vous amènent des visiteurs.", ar: "الرسوم اليومية وبطاقة **مصادر الزيارات** تكشف الأيام والمنصات التي تجلب زوارك." },
    ],
    tips: [
      { en: "Check your overview once a week: move your best offers to the top and replace those that get no clicks.", fr: "Consultez l'aperçu chaque semaine : remontez vos meilleures offres et remplacez celles qui ne sont pas cliquées.", ar: "راجع النظرة العامة أسبوعياً: ارفع أفضل عروضك للأعلى واستبدل التي لا تحصل على نقرات." },
    ],
    related: ["read-your-stats", "organize-offers"],
  },

  // -------------------- العروض --------------------
  {
    slug: "add-an-offer", category: "offers", popular: true, dashboard: "/dashboard/offers/new",
    title: { en: "Add an affiliate offer", fr: "Ajouter une offre affiliée", ar: "إضافة عرض أفلييت" },
    summary: { en: "Each offer becomes a product card on your page and a full review page with a buy button that sends visitors to your affiliate link.", fr: "Chaque offre devient une fiche produit sur votre page et une page d'avis complète avec un bouton d'achat vers votre lien affilié.", ar: "يتحوّل كل عرض إلى بطاقة منتج في صفحتك وصفحة مراجعة كاملة بزر شراء يوجّه الزائر إلى رابط الأفلييت الخاص بك." },
    steps: [
      { en: "Go to **Add offer** in your dashboard.", fr: "Allez dans **Ajouter une offre** depuis votre tableau de bord.", ar: "اذهب إلى **إضافة عرض** في لوحة التحكم." },
      { en: "Paste your affiliate link. The store (Amazon, Walmart, Target…) is detected automatically when possible.", fr: "Collez votre lien affilié. La boutique (Amazon, Walmart, Target…) est détectée automatiquement lorsque c'est possible.", ar: "الصق رابط الأفلييت. يتم التعرّف على المتجر (أمازون، وولمارت، تارجت…) تلقائياً عندما يكون ذلك ممكناً." },
      { en: "Write a clear product title, for example *Sony WH-1000XM5 Wireless Headphones*.", fr: "Rédigez un titre clair, par exemple *Casque sans fil Sony WH-1000XM5*.", ar: "اكتب عنواناً واضحاً للمنتج، مثل *سماعات Sony WH-1000XM5 اللاسلكية*." },
      { en: "Add images by uploading, dragging or pasting them. The first image is the cover.", fr: "Ajoutez des images en les important, en les glissant ou en les collant. La première image sert de couverture.", ar: "أضف الصور برفعها أو سحبها أو لصقها. الصورة الأولى هي الغلاف." },
      { en: "Write a short review (shown on the card) and, if you like, a full review with pros, cons and a verdict.", fr: "Rédigez un avis court (affiché sur la fiche) et, si vous le souhaitez, un avis complet avec points forts, points faibles et verdict.", ar: "اكتب مراجعة قصيرة (تظهر على البطاقة) وإن أردت مراجعة كاملة بالمزايا والعيوب والحكم النهائي." },
      { en: "Click **Publish offer**. Your offer appears on your page instantly.", fr: "Cliquez sur **Publier l'offre**. Votre offre apparaît immédiatement sur votre page.", ar: "اضغط **نشر العرض**، ويظهر عرضك في صفحتك فوراً." },
    ],
    tips: [
      { en: "Prices are optional. Store prices change often, and the visitor always sees the final price on the store.", fr: "Les prix sont facultatifs : ils changent souvent, et le visiteur voit toujours le prix final sur la boutique.", ar: "الأسعار اختيارية، فأسعار المتاجر تتغيّر كثيراً والزائر يرى السعر النهائي في المتجر دائماً." },
      { en: "Leave the button label empty to use *Buy on Amazon* (with the detected store name).", fr: "Laissez le libellé du bouton vide pour utiliser *Acheter sur Amazon* (avec le nom de la boutique détectée).", ar: "اترك نص الزر فارغاً ليظهر *اشترِ من أمازون* (باسم المتجر المكتشف)." },
    ],
    related: ["offer-images", "organize-offers", "write-great-reviews"],
  },
  {
    slug: "offer-images", category: "offers", dashboard: "/dashboard/offers/new",
    title: { en: "Add and manage offer images", fr: "Ajouter et gérer les images d'une offre", ar: "إضافة صور العروض وإدارتها" },
    summary: { en: "Great images make your cards look premium and build trust. Here's how to add them the right way.", fr: "De belles images rendent vos fiches premium et inspirent confiance. Voici comment bien les ajouter.", ar: "الصور الجيدة تجعل بطاقاتك فاخرة وتبني الثقة. إليك طريقة إضافتها بالشكل الصحيح." },
    steps: [
      { en: "In the offer form, drag and drop images into the media area, paste them with Ctrl+V, or click to browse.", fr: "Dans le formulaire de l'offre, glissez-déposez vos images, collez-les avec Ctrl+V ou cliquez pour parcourir.", ar: "في نموذج العرض، اسحب الصور وأفلتها في منطقة الوسائط، أو الصقها بـ Ctrl+V، أو اضغط للتصفّح." },
      { en: "You can also paste an image URL: right-click the product image on the store and choose *Copy image address*.", fr: "Vous pouvez aussi coller l'URL d'une image : clic droit sur l'image du produit puis *Copier l'adresse de l'image*.", ar: "يمكنك أيضاً لصق رابط الصورة: انقر بالزر الأيمن على صورة المنتج في المتجر واختر *نسخ عنوان الصورة*." },
      { en: "Reorder images so the best one comes first. It becomes the cover on your page and in share previews.", fr: "Réorganisez les images pour placer la meilleure en premier : elle sert de couverture sur votre page et dans les aperçus de partage.", ar: "رتّب الصور لتكون الأفضل أولاً، فهي الغلاف في صفحتك وفي معاينات المشاركة." },
      { en: "For stores we don't recognize, upload a store logo (SVG or transparent PNG). It appears on cards and buy buttons.", fr: "Pour une boutique non reconnue, importez son logo (SVG ou PNG transparent). Il apparaît sur les fiches et les boutons d'achat.", ar: "للمتاجر غير المعروفة، ارفع شعار المتجر (SVG أو PNG بخلفية شفافة)، ويظهر على البطاقات وأزرار الشراء." },
    ],
    tips: [
      { en: "Use your own photos when you can. Real photos convert better than catalog images.", fr: "Utilisez vos propres photos quand c'est possible : elles convertissent mieux que les visuels de catalogue.", ar: "استخدم صورك الخاصة متى أمكن، فالصور الحقيقية تحقق نتائج أفضل من صور الكتالوج." },
    ],
    related: ["add-an-offer", "customize-design"],
  },
  {
    slug: "organize-offers", category: "offers", dashboard: "/dashboard/offers",
    title: { en: "Order, feature and publish your offers", fr: "Ordonner, mettre en avant et publier vos offres", ar: "ترتيب العروض وتمييزها ونشرها" },
    summary: { en: "Control what visitors see first, highlight your best picks and keep drafts private until they're ready.", fr: "Contrôlez ce que les visiteurs voient en premier, mettez en avant vos meilleures offres et gardez vos brouillons privés.", ar: "تحكّم فيما يراه الزوار أولاً، وميّز أفضل اختياراتك، واحتفظ بالمسودات خاصة حتى تجهز." },
    steps: [
      { en: "Open **My offers** to see all your offers with their status.", fr: "Ouvrez **Mes offres** pour voir toutes vos offres et leur statut.", ar: "افتح **عروضي** لترى كل عروضك وحالتها." },
      { en: "Use the arrows to reorder offers, then save the new order.", fr: "Utilisez les flèches pour réorganiser les offres, puis enregistrez le nouvel ordre.", ar: "استخدم الأسهم لإعادة ترتيب العروض ثم احفظ الترتيب الجديد." },
      { en: "Mark your best offers with the star. Featured offers appear at the top of your page.", fr: "Marquez vos meilleures offres d'une étoile : les offres mises en avant apparaissent en haut de votre page.", ar: "ميّز أفضل عروضك بالنجمة، فالعروض المميّزة تظهر أعلى صفحتك." },
      { en: "Keep an offer as a draft to work on it privately, or archive it to remove it from your page without deleting it.", fr: "Gardez une offre en brouillon pour la travailler en privé, ou archivez-la pour la retirer de la page sans la supprimer.", ar: "احتفظ بالعرض كمسودة لتعمل عليه بخصوصية، أو أرشفه لإزالته من الصفحة دون حذفه." },
    ],
    related: ["add-an-offer", "read-your-stats"],
  },
  {
    slug: "write-great-reviews", category: "offers",
    title: { en: "Write reviews that build trust and convert", fr: "Rédiger des avis qui inspirent confiance et convertissent", ar: "كتابة مراجعات تبني الثقة وتحقق المبيعات" },
    summary: { en: "Honest, specific reviews are the most powerful tool on your page. Use this simple structure.", fr: "Des avis honnêtes et précis sont l'outil le plus puissant de votre page. Suivez cette structure simple.", ar: "المراجعات الصادقة والدقيقة هي أقوى أداة في صفحتك. اتبع هذا الهيكل البسيط." },
    steps: [
      { en: "Start with a one-sentence verdict: who the product is for and whether you recommend it.", fr: "Commencez par un verdict en une phrase : à qui s'adresse le produit et si vous le recommandez.", ar: "ابدأ بحكم في جملة واحدة: لمن هذا المنتج وهل تنصح به." },
      { en: "List 3 to 5 real benefits with concrete details, not generic praise.", fr: "Listez 3 à 5 vrais avantages avec des détails concrets, pas des éloges vagues.", ar: "اذكر من 3 إلى 5 مزايا حقيقية بتفاصيل ملموسة، لا مديحاً عاماً." },
      { en: "Be honest about drawbacks and who should skip it. It makes the rest of your review believable.", fr: "Soyez honnête sur les défauts et sur ceux qui devraient passer leur chemin : cela rend le reste crédible.", ar: "كن صادقاً في ذكر العيوب ومن لا يناسبه المنتج، فهذا يجعل بقية المراجعة موثوقة." },
      { en: "Add key specifications explained in plain language, then a clear score or verdict.", fr: "Ajoutez les caractéristiques clés expliquées simplement, puis une note ou un verdict clair.", ar: "أضف أهم المواصفات بلغة بسيطة، ثم تقييماً أو حكماً واضحاً." },
    ],
    tips: [
      { en: "Never invent experiences or copy store descriptions. Your own perspective is what visitors come for.", fr: "N'inventez jamais d'expérience et ne copiez pas les descriptions des boutiques : c'est votre regard que les visiteurs recherchent.", ar: "لا تخترع تجارب ولا تنسخ أوصاف المتاجر، فوجهة نظرك هي ما يبحث عنه الزوار." },
    ],
    related: ["add-an-offer", "write-an-article"],
  },

  // -------------------- التصميم --------------------
  {
    slug: "customize-design", category: "design", popular: true, dashboard: "/dashboard/page-settings",
    title: { en: "Customize your page design", fr: "Personnaliser le design de votre page", ar: "تخصيص تصميم صفحتك" },
    summary: { en: "Make your page look like a brand: theme, colors, avatar, cover image and social links.", fr: "Donnez à votre page l'allure d'une marque : thème, couleurs, avatar, couverture et réseaux sociaux.", ar: "اجعل صفحتك تبدو كعلامة تجارية: الثيم والألوان والصورة الشخصية والغلاف وروابط التواصل." },
    steps: [
      { en: "Open **Page design** in your dashboard.", fr: "Ouvrez **Design de la page** dans votre tableau de bord.", ar: "افتح **تصميم الصفحة** في لوحة التحكم." },
      { en: "Choose a theme, then pick your accent and background colors. Text, cards and borders adapt automatically for readability.", fr: "Choisissez un thème, puis vos couleurs d'accent et de fond. Textes, fiches et bordures s'adaptent automatiquement pour rester lisibles.", ar: "اختر ثيماً ثم لون التمييز ولون الخلفية، وتتكيّف النصوص والبطاقات والحدود تلقائياً لتبقى واضحة." },
      { en: "Add your avatar, a cover image and a short tagline such as *Tested picks for a beautiful home*.", fr: "Ajoutez votre avatar, une image de couverture et une courte accroche comme *Des trouvailles testées pour une belle maison*.", ar: "أضف صورتك الشخصية وصورة غلاف وشعاراً قصيراً مثل *اختيارات مجرّبة لمنزل جميل*." },
      { en: "Add your social links so visitors can follow you, then save.", fr: "Ajoutez vos réseaux sociaux pour que les visiteurs vous suivent, puis enregistrez.", ar: "أضف روابط حساباتك ليتابعك الزوار، ثم احفظ." },
    ],
    tips: [
      { en: "Pick one accent color and stick to it everywhere: your page, your posts and your thumbnails.", fr: "Choisissez une couleur d'accent et gardez-la partout : page, publications et miniatures.", ar: "اختر لون تمييز واحداً والتزم به في كل مكان: صفحتك ومنشوراتك وصورك المصغّرة." },
    ],
    related: ["language-and-disclosure", "publish-or-hide-page", "change-page-link"],
  },
  {
    slug: "language-and-disclosure", category: "design", dashboard: "/dashboard/page-settings",
    title: { en: "Set your page language and affiliate disclosure", fr: "Définir la langue de la page et la mention d'affiliation", ar: "ضبط لغة الصفحة والإفصاح عن العمولة" },
    summary: { en: "Speak to visitors in their language and stay compliant with affiliate program rules.", fr: "Parlez aux visiteurs dans leur langue et respectez les règles des programmes d'affiliation.", ar: "خاطب الزوار بلغتهم والتزم بقواعد برامج الأفلييت." },
    steps: [
      { en: "In **Page design**, choose the language visitors see: English, French or Arabic (with a full right-to-left layout).", fr: "Dans **Design de la page**, choisissez la langue vue par les visiteurs : anglais, français ou arabe (mise en page de droite à gauche).", ar: "في **تصميم الصفحة** اختر اللغة التي يراها الزوار: الإنجليزية أو الفرنسية أو العربية (بتخطيط كامل من اليمين لليسار)." },
      { en: "Keep **Show disclosure** turned on. It's required by Amazon Associates and the FTC.", fr: "Laissez **Afficher la mention** activé : c'est exigé par Amazon Associates et la FTC.", ar: "أبقِ **إظهار الإفصاح** مفعّلاً، فهو مطلوب من Amazon Associates وقواعد FTC." },
      { en: "Edit the disclosure text in your own words, or leave it empty to use the default text.", fr: "Modifiez le texte de la mention avec vos mots, ou laissez-le vide pour utiliser le texte par défaut.", ar: "عدّل نص الإفصاح بأسلوبك، أو اتركه فارغاً لاستخدام النص الافتراضي." },
    ],
    related: ["customize-design", "affiliate-rules"],
  },
  {
    slug: "publish-or-hide-page", category: "design", dashboard: "/dashboard/page-settings",
    title: { en: "Publish or hide your page", fr: "Publier ou masquer votre page", ar: "نشر صفحتك أو إخفاؤها" },
    summary: { en: "Take your page offline while you prepare it, then publish it when you're ready.", fr: "Mettez votre page hors ligne le temps de la préparer, puis publiez-la quand vous êtes prêt.", ar: "أوقف صفحتك مؤقتاً أثناء تجهيزها، ثم انشرها عندما تكون جاهزاً." },
    steps: [
      { en: "In **Page design**, find the **Page is public** switch.", fr: "Dans **Design de la page**, repérez l'interrupteur **Page publique**.", ar: "في **تصميم الصفحة** ابحث عن مفتاح **الصفحة عامة**." },
      { en: "Turn it off to hide your page from visitors. You can still preview it while logged in.", fr: "Désactivez-le pour masquer la page aux visiteurs. Vous pouvez toujours la prévisualiser une fois connecté.", ar: "أطفئه لإخفاء الصفحة عن الزوار، ويمكنك معاينتها وأنت مسجّل الدخول." },
      { en: "Turn it back on to publish. Hidden pages are not indexed by search engines.", fr: "Réactivez-le pour publier. Les pages masquées ne sont pas indexées par les moteurs de recherche.", ar: "أعد تشغيله للنشر. الصفحات المخفية لا تؤرشفها محركات البحث." },
    ],
    related: ["customize-design", "change-page-link"],
  },
  {
    slug: "change-page-link", category: "design", dashboard: "/dashboard/page-settings",
    title: { en: "Change your page name or link", fr: "Modifier le nom ou le lien de votre page", ar: "تغيير اسم صفحتك أو رابطها" },
    summary: { en: "Rename your page or choose a new link at any time.", fr: "Renommez votre page ou choisissez un nouveau lien à tout moment.", ar: "غيّر اسم صفحتك أو اختر رابطاً جديداً في أي وقت." },
    steps: [
      { en: "Open **Page design** and edit the page name or link.", fr: "Ouvrez **Design de la page** et modifiez le nom ou le lien.", ar: "افتح **تصميم الصفحة** وعدّل الاسم أو الرابط." },
      { en: "Save your changes. The new link works immediately.", fr: "Enregistrez. Le nouveau lien fonctionne immédiatement.", ar: "احفظ التغييرات، والرابط الجديد يعمل فوراً." },
      { en: "Update your link everywhere you've shared it: bios, video descriptions and posts.", fr: "Mettez à jour le lien partout où vous l'avez partagé : bios, descriptions de vidéos et publications.", ar: "حدّث الرابط في كل مكان شاركته فيه: النبذات وأوصاف الفيديوهات والمنشورات." },
    ],
    tips: [
      { en: "Want your own address like mydeals.com? Connect a custom domain instead.", fr: "Vous voulez votre propre adresse comme mydeals.com ? Connectez plutôt un domaine personnalisé.", ar: "تريد عنواناً خاصاً مثل mydeals.com؟ اربط دوميناً خاصاً بدلاً من ذلك." },
    ],
    related: ["connect-custom-domain", "customize-design"],
  },
];
