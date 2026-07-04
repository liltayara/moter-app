import { AlertCircle, Inbox, RefreshCw } from "lucide-react";

/** يُعرض عندما ينجح الطلب لكن لا توجد بيانات (لا طلبات، لا سائقون...) */
export function EmptyState({ icon: Icon = Inbox, title, subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6 animate-fade-in">
      <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-4">
        <Icon size={26} className="text-gray-300" />
      </div>
      <p className="font-black text-gray-950">{title}</p>
      {subtitle && <p className="text-gray-400 text-sm mt-1 max-w-[240px]">{subtitle}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

/** يُعرض عند فشل الطلب (خطأ شبكة/خادم) مع زر إعادة محاولة */
export function ErrorState({ message = "حدث خطأ غير متوقع", onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6 animate-fade-in">
      <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-4">
        <AlertCircle size={26} className="text-red-400" />
      </div>
      <p className="font-black text-gray-950">تعذّر تحميل البيانات</p>
      <p className="text-gray-400 text-sm mt-1 max-w-[240px]">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 flex items-center gap-2 bg-gray-950 text-white px-5 py-2.5 rounded-xl font-bold text-sm active:scale-95 transition-transform"
        >
          <RefreshCw size={15} /> إعادة المحاولة
        </button>
      )}
    </div>
  );
}

/** سبينر صغير لأزرار "جارٍ الحفظ/الإرسال" */
export function InlineSpinner({ className = "" }) {
  return (
    <svg className={`animate-spin ${className}`} width="16" height="16" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>
  );
}
