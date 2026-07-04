// ── بيانات وهمية للعرض فقط — استبدلها لاحقًا بطلبات API حقيقية ──────────────
// ملاحظة: نُبقي التأخير الوهمي في hooks/useAsyncData.js حتى تظهر حالات
// Loading/Empty/Error بشكل طبيعي أثناء التطوير.

export const ORDERS = [
  { id: "ORD-001", customer: "أحمد محمد",   pickup: "السوق المركزي",    dropoff: "حي النزهة",          item: "طرد صغير", status: "delivered",  price: 38, driver: "كريم علي",  distance: 3.2, time: "10:30 ص", rating: 5 },
  { id: "ORD-002", customer: "سارة الأحمد", pickup: "مطعم البيت",        dropoff: "شارع الملك عبدالله", item: "طلب طعام", status: "in_transit", price: 48, driver: "محمود حسن", distance: 4.0, time: "11:15 ص", rating: null },
  { id: "ORD-003", customer: "محمد علي",    pickup: "الصيدلية المركزية", dropoff: "الحي الجديد",        item: "أدوية",    status: "pending",    price: 55, driver: null,        distance: 4.6, time: "11:45 ص", rating: null },
  { id: "ORD-004", customer: "فاطمة حسن",   pickup: "المجمع التجاري",    dropoff: "حي الملك فهد",       item: "ملابس",    status: "pending",    price: 72, driver: null,        distance: 6.0, time: "12:00 م", rating: null },
  { id: "ORD-005", customer: "عمر إبراهيم", pickup: "مركز البريد",       dropoff: "الحي الغربي",        item: "وثائق",    status: "delivered",  price: 30, driver: "عمر خالد",  distance: 2.5, time: "09:00 ص", rating: 4 },
];

export const DRIVERS = [
  { id: "DRV-001", name: "كريم علي",       phone: "0501234567", status: "busy",      rating: 4.8, deliveries: 234, earnings: 1840, av: "ك" },
  { id: "DRV-002", name: "محمود حسن",      phone: "0507654321", status: "busy",      rating: 4.6, deliveries: 189, earnings: 1520, av: "م" },
  { id: "DRV-003", name: "عمر خالد",       phone: "0509876543", status: "available", rating: 4.9, deliveries: 312, earnings: 2150, av: "ع" },
  { id: "DRV-004", name: "يوسف إبراهيم",   phone: "0503456789", status: "offline",   rating: 4.5, deliveries: 156, earnings: 1280, av: "ي" },
];

export const ST = {
  pending:    { label: "قيد الانتظار", dot: "bg-amber-400", text: "text-amber-700", bg: "bg-amber-50" },
  in_transit: { label: "جاري التوصيل", dot: "bg-blue-500",  text: "text-blue-700",  bg: "bg-blue-50"  },
  delivered:  { label: "تم التوصيل",  dot: "bg-green-500", text: "text-green-700", bg: "bg-green-50" },
  cancelled:  { label: "ملغي",        dot: "bg-red-400",   text: "text-red-700",   bg: "bg-red-50"   },
  available:  { label: "متاح",        dot: "bg-green-500", text: "text-green-700", bg: "bg-green-50" },
  busy:       { label: "مشغول",       dot: "bg-blue-500",  text: "text-blue-700",  bg: "bg-blue-50"  },
  offline:    { label: "غير متصل",    dot: "bg-gray-400",  text: "text-gray-500",  bg: "bg-gray-100" },
};

// محاكاة نداء شبكة (تُستخدم مع useAsyncData) — تفشل عشوائيًا ~12% من المرات
// لإظهار حالة الخطأ (Error state) بشكل واقعي أثناء التطوير والاختبار.
export function fetchMock(data, { delay = 700, failRate = 0 } = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < failRate) {
        reject(new Error("تعذّر الاتصال بالخادم"));
      } else {
        resolve(data);
      }
    }, delay);
  });
}
