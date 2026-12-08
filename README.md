# AYMAN ALYAZIDI — الموقع الشخصي والهوية الرقمية الاحترافية

موقع شخصي ثنائي اللغة (**العربية RTL / الإنجليزية LTR**) بهوية داكنة (`Dark Charcoal`) مع إضاءة تركواز ونعناعي (`Turquoise / Mint`) وخطوط عربية كاليغرافية (`Aref Ruqaa` و `Amiri`)، جاهز للنشر المباشر على **GitHub Pages** ومرتبط بلوحة تحكم خاصة **AYMAN ADMIN** عبر **Supabase**.

## محتويات الحزمة الكاملة
- `index.html`: الواجهة الرئيسية المتكاملة بجميع الأقسام الثمانية.
- `style.css`: نظام التصميم الكامل وإطار عرض صورتك الشخصية الأصلية دون أي تعديل على الملامح.
- `script.js`: محرك اللغة والبيانات المستخرجة بدقة من سيرتك الذاتية.
- `admin.html` و `admin.js`: لوحة التحكم الخاصة **AYMAN ADMIN** لإدارة المحتوى والصور والملفات.
- `supabase-config.js` و `supabase-schema.sql`: إعداد قاعدة البيانات ونظام المصادقة الآمن `Row Level Security`.
- `assets/profile.png`: صورتك الشخصية الأصلية كما أرفقتها تماماً دون أي تعديل.
- `assets/AYMAN-ALYAZIDI-CV.pdf`: ملف سيرتك الذاتية الأصلي جاهز للتحميل المباشر.

## خطوات النشر على GitHub Pages
1. أنشئ مستودعاً جديداً على حسابك في GitHub (مثلاً `ayman-alyazidi.github.io` أو `portfolio`).
2. ارفع جميع الملفات والمجلدات الموجودة داخل هذه الحزمة إلى المستودع.
3. ادخل إلى **Settings → Pages** في المستودع، واختر الفرع `main` والمجلد `/ (root)` ثم اضغط **Save**.
4. لتفعيل التعديل السحابي عبر لوحة `AYMAN ADMIN`: أنشئ مشروعاً في [Supabase](https://supabase.com)، ونفّذ محتوى `supabase-schema.sql` في **SQL Editor**، وأنشئ حسابك من **Authentication → Users** (مع إغلاق التسجيل العام `Disable Signups`)، ثم ضع `Project URL` و `anon public key` في `supabase-config.js`.
