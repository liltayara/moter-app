// لبنات Skeleton بسيطة تُركّب حسب شكل كل شاشة (بطاقة، سطر، دائرة...)
export function SkeletonLine({ className = "" }) {
  return <div className={`skeleton h-3 ${className}`} />;
}

export function SkeletonCircle({ size = 40, className = "" }) {
  return <div className={`skeleton rounded-full ${className}`} style={{ width: size, height: size }} />;
}

export function SkeletonCard({ className = "" }) {
  return (
    <div className={`bg-white border border-hairline rounded-card p-4 ${className}`}>
      <div className="flex items-center gap-3 mb-3">
        <SkeletonCircle size={40} />
        <div className="flex-1 space-y-2">
          <SkeletonLine className="w-2/3" />
          <SkeletonLine className="w-1/3" />
        </div>
      </div>
      <SkeletonLine className="w-full" />
    </div>
  );
}

// قائمة بطاقات skeleton (لشاشات الطلبات/السائقين/السجل)
export function SkeletonList({ count = 3 }) {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="جاري التحميل">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} className="animate-fade-in" />
      ))}
    </div>
  );
}
