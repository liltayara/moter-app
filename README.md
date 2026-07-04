# موتر (Moter) — نسخة مُعاد تنظيمها

هذا تحويل لملف `moter-app.jsx` الواحد (1097 سطر) إلى مشروع Vite + React منظّم،
مع تطبيق 6 تحسينات مطلوبة. ملخص سريع لكل واحدة ومكانها:

## 1. نظام التصميم الموحّد + الخط العربي
- `tailwind.config.js`: ألوان موحّدة (`ink`, `hairline`, `status`) بدل تكرار
  `style={{borderColor:"#EFEFEF"}}` في كل شاشة، وخط **Cairo** كخط افتراضي
  (`fontFamily.sans`).
- `index.html`: يحمّل خط Cairo من Google Fonts.
- استُبدلت كل الحدود اللونية المكرّرة inline بكلاسات مثل `border-hairline`,
  `rounded-card`, `rounded-pill`.

## 2. حالات Loading / Empty / Error لكل شاشة
- `src/hooks/useAsyncData.js`: hook موحّد يُرجع `status` (`loading|success|error`).
- `src/components/common/Skeleton.jsx`: أشكال تحميل (skeleton) بدل شاشة فارغة.
- `src/components/common/StateViews.jsx`: `EmptyState` و`ErrorState` جاهزتان
  (مع زر "إعادة المحاولة").
- طُبّقت على: `AdminOverview`, `AdminOrders`, `AdminDrivers`, `CHistory`,
  `DDashboard`, `DOrders`. شاشات الفورمات البحتة (Login, CForm, AdminSettings)
  تستخدم حالة "جارٍ الحفظ/الإرسال" بدل ذلك (أنسب لها).
- بيانات `fetchMock()` في `data/mock-data.js` تفشل عشوائيًا لتجربة حالة الخطأ.

## 3. الحركات والانتقالات
- `PageTransition.jsx`: يُغلّف كل شاشة بحركة دخول موحّدة (fade + slide-up).
- كلاسات `animate-slide-up`, `animate-fade-in`, `animate-pop-in`,
  `animate-shimmer` معرّفة في `tailwind.config.js`.
- تُحترم إعدادات "تقليل الحركة" في نظام المستخدم (`prefers-reduced-motion`)
  عبر `src/styles/index.css`.

## 4. Validation على الفورمات
- `src/utils/validation.js`: دوال تحقق عامة (بريد، كلمة مرور، حقل مطلوب...).
- `src/components/common/FormField.jsx`: حقل موحّد يعرض رسالة الخطأ تلقائيًا.
- طُبّق فعليًا على: **تسجيل الدخول** (بريد/كلمة مرور + خطأ خادم وهمي)،
  **فورم الطلب الجديد** (نقطة الاستلام/التسليم/نوع الشيء)، **إعدادات الإدارة**
  (لا يمكن حفظ سعر كيلومتر ≤ صفر).

## 5. PWA Shell + Safe Areas
- `public/manifest.json`: اسم/أيقونات/ألوان التطبيق (يحتاج توليد أيقونات PNG
  فعلية من `public/icons/icon.svg` بمقاسات 192 و512 — أضفتُ SVG placeholder
  فقط لأنني لا أستطيع توليد صور PNG هنا).
- `public/sw.js` + تسجيله في `src/main.jsx`: تخزين مؤقت بسيط لعمل offline-first.
- `index.html`: `viewport-fit=cover` لتفعيل `env(safe-area-inset-*)`.
- كلاسات `safe-top`, `safe-bottom`, `pt-safe-header`, `pb-safe-nav` في
  `src/styles/index.css` تستبدل الـ `pt-14` الثابتة القديمة، فلا يختفي المحتوى
  خلف النوتش أو خط الهوم بار.

## 6. إعادة تنظيم الملفات
```
src/
  App.jsx                  ← التوجيه الرئيسي بين الأدوار الثلاثة
  main.jsx                 ← نقطة الدخول + تسجيل service worker
  data/mock-data.js         ← ORDERS, DRIVERS, ST, fetchMock()
  utils/validation.js       ← دوال التحقق
  hooks/useAsyncData.js     ← hook التحميل/الخطأ/النجاح
  styles/index.css          ← Tailwind + الخط + safe-area + الحركات
  components/common/        ← Badge, DeliveryMap, Skeleton, StateViews,
                              FormField, PageTransition (مشتركة بين الأدوار)
  screens/
    WelcomeScreen.jsx, LoginScreen.jsx
    admin/    (AdminApp, AdminOverview, AdminOrders, AdminDrivers, AdminSettings)
    customer/ (CustomerApp, CHome, CForm, CPreview, CTracking, CHistory, CProfile)
    driver/   (DriverApp, DDashboard, DOrders, DActive, DEarnings, DProfile)
```

## التشغيل
```bash
npm install
npm run dev       # تطوير محلي
npm run build     # بناء نهائي + توليد service worker كامل عبر vite-plugin-pwa
```

## ملاحظات صادقة
- كل البيانات ما زالت وهمية (mock) — الشاشات جاهزة لربطها بـ API حقيقي عبر
  استبدال `fetchMock(...)` بنداء fetch فعلي داخل `useAsyncData`.
- أيقونات PWA (PNG) لم تُولَّد فعليًا؛ يوجد SVG placeholder فقط في
  `public/icons/icon.svg`، يحتاج تصديرًا لمقاسات 192/512/512-maskable.
- لم أختبر تشغيل المشروع فعليًا هنا (لا يوجد اتصال شبكة لتثبيت الحزم في بيئتي)،
  فتأكد من `npm install` أولاً عندك قبل `npm run dev`.
